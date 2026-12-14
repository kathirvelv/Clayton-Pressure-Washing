import { CalendarCheck, CheckCircle2, Clock, Phone, ShieldCheck } from 'lucide-react';
import { BookingWidget } from '../components/BookingWidget';
import { SatisfactionBadge } from '../components/SatisfactionBadge';
import { BUSINESS_INFO } from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function BookPage() {
  useDocumentMeta({
    title: 'Online Appointment Scheduler | Clayton Pressure & Soft Washing',
    description:
      'Reserve your residential or commercial soft washing time slot online in Clayton, NC. Mon–Sat arrival windows with our 100% Satisfaction Guarantee.',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#0A1628] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>24/7 Online Scheduling</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Book Your Exterior Cleaning Window
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Pick a Clayton service date and arrival window below. No credit card required upfront—pay
              only after your walkthrough is approved.
            </p>
          </div>
          <SatisfactionBadge variant="seal" className="shrink-0 !bg-white/95" />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <BookingWidget />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 space-y-4 shadow-sm">
              <h2 className="font-display text-lg font-bold text-slate-900">
                What Happens Next?
              </h2>
              <ul className="space-y-3.5 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                  <span>
                    <strong className="text-slate-900">Same-Day Confirmation:</strong> We verify
                    your Clayton address and confirm your exact arrival window by text or call.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                  <span>
                    <strong className="text-slate-900">Simple Prep Checklist:</strong> Close windows
                    and clear patio cushions; we handle plant pre-soaking and exterior spigot hookup.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                  <span>
                    <strong className="text-slate-900">100% Satisfaction Approval:</strong> Inspect
                    the finished siding, driveway, or pool patio before you pay a dime.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-[#0A1628] text-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Clock className="w-4 h-4" />
                <span>Need Urgent or Same-Day Help?</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Preparing for an HOA deadline, real estate listing photos, or a weekend pool party?
                Call our local line directly.
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-sm font-bold transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
