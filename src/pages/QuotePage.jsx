import { Calculator, CheckCircle2, ShieldCheck } from 'lucide-react';
import { QuoteCalculator } from '../components/QuoteCalculator';
import { SatisfactionBadge } from '../components/SatisfactionBadge';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function QuotePage() {
  useDocumentMeta({
    title: 'Instant House Washing Estimate Calculator | Clayton Pressure & Soft Washing',
    description:
      'Get an instant house washing estimate based on square footage for your Clayton, NC home. Add concrete driveways or pool patios and lock in your price.',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#0A1628] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
              <Calculator className="w-3.5 h-3.5" />
              <span>Instant Square-Footage Estimator</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Instant House Washing Estimate Calculator
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Dial in your home&apos;s square footage, story height, siding material, and optional
              driveway or pool patio add-ons for transparent pricing on any phone or desktop.
            </p>
          </div>
          <SatisfactionBadge variant="seal" className="shrink-0 !bg-white/95" />
        </div>
      </section>

      {/* Calculator Body */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <QuoteCalculator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: CheckCircle2,
                title: 'Zero Hidden Fees',
                desc: 'Plant pre-soak, gutter/soffit rinse, and biodegradable soft wash solution are all built into your square-footage estimate.',
              },
              {
                icon: CheckCircle2,
                title: 'Multi-Surface Bundle Savings',
                desc: 'Pair your house wash with a concrete driveway or pool patio to automatically save 6% to 12% on the same visit.',
              },
              {
                icon: ShieldCheck,
                title: '100% Satisfaction Guarantee',
                desc: 'We confirm every detail upfront and only collect payment after your final exterior walkthrough.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-3"
              >
                <item.icon className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">{item.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
