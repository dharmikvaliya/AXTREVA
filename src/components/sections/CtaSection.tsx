import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CtaSection({
  eyebrow = "Start With AXTREVA",
  title = "LET'S BUILD SOMETHING MEANINGFUL.",
  description = "Have a SaaS concept, AI workflow, or custom software challenge? Share your goals and let's map out a practical engineering path.",
  ctaLabel = "DISCUSS YOUR PROJECT",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1020] text-white px-6 py-14 sm:px-12 sm:py-16 relative overflow-hidden border border-slate-800">
          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#36D6E8] mb-3">
              {eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12]">
              {title}
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="accent" size="lg">
                {ctaLabel}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                href="/projects"
                variant="secondary"
                size="lg"
                className="!bg-transparent !text-white !border-slate-700 hover:!bg-slate-800"
              >
                Explore Engineering Work
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
