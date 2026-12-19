import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import {
  agencyCategories,
  availabilityLabels,
  getCategoryBySlug,
  getServicesByCategory,
} from "@/data/agencyCatalogue";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { CtaSection } from "@/components/sections/CtaSection";

export function generateStaticParams() {
  return agencyCategories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return buildMetadata({
      title: "Service Category Not Found",
      description: "The requested service category could not be found.",
      path: `/services/category/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: category.seoTitle,
    description: category.metaDescription,
    path: `/services/category/${category.slug}`,
    absoluteTitle: true,
  });
}

export default async function ServiceCategoryPage({
  params,
}: PageProps<"/services/category/[slug]">) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const services = getServicesByCategory(category.slug);

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: category.seoTitle,
            description: category.metaDescription,
            path: `/services/category/${category.slug}`,
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: category.name, path: `/services/category/${category.slug}` },
          ]),
        ]}
      />

      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#526176] hover:text-[#3B82F6] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Service Categories
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-[#F5F8FC] border border-[#E5EAF2] text-[#526176]">
              CATEGORY {category.number}
            </span>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                category.isCoreAvailable
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {category.availabilitySummary}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#0B1020] max-w-4xl leading-[1.1]">
            {category.headline}
          </h1>
          <p className="mt-5 text-lg text-[#526176] max-w-3xl leading-relaxed">
            {category.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={category.ctaHref} variant="primary" size="lg">
              {category.ctaLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button href="/packages" variant="secondary" size="lg">
              Explore Service Packages
            </Button>
          </div>

          <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {category.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-[#E5EAF2] bg-white p-4 text-sm text-[#0B1020]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services in this category */}
      <section className="py-16 md:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3B82F6] mb-2">
              Service Catalogue
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020]">
              Services Under {category.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => {
              const badge = availabilityLabels[svc.availability];
              return (
                <article
                  key={svc.id}
                  className="rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.badgeClass}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-xs font-mono text-[#526176]">
                        {svc.targetSearchIntent}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B1020] mb-2">
                      {svc.name}
                    </h3>
                    <p className="text-sm text-[#526176] leading-relaxed mb-5">
                      {svc.detailedDescription}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5EAF2]">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1020] mb-2">
                          Key Deliverables
                        </p>
                        <ul className="space-y-1.5">
                          {svc.deliverables.map((d) => (
                            <li key={d} className="text-xs text-[#526176] flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#36D6E8] mt-1.5 shrink-0" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1020] mb-2">
                          Business Benefits
                        </p>
                        <ul className="space-y-1.5">
                          {svc.businessBenefits.map((b) => (
                            <li key={b} className="text-xs text-[#526176] flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-1.5 shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5EAF2] flex flex-wrap items-center justify-between gap-3">
                    {svc.detailPageSlug ? (
                      <Link
                        href={`/services/${svc.detailPageSlug}`}
                        className="text-sm font-semibold text-[#3B82F6] hover:underline inline-flex items-center gap-1"
                      >
                        Full Engineering Breakdown
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span className="text-xs text-[#526176]">{badge.description}</span>
                    )}
                    <Button
                      href={`/contact?type=${encodeURIComponent(svc.name)}`}
                      variant="secondary"
                      size="sm"
                    >
                      {svc.ctaLabel}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow & Transparency */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3B82F6] mb-2">
              Delivery Workflow
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020] mb-8">
              How AXTREVA Approaches {category.shortTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.workflowSteps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#0B1020] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#526176] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {category.metricsExplained && category.metricsExplained.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0B1020] mb-4">
                Key Metrics Explained Clearly
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.metricsExplained.map((m) => (
                  <div key={m.code} className="rounded-xl border border-[#E5EAF2] bg-white p-5">
                    <span className="font-mono text-xs font-bold text-[#3B82F6]">{m.code}</span>
                    <h3 className="font-display text-sm font-bold text-[#0B1020] mt-1">
                      {m.label}
                    </h3>
                    <p className="text-xs text-[#526176] mt-1.5 leading-relaxed">
                      {m.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {category.importantNotes && category.importantNotes.length > 0 && (
            <div className="rounded-2xl border border-blue-200 bg-[#F5F8FC] p-6 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="text-sm font-bold text-[#0B1020]">Transparency &amp; Standards</p>
                <ul className="space-y-1">
                  {category.importantNotes.map((note) => (
                    <li key={note} className="text-sm text-[#526176]">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {category.faqs.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0B1020] mb-6">
                Frequently Asked Questions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-xl border border-[#E5EAF2] bg-white p-6">
                    <h3 className="font-display text-base font-bold text-[#0B1020] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-[#526176] leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
