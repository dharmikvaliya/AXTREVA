import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ClientProject } from "@/data/clientProjects";
import { Button } from "@/components/ui/Button";

interface ClientProjectCardProps {
  project: ClientProject;
}

export function ClientProjectCard({ project }: ClientProjectCardProps) {
  return (
    <article className="group rounded-2xl border border-[#E5EAF2] bg-white overflow-hidden transition-all duration-200 hover:border-[#3B82F6]/35 hover:shadow-[0_12px_30px_-10px_rgba(11,16,32,0.08)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <Link
          href={`/projects/${project.slug}`}
          className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-[#F5F8FC] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E5EAF2]"
        >
          <Image
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            fill
            draggable={false}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </Link>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full border border-[#D3E3FD] bg-[#EAF2FF] text-[#2563EB]">
                Client Project
              </span>
              <span className="text-xs font-mono text-[#526176]">{project.industry}</span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-[#0B1020]">
                {project.projectTitle}
              </h3>
              <p className="text-sm font-medium text-[#0B1020]/80 mt-1">
                {project.tagline}
              </p>
            </div>

            <p className="text-sm text-[#526176] leading-relaxed">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.services.slice(0, 4).map((svc) => (
                <span
                  key={svc}
                  className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F5F8FC] border border-[#E5EAF2] text-[#526176]"
                >
                  {svc}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5EAF2] flex flex-wrap items-center justify-between gap-3">
            <Button href={`/projects/${project.slug}`} variant="primary" size="sm">
              View Case Study
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6]"
              >
                Visit Website
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-[11px] font-mono text-[#526176]">
                Client launch pending
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
