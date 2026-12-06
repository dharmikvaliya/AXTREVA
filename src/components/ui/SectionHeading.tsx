interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-2xl";

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B82F6] mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#36D6E8]" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B1020] leading-[1.14]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#526176] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
