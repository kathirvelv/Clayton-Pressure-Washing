export function BrandLogo({ variant = 'dark', compact = false }) {
  const isLightText = variant === 'light';

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 shrink-0 select-none">
      {/* Custom Architectural Soft-Wash Crest Emblem */}
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
          isLightText
            ? 'bg-sky-500/15 ring-1 ring-sky-400/35'
            : 'bg-[#0A1628] ring-1 ring-slate-900/10'
        }`}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-7 h-7"
          fill="none"
          aria-hidden="true"
        >
          {/* Clean Roofline */}
          <path
            d="M13 30L32 14L51 30"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 25V18.5H24"
            stroke="#38BDF8"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dual Hydro-Clean Wave Arcs */}
          <path
            d="M14 40C19.5 36 25 36 30.5 40C36 44 41.5 44 47 40C48.5 38.8 50 38.2 51 38"
            stroke="#38BDF8"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M14 49C19.5 45 25 45 30.5 49C36 53 41.5 53 47 49C48.5 47.8 50 47.2 51 47"
            stroke="#14B8A6"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          {/* Sparkle Droplet */}
          <circle cx="50" cy="17" r="3.2" fill="#14B8A6" />
        </svg>
      </div>

      {/* Crisp Brand Wordmark */}
      {!compact && (
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span
              className={`font-display text-lg sm:text-[19px] font-extrabold tracking-tight ${
                isLightText ? 'text-white' : 'text-[#0A1628]'
              }`}
            >
              CLAYTON
            </span>
            <span
              className={`text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ${
                isLightText
                  ? 'bg-teal-400/20 text-teal-300'
                  : 'bg-sky-50 text-sky-700 border border-sky-200/80'
              }`}
            >
              NC
            </span>
          </div>
          <span
            className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase mt-1 whitespace-nowrap ${
              isLightText ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Pressure &amp; Soft Washing
          </span>
        </div>
      )}
    </div>
  );
}
