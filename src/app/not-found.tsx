import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="max-w-2xl mx-auto px-5 text-center">
        <p className="text-xs font-mono font-semibold tracking-[0.18em] uppercase text-[#3B82F6] mb-3">
          Error 404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B1020]">
          Page not found.
        </h1>
        <p className="mt-4 text-base text-[#526176] leading-relaxed">
          The page you are looking for does not exist or may have been moved.
          Return to the homepage or explore our engineering projects.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Button>
          <Button href="/projects" variant="secondary" size="md">
            Explore Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
