"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionEvent =
  | "contact_form_submitted"
  | "email_click"
  | "whatsapp_click"
  | "service_enquiry_click"
  | "project_demo_click"
  | "founder_portfolio_click";

/**
 * Privacy-conscious event helper: never sends PII or form contents.
 */
export function trackEvent(
  event: ConversionEvent,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params ?? {});
  }
}
