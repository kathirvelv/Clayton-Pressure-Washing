import { Link } from 'react-router-dom';
import {
  Calculator,
  CalendarCheck,
  Check,
  Home,
  Phone,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  HOME_STORIES,
  QUOTE_ADDONS,
  SIDING_TYPES,
  SOIL_LEVELS,
} from '../data/siteContent';
import { useQuote } from '../hooks/useQuote';
import { SatisfactionBadge } from './SatisfactionBadge';

const SQFT_PRESETS = [
  { label: '1,500 sq ft', value: 1500 },
  { label: '2,200 sq ft', value: 2200 },
  { label: '3,000 sq ft', value: 3000 },
  { label: '4,000 sq ft', value: 4000 },
];

export function QuoteCalculator({ compact = false }) {
  const {
    sqFt,
    storyId,
    sidingId,
    soilId,
    selectedAddons,
    breakdown,
    setSqFt,
    setStoryId,
    setSidingId,
    setSoilId,
    toggleAddon,
    resetQuote,
  } = useQuote();

  return (
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                <Calculator className="w-3.5 h-3.5" />
                <span>Instant House Washing Estimate</span>
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Calculate by Square Footage
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Slide to match your Clayton home&apos;s heated square footage for instant transparent pricing.
              </p>
            </div>
            <button
              type="button"
              onClick={resetQuote}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* 1. Square Footage Slider + Direct Input */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label
                htmlFor="sqft-range"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-900"
              >
                <Home className="w-4 h-4 text-sky-600" />
                <span>Home Square Footage</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={800}
                  max={6000}
                  step={50}
                  value={sqFt}
                  onChange={(e) => setSqFt(e.target.value)}
                  aria-label="Square footage numeric input"
                  className="w-24 h-9 px-2.5 rounded-lg border border-slate-300 bg-white text-right text-sm font-bold text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <span className="text-xs font-semibold text-slate-500">sq ft</span>
              </div>
            </div>

            <input
              id="sqft-range"
              type="range"
              min={800}
              max={6000}
              step={50}
              value={sqFt}
              onChange={(e) => setSqFt(e.target.value)}
              className="w-full hydro-slider"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>800 sq ft</span>
              <div className="flex flex-wrap gap-1.5">
                {SQFT_PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setSqFt(preset.value)}
                    className={`px-2.5 py-1 rounded-md font-semibold transition-colors tabular-nums ${
                      sqFt === preset.value
                        ? 'bg-sky-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300 hover:text-sky-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <span>6,000 sq ft</span>
            </div>
          </div>

          {/* 2. Home Stories */}
          <div className="space-y-2.5">
            <div className="text-sm font-bold text-slate-900">Home Height / Stories</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {HOME_STORIES.map((story) => {
                const active = story.id === storyId;
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => setStoryId(story.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      active
                        ? 'border-sky-600 bg-sky-50/80 ring-1 ring-sky-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="text-sm font-bold text-slate-900">{story.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{story.note}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Exterior Material & Buildup */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="siding-select" className="block text-sm font-bold text-slate-900">
                Primary Exterior Siding
              </label>
              <select
                id="siding-select"
                value={sidingId}
                onChange={(e) => setSidingId(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {SIDING_TYPES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label} — {s.method}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="soil-select" className="block text-sm font-bold text-slate-900">
                Algae / Mildew Condition
              </label>
              <select
                id="soil-select"
                value={soilId}
                onChange={(e) => setSoilId(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {SOIL_LEVELS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label} ({l.badge})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 4. Add-On Surfaces (Concrete Driveways, Pool Patios, etc.) */}
          {!compact && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900">
                  Bundle Concrete, Pool Patio &amp; Exterior Add-Ons
                </span>
                <span className="text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full">
                  Save up to 12%
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {QUOTE_ADDONS.map((addon) => {
                  const selected = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                        selected
                          ? 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-600'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                          selected
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-slate-900 leading-snug">
                            {addon.name}
                          </span>
                          <span className="text-xs font-extrabold text-sky-700 tabular-nums shrink-0">
                            +${addon.price}
                          </span>
                        </span>
                        <span className="block text-xs text-slate-500 mt-1 leading-relaxed">
                          {addon.desc}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Live Estimate Summary Panel */}
        <div className="lg:col-span-5 bg-[#0A1628] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Estimate Summary</span>
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-300 border border-teal-400/30">
                Instant Online Price
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="text-xs font-medium text-slate-300">
                Estimated Package Total ({sqFt.toLocaleString()} sq ft)
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white tabular-nums">
                  ${breakdown.finalPrice}
                </span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">
                  (Range ${breakdown.lowRange} – ${breakdown.highRange})
                </span>
              </div>
              {breakdown.bundleSavings > 0 && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 pt-1">
                  <span>Multi-surface bundle savings applied: -${breakdown.bundleSavings}</span>
                </div>
              )}
            </div>

            {/* Line Item Breakdown */}
            <div className="space-y-2.5 text-sm border-t border-white/10 pt-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-300">
                  Soft Wash House ({breakdown.story.label}, {breakdown.siding.label})
                </span>
                <span className="font-bold text-white tabular-nums">
                  ${breakdown.houseWashPrice}
                </span>
              </div>
              {breakdown.activeAddons.map((addon) => (
                <div key={addon.id} className="flex items-center justify-between gap-3">
                  <span className="text-slate-300">{addon.name}</span>
                  <span className="font-bold text-white tabular-nums">+${addon.price}</span>
                </div>
              ))}
              {breakdown.bundleSavings > 0 && (
                <div className="flex items-center justify-between gap-3 text-teal-300">
                  <span>Bundle Discount</span>
                  <span className="font-bold tabular-nums">-${breakdown.bundleSavings}</span>
                </div>
              )}
            </div>

            <SatisfactionBadge
              variant="seal"
              className="!bg-white/95 !border-teal-300/60"
            />
          </div>

          <div className="space-y-3 pt-2">
            <Link
              to="/book"
              className="w-full inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm shadow-lg shadow-sky-500/25 transition-all"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span>Lock This Estimate &amp; Pick a Time</span>
            </Link>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-slate-100 font-semibold text-sm border border-white/10 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Prefer to Call? {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
