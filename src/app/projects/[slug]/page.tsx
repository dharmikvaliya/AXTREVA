import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, CheckCircle2, Layers3, AlertCircle, ShieldAlert } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { projectsData } from "@/data/projects";
import {
  getClientProjectBySlug,
  getPublishedClientProjects,
} from "@/data/clientProjects";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import {
  buildMetadata,
  canonicalUrl,
  FOUNDER_ID,
  ORG_ID,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ClientCaseStudy } from "@/components/case-study/ClientCaseStudy";
import { Button } from "@/components/ui/Button";
import { TechBadge } from "@/components/ui/TechBadge";
import { ProjectMockup } from "@/components/visuals/ProjectMockup";
import { CtaSection } from "@/components/sections/CtaSection";

export function generateStaticParams() {
  const clientSlugs = getPublishedClientProjects().map((p) => ({ slug: p.slug }));
  const engineeringSlugs = projectsData.map((project) => ({ slug: project.slug }));
  return [...clientSlugs, ...engineeringSlugs];
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const clientProject = getClientProjectBySlug(slug);
  if (clientProject && clientProject.status === "published") {
    return buildMetadata({
      title: clientProject.seoTitle,
      description: clientProject.metaDescription,
      path: `/projects/${clientProject.slug}`,
      absoluteTitle: true,
      image: clientProject.heroImage.src,
    });
  }

  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return buildMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const clientProject = getClientProjectBySlug(slug);
  if (clientProject && clientProject.status === "published") {
    const path = `/projects/${clientProject.slug}`;
    const creativeWorkSchema = {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${canonicalUrl(path)}#case-study`,
      name: `${clientProject.projectTitle} — ${clientProject.projectType}`,
      headline: `${clientProject.projectTitle}: ${clientProject.tagline}`,
      description: clientProject.metaDescription,
      url: canonicalUrl(path),
      image: `${canonicalUrl(clientProject.heroImage.src)}`,
      creator: { "@id": ORG_ID },
      author: { "@id": FOUNDER_ID },
      about: {
        "@type": "Organization",
        name: clientProject.clientName,
        founder: {
          "@type": "Person",
          name: clientProject.clientFounder,
        },
      },
    };

    return (
      <>
        <JsonLd
          data={[
            getWebPageSchema({
              title: clientProject.seoTitle,
              description: clientProject.metaDescription,
              path,
            }),
            creativeWorkSchema,
            getBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
              { name: clientProject.projectTitle, path },
            ]),
          ]}
        />
        <ClientCaseStudy project={clientProject} />
      </>
    );
  }

  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedServices = serviceLandingPages.filter((s) =>
    (project.relatedServiceSlugs || ["custom-software-development", "saas-development"]).includes(
      s.slug
    )
  );
  const path = `/projects/${project.slug}`;
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonicalUrl(path)}#software`,
    name: project.name,
    applicationCategory: project.category,
    operatingSystem: "Web",
    description: project.summary,
    url: canonicalUrl(path),
    author: { "@id": FOUNDER_ID },
    ...(project.liveUrl ? { installUrl: project.liveUrl } : {}),
  };

  return (
    <>
      <JsonLd
        data={[
          projectSchema,
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.name, path },
          ]),
        ]}
      />
      <section className="bg-white border-b border-[#E5EAF2] py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526176] hover:text-[#0B1020] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to All Projects
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <TechBadge label={project.category} variant="blue" />
              <span className="text-xs font-mono text-[#526176]">
                {project.attribution}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              {project.name}
            </h1>

            <p className="text-base sm:text-lg text-[#526176] leading-relaxed">
              {project.summary}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} external variant="primary" size="md">
                  Live Demonstration
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </Button>
              )}
              {project.secondaryLiveUrl && (
                <Button
                  href={project.secondaryLiveUrl}
                  external
                  variant="secondary"
                  size="md"
                >
                  {project.secondaryLiveLabel || "Secondary Demo"}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </Button>
              )}
              {project.githubUrl && (
                <Button href={project.githubUrl} external variant="secondary" size="md">
                  <GithubIcon className="w-4 h-4" />
                  GitHub Repository
                </Button>
              )}
            </div>
          </div>

          <div className="mt-10">
            <ProjectMockup variant={project.mockupVariant} title={project.name} />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0B1020] mb-3">
                Problem Statement
              </h2>
              <p className="text-sm text-[#526176] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0B1020] mb-3">
                Engineering Solution
              </h2>
              <p className="text-sm text-[#526176] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-4">
              <Layers3 className="w-5 h-5 text-[#3B82F6]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#0B1020]">
                System Architecture
              </h2>
            </div>
            <ul className="space-y-3">
              {project.architecture.map((layer) => (
                <li
                  key={layer}
                  className="rounded-lg bg-[#F5F8FC] border border-[#E5EAF2] px-4 py-3 text-sm text-[#0B1020]"
                >
                  {layer}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0B1020] mb-4">
                Key Features
              </h2>
              <ul className="space-y-2.5">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#526176]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0B1020] mb-4">
                Technical Challenges
              </h2>
              <ul className="space-y-2.5">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-2.5 text-sm text-[#526176]"
                  >
                    <AlertCircle
                      className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7">
            <h2 className="font-display text-lg font-bold text-[#0B1020] mb-4">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechBadge key={tech} label={tech} variant="neutral" />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-[#0B1020] mb-3">
                Development Approach &amp; Scope
              </h2>
              <p className="text-sm text-[#526176] leading-relaxed">
                {project.developmentApproach ||
                  "Built iteratively with modular separation between UI components, REST API handlers, and database models—documented publicly in the project repository."}
              </p>
            </div>

            <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="w-4 h-4 text-[#526176]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#0B1020]">
                  Project Context &amp; Limitations
                </h2>
              </div>
              <p className="text-sm text-[#526176] leading-relaxed">
                {project.limitations?.[0] ||
                  "This is a founder engineering/portfolio project rather than a commercial client engagement. Public cloud demos hosted on free-tier services may experience initial cold-start latency."}
              </p>
            </div>
          </div>

          {relatedServices.length > 0 && (
            <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-[#0B1020] mb-4">
                Related AXTREVA Services
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="rounded-lg border border-[#E5EAF2] bg-[#F5F8FC] px-4 py-3 flex items-center justify-between text-sm font-semibold text-[#0B1020] hover:border-[#3B82F6] transition-colors"
                  >
                    <span>{srv.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  </Link>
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
