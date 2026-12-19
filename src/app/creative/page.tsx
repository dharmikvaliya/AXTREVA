import type { Metadata } from "next";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { CreativeGallery } from "@/components/sections/CreativeGallery";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Brand, Creative & Video Showcase",
  description:
    "Explore AXTREVA brand identity systems, vector logo kits, UI concept stills, and 9:16 vertical product launch reels.",
  path: "/creative",
});

export default function CreativeShowcasePage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Brand, Creative & Video Showcase | AXTREVA TECHNOLOGIES",
            description:
              "Original brand assets, UI concept visuals, and vertical motion graphics produced in-house by AXTREVA.",
            path: "/creative",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Creative Showcase", path: "/creative" },
          ]),
        ]}
      />

      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              Creative &amp; Motion Studio
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              Original Brand Systems &amp; Vertical Launch Reels.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              Every asset below is original AXTREVA brand and motion production
              work—demonstrating our visual standards as we expand our branding, graphic,
              and video capabilities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F5F8FC] border-b border-[#E5EAF2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <CreativeGallery />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
