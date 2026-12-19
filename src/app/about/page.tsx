import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Learn about AXTREVA TECHNOLOGIES—our mission, vision, engineering principles, and product development methodology.",
  path: "/about",
});

const engineeringPrinciples = [
  {
    title: "Architecture Before Aesthetics",
    detail:
      "Every product begins with clear data models, well-defined API boundaries, and predictable state management.",
  },
  {
    title: "Deterministic AI Guardrails",
    detail:
      "We pair LLM capabilities with schema validation, retrieval grounding, and explicit fallback handling.",
  },
  {
    title: "Security as a Baseline",
    detail:
      "Authentication, authorization, input validation, and environment secret isolation are built in from day one.",
  },
  {
    title: "Maintainable, Readable Code",
    detail:
      "We prioritize modular TypeScript, JavaScript, and clean documentation so systems can evolve without rewrites.",
  },
];

const methodologySteps = [
  {
    phase: "01 / Discovery",
    title: "Problem Definition & Scope",
    text: "Identify the core user workflow, technical constraints, and minimum viable product boundary.",
  },
  {
    phase: "02 / Design",
    title: "System & Interface Design",
    text: "Map database schemas, API routes, and editorial-grade UI components aligned with brand clarity.",
  },
  {
    phase: "03 / Build",
    title: "Iterative Engineering",
    text: "Implement frontend, backend, and AI/automation pipelines with continuous local and automated verification.",
  },
  {
    phase: "04 / Evolve",
    title: "Deployment & Refinement",
    text: "Ship to cloud infrastructure, monitor real-world behavior, and refine performance and capabilities.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "About | AXTREVA TECHNOLOGIES",
            description:
              "Learn about AXTREVA TECHNOLOGIES—our mission, vision, engineering principles, and product development methodology.",
            path: "/about",
            type: "AboutPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              About AXTREVA TECHNOLOGIES
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              An evolving technology company focused on useful digital products.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              AXTREVA TECHNOLOGIES was founded by Dharmik Valiya as an engineering-driven
              technology and product innovation initiative. Rather than positioning as a
              high-volume agency, we focus on building thoughtful SaaS platforms, AI-powered
              systems, and practical business automations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full rounded-xl border border-[#E5EAF2] bg-white p-8">
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-3">
                  Our Mission
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1020]">
                  Transform ideas into scalable digital products.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#526176] leading-relaxed">
                  {siteConfig.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="h-full rounded-xl border border-[#E5EAF2] bg-white p-8">
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0E7490] mb-3">
                  Our Vision
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1020]">
                  Build intelligent systems that help businesses grow.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#526176] leading-relaxed">
                  {siteConfig.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Engineering Principles"
            title="How we think about building software."
            description="Our core philosophy prioritizes clarity, reliability, and measurable technical quality."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {engineeringPrinciples.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-6 sm:p-7">
                  <h3 className="font-display text-xl font-bold text-[#0B1020]">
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

      <section className="py-16 sm:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Methodology"
            title="Product development lifecycle."
            description="A structured four-phase approach from problem framing to production deployment."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodologySteps.map((step, idx) => (
              <Reveal key={step.phase} delay={idx * 0.04}>
                <div className="h-full rounded-xl border border-[#E5EAF2] bg-white p-6">
                  <p className="font-mono text-xs font-semibold text-[#3B82F6] mb-3">
                    {step.phase}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B1020]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#526176] leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#3B82F6] mb-3">
            Long-Term Technology Vision
          </p>
          <h2 className="font-display text-3xl font-bold text-[#0B1020]">
            BUILD. AUTOMATE. SECURE. EVOLVE.
          </h2>
          <p className="mt-4 text-base text-[#526176] leading-relaxed">
            As AXTREVA evolves, we are expanding from bespoke engineering and applied AI
            workflows into our own suite of focused SaaS products—guided by real-world
            operational needs rather than hype.
          </p>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
