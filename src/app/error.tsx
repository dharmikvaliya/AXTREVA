"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="max-w-xl mx-auto px-5 text-center">
        <p className="text-xs font-mono font-semibold tracking-[0.18em] uppercase text-[#3B82F6] mb-3">
          Application Error
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1020]">
          Something went wrong.
        </h1>
        <p className="mt-3 text-sm text-[#526176]">
          An unexpected error occurred while rendering this view.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button onClick={() => reset()} variant="primary" size="md">
            Try Again
          </Button>
          <Button href="/" variant="secondary" size="md">
            Return Home
          </Button>
        </div>
      </div>
    </section>
  );
}
