import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { servicePackages } from "@/data/packages";
import { availabilityLabels } from "@/data/agencyCatalogue";
import { Button } from "@/components/ui/Button";

export function PackagesSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {servicePackages.map((pkg) => {
        const badge = availabilityLabels[pkg.availability];
        return (
          <article
            key={pkg.id}
            className="rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-8 flex flex-col justify-between shadow-[0_1px_2px_rgba(11,16,32,0.03)]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.badgeClass}`}
                >
                  {badge.label}
                </span>
                <span className="font-mono text-[11px] font-medium text-[#526176]">
                  {pkg.billingType}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold text-[#0B1020]">{pkg.name}</h2>
              <p className="text-sm text-[#526176] mt-2 leading-relaxed">
                <strong className="text-[#0B1020]">Ideal for:</strong> {pkg.idealCustomer}
              </p>

              <div className="mt-5 pt-5 border-t border-[#E5EAF2] space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1020] mb-2">
                    Included Scope
                  </p>
                  <ul className="space-y-1.5">
                    {pkg.includedServices.map((item) => (
                      <li key={item} className="text-sm text-[#526176] flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E5EAF2]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1020] mb-1.5">
                      Optional Add-Ons
                    </p>
                    <ul className="space-y-1">
                      {pkg.optionalAddOns.map((addon) => (
                        <li key={addon} className="text-xs text-[#526176]">
                          + {addon}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B1020] mb-1.5">
                      Delivery Factors &amp; Exclusions
                    </p>
                    <ul className="space-y-1">
                      {pkg.deliveryFactors.slice(0, 2).map((factor) => (
                        <li key={factor} className="text-xs text-[#526176]">
                          • {factor}
                        </li>
                      ))}
                      {pkg.exclusions.slice(0, 1).map((excl) => (
                        <li key={excl} className="text-xs text-[#526176]">
                          × Excludes: {excl}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5EAF2] flex items-center justify-between gap-4">
              <span className="text-xs font-mono font-semibold text-[#0B1020]">
                Pricing: Custom Quotation
              </span>
              <Button href={pkg.ctaHref} variant="primary" size="sm">
                {pkg.ctaLabel}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
