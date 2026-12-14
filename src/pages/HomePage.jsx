import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  Droplets,
  Leaf,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { QuoteCalculator } from '../components/QuoteCalculator';
import { SatisfactionBadge } from '../components/SatisfactionBadge';
import {
  BEFORE_AFTER_ITEMS,
  BUSINESS_INFO,
  COMMERCIAL_CAPABILITIES,
  RESIDENTIAL_SERVICES,
  TESTIMONIALS,
} from '../data/siteContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useQuote } from '../hooks/useQuote';

export function HomePage() {
  useDocumentMeta({
    title: 'Clayton Pressure & Soft Washing | Instant House Wash Quote — Clayton, NC',
    description:
      'Clayton Pressure & Soft Washing in Clayton, NC. Get an instant square-footage house wash estimate, drag our before-and-after slider, and schedule online with our 100% Satisfaction Guarantee.',
  });

  const [activeSlideId, setActiveSlideId] = useState(BEFORE_AFTER_ITEMS[0].id);
  const activeSlide =
    BEFORE_AFTER_ITEMS.find((item) => item.id === activeSlideId) || BEFORE_AFTER_ITEMS[0];
  const { sqFt, breakdown } = useQuote();

  return (
    <div>
      {/* 1. HIGH-CONVERTING HERO SECTION */}
      <section className="relative bg-[#0A1628] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.22),transparent_52%),radial-gradient(circle_at_bottom_left,rgba(20,184,166,0.16),transparent_45%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Clayton, NC &amp; Johnston County</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 border border-teal-400/35 px-3.5 py-1.5 text-xs font-bold text-teal-300">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>100% Satisfaction Guarantee</span>
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
                Crisp Soft Washing &amp; Instant Quotes for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-300">
                  Clayton Homes &amp; Businesses
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Skip waiting days for a callback. Price your vinyl siding soft wash, concrete
                driveway, or pool patio in seconds by square footage, compare real before-and-after
                results, and lock in your arrival window online.
              </p>

              {/* Hero Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <a
                  href="#instant-calculator"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm sm:text-base shadow-lg shadow-sky-500/25 transition-all"
                >
                  <Calculator className="w-4 h-4 shrink-0" />
                  <span>Instant Sq Ft Calculator</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm sm:text-base transition-colors"
                >
                  <CalendarCheck className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>Schedule Online</span>
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-sky-300 shrink-0" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              {/* Quick Proof Metrics */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/10 max-w-xl">
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                    60 PSI
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Safe Vinyl Soft Wash</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-teal-300 tabular-nums">
                    100%
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Satisfaction Guarantee</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-sky-300 tabular-nums">
                    ${breakdown.finalPrice}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Est. ({sqFt.toLocaleString()} sq ft)
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900">
                <img
                  src="/images/hero-home.jpg"
                  alt="Freshly soft-washed suburban home exterior in Clayton, North Carolina"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 space-y-3">
                  <div className="rounded-2xl bg-white/95 backdrop-blur-md p-4 text-slate-900 shadow-lg flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700">
                        <ShieldCheck className="w-4 h-4 shrink-0" />
                        <span>100% Satisfaction Guarantee</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5 truncate">
                        Residential &amp; Commercial • Clayton, NC
                      </p>
                    </div>
                    <Link
                      to="/quote"
                      className="shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <span>Price Home</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST ADVANTAGE BAR */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Droplets,
                title: 'Low-Pressure Soft Washing',
                desc: 'Protects vinyl siding, trim & window seals',
              },
              {
                icon: Leaf,
                title: 'Plant & Pool-Safe Formula',
                desc: 'Biodegradable rinse safe for landscaping',
              },
              {
                icon: Building2,
                title: 'Commercial Soft Wash Ready',
                desc: 'Storefronts, HOAs, offices & patios',
              },
              {
                icon: ShieldCheck,
                title: '100% Satisfaction Guarantee',
                desc: 'Walkthrough approved before payment',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 leading-tight">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE BEFORE-AND-AFTER SLIDER SHOWCASE */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive Surface Comparisons</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                See the Difference Across Every Exterior Surface
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Drag the slider left and right to inspect how our soft washing and rotary surface
                cleaning restore vinyl siding, concrete driveways, and pool patios in Clayton.
              </p>
            </div>

            {/* Category Switcher Tabs */}
            <div className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm self-start">
              {BEFORE_AFTER_ITEMS.map((item) => {
                const active = item.id === activeSlideId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlideId(item.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0A1628] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {item.category}
                  </button>
                );
              })}
            </div>
          </div>

          <BeforeAfterSlider key={activeSlide.id} item={activeSlide} />

          <div className="flex justify-center">
            <Link
              to="/results"
              className="inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:text-sky-800 transition-colors"
            >
              <span>View all 3 interactive comparisons side-by-side</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. INSTANT HOUSE WASHING ESTIMATE CALCULATOR */}
      <section id="instant-calculator" className="py-14 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
                <Calculator className="w-3.5 h-3.5" />
                <span>Transparent Square-Footage Pricing</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Instant House Washing Estimate Calculator
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                No vague callback waits. Adjust your square footage, stories, and driveway or pool
                patio add-ons below to see your live price in real time.
              </p>
            </div>
            <SatisfactionBadge variant="pill" />
          </div>

          <QuoteCalculator />
        </div>
      </section>

      {/* 5. RESIDENTIAL SERVICES GRID */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Residential Exterior Care
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Tailored Cleaning for Every Clayton Property
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:text-sky-800 whitespace-nowrap"
            >
              <span>Explore full service details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESIDENTIAL_SERVICES.map((service) => (
              <article
                key={service.id}
                className="h-full flex flex-col rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-slate-900 shadow-sm">
                    {service.tag}
                  </span>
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
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6 flex items-center gap-2.5">
                    <Link
                      to="/quote"
                      className="flex-1 inline-flex items-center justify-center h-10 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold transition-colors"
                    >
                      Calculate Price
                    </Link>
                    <Link
                      to="/book"
                      className="inline-flex items-center justify-center h-10 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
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

      {/* 6. COMMERCIAL BUILDING SOFT WASHING CAPABILITIES */}
      <section className="py-14 sm:py-20 bg-[#0A1628] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src="/images/commercial-building.jpg"
                  alt="Commercial retail and office building exterior soft washed in Clayton, NC"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-300">
                    Commercial Ready
                  </div>
                  <div className="text-sm text-slate-200 mt-0.5">
                    Off-hours crews • Multi-building HOA &amp; storefront schedules
                  </div>
                </div>
                <Link
                  to="/commercial"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <span>Commercial Info</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Commercial Building Soft Washing</span>
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Keep Your Clayton Business Looking Spotless Year-Round
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  From Main Street retail storefronts to medical offices, HOAs, and restaurant
                  patios, our low-pressure commercial soft washing removes algae and grime without
                  disrupting customers or damaging stucco, brick, or signage.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMMERCIAL_CAPABILITIES.map((cap) => (
                  <div
                    key={cap.id}
                    className="h-full flex flex-col p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-sky-400/40 transition-colors"
                  >
                    <h3 className="font-display text-base font-bold text-white">{cap.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1.5">
                      {cap.desc}
                    </p>
                    <div className="mt-auto pt-3">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-teal-500/15 text-teal-300 border border-teal-400/25">
                        {cap.metrics}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS & APPOINTMENT SCHEDULER CTA */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Local Clayton Feedback
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Built for Homeowners &amp; Business Owners Who Value Their Time
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="h-full flex flex-col p-6 rounded-3xl bg-slate-50 border border-slate-200/80"
                >
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed mt-4 flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-200/70">
                    <div className="text-sm font-bold text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.neighborhood}</div>
                    <div className="text-[11px] font-semibold text-sky-700 mt-1">{t.service}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Conversion Card */}
          <div className="rounded-3xl bg-gradient-to-br from-sky-600 via-sky-700 to-[#0A1628] text-white p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-xs font-bold text-teal-200">
                <ShieldCheck className="w-4 h-4" />
                <span>{BUSINESS_INFO.guaranteeBadge}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
                Ready to Schedule Your Exterior Wash in Clayton?
              </h2>
              <p className="text-sm sm:text-base text-sky-100 leading-relaxed">
                Pick a convenient arrival window on our online appointment scheduler or call{' '}
                <span className="font-bold text-white">{BUSINESS_INFO.phoneDisplay}</span> for
                same-day guidance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm transition-colors whitespace-nowrap"
              >
                <CalendarCheck className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Open Appointment Scheduler</span>
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
