import type { Metadata } from "next";
import { productsData } from "@/data/products";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductCard } from "@/components/sections/ProductCard";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Explore AXTREVA TECHNOLOGIES upcoming SaaS product roadmap across AI document intelligence, workflow automation, and LLM evaluation.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: "Products | AXTREVA TECHNOLOGIES",
            description:
              "Explore AXTREVA TECHNOLOGIES upcoming SaaS product roadmap.",
            path: "/products",
            type: "CollectionPage",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
        ]}
      />
      <section className="bg-white bg-arch-grid border-b border-[#E5EAF2] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
              AXTREVA Product Catalogue
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020] leading-[1.08]">
              Focused SaaS products in active design and development.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#526176] leading-relaxed">
              Our product roadmap is designed to turn recurring engineering patterns
              into standalone, accessible SaaS tools. Products listed below are
              currently in development or planned for release.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productsData.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.05}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Custom Product Engineering"
        title="NEED A DEDICATED SAAS PLATFORM BUILT?"
        description="While our internal product suite is in development, we partner with founders and teams to engineer custom SaaS applications."
        ctaLabel="START A PROJECT"
      />
    </>
  );
}
