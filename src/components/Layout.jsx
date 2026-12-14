import { Link, Outlet } from 'react-router-dom';
import { Calculator, Phone } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BUSINESS_INFO } from '../data/siteContent';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {/* Sticky Mobile Conversion Bar (mobile only) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-slate-100 text-slate-900 text-sm font-semibold active:bg-slate-200 tabular-nums"
          >
            <Phone className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Call Now</span>
          </a>
          <Link
            to="/quote"
            className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-sky-600 text-white text-sm font-semibold shadow-sm active:bg-sky-700"
          >
            <Calculator className="w-4 h-4 shrink-0" />
            <span>Instant Quote</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
