import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Start a website, SaaS, AI automation, or custom software engineering project with AXTREVA TECHNOLOGIES.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Contact | AXTREVA TECHNOLOGIES",
            description:
              "Start a website, SaaS, AI automation, or custom software project with AXTREVA TECHNOLOGIES.",
            path: "/contact",
            type: "ContactPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <section className="bg-[#F5F8FC] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
                Start A Conversation
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
                HAVE AN IDEA? LET&apos;S MAKE IT REAL.
              </h1>
              <p className="mt-4 text-base text-[#526176] leading-relaxed">
                Share your product concept, automation bottleneck, or engineering
                requirements. We review every enquiry directly.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5EAF2] bg-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-sm font-bold text-[#0B1020]">
                    Direct Engineering Review
                  </h2>
                  <p className="text-xs text-[#526176] mt-1 leading-relaxed">
                    Your enquiry is validated server-side and reviewed directly by founder
                    Dharmik Valiya—no automated sales funnels.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5EAF2] space-y-3">
                <a
                  href={`mailto:${siteConfig.founder.email}`}
                  data-selectable="true"
                  className="selectable-text inline-flex items-center gap-2 text-xs font-semibold text-[#3B82F6] hover:text-[#2563EB] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {siteConfig.founder.email}
                </a>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={siteConfig.founder.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6] transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    GitHub
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6] transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    LinkedIn
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#E5EAF2] bg-white p-8 text-sm text-[#526176]">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
