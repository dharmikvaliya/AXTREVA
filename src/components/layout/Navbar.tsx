"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { agencyCategories } from "@/data/agencyCatalogue";
import { AxtrevaLogo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const navContainerRef = useRef<HTMLDivElement>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMegaMenuOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setMegaMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        megaMenuOpen &&
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [mobileOpen, megaMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={navContainerRef}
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

            if (item.href === "/services") {
              return (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={() => setMegaMenuOpen(true)}
                  onMouseLeave={() => setMegaMenuOpen(false)}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative pl-3 pr-1.5 py-2 text-sm font-medium rounded-l-md transition-colors duration-150 ${
                      active
                        ? "text-[#0B1020] bg-[#F5F8FC]"
                        : "text-[#526176] hover:text-[#0B1020] hover:bg-[#F5F8FC]/70"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="absolute bottom-1 left-3 right-1.5 h-[2px] rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={megaMenuOpen}
                    aria-label="Toggle Services Menu"
                    onClick={() => setMegaMenuOpen((prev) => !prev)}
                    className={`px-1.5 py-2 rounded-r-md transition-colors duration-150 ${
                      megaMenuOpen || active
                        ? "text-[#0B1020] bg-[#F5F8FC]"
                        : "text-[#526176] hover:text-[#0B1020] hover:bg-[#F5F8FC]/70"
                    }`}
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        megaMenuOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            }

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

      {/* Desktop Services Mega Menu */}
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
            className="hidden lg:block absolute inset-x-0 top-full bg-white border-b border-[#E5EAF2] shadow-[0_20px_40px_-15px_rgba(11,16,32,0.12)] z-40"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-7">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-9 grid grid-cols-4 gap-3">
                  {agencyCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/services/category/${cat.slug}`}
                      onClick={() => setMegaMenuOpen(false)}
                      className="group rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-3.5 hover:bg-white hover:border-[#3B82F6]/40 transition-all"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-[10px] font-semibold text-[#526176]">
                          {cat.number}
                        </span>
                        <span
                          className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${
                            cat.isCoreAvailable
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-amber-200 bg-amber-50 text-amber-800"
                          }`}
                        >
                          {cat.isCoreAvailable ? "Active" : "Soon"}
                        </span>
                      </div>
                      <p className="font-display text-xs font-bold text-[#0B1020] group-hover:text-[#3B82F6] transition-colors">
                        {cat.name}
                      </p>
                      <p className="text-[11px] text-[#526176] mt-1 line-clamp-2 leading-snug">
                        {cat.description}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="col-span-3 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] p-4 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3B82F6]">
                      Explore More
                    </p>
                    <div className="mt-3 space-y-2">
                      <Link
                        href="/services"
                        onClick={() => setMegaMenuOpen(false)}
                        className="block text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6]"
                      >
                        All Services Overview →
                      </Link>
                      <Link
                        href="/packages"
                        onClick={() => setMegaMenuOpen(false)}
                        className="block text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6]"
                      >
                        Service Packages →
                      </Link>
                      <Link
                        href="/industries"
                        onClick={() => setMegaMenuOpen(false)}
                        className="block text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6]"
                      >
                        Industry Solutions →
                      </Link>
                      <Link
                        href="/creative"
                        onClick={() => setMegaMenuOpen(false)}
                        className="block text-xs font-semibold text-[#0B1020] hover:text-[#3B82F6]"
                      >
                        Creative &amp; Reels Showcase →
                      </Link>
                    </div>
                  </div>

                  <Button
                    href="/contact?type=Website%20SEO%20Audit"
                    variant="primary"
                    size="sm"
                    className="w-full mt-4"
                  >
                    Request a Website Audit
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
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

                if (item.href === "/services") {
                  return (
                    <div key={item.href} className="rounded-lg border border-transparent">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 px-4 py-3.5 rounded-lg text-base font-medium transition-colors ${
                            active
                              ? "bg-[#F5F8FC] text-[#0B1020] border border-[#E5EAF2]"
                              : "text-[#526176] hover:bg-[#F5F8FC] hover:text-[#0B1020]"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((p) => !p)}
                          aria-expanded={mobileServicesOpen}
                          aria-label="Expand service categories"
                          className="p-3 text-[#526176] hover:text-[#0B1020]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {mobileServicesOpen && (
                        <div className="pl-4 pr-2 pb-3 pt-1 space-y-1">
                          {agencyCategories.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/services/category/${cat.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center justify-between px-3 py-2 rounded-md text-sm text-[#526176] hover:bg-[#F5F8FC] hover:text-[#0B1020]"
                            >
                              <span>
                                {cat.number}. {cat.name}
                              </span>
                              <span className="text-[10px] font-mono text-[#3B82F6]">
                                {cat.isCoreAvailable ? "Active" : "Soon"}
                              </span>
                            </Link>
                          ))}
                          <div className="pt-2 mt-2 border-t border-[#E5EAF2] flex flex-wrap gap-2 px-3">
                            <Link
                              href="/packages"
                              onClick={() => setMobileOpen(false)}
                              className="text-xs font-semibold text-[#3B82F6]"
                            >
                              Packages
                            </Link>
                            <span className="text-[#CBD5E1]">·</span>
                            <Link
                              href="/industries"
                              onClick={() => setMobileOpen(false)}
                              className="text-xs font-semibold text-[#3B82F6]"
                            >
                              Industries
                            </Link>
                            <span className="text-[#CBD5E1]">·</span>
                            <Link
                              href="/creative"
                              onClick={() => setMobileOpen(false)}
                              className="text-xs font-semibold text-[#3B82F6]"
                            >
                              Creative
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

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
