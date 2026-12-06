"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Layers, ShieldCheck, Workflow, ArrowRight } from "lucide-react";

export function EcosystemIllustration() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="relative rounded-2xl border border-[#E5EAF2] bg-white p-4 sm:p-6 shadow-[0_16px_40px_-12px_rgba(11,16,32,0.08)]"
      aria-label="Illustrative AXTREVA product ecosystem architecture"
    >
      {/* Top Browser/System Chrome */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E5EAF2]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E5EAF2]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E5EAF2]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E5EAF2]" />
          <span className="ml-2 text-[11px] font-mono text-[#526176]">
            axtreva.system // product-architecture
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F5F8FC] text-[#3B82F6] border border-[#E5EAF2]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#36D6E8]" />
          Illustrative Blueprint
        </span>
      </div>

      {/* Main Grid: SaaS Workspace + AI Workflow */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        {/* Left: SaaS Dashboard Module */}
        <div className="sm:col-span-7 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/70 p-4 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#0B1020] text-white flex items-center justify-center">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0B1020]">SaaS Core Workspace</p>
                <p className="text-[11px] text-[#526176]">Multi-tenant API &amp; UI layer</p>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-[#E5EAF2] text-[#0B1020]">
              REST + Zod
            </span>
          </div>

          {/* Subtle Data Visualization Bars */}
          <div className="rounded-lg bg-white border border-[#E5EAF2] p-3 space-y-2.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-[#0B1020]">Pipeline Throughput</span>
              <span className="font-mono text-[#3B82F6]">Schema-Validated</span>
            </div>
            <div className="flex items-end gap-1.5 h-14 pt-1">
              {[38, 52, 46, 70, 62, 84, 78, 92].map((height, idx) => (
                <motion.div
                  key={idx}
                  initial={prefersReduced ? false : { scaleY: 0.4, opacity: 0.5 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 + idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ height: `${height}%`, originY: 1 }}
                  className={`flex-1 rounded-t-sm ${
                    idx >= 6 ? "bg-[#3B82F6]" : idx === 5 ? "bg-[#36D6E8]" : "bg-[#E5EAF2]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Connected Modules Row */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-white border border-[#E5EAF2] p-2.5 flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#0B1020] truncate">Vector Store</p>
                <p className="text-[10px] text-[#526176] truncate">HNSW + MongoDB</p>
              </div>
            </div>
            <div className="rounded-lg bg-white border border-[#E5EAF2] p-2.5 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0E7490] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#0B1020] truncate">Auth Guard</p>
                <p className="text-[10px] text-[#526176] truncate">JWT &amp; RBAC</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: AI & Automation Workflow */}
        <div className="sm:col-span-5 rounded-xl border border-[#E5EAF2] bg-white p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-200/70 text-[#3B82F6] flex items-center justify-center">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0B1020]">AI Agent Flow</p>
              <p className="text-[11px] text-[#526176]">Grounded execution</p>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { step: "01", label: "Ingest & Parse", tag: "PDF / API", active: false },
              { step: "02", label: "Retrieve Context", tag: "RAG Index", active: true },
              { step: "03", label: "Verify & Act", tag: "Webhook", active: false },
            ].map((node) => (
              <div
                key={node.step}
                className={`rounded-lg border px-3 py-2 flex items-center justify-between ${
                  node.active
                    ? "border-[#3B82F6]/40 bg-blue-50/40"
                    : "border-[#E5EAF2] bg-[#F5F8FC]/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-semibold text-[#3B82F6]">
                    {node.step}
                  </span>
                  <span className="text-xs font-medium text-[#0B1020]">{node.label}</span>
                </div>
                <span className="text-[10px] font-mono text-[#526176]">{node.tag}</span>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-[#0B1020] text-white px-3 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Workflow className="w-3.5 h-3.5 text-[#36D6E8]" aria-hidden="true" />
              <span className="text-[11px] font-medium">Automation Ready</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
