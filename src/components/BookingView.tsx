import { useEffect, useState, type FormEvent } from 'react';
import { CalendarDays, Clock, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { apiFetch, readApiJson } from '../lib/asset.ts';
import type { PackageTier, PageRoute, PublicBusinessConfig } from '../lib/types.ts';

interface BookingViewProps {
  defaultPackage: PackageTier | 'Not sure yet';
  authToken: string | null;
  config: PublicBusinessConfig | null;
  onNavigate: (route: PageRoute) => void;
}

interface SlotInfo {
  time: string;
  available: boolean;
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function BookingView({
  defaultPackage,
  authToken,
  config,
  onNavigate,
}: BookingViewProps) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(getTomorrowIso());
  const [slots, setSlots] = useState<SlotInfo[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [serviceType, setServiceType] = useState('Website Discovery Call');
  const [packageTier, setPackageTier] = useState<string>(defaultPackage);
  const [timezone, setTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  );
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    reference: string;
    preferredDate: string;
    preferredTime: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    setPackageTier(defaultPackage);
  }, [defaultPackage]);

  useEffect(() => {
    let active = true;
    async function loadSlots() {
      setSlotsLoading(true);
      setSlotsError(null);
      setSelectedTime('');
      try {
        const res = await apiFetch(
          `/api/bookings/available-slots?date=${encodeURIComponent(date)}`
        );
        const data = await readApiJson<{ slots?: SlotInfo[]; error?: string }>(res);
        if (!res.ok) {
          throw new Error(data.error || 'Could not load available slots.');
        }
        if (active && Array.isArray(data.slots)) {
          setSlots(data.slots);
          const firstOpen = data.slots.find((s) => s.available);
          if (firstOpen) setSelectedTime(firstOpen.time);
        }
      } catch (err) {
        if (active) {
          setSlots([]);
          setSlotsError(err instanceof Error ? err.message : 'Unable to check availability.');
        }
      } finally {
        if (active) setSlotsLoading(false);
      }
    }
    loadSlots();
    return () => {
      active = false;
    };
  }, [date]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!selectedTime) {
      setError('Please select an available consultation time slot.');
      return;
    }

    setSubmitting(true);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) headers.Authorization = `Bearer ${authToken}`;

      const res = await apiFetch('/api/bookings', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name,
          email,
          phone,
          business,
          serviceType,
          packageTier,
          preferredDate: date,
          preferredTime: selectedTime,
          timezone,
          notes,
        }),
      });
      const data = await readApiJson<{
        error?: string;
        message?: string;
        booking?: {
          reference: string;
          preferredDate: string;
          preferredTime: string;
        };
      }>(res);
      if (!res.ok || !data.booking) {
        throw new Error(data.error || 'Booking failed. Please review your details.');
      }

      setSuccess({
        reference: data.booking.reference,
        preferredDate: data.booking.preferredDate,
        preferredTime: data.booking.preferredTime,
        message: data.message || 'Consultation slot reserved.',
      });

      // Refresh slot availability so the just-booked slot immediately locks
      const refresh = await apiFetch(
        `/api/bookings/available-slots?date=${encodeURIComponent(date)}`
      );
      if (refresh.ok) {
        const refreshed = await readApiJson<{ slots?: SlotInfo[] }>(refresh);
        if (Array.isArray(refreshed.slots)) setSlots(refreshed.slots);
      }
      setSelectedTime('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit booking.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
            Consultation booking
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#07152e] tracking-tight">
            Reserve a live discovery consultation.
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Choose an open date and time slot directly from our backend availability
            table. Double-booked slots are automatically prevented.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            {success ? (
              <div className="space-y-5 py-4" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display font-bold text-xl text-[#07152e]">
                      Booking Recorded
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {success.message}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Reference</dt>
                    <dd className="font-mono font-semibold text-[#07152e] mt-0.5 tabular-nums">
                      {success.reference}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Date</dt>
                    <dd className="font-mono font-medium text-slate-800 mt-0.5 tabular-nums">
                      {success.preferredDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Time ({timezone})</dt>
                    <dd className="font-mono font-medium text-slate-800 mt-0.5 tabular-nums">
                      {success.preferredTime}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSuccess(null);
                      setNotes('');
                    }}
                    className="px-5 py-2.5 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-sm font-semibold cursor-pointer transition-colors"
                  >
                    Book Another Slot
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/portal')}
                    className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold cursor-pointer transition-colors"
                  >
                    Open Client Portal
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Date & Time Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-200">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-2 text-sm font-semibold text-[#07152e] mb-2"
                    >
                      <CalendarDays className="w-4 h-4 text-[#0046ad]" aria-hidden="true" />
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={todayIso}
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-timezone"
                      className="flex items-center gap-2 text-sm font-semibold text-[#07152e] mb-2"
                    >
                      <Clock className="w-4 h-4 text-[#0046ad]" aria-hidden="true" />
                      Timezone
                    </label>
                    <select
                      id="booking-timezone"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    >
                      <option value="Asia/Qatar">Asia/Qatar (GMT+3)</option>
                      <option value="Asia/Colombo">Asia/Colombo (GMT+5:30)</option>
                      <option value="Asia/Dubai">Asia/Dubai (GMT+4)</option>
                      <option value="Europe/London">Europe/London (GMT/BST)</option>
                      <option value="America/New_York">America/New_York (EST/EDT)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-sm font-semibold text-[#07152e] mb-2.5">
                      Available Time Slots
                    </p>
                    {slotsLoading ? (
                      <p className="text-sm text-slate-500 py-2">
                        Checking live slot availability…
                      </p>
                    ) : slotsError ? (
                      <p className="text-sm text-red-700 py-2">{slotsError}</p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {slots.map((slot) => {
                          const selected = selectedTime === slot.time;
                          return (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => setSelectedTime(slot.time)}
                              className={`py-2.5 px-3 rounded-lg border text-sm font-mono tabular-nums transition-colors ${
                                !slot.available
                                  ? 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                                  : selected
                                    ? 'bg-[#07152e] border-[#07152e] text-white font-semibold cursor-pointer'
                                    : 'bg-white border-slate-300 text-slate-800 hover:border-[#0046ad] cursor-pointer'
                              }`}
                            >
                              {slot.time}
                              {!slot.available ? ' (Taken)' : ''}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Client Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Phone / WhatsApp (optional)
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+974 / +94 …"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-business"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      id="booking-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Company or project name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Consultation Topic
                    </label>
                    <select
                      id="booking-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    >
                      <option>Website Discovery Call</option>
                      <option>Booking &amp; Portal Architecture</option>
                      <option>SEO &amp; Performance Audit</option>
                      <option>Website Redesign Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Package Interest
                    </label>
                    <select
                      id="booking-package"
                      value={packageTier}
                      onChange={(e) => setPackageTier(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    >
                      <option value="Not sure yet">Not sure yet</option>
                      <option value="Basic">Basic</option>
                      <option value="Professional">Professional</option>
                      <option value="Premium">Premium</option>
                      <option value="Enterprise">Enterprise</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Project Goals &amp; Notes
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your target pages, timeline, or features you'd like to discuss…"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || !selectedTime}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {submitting ? 'Reserving Slot…' : 'Confirm Consultation Request'}
                </button>
              </form>
            )}
          </div>

          {/* Side Guidance */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
              <h2 className="font-display font-bold text-lg text-[#07152e]">
                What happens next
              </h2>
              <ol className="space-y-3 text-sm text-slate-600 list-decimal list-inside leading-relaxed">
                <li>Your chosen slot is locked immediately in our backend store.</li>
                <li>You receive a booking reference code to track in your Client Portal.</li>
                <li>We review your goals and confirm the call link and scope outline.</li>
              </ol>
            </div>

            <div className="rounded-2xl bg-slate-100 border border-slate-200 p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#07152e]">
                <Info className="w-4 h-4 text-[#0046ad]" aria-hidden="true" />
                <span>Notification Status</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {config?.smtpConfigured
                  ? 'Outbound email notifications are active via SMTP.'
                  : 'Bookings save securely on the server. Automated confirmation emails require SMTP_HOST, SMTP_USER, and SMTP_PASS configuration in the server environment.'}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
