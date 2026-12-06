import { ArrowUpRight, Clock } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { TechBadge } from "@/components/ui/TechBadge";
import { Button } from "@/components/ui/Button";

export function ProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="h-full rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-[#0B1020] text-white flex items-center justify-center font-display font-bold text-base">
            {product.name.replace("AXTREVA ", "").slice(0, 2).toUpperCase()}
          </div>
          <TechBadge
            label={product.statusLabel}
            variant={product.status === "available" ? "blue" : "cyan"}
          />
        </div>

        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#526176]">
          {product.category}
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1020] tracking-[-0.02em]">
          {product.name}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-[#3B82F6]">{product.tagline}</p>
        <p className="mt-3 text-sm text-[#526176] leading-relaxed">
          {product.description}
        </p>

        <ul className="mt-5 pt-5 border-t border-[#E5EAF2] space-y-2">
          {product.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2 text-xs text-[#0B1020]">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" aria-hidden="true" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-5 border-t border-[#E5EAF2] flex items-center justify-between gap-3">
        {product.websiteUrl ? (
          <Button href={product.websiteUrl} external variant="primary" size="sm">
            Open Product
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Button>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526176]">
            <Clock className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
            Planned SaaS Release
          </span>
        )}

        <Button href="/contact" variant="ghost" size="sm">
          Request Early Access
        </Button>
      </div>
    </article>
  );
}
