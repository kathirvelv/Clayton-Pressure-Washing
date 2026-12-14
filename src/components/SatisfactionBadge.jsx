import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

export function SatisfactionBadge({ variant = 'pill', className = '' }) {
  if (variant === 'seal') {
    return (
      <div
        className={`inline-flex items-center gap-3.5 rounded-2xl bg-gradient-to-br from-teal-50 via-white to-sky-50 border border-teal-200/90 px-4 py-3 shadow-sm ${className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-teal-600/25">
          <Award className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
              100% Satisfaction Guarantee
            </span>
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
          </div>
          <p className="text-xs text-slate-600 leading-snug mt-0.5">
            Walk-through approved before you pay. Free re-wash if any spot is missed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-teal-500/15 border border-teal-400/35 px-3 py-1 text-xs font-semibold text-teal-800 whitespace-nowrap ${className}`}
    >
      <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
      <span>100% Satisfaction Guarantee</span>
    </span>
  );
}
