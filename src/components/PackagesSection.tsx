import { Check, ArrowRight } from 'lucide-react';
import type { Currency, PackageTier, ServicePackage } from '../lib/types.ts';

interface PackagesSectionProps {
  packages: ServicePackage[];
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onSelectPackage: (tier: PackageTier) => void;
  standalone?: boolean;
}

export function PackagesSection({
  packages,
  currency,
  onCurrencyChange,
  onSelectPackage,
  standalone = false,
}: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className={standalone ? 'pt-28 pb-20 sm:pt-32 sm:pb-24' : 'py-20 sm:py-24'}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
              Website packages
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#07152e] tracking-tight">
              Four clear levels for every stage of growth.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Start with the structure your business needs today. Every engagement is
              scoped around your pages, supplied content, and required integrations.
            </p>
          </div>

          {/* Functional currency segmented control */}
          <div
            role="group"
            aria-label="Select pricing currency"
            className="inline-flex items-center p-1 rounded-lg bg-slate-200/75 border border-slate-300/60 self-start lg:self-auto shrink-0"
          >
            {(['USD', 'QAR'] as Currency[]).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onCurrencyChange(code)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-md text-xs font-semibold font-mono transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#07152e] text-white shadow-xs'
                      : 'text-slate-700 hover:text-[#07152e]'
                  }`}
                >
                  {code === 'USD' ? 'USD ($)' : 'QAR (ر.ق)'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {packages.map((pkg) => {
            const featured = Boolean(pkg.featured);
            return (
              <article
                key={pkg.id}
                className={`flex flex-col rounded-2xl p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-1 ${
                  featured
                    ? 'bg-[#07152e] text-white border border-[#0046ad]'
                    : 'bg-white text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <p
                  className={`text-xs font-medium mb-2 ${
                    featured ? 'text-[#ff9c1a]' : 'text-[#0046ad]'
                  }`}
                >
                  {pkg.kicker}
                </p>

                <h3 className="font-display font-bold text-xl tracking-tight mb-4">
                  {pkg.tier}
                </h3>

                <div className="mb-2">
                  <div className="flex items-baseline gap-x-2 gap-y-0.5 flex-wrap">
                    {currency === 'USD' && pkg.usdPricePrefix && (
                      <span
                        className={`text-xs font-medium whitespace-nowrap ${
                          featured ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {pkg.usdPricePrefix}
                      </span>
                    )}
                    <span
                      className={`font-display font-extrabold text-3xl tracking-tight tabular-nums ${
                        featured ? 'text-white' : 'text-[#07152e]'
                      }`}
                    >
                      {currency === 'USD' ? pkg.usdPrice : pkg.qarPrice}
                    </span>
                    <span
                      className={`text-xs ${
                        featured ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      / {pkg.billingLabel}
                    </span>
                  </div>

                  {currency === 'USD' ? (
                    pkg.usdReference || pkg.usdSavingsLabel ? (
                      <p
                        className={`mt-1.5 text-xs tabular-nums ${
                          featured ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {pkg.usdReference && (
                          <span className="line-through mr-2">{pkg.usdReference}</span>
                        )}
                        {pkg.usdSavingsLabel && <span>{pkg.usdSavingsLabel}</span>}
                      </p>
                    ) : null
                  ) : (
                    <p
                      className={`mt-1.5 text-xs ${
                        featured ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {pkg.qarNote}
                    </p>
                  )}
                </div>

                <p
                  className={`text-sm leading-relaxed mt-3 pb-5 border-b ${
                    featured
                      ? 'text-slate-300 border-white/15'
                      : 'text-slate-600 border-slate-200'
                  }`}
                >
                  {pkg.summary}
                </p>

                <ul className="space-y-3 mt-5 mb-8 text-sm flex-1">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          featured ? 'text-[#ff9c1a]' : 'text-[#0046ad]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={featured ? 'text-slate-200' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.tier)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap mt-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f46a00] ${
                    featured
                      ? 'bg-[#f46a00] hover:bg-[#dc5e00] text-white'
                      : 'bg-slate-900 hover:bg-[#0046ad] text-white'
                  }`}
                >
                  {pkg.ctaLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-slate-500 leading-relaxed max-w-4xl">
          Prices shown are indicative starting estimates. USD &ldquo;Ref.&rdquo; figures
          are comparison reference amounts, not claims of previous sale prices; publish
          introductory discounts only if they reflect your genuine standard rates. Final
          proposals depend on page count, supplied content, integrations, and timeline.
          Domain registration, hosting, paid third-party services, taxes, and ongoing
          maintenance are quoted separately.
        </p>
      </div>
    </section>
  );
}
