import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getIndustryBySlug, getPublishedIndustries } from "@/data/industries";
import { availabilityLabels } from "@/data/agencyCatalogue";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { CtaSection } from "@/components/sections/CtaSection";

export function generateStaticParams() {
  return getPublishedIndustries().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return buildMetadata({
      title: "Industry Not Found",
      description: "The requested industry page could not be found.",
      path: `/industries/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: industry.seoTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
    absoluteTitle: true,
    noIndex: industry.status !== "published",
  });
}

export default async function IndustryDetailPage({
  params,
}: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry || industry.status !== "published") notFound();

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: industry.seoTitle,
            description: industry.metaDescription,
            path: `/industries/${industry.slug}`,
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: industry.name, path: `/industries/${industry.slug}` },
          ]),
        ]}
      />

      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#526176] hover:text-[#3B82F6] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Industry Solutions
          </Link>

          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#3B82F6] mb-3">
            {industry.sectorGroup} · {industry.name}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#0B1020] max-w-4xl leading-[1.1]">
            {industry.headline}
          </h1>
          <p className="mt-5 text-lg text-[#526176] max-w-3xl leading-relaxed">
            {industry.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href={`/contact?industry=${encodeURIComponent(industry.name)}`}
              variant="primary"
              size="lg"
            >
              Discuss Your {industry.name} Project
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button href="/packages" variant="secondary" size="lg">
              View Packages
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0B1020]">
              Common Operational Bottlenecks
            </h2>
            <ul className="space-y-3">
              {industry.challenges.map((c) => (
                <li
                  key={c}
                  className="rounded-xl border border-[#E5EAF2] bg-white p-4 text-sm text-[#526176] leading-relaxed"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0B1020]">
              Recommended AXTREVA Architecture
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {industry.recommendedSolutions.map((sol) => {
                const badge = availabilityLabels[sol.availability];
                return (
                  <div
                    key={sol.title}
                    className="rounded-xl border border-[#E5EAF2] bg-white p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span
                        className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full border mb-3 ${badge.badgeClass}`}
                      >
                        {badge.label}
                      </span>
                      <h3 className="font-display text-base font-bold text-[#0B1020] flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{sol.title}</span>
                      </h3>
                      <p className="text-xs text-[#526176] mt-2 leading-relaxed">{sol.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {industry.faqs.length > 0 && (
        <section className="py-16 bg-white border-b border-[#E5EAF2]">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1020] mb-6">
              Industry FAQs
            </h2>
            <div className="space-y-4">
              {industry.faqs.map((faq) => (
                <div key={faq.question} className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-6">
                  <h3 className="font-display text-base font-bold text-[#0B1020] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#526176] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
