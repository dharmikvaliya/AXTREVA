import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ClientProject } from "@/data/clientProjects";
import { Button } from "@/components/ui/Button";

interface FeaturedClientProjectProps {
  project: ClientProject;
}

export function FeaturedClientProject({ project }: FeaturedClientProjectProps) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Large Visual Preview (~60-65% desktop width: 7 of 12 cols) */}
      <div className="lg:col-span-7">
        <Link
          href={`/projects/${project.slug}`}
          className="group block overflow-hidden rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] shadow-[0_8px_30px_-12px_rgba(11,16,32,0.08)]"
          aria-label={`View ${project.projectTitle} case study`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              fill
              draggable={false}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </Link>
      </div>

      {/* Editorial Information (Remaining ~40%: 5 of 12 cols) */}
      <div className="lg:col-span-5 space-y-5">
        <div className="flex items-center gap-3 text-xs font-mono tracking-[0.12em] uppercase text-[#526176]">
          <span className="text-[#3B82F6] font-semibold">CLIENT PROJECT / 01</span>
          <span aria-hidden="true">·</span>
          <span>{project.industry}</span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020]">
            {project.projectTitle}
          </h3>
          <p className="text-base font-medium text-[#0B1020]/85">{project.tagline}</p>
        </div>

        <p className="text-sm sm:text-base text-[#526176] leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="pt-2 border-t border-[#E5EAF2]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526176] mb-2">
            Services
          </p>
          <div className="flex flex-wrap gap-2">
            {project.services.slice(0, 3).map((service) => (
              <span
                key={service}
                className="text-xs font-medium px-2.5 py-1 rounded-md border border-[#E5EAF2] bg-[#F5F8FC] text-[#0B1020]"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Button href={`/projects/${project.slug}`} variant="primary" size="md">
            View Case Study
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Button>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0B1020] hover:text-[#3B82F6] transition-colors"
            >
              Visit Live Website
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs font-mono text-[#526176]">
              {project.liveStatusNote}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
