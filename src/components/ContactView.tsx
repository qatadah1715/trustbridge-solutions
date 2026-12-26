import { useEffect, useState, type FormEvent } from 'react';
import {
  Mail,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  CreditCard,
} from 'lucide-react';
import { apiFetch, readApiJson } from '../lib/asset.ts';
import {
  CONTACT_EMAIL,
  buildEmailUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
} from '../lib/contact.ts';
import type { Currency, PackageTier, PublicBusinessConfig } from '../lib/types.ts';

interface ContactViewProps {
  defaultPackage: PackageTier | 'Not sure yet';
  currency: Currency;
  authToken: string | null;
  config: PublicBusinessConfig | null;
}

export function ContactView({
  defaultPackage,
  currency,
  authToken,
  config,
}: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [packageTier, setPackageTier] = useState<string>(defaultPackage);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currency);
  const [budgetNote, setBudgetNote] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    reference: string;
    message: string;
    smtpConfigured: boolean;
  } | null>(null);

  const [paymentNotice, setPaymentNotice] = useState<string | null>(null);
  const [paymentChecking, setPaymentChecking] = useState(false);

  useEffect(() => {
    setPackageTier(defaultPackage);
  }, [defaultPackage]);

  useEffect(() => {
    setSelectedCurrency(currency);
  }, [currency]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) headers.Authorization = `Bearer ${authToken}`;

      const res = await apiFetch('/api/enquiries', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name,
          email,
          phone,
          business,
          packageTier,
          currency: selectedCurrency,
          budgetNote,
          message,
          website,
        }),
      });
      const data = await readApiJson<{
        error?: string;
        reference?: string;
        message?: string;
        smtpConfigured?: boolean;
      }>(res);
      if (!res.ok || !data.reference) {
        throw new Error(data.error || 'Could not submit enquiry. Please check your input.');
      }

      setSuccess({
        reference: data.reference,
        message: data.message || `Enquiry ${data.reference} saved.`,
        smtpConfigured: Boolean(data.smtpConfigured),
      });
      setMessage('');
      setBudgetNote('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  }

  async function checkStripeCheckout() {
    setPaymentChecking(true);
    setPaymentNotice(null);
    try {
      const res = await apiFetch('/api/payment/create-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageTier }),
      });
      const data = await readApiJson<{ error?: string }>(res);
      setPaymentNotice(
        data.error || 'Online payment requires Stripe server configuration.'
      );
    } catch {
      setPaymentNotice(
        'Could not reach the payment configuration endpoint. Please try again.'
      );
    } finally {
      setPaymentChecking(false);
    }
  }

  const businessEmail = config?.email || CONTACT_EMAIL;
  const emailUrl = buildEmailUrl(businessEmail);
  const whatsappUrl = buildWhatsAppUrl(config?.whatsappNumber);
  const whatsappDisplay = formatWhatsAppDisplay(config?.whatsappNumber);
  const phoneUrl = buildTelUrl(config?.phoneNumber);
  const phoneDisplay = formatWhatsAppDisplay(config?.phoneNumber || config?.whatsappNumber);

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
            Contact &amp; project brief
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#07152e] tracking-tight">
            Tell us about the website you want to build.
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Submit your requirements below. Every enquiry is validated on the server and
            stored with a unique tracking reference—no fake success alerts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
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
                      Enquiry Saved Successfully
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {success.message}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                  <p className="text-xs text-slate-500">Tracking Reference</p>
                  <p className="font-mono font-semibold text-[#07152e] mt-0.5 tabular-nums">
                    {success.reference}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="px-5 py-2.5 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@business.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Phone / WhatsApp (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+974 / +94 …"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Company or brand name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-package"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Package Level
                    </label>
                    <select
                      id="contact-package"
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
                  <div>
                    <label
                      htmlFor="contact-currency"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Preferred Quote Currency
                    </label>
                    <select
                      id="contact-currency"
                      value={selectedCurrency}
                      onChange={(e) => setSelectedCurrency(e.target.value as Currency)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="QAR">QAR (ر.ق)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Timeline or Budget Notes (optional)
                  </label>
                  <input
                    id="contact-budget"
                    type="text"
                    value={budgetNote}
                    onChange={(e) => setBudgetNote(e.target.value)}
                    placeholder="e.g., Launch target within 4 weeks"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0046ad]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    What do you need? *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your business, required pages, languages, and features (booking, payments, login, etc.)…"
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
                  disabled={submitting}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] disabled:bg-slate-300 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {submitting ? 'Submitting Enquiry…' : 'Submit Project Enquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Direct Channels + Payment Setup Transparency */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
              <h2 className="font-display font-bold text-lg text-[#07152e]">
                Direct Channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-200 text-[#f46a00] hover:bg-[#f46a00] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <div>
                    <p className="font-medium text-slate-900">WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0046ad] hover:underline tabular-nums"
                    >
                      {whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <a
                    href={emailUrl}
                    aria-label="Email TrustBridge Solutions"
                    className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 text-[#0046ad] hover:bg-[#0046ad] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <div>
                    <p className="font-medium text-slate-900">Email</p>
                    <a
                      href={emailUrl}
                      className="text-[#0046ad] hover:underline break-all"
                    >
                      {businessEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <a
                    href={phoneUrl}
                    aria-label="Call TrustBridge Solutions"
                    className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-[#07152e] hover:bg-[#07152e] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <div>
                    <p className="font-medium text-slate-900">Phone</p>
                    <a
                      href={phoneUrl}
                      className="text-[#0046ad] hover:underline tabular-nums"
                    >
                      {phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-xs font-semibold transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href={emailUrl}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email Us
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#f46a00]" aria-hidden="true" />
                <h2 className="font-display font-bold text-base text-[#07152e]">
                  Online Deposit / Checkout
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {config?.stripeConfigured
                  ? 'Stripe key detected on server. Complete live price ID wiring before enabling public card checkout.'
                  : 'Card payments are not enabled in this unconfigured copy. No fake charges are processed.'}
              </p>
              <button
                type="button"
                onClick={checkStripeCheckout}
                disabled={paymentChecking}
                className="w-full py-2.5 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer transition-colors"
              >
                {paymentChecking ? 'Checking…' : 'Check Checkout Availability'}
              </button>
              {paymentNotice && (
                <p
                  role="status"
                  className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3 leading-relaxed"
                >
                  {paymentNotice}
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
