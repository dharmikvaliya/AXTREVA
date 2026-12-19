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
  const markFill = theme === "light" ? "#3B82F6" : "#FFFFFF";
  const subTextColor = theme === "light" ? "text-[#526176]" : "text-slate-400";
  const mainTextColor = theme === "light" ? "text-[#0B1020]" : "text-white";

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
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.03]"
      >
        <path d="M32 6 58 58H44L32 30 20 58H6z" fill={markFill} />
        <rect x="26" y="42" width="12" height="6" rx="3" fill="#36D6E8" />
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
