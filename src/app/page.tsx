import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Compass, Layers3, Cpu, Rocket } from "lucide-react";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroEntrance, Reveal } from "@/components/ui/MotionPrimitives";
import { EcosystemIllustration } from "@/components/visuals/EcosystemIllustration";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { FounderIntroSection } from "@/components/sections/FounderIntroSection";
import { CtaSection } from "@/components/sections/CtaSection";

const productProcessSteps = [
  {
    step: "01",
    title: "Problem & Product Framing",
    description:
      "Translate business constraints and user friction into a crisp product scope before writing code.",
    icon: Compass,
  },
  {
    step: "02",
    title: "System & Data Architecture",
    description:
      "Design API contracts, database schemas, and auth boundaries built for clarity and scale.",
    icon: Layers3,
  },
  {
    step: "03",
    title: "Full-Stack & AI Engineering",
    description:
      "Build responsive interfaces, resilient backends, and schema-validated RAG or agent workflows.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "Verification & Product Evolution",
    description:
      "Validate behavior with automated checks, deploy cleanly, and iterate based on real usage.",
    icon: Rocket,
  },
];

const whyAxtrevaPillars = [
  {
    title: "Product-First Thinking",
    description:
      "Every technical decision is anchored in product usability, clarity, and measurable business utility.",
  },
  {
    title: "Engineering-Led Development",
    description:
      "Clean modular codebases, typed contracts, and maintainable architectures over brittle shortcuts.",
  },
  {
    title: "Scalable Architecture",
    description:
      "Decoupled frontends, RESTful services, and structured data stores ready to grow with demand.",
  },
  {
    title: "Practical AI Integration",
    description:
      "LLMs, HNSW vector search, and RAG pipelines grounded in verifiable evidence rather than hype.",
  },
  {
    title: "Security-Conscious Development",
    description:
      "Server-side validation, protected API boundaries, and disciplined credential hygiene by default.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Iterative refinement driven by testing, observability, and evolving engineering standards.",
  },
];

export default function HomePage() {
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative bg-white bg-arch-grid border-b border-[#E5EAF2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <HeroEntrance delay={0}>
                <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F8FC] border border-[#E5EAF2] text-xs font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
                  TECHNOLOGY &amp; PRODUCT INNOVATION
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.05}>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.06]">
                  WE TURN IDEAS INTO INTELLIGENT DIGITAL PRODUCTS.
                </h1>
              </HeroEntrance>

              <HeroEntrance delay={0.1}>
                <p className="text-base sm:text-lg text-[#526176] leading-relaxed max-w-xl">
                  From SaaS platforms to AI-powered applications, we engineer digital
                  solutions that help businesses innovate, automate and grow.
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.15}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button href="/contact" variant="primary" size="lg">
                    START A PROJECT
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                  <Button href="/projects" variant="secondary" size="lg">
                    EXPLORE OUR WORK
                  </Button>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.2}>
                <div className="pt-4 border-t border-[#E5EAF2] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#526176]">
                  <span>BUILD. AUTOMATE. SECURE. EVOLVE.</span>
                  <span className="hidden sm:inline text-[#CBD5E1]">|</span>
                  <span>SaaS · AI Agents · Full-Stack Systems</span>
                </div>
              </HeroEntrance>
            </div>

            <div className="lg:col-span-6">
              <HeroEntrance delay={0.12}>
                <EcosystemIllustration />
              </HeroEntrance>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW */}
      <section className="py-20 md:py-28 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Engineering services built for modern digital products."
              description="We combine full-stack software engineering, SaaS architecture, and practical AI automation—transparently distinguishing core offerings from expanding R&D capabilities."
            />
            <Button href="/services" variant="secondary" size="md" className="shrink-0">
              All Services
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT INNOVATION SECTION */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Product Methodology"
            title="WE DON'T JUST BUILD SOFTWARE. WE BUILD PRODUCTS."
            description="Great software starts with clear product thinking. Here is how we take an idea from an early concept to a structured, scalable digital system."
            className="mb-14"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productProcessSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={idx * 0.05}>
                  <div className="h-full rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-10 h-10 rounded-lg bg-white border border-[#E5EAF2] flex items-center justify-center text-[#3B82F6]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#526176]">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B1020]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#526176] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED WORK (FOUNDER PORTFOLIO SHOWCASE) */}
      <section className="py-20 md:py-28 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Engineering Showcase"
              title="Selected technical builds & founder portfolio."
              description="Verified full-stack, RAG, and multi-agent systems engineered by founder Dharmik Valiya—complete with source repositories and architecture breakdowns."
            />
            <Button href="/projects" variant="primary" size="md" className="shrink-0">
              View All 6 Projects
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.05}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY AXTREVA */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why AXTREVA"
            title="Engineering rigor with product clarity."
            description="We focus on dependable execution, honest technical scope, and systems built to last."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyAxtrevaPillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.04}>
                <div className="h-full rounded-xl border border-[#E5EAF2] bg-white p-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#3B82F6] shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold text-[#0B1020]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#526176] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#E5EAF2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#526176]">
              Exploring our upcoming SaaS product suite?
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#2563EB] transition-colors"
            >
              View AXTREVA Product Roadmap
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FOUNDER INTRODUCTION */}
      <FounderIntroSection />

      {/* 7. CLOSING CTA */}
      <CtaSection />
    </>
  );
}
