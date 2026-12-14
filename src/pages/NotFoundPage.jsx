import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Clayton Pressure & Soft Washing',
  });

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-xl mx-auto px-4 text-center space-y-5">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-700">
          404 • Page Not Found
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Let&apos;s Get You Back to Clean Ground
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          The page you&apos;re looking for isn&apos;t available. Jump straight to our home page or
          calculate an instant square-footage quote.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#0A1628] text-white text-sm font-bold hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-sky-600 text-white text-sm font-bold hover:bg-sky-700 transition-colors"
          >
            <Calculator className="w-4 h-4" />
            <span>Instant Quote</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
