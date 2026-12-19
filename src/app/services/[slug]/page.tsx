import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers3, Clock, DollarSign } from "lucide-react";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import { projectsData } from "@/data/projects";
import {
  buildMetadata,
  getBreadcrumbSchema,
  getServiceSchema,
  getWebPageSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { TechBadge } from "@/components/ui/TechBadge";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CtaSection } from "@/components/sections/CtaSection";

export function generateStaticParams() {
  return serviceLandingPages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceLandingPages.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceLandingDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = serviceLandingPages.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const supportingProjects = projectsData.filter((p) =>
    service.supportingProjectSlugs.includes(p.slug)
  );
  const relatedServices = serviceLandingPages.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: service.metaTitle,
            description: service.metaDescription,
            path,
          }),
          getServiceSchema({
            name: service.title,
            description: service.shortExplanation,
            path,
            serviceType: service.serviceType,
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526176] hover:text-[#0B1020] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="max-w-3xl space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-[#526176] leading-relaxed">
              {service.shortExplanation}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary" size="lg">
                Discuss {service.title}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button href="/projects" variant="secondary" size="lg">
                View Engineering Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Solved & Business Benefits */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#E5EAF2] bg-white p-7">
            <h2 className="font-display text-xl font-bold text-[#0B1020] mb-4">
              Problems We Solve
            </h2>
            <ul className="space-y-3">
              {service.problemsSolved.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#526176]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0 mt-2" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E5EAF2] bg-white p-7">
            <h2 className="font-display text-xl font-bold text-[#0B1020] mb-4">
              Business Benefits
            </h2>
            <ul className="space-y-3">
              {service.businessBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#526176]">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Use Cases, Deliverables & Tech Stack */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-7">
              <h2 className="font-display text-xl font-bold text-[#0B1020] mb-4">
                Common Use Cases
              </h2>
              <ul className="space-y-2.5">
                {service.useCases.map((uc) => (
                  <li key={uc} className="flex items-start gap-2.5 text-sm text-[#0B1020]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#36D6E8] shrink-0 mt-2" aria-hidden="true" />
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-7">
              <h2 className="font-display text-xl font-bold text-[#0B1020] mb-4">
                Actual Deliverables
              </h2>
              <ul className="space-y-2.5">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5 text-sm text-[#0B1020]">
                    <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Development Process */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Layers3 className="w-5 h-5 text-[#3B82F6]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#0B1020]">
                Development Process
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((p) => (
                <div key={p.step} className="rounded-xl border border-[#E5EAF2] bg-white p-5">
                  <p className="font-display text-sm font-bold text-[#3B82F6] mb-2">{p.step}</p>
                  <p className="text-sm text-[#526176] leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-6">
            <h2 className="font-display text-lg font-bold text-[#0B1020] mb-3">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <TechBadge key={tech} label={tech} variant="neutral" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Timeline Factors */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#E5EAF2] bg-white p-7">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-[#3B82F6]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#0B1020]">
                What Influences Pricing
              </h2>
            </div>
            <ul className="space-y-2.5">
              {service.pricingFactors.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-[#526176]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0 mt-2" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E5EAF2] bg-white p-7">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#0E7490]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#0B1020]">
                What Influences Timeline
              </h2>
            </div>
            <ul className="space-y-2.5">
              {service.timelineFactors.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-[#526176]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#36D6E8] shrink-0 mt-2" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Supporting Founder Projects */}
      {supportingProjects.length > 0 && (
        <section className="py-16 sm:py-20 bg-white border-b border-[#E5EAF2]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-2">
                Supporting Engineering Evidence
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020]">
                Related founder portfolio builds
              </h2>
              <p className="text-sm text-[#526176] mt-1">
                Technical projects engineered by founder Dharmik Valiya demonstrating this stack.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {supportingProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020] mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-[#E5EAF2] bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#0B1020]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm text-[#526176] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-14 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-bold text-[#0B1020] mb-5">
            Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-5 hover:border-[#3B82F6] transition-colors flex items-center justify-between gap-3"
              >
                <span className="font-display font-bold text-sm text-[#0B1020]">
                  {rel.title}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
