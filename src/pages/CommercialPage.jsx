import {
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BookingWidget } from '../components/BookingWidget';
import { SatisfactionBadge } from '../components/SatisfactionBadge';
import { BUSINESS_INFO, COMMERCIAL_CAPABILITIES } from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function CommercialPage() {
  useDocumentMeta({
    title: 'Commercial Building Soft Washing | Clayton, NC Local Businesses',
    description:
      'Commercial building soft washing, retail storefront cleaning, HOA maintenance, and sidewalk degreasing for Clayton, NC businesses. Off-hours crews and 100% Satisfaction Guarantee.',
  });

  return (
    <div>
      {/* Commercial Hero */}
      <section className="bg-[#0A1628] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
              <Building2 className="w-3.5 h-3.5" />
              <span>Clayton Commercial Exterior Division</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Commercial Building Soft Washing for Local Clayton Businesses
            </h1>
            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Protect EIFS stucco, painted metal, brick facades, awnings, and high-traffic entry
              sidewalks with low-pressure commercial soft washing scheduled around your operating
              hours.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#commercial-scheduler"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm transition-colors"
              >
                <span>Request Commercial Walkthrough</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-sky-300" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src="/images/commercial-building.jpg"
                alt="Clean commercial retail and office facade in Clayton, NC"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
                Properties &amp; Surfaces We Maintain
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                One-time exterior restorations or recurring quarterly/semi-annual maintenance plans
                for Downtown Clayton, Hwy 70, and Johnston County commercial corridors.
              </p>
            </div>
            <SatisfactionBadge variant="pill" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMMERCIAL_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="h-full flex flex-col p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-slate-900">{cap.title}</h3>
                  <span className="shrink-0 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
                    {cap.metrics}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">{cap.desc}</p>
                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Zero high-pressure damage to EIFS, mortar, or signage</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Plant, pedestrian &amp; storm-drain conscious washdown</span>
                  </li>
                </ul>
              </div>
            ))}
          </div>

          {/* Commercial Standards Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Clock,
                title: 'Off-Hours & Weekend Crews',
                desc: 'We clean before opening or after closing so your parking lot and walkways stay clear for customers.',
              },
              {
                icon: FileCheck2,
                title: 'Commercial Documentation',
                desc: 'Clear itemized estimates, digital invoicing, and certificate of insurance documentation ready for property managers.',
              },
              {
                icon: ShieldCheck,
                title: '100% Satisfaction Guarantee',
                desc: 'Backed by a final walkthrough sign-off with your site manager on every commercial project.',
              },
            ].map((std) => (
              <div
                key={std.title}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <std.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">{std.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{std.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Scheduler */}
      <section id="commercial-scheduler" className="py-14 sm:py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Schedule a Commercial Walk-Through or Wash
            </h2>
            <p className="text-sm text-slate-600">
              Select a date and arrival window for an on-site commercial soft wash quote or service.
            </p>
          </div>
          <BookingWidget defaultPropertyType="commercial" />
        </div>
      </section>
    </div>
  );
}
