import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { upcomingEditorialTopics } from "@/data/insights";
import { TechBadge } from "@/components/ui/TechBadge";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return upcomingEditorialTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const topic = upcomingEditorialTopics.find((t) => t.slug === slug);
  if (!topic) return { title: "Insight Not Found" };

  return {
    title: topic.title,
    description: topic.summary,
    alternates: { canonical: `/insights/${topic.slug}` },
  };
}

export default async function InsightDetailPage({
  params,
}: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const topic = upcomingEditorialTopics.find((t) => t.slug === slug);

  if (!topic) {
    notFound();
  }

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526176] hover:text-[#0B1020] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Insights
        </Link>

        <div className="flex items-center gap-2 mb-4">
          <TechBadge label={topic.category} variant="blue" />
          <TechBadge label="Editorial Brief — In Preparation" variant="neutral" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020] leading-tight">
          {topic.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#526176] leading-relaxed">
          {topic.summary}
        </p>

        <div className="mt-10 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#0B1020]">
            Publication Status
          </h2>
          <p className="text-sm text-[#526176] leading-relaxed">
            This technical brief is currently being compiled from our active engineering
            work. Check back soon or reach out directly if you would like to discuss this
            architecture for your product.
          </p>
          <div className="pt-2">
            <Button href="/contact" variant="primary" size="sm">
              Discuss This Topic
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
