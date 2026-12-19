import type { Metadata } from "next";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { InsightsDirectory } from "@/components/sections/InsightsDirectory";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Insights",
  description:
    "Engineering notes and technical guides from AXTREVA TECHNOLOGIES on SaaS, AI & Machine Learning, AI Agents, Automation, and Software Engineering.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Insights | AXTREVA TECHNOLOGIES",
            description:
              "Engineering notes and technical guides from AXTREVA TECHNOLOGIES.",
            path: "/insights",
            type: "CollectionPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
        ]}
      />
      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              Engineering Insights
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              Technical notes on SaaS, AI systems, and modern engineering.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              An expandable publication space for architectural write-ups, post-mortems,
              and applied AI research from AXTREVA.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <InsightsDirectory />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
