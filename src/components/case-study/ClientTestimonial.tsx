import Image from "next/image";
import type { ClientTestimonialConfig } from "@/data/clientProjects";

interface ClientTestimonialProps {
  testimonial: ClientTestimonialConfig;
}

export function ClientTestimonial({ testimonial }: ClientTestimonialProps) {
  // Never publish or leave empty space when testimonial is unapproved or hidden
  if (!testimonial.approved || !testimonial.visible || !testimonial.quote.trim()) {
    return null;
  }

  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E5EAF2]">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <span
          className="block font-display text-5xl leading-none text-[#3B82F6]/30 select-none mb-4"
          aria-hidden="true"
        >
          &ldquo;
        </span>
        <blockquote className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#0B1020] leading-snug">
          {testimonial.quote}
        </blockquote>
        <div className="mt-8 flex items-center gap-4">
          {testimonial.image && (
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#E5EAF2] shrink-0">
              <Image
                src={testimonial.image}
                alt={testimonial.clientName}
                fill
                draggable={false}
                className="object-cover"
              />
            </div>
          )}
          <div>
            <p className="font-display text-base font-bold text-[#0B1020]">
              {testimonial.clientName}
            </p>
            <p className="text-sm text-[#526176]">
              {testimonial.designation}, {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
