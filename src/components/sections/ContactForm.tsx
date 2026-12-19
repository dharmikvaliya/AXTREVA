"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

const projectTypes = [
  "SaaS Development",
  "AI Development",
  "AI Automation",
  "Website / Web Application",
  "E-Commerce Storefront",
  "Custom Software",
  "SEO & AI Search Audit",
  "Digital Marketing",
  "Performance Marketing",
  "Instagram / Social Media",
  "Branding & Graphic Design",
  "Video & Creative Production",
  "Cybersecurity",
  "Data & ML",
  "Other",
] as const;

const multiServiceOptions = [
  "Website / Storefront",
  "SaaS / Custom App",
  "AI Agent / Chatbot",
  "WhatsApp / n8n Automation",
  "SEO / AEO / GEO",
  "Branding & Logo (Soon)",
  "Instagram / Social (Soon)",
  "Meta / Google Ads (Soon)",
  "Reels / Video (Soon)",
] as const;

const budgetRanges = [
  "Not yet defined",
  "Under $1,000 / ₹75k",
  "$1,000 – $2,500",
  "$2,500 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
];

const timelineOptions = [
  "Flexible / Exploring",
  "Immediate (Within 2 weeks)",
  "1 – 2 Months",
  "3+ Months",
];

interface FormValues {
  fullName: string;
  businessEmail: string;
  companyName: string;
  phoneOrWhatsapp: string;
  businessIndustry: string;
  existingWebsite: string;
  existingInstagram: string;
  projectType: string;
  selectedServices: string[];
  budgetRange: string;
  timeline: string;
  preferredContactMethod: "Email" | "WhatsApp" | "Call";
  projectDescription: string;
  website: string;
}

const initialValues: FormValues = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  phoneOrWhatsapp: "",
  businessIndustry: "",
  existingWebsite: "",
  existingInstagram: "",
  projectType: "SaaS Development",
  selectedServices: [],
  budgetRange: "",
  timeline: "",
  preferredContactMethod: "Email",
  projectDescription: "",
  website: "",
};

const inputBase =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1020] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#3B82F6] transition-colors";

