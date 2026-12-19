import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import { agencyCategories } from "@/data/agencyCatalogue";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { TechBadge } from "@/components/ui/TechBadge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Explore AXTREVA TECHNOLOGIES services across Website Development, E-Commerce, SaaS, AI Agents, Business Automation, Software Engineering, and Cybersecurity.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Services | AXTREVA TECHNOLOGIES",
            description:
              "Explore AXTREVA TECHNOLOGIES services across Website Development, E-Commerce, SaaS, AI Agents, and Business Automation.",
            path: "/services",
            type: "CollectionPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              Services &amp; Capabilities
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              Full-stack engineering, SaaS architecture, and practical AI systems.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              We clearly distinguish our active core engineering offerings from our
              expanding creative, branding, and digital marketing tracks so partners always know
              what is available today.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/packages" variant="primary" size="md">
                View Service Packages
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button href="/industries" variant="secondary" size="md">
                Industry Solutions
              </Button>
              <Button href="/creative" variant="secondary" size="md">
                Creative &amp; Reels Showcase
              </Button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {agencyCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/services/category/${cat.slug}`}
                className="group rounded-xl border border-[#E5EAF2] bg-white p-5 hover:border-[#3B82F6]/40 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-xs font-semibold text-[#526176]">
                      {cat.number}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        cat.isCoreAvailable
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-amber-200 bg-amber-50 text-amber-800"
                      }`}
                    >
                      {cat.isCoreAvailable ? "Available Now" : "Coming Soon"}
                    </span>
                  </div>
                  <h2 className="font-display text-base font-bold text-[#0B1020] group-hover:text-[#3B82F6] transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-xs text-[#526176] mt-1.5 leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#3B82F6]">
                  Explore Category
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          {servicesData.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.03}>
              <article
                id={service.id}
                className="rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-10 shadow-[0_4px_20px_-2px_rgba(11,16,32,0.04)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-[#F5F8FC] border border-[#E5EAF2] text-[#0B1020]">
                        {service.code}
                      </span>
                      <TechBadge
                        label={service.availabilityLabel}
                        variant={service.availability === "available" ? "blue" : "cyan"}
                      />
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020] tracking-[-0.02em]">
                      {service.shortTitle}
                    </h2>
                    <p className="text-sm sm:text-base text-[#526176] leading-relaxed">
                      {service.description}
                    </p>

                    <div className="pt-2">
                      <Button href="/contact" variant="secondary" size="sm">
                        Enquire About {service.shortTitle}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-5">
                      <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0B1020] mb-4">
                        Focus Areas
                      </h3>
                      <ul className="space-y-2.5">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-sm text-[#526176]"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-[#E5EAF2] bg-white p-5">
                      <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0B1020] mb-4">
                        Typical Deliverables
                      </h3>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((del) => (
                          <li
                            key={del}
                            className="flex items-start gap-2.5 text-sm text-[#526176]"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#36D6E8] shrink-0 mt-2"
                              aria-hidden="true"
                            />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-t border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-2">
              Dedicated Solutions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020]">
              Explore detailed service guides &amp; specifications.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {serviceLandingPages.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-5 hover:border-[#3B82F6] transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <p className="font-display font-bold text-base text-[#0B1020]">
                    {srv.title}
                  </p>
                  <p className="text-xs text-[#526176] mt-1">{srv.eyebrow}</p>
                </div>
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
