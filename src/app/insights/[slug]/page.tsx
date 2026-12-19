import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { insightsData } from "@/data/insights";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import {
  buildMetadata,
  canonicalUrl,
  FOUNDER_ID,
  ORG_ID,
  getBreadcrumbSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { TechBadge } from "@/components/ui/TechBadge";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return insightsData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = insightsData.find((item) => item.slug === slug);
  if (!article) return { title: "Insight Not Found" };

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/insights/${article.slug}`,
    type: "article",
    noIndex: article.status === "draft",
    publishedTime: article.publishedAt,
    modifiedTime: article.modifiedAt,
  });
}

export default async function InsightDetailPage({
  params,
}: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = insightsData.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = insightsData.filter(
    (item) => article.relatedSlugs.includes(item.slug) && item.status === "published"
  );
  const relatedServices = serviceLandingPages.filter((s) =>
    article.relatedServiceSlugs.includes(s.slug)
  );

  const path = `/insights/${article.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonicalUrl(path)}#article`,
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt,
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: canonicalUrl(path),
    articleSection: article.category,
  };

  return (
    <article
      className="py-16 sm:py-24 bg-white selectable-text"
      data-selectable="true"
    >
      <JsonLd
        data={[
          articleSchema,
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: article.title, path },
          ]),
        ]}
      />

      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526176] hover:text-[#0B1020] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Insights
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <TechBadge label={article.category} variant="blue" />
          {article.status === "draft" ? (
            <TechBadge label="Editorial Draft — Not Indexed" variant="neutral" />
          ) : (
            <span className="text-xs font-mono text-[#526176]">
              {article.readingTime} · Published {article.publishedAt} · Updated{" "}
              {article.modifiedAt}
            </span>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020] leading-tight">
          {article.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#526176] leading-relaxed">
          {article.description}
        </p>

        <div className="mt-4 text-xs text-[#526176]">
          Written by{" "}
          <Link
            href={article.authorUrl}
            className="font-semibold text-[#0B1020] hover:text-[#3B82F6]"
          >
            {article.authorName}
          </Link>
        </div>

        {/* Table of Contents */}
        {article.sections.length > 1 && (
          <nav
            aria-label="Table of Contents"
            className="mt-8 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1020] mb-3">
              On This Page
            </p>
            <ul className="space-y-1.5 text-sm">
              {article.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-[#526176] hover:text-[#3B82F6] transition-colors"
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Sections */}
        <div className="mt-10 space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B1020]">
                {sec.heading}
              </h2>
              <p className="text-base text-[#526176] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <div className="mt-12 pt-8 border-t border-[#E5EAF2]">
            <h2 className="font-display text-lg font-bold text-[#0B1020] mb-4">
              Related AXTREVA Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] px-4 py-3.5 flex items-center justify-between text-sm font-semibold text-[#0B1020] hover:border-[#3B82F6]"
                >
                  <span>{srv.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-10 pt-8 border-t border-[#E5EAF2]">
            <h2 className="font-display text-lg font-bold text-[#0B1020] mb-4">
              Related Insights
            </h2>
            <div className="space-y-3">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/insights/${rel.slug}`}
                  className="block rounded-xl border border-[#E5EAF2] p-4 hover:border-[#3B82F6]"
                >
                  <p className="font-display font-bold text-sm text-[#0B1020]">
                    {rel.title}
                  </p>
                  <p className="text-xs text-[#526176] mt-1">{rel.description}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold text-[#0B1020]">
              Want to apply this architecture to your product?
            </p>
            <p className="text-sm text-[#526176] mt-1">
              Talk with AXTREVA about your website, SaaS, or AI automation goals.
            </p>
          </div>
          <Button href="/contact" variant="primary" size="md" className="shrink-0">
            Discuss Your Project
          </Button>
        </div>
      </div>
    </article>
  );
}