export function ContactForm() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const industryParam = searchParams.get("industry");
  const [values, setValues] = useState<FormValues>(() => ({
    ...initialValues,
    projectType: typeParam || initialValues.projectType,
    businessIndustry: industryParam || "",
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const contextualHeading = typeParam ? `Enquiry Focus: ${typeParam}` : null;

  function toggleService(service: string) {
    setValues((prev) => {
      const exists = prev.selectedServices.includes(service);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== service)
          : [...prev.selectedServices, service],
      };
    });
  }

  function validateClient(): Record<string, string> {
    const next: Record<string, string> = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.businessEmail.trim())) {
      next.businessEmail = "Please enter a valid business email address.";
    }
    if (values.projectDescription.trim().length < 20) {
      next.projectDescription =
        "Please describe your project in at least 20 characters.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerMessage("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields before submitting.");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrors(data.errors ?? {});
        setServerMessage(
          data.message ?? "Unable to submit your enquiry. Please try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ??
          "Thank you. Your enquiry has been received and will be reviewed shortly."
      );
      trackEvent("contact_form_submitted", {
        project_type: values.projectType,
        services_count: values.selectedServices.length,
      });
      setValues(initialValues);
    } catch {
      setStatus("error");
      setServerMessage("Network error while submitting. Please try again shortly.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4"
      >
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-xl font-bold text-[#0B1020]">
          Enquiry Received
        </h3>
        <p className="text-sm text-[#526176] max-w-md mx-auto leading-relaxed">
          {serverMessage}
        </p>
        <div className="pt-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              setStatus("idle");
              setServerMessage("");
            }}
          >
            Send Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-8 shadow-[0_4px_20px_-2px_rgba(11,16,32,0.04)] space-y-5"
    >
      {contextualHeading && (
        <div className="rounded-lg border border-[#D3E3FD] bg-[#EAF2FF]/60 px-3.5 py-2 text-xs font-semibold text-[#2563EB]">
          {contextualHeading}
        </div>
      )}

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website-hp">Website</label>
        <input
          id="website-hp"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues({ ...values, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            className={`${inputBase} ${
              errors.fullName ? "border-red-400" : "border-[#E5EAF2]"
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Business Email <span className="text-red-600">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={values.businessEmail}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? "businessEmail-error" : undefined}
            onChange={(e) => setValues({ ...values, businessEmail: e.target.value })}
            className={`${inputBase} ${
              errors.businessEmail ? "border-red-400" : "border-[#E5EAF2]"
            }`}
          />
          {errors.businessEmail && (
            <p id="businessEmail-error" className="mt-1.5 text-xs text-red-600">
              {errors.businessEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Company / Brand <span className="text-[#526176] font-normal">(Optional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Organization or brand name"
            value={values.companyName}
            onChange={(e) => setValues({ ...values, companyName: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          />
        </div>

        <div>
          <label
            htmlFor="phoneOrWhatsapp"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Phone / WhatsApp <span className="text-[#526176] font-normal">(Optional)</span>
          </label>
          <input
            id="phoneOrWhatsapp"
            name="phoneOrWhatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="+91 or international number"
            value={values.phoneOrWhatsapp}
            onChange={(e) => setValues({ ...values, phoneOrWhatsapp: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="projectType"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Primary Project Type <span className="text-red-600">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={(e) => setValues({ ...values, projectType: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          >
            {!projectTypes.includes(values.projectType as (typeof projectTypes)[number]) && (
              <option value={values.projectType}>{values.projectType}</option>
            )}
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="businessIndustry"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Business Industry <span className="text-[#526176] font-normal">(Optional)</span>
          </label>
          <input
            id="businessIndustry"
            name="businessIndustry"
            type="text"
            placeholder="e.g., SaaS, Perfume D2C, Retail, Clinic"
            value={values.businessIndustry}
            onChange={(e) => setValues({ ...values, businessIndustry: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          />
        </div>
      </div>

      {/* Multi-service pills */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-2">
          Additional Capabilities Needed{" "}
          <span className="text-[#526176] font-normal">(Select any)</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {multiServiceOptions.map((svc) => {
            const active = values.selectedServices.includes(svc);
            return (
              <button
                key={svc}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(svc)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  active
                    ? "border-[#3B82F6] bg-[#EAF2FF] text-[#2563EB]"
                    : "border-[#E5EAF2] bg-[#F5F8FC]/60 text-[#526176] hover:border-[#3B82F6]/40 hover:text-[#0B1020]"
                }`}
              >
                {svc}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="existingWebsite"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Existing Website URL <span className="text-[#526176] font-normal">(Optional)</span>
          </label>
          <input
            id="existingWebsite"
            name="existingWebsite"
            type="url"
            placeholder="https://example.com"
            value={values.existingWebsite}
            onChange={(e) => setValues({ ...values, existingWebsite: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          />
        </div>

        <div>
          <label
            htmlFor="existingInstagram"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Instagram Handle <span className="text-[#526176] font-normal">(Public handle only)</span>
          </label>
          <input
            id="existingInstagram"
            name="existingInstagram"
            type="text"
            placeholder="@yourbrand"
            value={values.existingInstagram}
            onChange={(e) => setValues({ ...values, existingInstagram: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="budgetRange"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Budget Range
          </label>
          <select
            id="budgetRange"
            name="budgetRange"
            value={values.budgetRange}
            onChange={(e) => setValues({ ...values, budgetRange: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          >
            <option value="">Select range</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Target Timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            value={values.timeline}
            onChange={(e) => setValues({ ...values, timeline: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          >
            <option value="">Select timeline</option>
            {timelineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="preferredContactMethod"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Preferred Reply
          </label>
          <select
            id="preferredContactMethod"
            name="preferredContactMethod"
            value={values.preferredContactMethod}
            onChange={(e) =>
              setValues({
                ...values,
                preferredContactMethod: e.target.value as FormValues["preferredContactMethod"],
              })
            }
            className={`${inputBase} border-[#E5EAF2]`}
          >
            <option value="Email">Email</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Call">Discovery Call</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="projectDescription"
          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
        >
          Project Description <span className="text-red-600">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={5}
          required
          placeholder="Tell us about your product goals, core workflows, timeline, or audit request..."
          value={values.projectDescription}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={
            errors.projectDescription ? "projectDescription-error" : undefined
          }
          onChange={(e) =>
            setValues({ ...values, projectDescription: e.target.value })
          }
          className={`${inputBase} resize-y ${
            errors.projectDescription ? "border-red-400" : "border-[#E5EAF2]"
          }`}
        />
        {errors.projectDescription && (
          <p id="projectDescription-error" className="mt-1.5 text-xs text-red-600">
            {errors.projectDescription}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              Submit Project Enquiry
              <Send className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </Button>

        <p className="inline-flex items-center gap-1.5 text-[11px] text-[#526176]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" aria-hidden="true" />
          Never share account passwords—only public links or handles.
        </p>
      </div>
    </form>
  );
}
