import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Explore verified full-stack, RAG, and multi-agent AI engineering projects built by AXTREVA founder Dharmik Valiya.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Projects | AXTREVA TECHNOLOGIES",
            description:
              "Explore verified full-stack, RAG, and multi-agent AI engineering projects built by Dharmik Valiya.",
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
              Founder Engineering Showcase
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              Verified technical builds and architecture case studies.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              This showcase presents verified software, AI, and full-stack projects
              engineered by founder Dharmik Valiya—including public source repositories,
              live deployments, and technical architecture breakdowns.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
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
