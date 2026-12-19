"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import {
  insightCategories,
  insightsData,
  type InsightCategory,
} from "@/data/insights";
import { TechBadge } from "@/components/ui/TechBadge";

export function InsightsDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | InsightCategory>("All");

  const publishedArticles = insightsData.filter((item) => item.status === "published");
  const filteredArticles =
    selectedCategory === "All"
      ? publishedArticles
      : publishedArticles.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Insight categories">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "All"}
          onClick={() => setSelectedCategory("All")}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
            selectedCategory === "All"
              ? "bg-[#0B1020] text-white border-[#0B1020]"
              : "bg-white text-[#526176] border-[#E5EAF2] hover:text-[#0B1020]"
          }`}
        >
          All Categories
        </button>
        {insightCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === cat
                ? "bg-[#0B1020] text-white border-[#0B1020]"
                : "bg-white text-[#526176] border-[#E5EAF2] hover:text-[#0B1020]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-[#CBD5E1] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <TechBadge label={article.category} variant="blue" />
                  <span className="text-[11px] font-mono text-[#526176]">
                    {article.readingTime} · {article.publishedAt}
                  </span>
                </div>
                <Link href={`/insights/${article.slug}`} className="group block">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1020] leading-snug group-hover:text-[#3B82F6] transition-colors">
                    {article.title}
                  </h2>
                </Link>
                <p className="mt-2.5 text-sm text-[#526176] leading-relaxed">
                  {article.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E5EAF2] flex items-center justify-between">
                <Link
                  href={article.authorUrl}
                  className="text-xs font-medium text-[#526176] hover:text-[#0B1020]"
                >
                  By {article.authorName}
                </Link>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B82F6] hover:text-[#2563EB]"
                >
                  Read Article
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#E5EAF2] bg-white p-10 text-center max-w-2xl mx-auto">
          <BookOpen className="w-8 h-8 text-[#3B82F6] mx-auto mb-3" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-[#0B1020]">
            Articles in &ldquo;{selectedCategory}&rdquo; are in preparation
          </h2>
          <p className="mt-2 text-sm text-[#526176]">
            We publish engineering notes only after technical review—never unverified
            filler content.
          </p>
        </div>
      )}
    </div>
  );
}
