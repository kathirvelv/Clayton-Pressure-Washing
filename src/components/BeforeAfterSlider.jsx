import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal, Sparkles } from 'lucide-react';

export function BeforeAfterSlider({ item, initialPosition = 50 }) {
  const [position, setPosition] = useState(initialPosition);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-lg shadow-slate-900/5 overflow-hidden">
      {/* Interactive Comparison Frame */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Before and after comparison for ${item.title}`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] select-none touch-none cursor-ew-resize overflow-hidden bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {/* AFTER Layer (Full Background) */}
        <img
          src={item.afterImage}
          alt={`${item.title} — After Clayton Pressure & Soft Washing`}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* BEFORE Layer (Clipped cleanly without resizing image!) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${item.title} — Before exterior cleaning`}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Corner Labels */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 pointer-events-none">
          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold tracking-wide bg-slate-950/80 text-white backdrop-blur-sm border border-white/15 shadow-sm">
            {item.beforeLabel}
          </span>
        </div>
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide bg-teal-600/95 text-white backdrop-blur-sm border border-teal-300/30 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{item.afterLabel}</span>
          </span>
        </div>

        {/* Divider Line & Centered Drag Handle */}
        <div
          className="absolute inset-y-0 z-20 pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute inset-y-0 -translate-x-1/2 w-[3px] bg-white shadow-[0_0_12px_rgba(15,23,42,0.55)]" />
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-sky-700 shadow-lg ring-4 ring-sky-500/25 flex items-center justify-center">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        {/* Bottom Drag Hint */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-slate-950/75 text-slate-100 backdrop-blur-sm whitespace-nowrap">
            Drag or tap slider to compare
          </span>
        </div>
      </div>

      {/* Specs & Description Footer */}
      <div className="p-5 sm:p-6 bg-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-t border-slate-100">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200/80">
              {item.category}
            </span>
            <span className="text-xs font-medium text-slate-500">{item.location}</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            {item.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-1 gap-2 sm:gap-3 shrink-0 lg:text-right bg-slate-50 lg:bg-transparent p-3 lg:p-0 rounded-2xl border border-slate-100 lg:border-0">
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
              Area
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-800">{item.sqFt}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
              Method
            </div>
            <div className="text-xs sm:text-sm font-bold text-sky-700">{item.method}</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
              Turnaround
            </div>
            <div className="text-xs sm:text-sm font-bold text-teal-700">{item.turnaround}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
