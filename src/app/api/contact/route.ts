import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name (at least 2 characters).").max(100),
  businessEmail: z.string().trim().email("Please enter a valid business email address.").max(150),
  companyName: z.string().trim().max(120).optional().default(""),
  phoneOrWhatsapp: z.string().trim().max(40).optional().default(""),
  businessIndustry: z.string().trim().max(80).optional().default(""),
  existingWebsite: z.string().trim().max(200).optional().default(""),
  existingInstagram: z.string().trim().max(120).optional().default(""),
  projectType: z.string().trim().min(2, "Please select a primary project or enquiry type.").max(100),
  selectedServices: z.array(z.string().trim().max(80)).max(12).optional().default([]),
  budgetRange: z.string().trim().max(60).optional().default(""),
  timeline: z.string().trim().max(60).optional().default(""),
  preferredContactMethod: z.enum(["Email", "WhatsApp", "Call"]).optional().default("Email"),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please provide at least 20 characters describing your project.")
    .max(3000),
  website: z.string().optional().default(""), // Honeypot field
});

// Simple per-instance rate limiter to guard against automated spam bursts
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 5;
  const current = rateLimitStore.get(ip);

  if (!current || current.resetAt < now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (current.count >= maxRequests) {
    return false;
  }

  current.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Too many enquiries sent in a short window. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check: silently succeed without forwarding if bot filled hidden field
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message: "Enquiry received. Thank you for reaching out to AXTREVA TECHNOLOGIES.",
        },
        { status: 200 }
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "axtreva-website",
          submittedAt: new Date().toISOString(),
          fullName: parsed.data.fullName,
          businessEmail: parsed.data.businessEmail,
          companyName: parsed.data.companyName,
          projectType: parsed.data.projectType,
          budgetRange: parsed.data.budgetRange,
          projectDescription: parsed.data.projectDescription,
        }),
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your project enquiry has been received. We will review your requirements and respond shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process your request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
