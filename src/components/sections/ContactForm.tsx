"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const projectTypes = [
  "SaaS Development",
  "AI Development",
  "AI Automation",
  "Website / Web Application",
  "Custom Software",
  "Cybersecurity",
  "Data & ML",
  "Other",
] as const;

const budgetRanges = [
  "Not yet defined",
  "Under $2,500",
  "$2,500 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
];

interface FormValues {
  fullName: string;
  businessEmail: string;
  companyName: string;
  projectType: string;
  budgetRange: string;
  projectDescription: string;
  website: string;
}

const initialValues: FormValues = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  projectType: "SaaS Development",
  budgetRange: "",
  projectDescription: "",
  website: "",
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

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
        setErrors(data.errors || {});
        setServerMessage(data.message || "Submission failed. Please try again.");
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Your project enquiry has been received. We will respond shortly."
      );
      setValues(initialValues);
    } catch {
      setStatus("error");
      setServerMessage("Network error while submitting your enquiry. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center space-y-4"
      >
        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" aria-hidden="true" />
        <h2 className="font-display text-2xl font-bold text-[#0B1020]">
          Enquiry Received
        </h2>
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

  const inputBase =
    "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1020] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 focus:border-[#3B82F6]";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues({ ...values, website: e.target.value })}
        />
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
            placeholder="you@company.com"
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Company Name <span className="text-[#526176] font-normal">(Optional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            placeholder="Your organization"
            value={values.companyName}
            onChange={(e) => setValues({ ...values, companyName: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          />
        </div>

        <div>
          <label
            htmlFor="projectType"
            className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
          >
            Project Type <span className="text-red-600">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={(e) => setValues({ ...values, projectType: e.target.value })}
            className={`${inputBase} border-[#E5EAF2]`}
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="budgetRange"
          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#0B1020] mb-1.5"
        >
          Budget Range <span className="text-[#526176] font-normal">(Optional)</span>
        </label>
        <select
          id="budgetRange"
          name="budgetRange"
          value={values.budgetRange}
          onChange={(e) => setValues({ ...values, budgetRange: e.target.value })}
          className={`${inputBase} border-[#E5EAF2]`}
        >
          <option value="">Select an estimated range</option>
          {budgetRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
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
          placeholder="Tell us about your product goals, core workflows, timeline, or technical requirements..."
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
    </form>
  );
}
