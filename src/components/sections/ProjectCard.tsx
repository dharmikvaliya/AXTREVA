import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import type { ProjectItem } from "@/data/projects";
import { ProjectMockup } from "@/components/visuals/ProjectMockup";
import { TechBadge } from "@/components/ui/TechBadge";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group h-full rounded-xl border border-[#E5EAF2] bg-white p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 ease-out hover:border-[#CBD5E1] hover:shadow-[0_12px_32px_-12px_rgba(11,16,32,0.09)]">
      <div>
        <Link href={`/projects/${project.slug}`} className="block mb-5">
          <div className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
            <ProjectMockup variant={project.mockupVariant} title={project.name} compact />
          </div>
        </Link>

        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#3B82F6]">
            {project.category}
          </span>
        </div>

        <Link href={`/projects/${project.slug}`} className="block group/title">
          <h3 className="font-display text-xl font-bold text-[#0B1020] tracking-[-0.015em] group-hover/title:text-[#3B82F6] transition-colors">
            {project.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-[#526176] leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E5EAF2] flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6] transition-colors"
        >
          View Architecture
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#526176] hover:text-[#0B1020] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} live demo`}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#3B82F6] hover:text-[#2563EB] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
