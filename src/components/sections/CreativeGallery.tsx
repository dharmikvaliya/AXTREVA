"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { creativeAssets, videoShowcaseItems, type CreativeAssetItem } from "@/data/creativeShowcase";

const CATEGORIES: Array<"All" | CreativeAssetItem["category"]> = [
  "All",
  "Brand Identity",
  "Social Creatives",
  "Product UI",
  "Motion Stills",
];

export function CreativeGallery() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeVideos, setActiveVideos] = useState<Record<string, boolean>>({});

  const filteredAssets =
    activeCategory === "All"
      ? creativeAssets
      : creativeAssets.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-20">
      {/* Visual & Brand Gallery */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3B82F6] mb-2">
              Visual Identity &amp; Concept Gallery
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020]">
              Original AXTREVA Brand &amp; Motion Stills
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter creative assets">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  activeCategory === cat
                    ? "bg-[#0B1020] text-white border-[#0B1020]"
                    : "bg-white text-[#526176] border-[#E5EAF2] hover:border-[#3B82F6] hover:text-[#0B1020]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssets.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#E5EAF2] bg-white overflow-hidden flex flex-col"
            >
              <div
                className={`relative h-64 flex items-center justify-center p-6 border-b border-[#E5EAF2] ${
                  item.darkBackdrop ? "bg-[#0B1020]" : "bg-[#F5F8FC]"
                }`}
              >
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  width={320}
                  height={220}
                  draggable={false}
                  unoptimized={item.imageSrc.endsWith(".svg")}
                  className="max-h-52 w-auto object-contain rounded-lg"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#EAF2FF] text-[#2563EB]">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono text-[#526176]">{item.label}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B1020]">{item.title}</h3>
                  <p className="text-xs text-[#526176] mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Optimized Video Portfolio */}
      <div>
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3B82F6] mb-2">
            Motion &amp; Reels Showcase
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1020]">
            AXTREVA Vertical Brand &amp; Product Reels
          </h2>
          <p className="text-sm text-[#526176] mt-2 max-w-2xl">
            Click any poster to load and play the 1080×1920 MP4 reel on demand—keeping initial page
            load fast and bandwidth-friendly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videoShowcaseItems.map((vid) => {
            const isLoaded = Boolean(activeVideos[vid.id]);
            return (
              <article
                key={vid.id}
                className="rounded-2xl border border-[#E5EAF2] bg-white overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[9/16] bg-[#0B1020] border-b border-[#E5EAF2]">
                  {isLoaded && vid.videoSrc ? (
                    <video
                      src={vid.videoSrc}
                      poster={vid.posterSrc}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <Image
                        src={vid.posterSrc}
                        alt={vid.title}
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideos((prev) => ({ ...prev, [vid.id]: true }))
                        }
                        aria-label={`Play ${vid.title}`}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B1020]/30 hover:bg-[#0B1020]/45 transition-colors group"
                      >
                        <span className="w-14 h-14 rounded-full bg-white/95 text-[#0B1020] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                          <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                        </span>
                        <span className="mt-3 px-3 py-1 rounded-full bg-[#0B1020]/80 text-white text-[11px] font-mono">
                          Play Reel · {vid.duration}
                        </span>
                      </button>
                    </>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#3B82F6] font-semibold">
                      {vid.format}
                    </span>
                    <h3 className="font-display text-sm font-bold text-[#0B1020] mt-1">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-[#526176] mt-1.5 leading-relaxed">
                      {vid.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
