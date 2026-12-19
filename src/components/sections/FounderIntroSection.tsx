import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { founderData } from "@/data/founder";
import { Button } from "@/components/ui/Button";
import { TechBadge } from "@/components/ui/TechBadge";

export function FounderIntroSection() {
  return (
    <section className="py-20 md:py-28 bg-[#F5F8FC] border-y border-[#E5EAF2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-[0_4px_20px_-2px_rgba(11,16,32,0.05)]">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-[#E5EAF2] bg-[#F5F8FC] shrink-0">
                  <Image
                    src={founderData.avatarUrl}
                    alt="Dharmik Valiya, Founder of AXTREVA TECHNOLOGIES"
                    width={80}
                    height={80}
                    draggable={false}
                    className="object-cover object-top w-full h-full"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">
                    Founder
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0B1020]">
                    {founderData.name}
                  </h3>
                  <p className="text-sm text-[#526176]">{founderData.role}</p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5EAF2] space-y-2 text-xs text-[#526176]">
                <div className="flex justify-between">
                  <span>Education</span>
                  <span className="font-medium text-[#0B1020]">
                    B.E. Computer Engineering (GEC Modasa)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Academic Standing</span>
                  <span className="font-medium text-[#0B1020]">
                    CGPA {founderData.education.cgpa}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Focus Areas</span>
                  <span className="font-medium text-[#0B1020]">
                    MERN, SaaS, AI &amp; Automation
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={founderData.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5EAF2] text-xs font-medium text-[#0B1020] hover:bg-[#F5F8FC] transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  Portfolio
                </a>
                <a
                  href={founderData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5EAF2] text-xs font-medium text-[#0B1020] hover:bg-[#F5F8FC] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={founderData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5EAF2] text-xs font-medium text-[#0B1020] hover:bg-[#F5F8FC] transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              Engineering Leadership
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020] leading-[1.15]">
              Founded by an engineer building practical software and AI systems.
            </h2>
            <p className="text-base text-[#526176] leading-relaxed">
              {founderData.introParagraphs[0]} {founderData.introParagraphs[2]}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Full-Stack MERN", "SaaS Architecture", "RAG & Vector Search", "Multi-Agent AI"].map(
                (tag) => (
                  <TechBadge key={tag} label={tag} variant="neutral" />
                )
              )}
            </div>
            <div className="pt-2">
              <Button href="/founder" variant="primary" size="md">
                Read Full Founder Profile
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
