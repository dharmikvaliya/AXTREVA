import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDraftIndustries, getPublishedIndustries } from "@/data/industries";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Industry Solutions",
  description:
    "Tailored website, e-commerce, WhatsApp ordering, and AI automation architectures for perfume brands, local retailers, startups, and D2C businesses.",
  path: "/industries",
});

export default function IndustriesPage() {
  const published = getPublishedIndustries();
  const upcoming = getDraftIndustries();

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Industry Solutions | AXTREVA TECHNOLOGIES",
            description:
              "Industry-specific software, website, and AI automation solutions engineered for practical business outcomes.",
            path: "/industries",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
        ]}
      />

      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              Industry Solutions
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              Digital Systems Tailored to How Your Industry Actually Operates.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              Instead of generic templates, we map websites, WhatsApp ordering, e-commerce,
              and AI workflows to the real buyer journey in your sector.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0B1020] mb-8">
            Featured Industry Blueprints
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {published.map((ind) => (
              <article
                key={ind.slug}
                className="rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#E5EAF2] bg-[#F5F8FC] text-[#3B82F6]">
                    {ind.sectorGroup}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0B1020] mt-3">
                    {ind.name}
                  </h3>
                  <p className="text-sm text-[#526176] mt-2 leading-relaxed">{ind.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ind.techStackAndChannels.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F5F8FC] border border-[#E5EAF2] text-[#526176]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5EAF2] flex items-center justify-between">
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="text-sm font-semibold text-[#3B82F6] hover:underline inline-flex items-center gap-1"
                  >
                    View Industry Blueprint
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Button
                    href={`/contact?industry=${encodeURIComponent(ind.name)}`}
                    variant="secondary"
                    size="sm"
                  >
                    Enquire
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0B1020] mb-2">
              Additional Sectors Supported on Request
            </h2>
            <p className="text-sm text-[#526176] mb-6">
              Dedicated industry blueprint pages for these sectors are in preparation. We actively
              build websites, booking workflows, and custom software for all of them—enquire
              directly to discuss your requirements.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {upcoming.map((item) => (
                <Link
                  key={item.slug}
                  href={`/contact?industry=${encodeURIComponent(item.name)}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5EAF2] bg-[#F5F8FC] text-xs font-medium text-[#0B1020] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
