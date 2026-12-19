import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe, GraduationCap, Briefcase, Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { founderData } from "@/data/founder";
import { projectsData } from "@/data/projects";
import { insightsData } from "@/data/insights";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { TechBadge } from "@/components/ui/TechBadge";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Founder — Dharmik Valiya",
  description:
    "Founder profile of Dharmik Valiya—Full-Stack Developer, AI & Automation Engineer, and Computer Engineering student at GEC Modasa (CGPA 9.00/10).",
  path: "/founder",
  type: "profile",
});

export default function FounderPage() {
  const selectedProjects = projectsData.slice(0, 4);
  const authoredArticles = insightsData.filter((a) => a.status === "published");

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Founder — Dharmik Valiya | AXTREVA TECHNOLOGIES",
            description:
              "Founder profile of Dharmik Valiya—Full-Stack Developer, AI & Automation Engineer, and Computer Engineering student at GEC Modasa.",
            path: "/founder",
            type: "ProfilePage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Founder", path: "/founder" },
          ]),
        ]}
      />
      {/* Hero / Profile Header */}
      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-[0_4px_20px_-2px_rgba(11,16,32,0.05)]">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-[#E5EAF2] bg-[#F5F8FC] mb-5">
                  <Image
                    src={founderData.avatarUrl}
                    alt="Dharmik Valiya — Founder & Technology Developer"
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    draggable={false}
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <h2 className="font-display text-2xl font-bold text-[#0B1020]">
                  {founderData.name}
                </h2>
                <p className="text-sm font-medium text-[#3B82F6] mt-0.5">
                  {founderData.role}
                </p>
                <p className="text-xs text-[#526176] mt-1">{founderData.location}</p>
                <a
                  href="mailto:dharmikvaliya05@gmail.com"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B82F6] hover:underline mt-2"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  dharmikvaliya05@gmail.com
                </a>

                <div className="mt-5 pt-5 border-t border-[#E5EAF2] flex flex-col gap-2.5">
                  <Button href={founderData.portfolioUrl} external variant="secondary" size="sm" className="w-full justify-between">
                    <span className="inline-flex items-center gap-2">
                      <Globe className="w-4 h-4" aria-hidden="true" />
                      Portfolio
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                  <Button href={founderData.githubUrl} external variant="secondary" size="sm" className="w-full justify-between">
                    <span className="inline-flex items-center gap-2">
                      <GithubIcon className="w-4 h-4" />
                      GitHub Profile
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                  <Button href={founderData.linkedinUrl} external variant="secondary" size="sm" className="w-full justify-between">
                    <span className="inline-flex items-center gap-2">
                      <LinkedinIcon className="w-4 h-4" />
                      LinkedIn Profile
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                  <Button href="/contact" variant="primary" size="sm" className="w-full">
                    Contact Dharmik
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
                  Founder Profile
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
                  {founderData.name}
                </h1>
                <p className="mt-3 text-base sm:text-lg font-medium text-[#526176]">
                  {founderData.positioning}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/70 p-6 sm:p-8 space-y-4">
                {founderData.introParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base text-[#0B1020] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Education & Experience */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border border-[#E5EAF2] bg-white p-6">
                  <div className="flex items-center gap-2 text-[#3B82F6] mb-3">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    <h2 className="font-display text-lg font-bold text-[#0B1020]">
                      Academic Background
                    </h2>
                  </div>
                  <p className="text-sm font-semibold text-[#0B1020]">
                    {founderData.education.degree}
                  </p>
                  <p className="text-sm text-[#526176] mt-1">
                    {founderData.education.institution}
                  </p>
                  <p className="text-xs text-[#526176] mt-1">
                    {founderData.education.university} · {founderData.education.timeline}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#E5EAF2] flex items-center justify-between text-xs">
                    <span className="text-[#526176]">Academic CGPA</span>
                    <span className="font-mono font-bold text-[#0B1020]">
                      {founderData.education.cgpa}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5EAF2] bg-white p-6">
                  <div className="flex items-center gap-2 text-[#0E7490] mb-3">
                    <Briefcase className="w-5 h-5" aria-hidden="true" />
                    <h2 className="font-display text-lg font-bold text-[#0B1020]">
                      Applied AI Experience
                    </h2>
                  </div>
                  {founderData.experience.map((exp) => (
                    <div key={exp.role}>
                      <p className="text-sm font-semibold text-[#0B1020]">
                        {exp.role}
                      </p>
                      <p className="text-xs font-medium text-[#3B82F6] mt-0.5">
                        {exp.organization}
                      </p>
                      <p className="text-sm text-[#526176] mt-2 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Expertise */}
      <section className="py-16 sm:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-2">
              Technical Expertise
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B1020]">
              Core stack, AI systems, and engineering foundations.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {founderData.technicalExpertise.map((group, idx) => (
              <Reveal key={group.group} delay={idx * 0.04}>
                <div className="h-full rounded-xl border border-[#E5EAF2] bg-white p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Terminal className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-[#0B1020]">
                      {group.group}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <TechBadge key={item} label={item} variant="neutral" />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-2">
              Engineering Philosophy
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B1020]">
              How I approach software and AI systems.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {founderData.philosophy.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-6">
                  <h3 className="font-display text-lg font-bold text-[#0B1020]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#526176] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="py-16 sm:py-24 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-2">
                Selected Engineering Work
              </p>
              <h2 className="font-display text-3xl font-bold text-[#0B1020]">
                Verified builds &amp; technical contributions.
              </h2>
            </div>
            <Button href="/projects" variant="secondary" size="sm">
              View All Projects
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {authoredArticles.length > 0 && (
            <div className="mt-14 pt-12 border-t border-[#E5EAF2]">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h3 className="font-display text-2xl font-bold text-[#0B1020]">
                  Authored Insights &amp; Technical Guides
                </h3>
                <Link
                  href="/insights"
                  className="text-xs font-semibold text-[#3B82F6] hover:underline"
                >
                  All Insights
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {authoredArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/insights/${article.slug}`}
                    className="rounded-xl border border-[#E5EAF2] bg-white p-5 hover:border-[#3B82F6] transition-colors block"
                  >
                    <p className="text-xs font-mono text-[#3B82F6] mb-1.5">
                      {article.category} · {article.publishedAt}
                    </p>
                    <p className="font-display text-lg font-bold text-[#0B1020]">
                      {article.title}
                    </p>
                    <p className="text-xs text-[#526176] mt-1.5">{article.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaSection
        eyebrow="Work With Dharmik & AXTREVA"
        title="HAVE A PRODUCT OR AI SYSTEM IN MIND?"
        description="Reach out to discuss SaaS engineering, AI automation workflows, or custom full-stack development."
        ctaLabel="START A CONVERSATION"
      />
    </>
  );
}
