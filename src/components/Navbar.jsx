import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Calculator,
  CalendarCheck,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/siteContent';
import { useQuote } from '../hooks/useQuote';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/commercial', label: 'Commercial' },
  { to: '/results', label: 'Before & After' },
  { to: '/quote', label: 'Calculator' },
];

export function Navbar() {
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { breakdown } = useQuote();
  const mobileOpen = openPath === pathname;

  const toggleMobileMenu = () => {
    setOpenPath((prev) => (prev === pathname ? null : pathname));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/90'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/70'
      }`}
    >
      {/* Top Local Trust Micro-Bar */}
      <div className="hidden md:block bg-[#0A1628] text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>Serving {BUSINESS_INFO.serviceArea}</span>
          </div>

          <div className="flex items-center gap-4 whitespace-nowrap">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors font-semibold tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{BUSINESS_INFO.guaranteeBadge}</span>
            </span>
            <span className="text-slate-600" aria-hidden="true">|</span>
            <Link
              to="/quote"
              className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white transition-colors font-semibold tabular-nums"
            >
              <Calculator className="w-3.5 h-3.5 shrink-0" />
              <span>Current Est: ${breakdown.finalPrice}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Single-Row Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-3">
        <Link
          to="/"
          className="shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          aria-label="Clayton Pressure & Soft Washing Home"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop Nav Links — strictly single-line, balanced alignment */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center h-10 px-2.5 xl:px-3.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-sky-50 text-sky-700 font-semibold ring-1 ring-sky-200/80'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex items-center gap-1.5 h-10 px-3 xl:px-3.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 transition-colors whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4 text-sky-600 shrink-0" />
            <span className="xl:hidden">Call</span>
            <span className="hidden xl:inline">{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 h-10 px-3.5 xl:px-4 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 shadow-sm shadow-sky-600/20 transition-all whitespace-nowrap"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>Book Online</span>
          </Link>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 whitespace-nowrap tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <Link
            to="/quote"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 whitespace-nowrap"
          >
            <Calculator className="w-3.5 h-3.5 shrink-0" />
            <span>Instant Quote</span>
          </Link>
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpenPath(null)}
                className={({ isActive }) =>
                  `flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-sky-50 text-sky-700 font-semibold ring-1 ring-sky-200'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}

            <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link
                to="/quote"
                onClick={() => setOpenPath(null)}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors tabular-nums"
              >
                <Calculator className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Instant Quote (${breakdown.finalPrice})</span>
              </Link>
              <Link
                to="/book"
                onClick={() => setOpenPath(null)}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 transition-colors"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>Book Appointment</span>
              </Link>
            </div>

            <div className="pt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-sky-600"
              >
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span className="inline-flex items-center gap-1 text-teal-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                <span>{BUSINESS_INFO.guaranteeBadge}</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
