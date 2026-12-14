import { Link } from 'react-router-dom';
import { Calculator, CalendarCheck, Sparkles } from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SatisfactionBadge } from '../components/SatisfactionBadge';
import { BEFORE_AFTER_ITEMS } from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ResultsPage() {
  useDocumentMeta({
    title: 'Before & After Interactive Gallery | Clayton Pressure & Soft Washing',
    description:
      'Drag our interactive before-and-after sliders for vinyl siding, concrete driveways, and pool patios cleaned in Clayton, NC.',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#0A1628] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Before &amp; After Gallery</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Vinyl Siding, Concrete Driveways &amp; Pool Patios
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Drag any handle below to compare pre-wash Carolina algae, mildew, and red clay stains
              against our freshly soft-washed and surface-cleaned results.
            </p>
          </div>
          <SatisfactionBadge variant="seal" className="shrink-0 !bg-white/95" />
        </div>
      </section>

      {/* All 3 Interactive Sliders */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <BeforeAfterSlider
              key={item.id}
              item={item}
              initialPosition={idx === 1 ? 45 : idx === 2 ? 55 : 50}
            />
          ))}

          {/* Bottom Action Bar */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Ready for results like these on your Clayton property?
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Calculate your square-footage quote in 20 seconds or reserve your wash window.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-colors"
              >
                <Calculator className="w-4 h-4" />
                <span>Instant Quote</span>
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Online</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
