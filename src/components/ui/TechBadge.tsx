interface TechBadgeProps {
  label: string;
  variant?: "neutral" | "blue" | "cyan" | "dark";
  className?: string;
}

const badgeStyles = {
  neutral: "bg-[#F5F8FC] text-[#526176] border-[#E5EAF2]",
  blue: "bg-blue-50/80 text-[#2563EB] border-blue-200/70",
  cyan: "bg-cyan-50/80 text-[#0E7490] border-cyan-200/70",
  dark: "bg-[#0B1020] text-white border-[#0B1020]",
};

export function TechBadge({
  label,
  variant = "neutral",
  className = "",
}: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${badgeStyles[variant]} ${className}`}
    >
      {label}
    </span>
  );
}
