"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { AxtrevaLogo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-[#E5EAF2] shadow-[0_1px_2px_rgba(11,16,32,0.03)]"
          : "bg-white/95 border-b border-[#E5EAF2]/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <AxtrevaLogo variant="full" />

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {siteConfig.navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                  active
                    ? "text-[#0B1020] bg-[#F5F8FC]"
                    : "text-[#526176] hover:text-[#0B1020] hover:bg-[#F5F8FC]/70"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-[#3B82F6]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button href={siteConfig.cta.href} variant="primary" size="sm">
            {siteConfig.cta.label}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5EAF2] bg-white text-[#0B1020] hover:bg-[#F5F8FC] active:scale-[0.96] transition-all"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-16 sm:top-[72px] bottom-0 bg-white border-t border-[#E5EAF2] z-40 overflow-y-auto"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-1.5"
            >
              {siteConfig.navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-medium transition-colors ${
                      active
                        ? "bg-[#F5F8FC] text-[#0B1020] border border-[#E5EAF2]"
                        : "text-[#526176] hover:bg-[#F5F8FC] hover:text-[#0B1020]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="w-2 h-2 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}

              <div className="pt-4 mt-3 border-t border-[#E5EAF2]">
                <Button
                  href={siteConfig.cta.href}
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  {siteConfig.cta.label}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
