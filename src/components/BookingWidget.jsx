import { useMemo, useState } from 'react';
import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICE_TIME_SLOTS } from '../data/siteContent';
import { useQuote } from '../hooks/useQuote';

function buildAvailableDays(count = 10) {
  const days = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    // Clayton crews run Mon–Sat (skip Sunday = 0)
    if (cursor.getDay() !== 0) {
      const iso = cursor.toISOString().slice(0, 10);
      const weekday = cursor.toLocaleDateString('en-US', { weekday: 'short' });
      const monthDay = cursor.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      days.push({ iso, weekday, monthDay });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function BookingWidget({ defaultPropertyType = 'residential' }) {
  const { sqFt, breakdown } = useQuote();
  const availableDays = useMemo(() => buildAvailableDays(10), []);

  const [propertyType, setPropertyType] = useState(defaultPropertyType);
  const [selectedDay, setSelectedDay] = useState(availableDays[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState(SERVICE_TIME_SLOTS[0].id);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
  });
  const [submittedRef, setSubmittedRef] = useState('');

  const activeDayObj = availableDays.find((d) => d.iso === selectedDay) || availableDays[0];
  const activeSlotObj =
    SERVICE_TIME_SLOTS.find((s) => s.id === selectedSlot) || SERVICE_TIME_SLOTS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`CLY-${randomCode}`);
  };

  if (submittedRef) {
    return (
      <div className="rounded-3xl bg-white border border-teal-200 shadow-xl p-6 sm:p-10 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 border border-teal-200 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <div className="space-y-2 max-w-lg mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200 tabular-nums">
            Booking Reference #{submittedRef}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Appointment Slot Reserved!
          </h3>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Thank you, <span className="font-semibold text-slate-900">{formData.fullName}</span>.
            We&apos;ve logged your {propertyType} exterior cleaning request for{' '}
            <span className="font-semibold text-slate-900">
              {activeDayObj.weekday}, {activeDayObj.monthDay}
            </span>{' '}
            ({activeSlotObj.time}).
          </p>
        </div>

        <div className="max-w-md mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-4 text-left space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Property Address:</span>
            <span className="font-semibold text-slate-900 text-right">{formData.address}</span>
          </div>
          {propertyType === 'residential' && (
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Instant Estimate Carried:</span>
              <span className="font-bold text-sky-700 tabular-nums">
                ${breakdown.finalPrice} ({sqFt.toLocaleString()} sq ft)
              </span>
            </div>
          )}
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Guarantee:</span>
            <span className="font-semibold text-teal-700">{BUSINESS_INFO.guaranteeBadge}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" />
            <span>Questions? Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef('')}
            className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
          >
            Schedule Another Property
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden"
    >
      <div className="p-6 sm:p-8 space-y-7">
        {/* Header + Property Type Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Online Appointment Scheduler</span>
            </span>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Reserve Your Clayton Service Window
            </h3>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
            <button
              type="button"
              onClick={() => setPropertyType('residential')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                propertyType === 'residential'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Home className="w-3.5 h-3.5 text-sky-600" />
              <span>Residential</span>
            </button>
            <button
              type="button"
              onClick={() => setPropertyType('commercial')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                propertyType === 'commercial'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-sky-600" />
              <span>Commercial</span>
            </button>
          </div>
        </div>

        {/* Carried Estimate Banner */}
        {propertyType === 'residential' && (
          <div className="rounded-2xl bg-sky-50/90 border border-sky-200/80 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-800">
                Attached Square-Footage Quote
              </div>
              <div className="text-sm text-slate-700">
                {sqFt.toLocaleString()} sq ft • {breakdown.story.label} • {breakdown.siding.label}
                {breakdown.activeAddons.length > 0
                  ? ` + ${breakdown.activeAddons.length} add-on${
                      breakdown.activeAddons.length > 1 ? 's' : ''
                    }`
                  : ''}
              </div>
            </div>
            <div className="text-right">
              <div className="font-display text-2xl font-extrabold text-sky-700 tabular-nums">
                ${breakdown.finalPrice}
              </div>
              <div className="text-[11px] font-semibold text-teal-700">
                No payment due until completion
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Date Picker */}
        <div className="space-y-3">
          <div className="text-sm font-bold text-slate-900">1. Choose Preferred Date (Mon–Sat)</div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {availableDays.map((day) => {
              const active = day.iso === selectedDay;
              return (
                <button
                  key={day.iso}
                  type="button"
                  onClick={() => setSelectedDay(day.iso)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    active
                      ? 'border-sky-600 bg-sky-600 text-white shadow-sm shadow-sky-600/20'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300'
                  }`}
                >
                  <div
                    className={`text-[11px] font-bold uppercase ${
                      active ? 'text-sky-100' : 'text-slate-400'
                    }`}
                  >
                    {day.weekday}
                  </div>
                  <div className="text-sm font-bold mt-0.5 tabular-nums">{day.monthDay}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Time Arrival Window */}
        <div className="space-y-3">
          <div className="text-sm font-bold text-slate-900">2. Select Arrival Window</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {SERVICE_TIME_SLOTS.map((slot) => {
              const active = slot.id === selectedSlot;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setSelectedSlot(slot.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    active
                      ? 'border-sky-600 bg-sky-50 ring-1 ring-sky-600'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>{slot.label}</span>
                  </div>
                  <div className="text-xs font-semibold text-sky-700 mt-1 tabular-nums">
                    {slot.time}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{slot.spots}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Contact & Property Details */}
        <div className="space-y-4">
          <div className="text-sm font-bold text-slate-900">3. Property &amp; Contact Information</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="book-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                id="book-name"
                type="text"
                required
                placeholder="e.g. Jordan Davis"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label htmlFor="book-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Mobile Phone *
              </label>
              <input
                id="book-phone"
                type="tel"
                required
                placeholder="(919) 555-0148"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label htmlFor="book-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                id="book-email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label htmlFor="book-address" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Clayton / Johnston County Street Address *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="book-address"
                  type="text"
                  required
                  placeholder="124 Pinewood Dr, Clayton, NC"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="book-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Gate Codes, Water Spigot Notes, or Commercial Details
            </label>
            <textarea
              id="book-notes"
              rows={3}
              placeholder={
                propertyType === 'commercial'
                  ? 'Building square footage, storefront awning needs, or preferred off-hours window...'
                  : 'Optional: pets in backyard, specific rust/clay stains, or delicate plants...'
              }
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full p-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Submit Bar */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-800">
            <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
            <span>Protected by our {BUSINESS_INFO.guaranteeBadge} — Pay after walkthrough</span>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-lg shadow-sky-600/20 transition-all cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>Confirm Appointment Request</span>
          </button>
        </div>
      </div>
    </form>
  );
}
