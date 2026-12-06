import { Layers, Cpu, Workflow, Code2, ShieldCheck, BarChart3 } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { TechBadge } from "@/components/ui/TechBadge";

const iconMap = {
  layers: Layers,
  cpu: Cpu,
  workflow: Workflow,
  code: Code2,
  shield: ShieldCheck,
  barChart: BarChart3,
};

export function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = iconMap[service.iconName];

  return (
    <article className="group h-full rounded-xl border border-[#E5EAF2] bg-white p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ease-out hover:border-[#CBD5E1] hover:shadow-[0_10px_30px_-10px_rgba(11,16,32,0.08)]">
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="w-11 h-11 rounded-lg bg-[#F5F8FC] border border-[#E5EAF2] flex items-center justify-center text-[#3B82F6] group-hover:bg-[#0B1020] group-hover:text-white group-hover:border-[#0B1020] transition-colors duration-200">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2">
            <TechBadge
              label={service.availabilityLabel}
              variant={service.availability === "available" ? "blue" : "neutral"}
            />
            <span className="text-xs font-mono text-[#526176]">{service.code}</span>
          </div>
        </div>

        <h3 className="font-display text-xl font-bold text-[#0B1020] tracking-[-0.015em]">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm text-[#526176] leading-relaxed">
          {service.summary}
        </p>
      </div>

      <ul className="mt-6 pt-5 border-t border-[#E5EAF2] space-y-2">
        {service.capabilities.slice(0, 4).map((cap) => (
          <li
            key={cap}
            className="flex items-center gap-2 text-xs text-[#0B1020] font-medium"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#36D6E8] shrink-0" aria-hidden="true" />
            <span>{cap}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
