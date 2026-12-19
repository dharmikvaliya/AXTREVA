"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { ClientScreenshot } from "@/data/clientProjects";

interface ProjectGalleryProps {
  images: ClientScreenshot[];
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, images.length]);

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {images.map((item, idx) => {
          const isWide = idx === 0 || idx === images.length - 1;
          return (
            <figure
              key={item.src}
              className={isWide ? "md:col-span-12" : "md:col-span-6"}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open full preview: ${item.caption}`}
                className="group relative block w-full overflow-hidden rounded-xl border border-[#E5EAF2] bg-white text-left shadow-[0_4px_24px_-8px_rgba(11,16,32,0.06)] focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F8FC]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="eager"
                    draggable={false}
                    sizes={isWide ? "(max-width: 1280px) 100vw, 1200px" : "(max-width: 768px) 100vw, 50vw"}
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 border border-[#E5EAF2] text-[#0B1020] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="mt-3 text-xs font-mono text-[#526176]">
                {String(idx + 1).padStart(2, "0")} — {item.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Accessible Lightbox */}
      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-[#0B1020]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full bg-white rounded-2xl overflow-hidden border border-[#E5EAF2] shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5EAF2]">
              <p className="text-xs font-mono text-[#0B1020]">{activeImage.caption}</p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image preview"
                className="p-1.5 rounded-lg text-[#526176] hover:text-[#0B1020] hover:bg-[#F5F8FC]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[#F5F8FC]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                draggable={false}
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-t border-[#E5EAF2] bg-white">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + images.length) % images.length)
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Previous
              </button>
              <span className="text-xs font-mono text-[#526176]">
                {activeIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6]"
              >
                Next
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
