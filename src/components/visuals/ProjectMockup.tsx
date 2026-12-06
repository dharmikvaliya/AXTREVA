import { Cpu, Database, LineChart, MessageSquare, CreditCard, Gamepad2 } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

export function ProjectMockup({
  variant,
  title,
  compact = false,
}: {
  variant: ProjectItem["mockupVariant"];
  title: string;
  compact?: boolean;
}) {
  const heightClass = compact ? "h-44" : "h-64 sm:h-72";

  const iconMap = {
    rag: Database,
    agents: Cpu,
    trading: LineChart,
    chat: MessageSquare,
    payments: CreditCard,
    game: Gamepad2,
  };

  const labelMap = {
    rag: "RAG + HNSW Vector Space",
    agents: "Sequential Agent Pipeline",
    trading: "Portfolio & Order Engine",
    chat: "Multi-Thread LLM Workspace",
    payments: "Failover & Idempotency Mesh",
    game: "Event-Driven Sequence UI",
  };

  const Icon = iconMap[variant];

  return (
    <div
      className={`relative w-full ${heightClass} rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] overflow-hidden p-4 flex flex-col justify-between`}
      aria-label={`Illustrative architecture preview for ${title}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-white border border-[#E5EAF2] flex items-center justify-center text-[#3B82F6]">
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-mono text-[#526176] truncate">
            {labelMap[variant]}
          </span>
        </div>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-white border border-[#E5EAF2] text-[#526176]">
          Architecture Preview
        </span>
      </div>

      {/* Variant-specific clean schematic */}
      {variant === "rag" && (
        <div className="grid grid-cols-3 gap-2 my-auto pt-2">
          <div className="rounded-lg bg-white border border-[#E5EAF2] p-2.5 space-y-1.5">
            <div className="h-1.5 w-10 rounded bg-[#3B82F6]" />
            <div className="h-1.5 w-full rounded bg-[#E5EAF2]" />
            <div className="h-1.5 w-4/5 rounded bg-[#E5EAF2]" />
            <p className="text-[10px] font-mono text-[#526176] pt-1">PDF Chunks</p>
          </div>
          <div className="rounded-lg bg-white border border-[#3B82F6]/30 p-2.5 flex flex-col justify-between">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#36D6E8]" />
              <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
              <span className="w-2 h-2 rounded-full bg-[#0B1020]" />
            </div>
            <p className="text-[10px] font-mono text-[#0B1020]">HNSW + PCA</p>
          </div>
          <div className="rounded-lg bg-[#0B1020] text-white p-2.5 space-y-1.5">
            <div className="h-1.5 w-8 rounded bg-[#36D6E8]" />
            <div className="h-1.5 w-full rounded bg-slate-700" />
            <p className="text-[10px] font-mono text-slate-300 pt-1">Llama 3 RAG</p>
          </div>
        </div>
      )}

      {variant === "agents" && (
        <div className="space-y-2 my-auto pt-2">
          <div className="flex items-center gap-2">
            {["Parser", "Verifier", "Rubric", "Ranker"].map((node, i) => (
              <div
                key={node}
                className={`flex-1 rounded-md border px-2 py-2 text-center text-[10px] font-mono ${
                  i === 2
                    ? "bg-[#0B1020] text-white border-[#0B1020]"
                    : "bg-white text-[#0B1020] border-[#E5EAF2]"
                }`}
              >
                {node}
              </div>
            ))}
          </div>
          <div className="rounded-md bg-white border border-[#E5EAF2] px-3 py-2 flex items-center justify-between text-[10px] font-mono text-[#526176]">
            <span>Evidence Grounding: Zod Verified</span>
            <span className="text-[#3B82F6] font-semibold">Deterministic</span>
          </div>
        </div>
      )}

      {variant === "trading" && (
        <div className="grid grid-cols-12 gap-2 my-auto pt-2">
          <div className="col-span-7 rounded-lg bg-white border border-[#E5EAF2] p-2.5 flex items-end gap-1 h-20">
            {[30, 44, 38, 60, 54, 72, 68, 86].map((h, idx) => (
              <div
                key={idx}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-sm ${
                  idx > 5 ? "bg-[#3B82F6]" : "bg-[#E5EAF2]"
                }`}
              />
            ))}
          </div>
          <div className="col-span-5 rounded-lg bg-white border border-[#E5EAF2] p-2.5 flex flex-col justify-between text-[10px] font-mono">
            <span className="text-[#526176]">WATCHLIST</span>
            <span className="text-[#0B1020] font-semibold">Holdings &amp; P&amp;L</span>
            <span className="text-[#3B82F6]">JWT Session</span>
          </div>
        </div>
      )}

      {variant === "chat" && (
        <div className="space-y-2 my-auto pt-2">
          <div className="rounded-lg bg-white border border-[#E5EAF2] px-3 py-2 text-[11px] text-[#526176] w-4/5">
            Thread #12 — Architecture Prompt
          </div>
          <div className="rounded-lg bg-[#0B1020] text-white px-3 py-2 text-[11px] ml-auto w-4/5">
            Structured Markdown response persisted to MongoDB
          </div>
        </div>
      )}

      {variant === "payments" && (
        <div className="grid grid-cols-3 gap-2 my-auto pt-2">
          <div className="rounded-lg bg-white border border-[#E5EAF2] p-2.5 text-[10px] font-mono text-[#0B1020]">
            Idempotency Key
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-2.5 text-[10px] font-mono text-[#2563EB]">
            Failover Router
          </div>
          <div className="rounded-lg bg-white border border-[#E5EAF2] p-2.5 text-[10px] font-mono text-[#0B1020]">
            Settlement Log
          </div>
        </div>
      )}

      {variant === "game" && (
        <div className="grid grid-cols-4 gap-2 my-auto pt-2">
          {["bg-[#3B82F6]", "bg-[#36D6E8]", "bg-[#0B1020]", "bg-slate-300"].map(
            (color, idx) => (
              <div
                key={idx}
                className={`h-12 rounded-lg ${color} opacity-90 border border-black/5`}
              />
            )
          )}
        </div>
      )}

      <div className="flex items-center justify-between text-[11px] text-[#526176]">
        <span className="font-medium text-[#0B1020] truncate">{title}</span>
        <span className="font-mono text-[10px]">Verified Build</span>
      </div>
    </div>
  );
}
