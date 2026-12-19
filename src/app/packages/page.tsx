import type { Metadata } from "next";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Service Packages & Custom Quotations",
  description:
    "Explore AXTREVA service packages for Business Launch, Digital Presence, E-Commerce Growth, AI Automation, and upcoming Branding & Marketing retainers.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Service Packages | AXTREVA TECHNOLOGIES",
            description:
              "Modular technology, AI automation, and expanding agency packages tailored by scope.",
            path: "/packages",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Packages", path: "/packages" },
          ]),
        ]}
      />

      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              Service Packages
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              Structured Packages Built Around Real Business Stages.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              We quote every engagement based on genuine scope, technical complexity, and
              deliverables—never arbitrary flat pricing or hidden retainers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <PackagesSection />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
