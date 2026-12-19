import { coreAeoFaqs } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="py-20 md:py-24 bg-[#F5F8FC] border-y border-[#E5EAF2]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Direct Answers"
          title="Frequently asked questions about AXTREVA."
          description="Clear, factual answers about our services, engineering process, and how we work with businesses in Gujarat, India, and worldwide."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {coreAeoFaqs.map((item) => (
            <article
              key={item.question}
              className="rounded-xl border border-[#E5EAF2] bg-white p-6"
            >
              <h3 className="font-display text-base sm:text-lg font-bold text-[#0B1020] leading-snug">
                {item.question}
              </h3>
              <p className="mt-2.5 text-sm text-[#526176] leading-relaxed">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
