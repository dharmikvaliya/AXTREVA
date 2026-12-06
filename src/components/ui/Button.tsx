import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "accent" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#0B1020] text-white hover:bg-[#1A2238] border border-transparent shadow-sm",
  accent:
    "bg-[#3B82F6] text-white hover:bg-[#2563EB] border border-transparent shadow-sm",
  secondary:
    "bg-white text-[#0B1020] border border-[#E5EAF2] hover:border-[#CBD5E1] hover:bg-[#F5F8FC]",
  ghost:
    "bg-transparent text-[#526176] hover:text-[#0B1020] hover:bg-[#F5F8FC] border border-transparent",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-[0.01em] transition-all duration-150 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

interface ButtonAsButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: never;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

interface ButtonAsLink extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  external?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...linkProps } = props;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...linkProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
