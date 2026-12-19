import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { AxtrevaLogo } from "@/components/ui/Logo";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-[#0B1020] text-white border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-4">
            <AxtrevaLogo variant="full" theme="dark" />
            <p className="text-xs font-mono tracking-[0.18em] text-[#36D6E8] uppercase pt-1">
              {siteConfig.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {siteConfig.mission}
            </p>
            <p className="text-xs text-slate-500">
              Based in {siteConfig.region} · Serving clients in India and worldwide.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-300">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-300">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-white transition-colors"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-development"
                  className="hover:text-white transition-colors"
                >
                  E-Commerce
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-automation"
                  className="hover:text-white transition-colors"
                >
                  AI Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/saas-development"
                  className="hover:text-white transition-colors"
                >
                  SaaS Development
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-300">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${siteConfig.founder.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.founder.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.founder.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Founder Portfolio
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.founder.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  GitHub (Dharmik Valiya)
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Instagram (@axtreva.tech)
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-[#36D6E8] hover:text-white transition-colors font-medium"
                >
                  Send an Enquiry
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} AXTREVA TECHNOLOGIES. Founded by Dharmik Valiya.</p>
          <p className="text-slate-500">
            Engineering-driven SaaS, AI Systems &amp; Intelligent Automation.
          </p>
        </div>
      </div>
    </footer>
  );
}
