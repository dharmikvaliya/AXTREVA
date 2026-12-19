import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ClientProject } from "@/data/clientProjects";
import { Button } from "@/components/ui/Button";
import { ProjectGallery } from "./ProjectGallery";
import { ClientTestimonial } from "./ClientTestimonial";

interface ClientCaseStudyProps {
  project: ClientProject;
}

export function ClientCaseStudy({ project }: ClientCaseStudyProps) {
  const overviewItems = [
    { label: "Client", value: project.clientName },
    { label: "Industry", value: project.industry },
    { label: "Project Type", value: project.projectType },
    { label: "Services", value: project.services.slice(0, 2).join(" & ") },
    { label: "Platform", value: project.platform },
    { label: "Technology", value: project.technologies.slice(0, 3).join(", ") },
    { label: "Year", value: project.year },
    {
      label: "Website",
      value: project.liveUrl ? project.liveUrl : "Pending Client Launch",
      href: project.liveUrl,
    },
  ];

  return (
    <>
      {/* SECTION A — HERO */}
      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-mono text-[#526176] mb-8 flex flex-wrap items-center gap-2"
          >
            <Link href="/projects" className="hover:text-[#3B82F6] transition-colors">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects#client-work" className="hover:text-[#3B82F6] transition-colors">
              Client Work
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0B1020]">{project.projectTitle}</span>
          </nav>

          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#3B82F6] mb-4">
            {project.projectType}
          </p>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.035em] text-[#0B1020] leading-[1.03]">
            {project.projectTitle}.
          </h1>

          <p className="mt-4 font-display text-xl sm:text-2xl font-medium text-[#0B1020]/85 max-w-2xl">
            {project.tagline}
          </p>

          <p className="mt-4 text-base sm:text-lg text-[#526176] max-w-2xl leading-relaxed">
            A minimalist digital experience designed to bring {project.clientName}&apos;s
            creative work, visual identity and professional presence together.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1020] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors"
              >
                Visit Live Website
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <Button href="#visual-showcase" variant="primary" size="lg">
                Explore the Project
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </Button>
            )}

            <a
              href="#project-overview"
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#0B1020] hover:text-[#3B82F6] transition-colors"
            >
              Project Overview
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <figure className="mt-14 overflow-hidden rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] shadow-[0_20px_50px_-20px_rgba(11,16,32,0.12)]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.heroImage.src}
                alt={project.heroImage.alt}
                fill
                priority
                draggable={false}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-top"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* SECTION B — PROJECT OVERVIEW (Clean Editorial Grid) */}
      <section id="project-overview" className="py-16 sm:py-20 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-8 border-t border-b border-[#E5EAF2] py-8">
            {overviewItems.map((item) => (
              <div key={item.label}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526176]">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-[#3B82F6] hover:underline break-all"
                  >
                    Live Site
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-1.5 text-sm font-semibold text-[#0B1020]">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C — ABOUT THE CLIENT */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6]">
              About the Client
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020]">
              {project.clientName} — led by {project.clientFounder}.
            </h2>
            <div className="pt-3 inline-flex items-center gap-3 px-4 py-2.5 rounded-lg border border-[#E5EAF2] bg-[#F5F8FC]">
              <span className="font-serif text-xl font-bold tracking-tight text-[#20221E]">
                {project.clientLogoText}
              </span>
              <span className="text-xs text-[#526176]">Client Brand Wordmark</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-[#526176] leading-relaxed">
              {project.aboutClient}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E5EAF2]">
              {project.clientCreativeWorks.map((work) => (
                <div key={work.name}>
                  <p className="text-xs font-mono text-[#3B82F6] uppercase">{work.category}</p>
                  <h3 className="font-display text-base font-bold text-[#0B1020] mt-1">
                    {work.name}
                  </h3>
                  <p className="text-sm text-[#526176] mt-1.5 leading-relaxed">{work.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D & E — THE CHALLENGE & OUR APPROACH */}
      <section className="py-20 md:py-28 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-20">
          {/* D: Challenge */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-3">
                Design Considerations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020]">
                {project.challengeHeading}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-lg text-[#526176] leading-relaxed">
                {project.challengeSummary}
              </p>
              <ul className="space-y-3 pt-2">
                {project.challengeConsiderations.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#0B1020]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* E: Approach */}
          <div className="pt-16 border-t border-[#E5EAF2] grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-3">
                Engineering &amp; UX Approach
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020]">
                {project.approachHeading}
              </h2>
              <p className="mt-4 text-base text-[#526176] leading-relaxed">
                {project.approachSummary}
              </p>
            </div>
            <div className="lg:col-span-7 divide-y divide-[#E5EAF2] border-t border-b border-[#E5EAF2]">
              {project.approachDetails.map((item) => (
                <div key={item.title} className="py-5">
                  <h3 className="font-display text-lg font-bold text-[#0B1020]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#526176] mt-1.5 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F — VISUAL SHOWCASE */}
      <section id="visual-showcase" className="py-20 md:py-28 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-3">
              Visual Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020]">
              Editorial Composition Across Every View.
            </h2>
            <p className="mt-3 text-base text-[#526176]">
              Actual rendered views from the {project.projectTitle} web build. Click any frame for a
              full-resolution view.
            </p>
          </div>

          <ProjectGallery images={project.imageGallery} />
        </div>
      </section>

      {/* SECTION G — DESIGN SYSTEM */}
      <section className="py-20 md:py-28 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-3">
              Client Visual System
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020]">
              Colour Palette &amp; Typography.
            </h2>
            <p className="mt-3 text-sm text-[#526176]">
              Verified tokens from {project.clientName}&apos;s production stylesheet, reflecting the
              client&apos;s warm, tactile brand identity.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {project.colourPalette.map((swatch) => (
              <div key={swatch.hex} className="rounded-xl border border-[#E5EAF2] bg-white p-3">
                <div
                  className="h-20 w-full rounded-lg border border-[#E5EAF2]/80"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="font-display text-sm font-bold text-[#0B1020] mt-3">
                  {swatch.name}
                </p>
                <p className="font-mono text-xs text-[#526176]">{swatch.hex}</p>
                <p className="text-[11px] text-[#526176] mt-0.5">{swatch.role}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.typography.map((typeItem) => (
              <div
                key={typeItem.role}
                className="rounded-xl border border-[#E5EAF2] bg-white p-6 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#526176]">
                  <span>{typeItem.role}</span>
                  <span>{typeItem.weight}</span>
                </div>
                <p
                  className="text-2xl sm:text-3xl text-[#0B1020]"
                  style={{ fontFamily: typeItem.family }}
                >
                  {typeItem.sample}
                </p>
                <p className="text-xs font-mono text-[#3B82F6]">{typeItem.family}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H — RESPONSIVE EXPERIENCE */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-3">
              Responsive Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020]">
              Designed for every screen.
            </h2>
            <p className="mt-3 text-base text-[#526176]">
              Real 390px mobile renders captured directly from the {project.projectTitle} responsive
              layout—preserving readable typography, touch targets, and vertical rhythm.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {project.mobileScreenshots.map((shot) => (
              <figure key={shot.src} className="space-y-3">
                <div className="relative mx-auto max-w-[300px] aspect-[390/844] overflow-hidden rounded-[28px] border-[6px] border-[#0B1020] bg-[#F7F6F2] shadow-xl">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    loading="eager"
                    draggable={false}
                    sizes="300px"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="text-center text-xs font-mono text-[#526176]">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I & J — DEVELOPMENT, FEATURES & PROJECT OUTCOME */}
      <section className="py-20 md:py-28 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-2">
                Development &amp; Features
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020]">
                Lightweight Engineering Foundation
              </h2>
            </div>
            <div className="divide-y divide-[#E5EAF2] border-t border-b border-[#E5EAF2]">
              {project.architectureHighlights.map((arch) => (
                <div key={arch.label} className="py-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1020]">
                    {arch.label}
                  </p>
                  <p className="text-sm text-[#526176] mt-1 leading-relaxed">{arch.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-2">
                Project Outcome
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020]">
                {project.outcomeHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#526176] mt-3 leading-relaxed">
                {project.outcomeSummary}
              </p>
            </div>
            <ul className="space-y-3 pt-2">
              {project.deliverables.map((deliv) => (
                <li key={deliv} className="flex items-start gap-2.5 text-sm text-[#0B1020]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION K — CLIENT TESTIMONIAL (Completely hidden until approved & visible) */}
      <ClientTestimonial testimonial={project.testimonial} />

      {/* SECTION L — LIVE WEBSITE (Only shown when verified liveUrl exists) */}
      {project.liveUrl && (
        <section className="py-16 bg-white border-b border-[#E5EAF2]">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020]">
              Experience {project.projectTitle}.
            </h2>
            <p className="text-base text-[#526176]">
              Explore the complete website and discover the studio&apos;s creative work.
            </p>
            <div className="pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1020] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors"
              >
                Visit {project.projectTitle}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* SECTION M — FINAL CONVERSION CTA */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020]">
            Have a project in mind?
          </h2>
          <p className="text-base sm:text-lg text-[#526176] max-w-xl mx-auto">
            Let&apos;s create a digital experience that feels uniquely yours.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Button
              href="/contact?type=Website%20%2F%20Web%20Application&source=Avenro%20Studio"
              variant="primary"
              size="lg"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button href="/projects" variant="secondary" size="lg">
              Explore Our Work
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
