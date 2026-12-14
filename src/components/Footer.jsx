import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/siteContent';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#0A1628] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Dedicated residential house soft washing, concrete surface cleaning, pool patio
              restoration, and commercial building soft washing across Clayton, NC and Johnston County.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-teal-500/15 border border-teal-400/30 px-3.5 py-2 text-xs font-semibold text-teal-300">
              <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{BUSINESS_INFO.guaranteeBadge} on Every Wash</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-sky-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-sky-400 transition-colors">
                  Residential Services
                </Link>
              </li>
              <li>
                <Link to="/commercial" className="hover:text-sky-400 transition-colors">
                  Commercial Soft Wash
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-sky-400 transition-colors">
                  Before &amp; After
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Fast Online Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/quote" className="hover:text-sky-400 transition-colors">
                  Square-Footage Quote Calculator
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-sky-400 transition-colors">
                  Online Appointment Scheduler
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-sky-400 transition-colors">
                  Vinyl, Concrete &amp; Pool Comparisons
                </Link>
              </li>
              <li>
                <Link to="/commercial" className="hover:text-sky-400 transition-colors">
                  Business &amp; HOA Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Service Area */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 font-semibold text-white hover:text-sky-400 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.serviceArea}</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {CURRENT_YEAR} {BUSINESS_INFO.brandTitle}. Serving {BUSINESS_INFO.city}.
          </p>
          <p className="text-slate-400">
            Low-Pressure Soft Wash • Commercial Exterior Cleaning • Instant Online Estimates
          </p>
        </div>
      </div>
    </footer>
  );
}
