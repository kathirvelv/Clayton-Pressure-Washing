import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Droplets,
  ShieldCheck,
} from 'lucide-react';
import { SatisfactionBadge } from '../components/SatisfactionBadge';
import {
  COMMERCIAL_CAPABILITIES,
  PROCESS_FAQS,
  RESIDENTIAL_SERVICES,
} from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ServicesPage() {
  useDocumentMeta({
    title: 'Residential & Commercial Soft Washing Services | Clayton, NC',
    description:
      'Explore soft wash house washing, concrete driveway rotary cleaning, pool patio restoration, and commercial building soft washing in Clayton, NC.',
  });

  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0A1628] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
              <Droplets className="w-3.5 h-3.5" />
              <span>Clayton Exterior Services</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Soft Wash Protection for Homes &amp; Businesses
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every exterior surface in Johnston County requires the right pressure and chemistry.
              We match gentle 60 PSI soft washing for siding and roofs with commercial rotary surface
              cleaners for driveways and pool decks.
            </p>
          </div>
          <SatisfactionBadge
            variant="seal"
            className="shrink-0 !bg-white/95"
          />
        </div>
      </section>

      {/* Residential Grid */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Residential Cleaning Packages
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Pair services in our instant calculator to unlock automatic multi-surface savings.
              </p>
            </div>
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-colors self-start"
            >
              <Calculator className="w-4 h-4" />
              <span>Open Instant Quote Calculator</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESIDENTIAL_SERVICES.map((service) => (
              <article
                key={service.id}
                className="h-full flex flex-col rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-extrabold bg-[#0A1628]/90 text-sky-300 tabular-nums">
                    {service.priceRange}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6 flex items-center gap-2.5">
                    <Link
                      to="/quote"
                      className="flex-1 inline-flex items-center justify-center h-10 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-colors"
                    >
                      Estimate by Sq Ft
                    </Link>
                    <Link
                      to="/book"
                      className="inline-flex items-center justify-center h-10 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Capabilities Strip */}
      <section className="py-14 sm:py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Local Business Maintenance
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Commercial Building Soft Washing Capabilities
              </h2>
            </div>
            <Link
              to="/commercial"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-800"
            >
              <span>View Commercial Capabilities Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMMERCIAL_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="h-full flex flex-col p-5 rounded-2xl bg-slate-50 border border-slate-200/80"
              >
                <h3 className="font-display text-base font-bold text-slate-900">{cap.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  {cap.desc}
                </p>
                <div className="mt-auto pt-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
                    {cap.metrics}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Service &amp; Guarantee FAQs</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {PROCESS_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-slate-900">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-sm transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Schedule Your Clayton Service Window</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
