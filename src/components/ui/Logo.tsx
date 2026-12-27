import Link from "next/link";

interface LogoProps {
  variant?: "full" | "icon";
  theme?: "light" | "dark";
  className?: string;
}

export function AxtrevaLogo({
  variant = "full",
  theme = "light",
  className = "",
}: LogoProps) {
  const isLight = theme === "light";
  const leftFacet = isLight ? "#2563EB" : "#5B93FF";
  const rightFacet = isLight ? "#1741B0" : "#2F67E8";
  const squareDot = isLight ? "#0E9FB5" : "#36D6E8";
  const subTextColor = isLight ? "text-[#526176]" : "text-slate-400";
  const mainTextColor = isLight ? "text-[#0B1020]" : "text-white";

  return (
    <Link
      href="/"
      draggable={false}
      aria-label="AXTREVA TECHNOLOGIES Home"
      className={`inline-flex items-center gap-2.5 group select-none no-drag ${className}`}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.03]"
      >
        <path d="M48.200 4L2 92H28L48.200 53.300Z" fill={leftFacet} />
        <path d="M48 4V53.700L52.300 62H78.300Z" fill={rightFacet} />
        <rect x="70" y="68" width="24" height="24" fill={squareDot} />
      </svg>

      {variant === "full" && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[17px] font-bold tracking-[0.14em] ${mainTextColor}`}
          >
            AXTREVA
          </span>
          <span
            className={`text-[9px] font-semibold tracking-[0.22em] uppercase ${subTextColor}`}
          >
            Technologies
          </span>
        </span>
      )}
    </Link>
  );
}
