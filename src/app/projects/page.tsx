import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { getPublishedClientProjects } from "@/data/clientProjects";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ClientProjectCard } from "@/components/case-study/ClientProjectCard";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Projects & Client Case Studies",
  description:
    "Explore AXTREVA client websites like Avenro Studio alongside verified full-stack, RAG, and multi-agent AI engineering projects.",
  path: "/projects",
});

export default function ProjectsPage() {
  const clientProjects = getPublishedClientProjects();

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Projects & Client Work | AXTREVA TECHNOLOGIES",
            description:
              "Explore commercial client work and verified full-stack, RAG, and multi-agent AI engineering projects.",
            path: "/projects",
            type: "CollectionPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ]}
      />

      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              Portfolio &amp; Case Studies
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              Client websites and verified engineering builds.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              We clearly separate commercial client websites delivered by AXTREVA from
              founder Dharmik Valiya&apos;s technical engineering and AI research builds.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#client-work"
                className="px-4 py-2 rounded-lg border border-[#E5EAF2] bg-white text-xs font-semibold text-[#0B1020] hover:border-[#3B82F6] transition-colors"
              >
                01 — Client Work
              </a>
              <a
                href="#engineering-projects"
                className="px-4 py-2 rounded-lg border border-[#E5EAF2] bg-white text-xs font-semibold text-[#0B1020] hover:border-[#3B82F6] transition-colors"
              >
                02 — Engineering Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 01 — Client Work */}
      <section id="client-work" className="py-16 sm:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">
              01 — Client Work
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020] mt-1">
              Selected Client Websites
            </h2>
          </div>

          <div className="space-y-8">
            {clientProjects.map((clientProject) => (
              <Reveal key={clientProject.id}>
                <ClientProjectCard project={clientProject} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Engineering Projects */}
      <section id="engineering-projects" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">
              02 — Engineering Projects
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020] mt-1">
              Technical Systems &amp; Founder Builds
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.04}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
