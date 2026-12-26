import { ArrowUpRight, Globe, Mail, MessageSquare, Phone } from 'lucide-react';
import {
  CONTACT_EMAIL,
  buildEmailUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  formatWhatsAppDisplay,
} from '../lib/contact.ts';
import type { PublicBusinessConfig } from '../lib/types.ts';

interface ContactViewProps {
  config: PublicBusinessConfig | null;
}

export function ContactView({ config }: ContactViewProps) {
  const businessEmail = config?.email || CONTACT_EMAIL;
  const emailUrl = buildEmailUrl(businessEmail);
  const whatsappUrl = buildWhatsAppUrl(config?.whatsappNumber);
  const whatsappDisplay = formatWhatsAppDisplay(config?.whatsappNumber);
  const phoneUrl = buildTelUrl(config?.phoneNumber);
  const phoneDisplay = formatWhatsAppDisplay(config?.phoneNumber || config?.whatsappNumber);
  const regions = config?.regionsServed || 'Qatar, Sri Lanka & Worldwide (Remote Delivery)';

  return (
    <div className="bg-slate-50 min-h-[82vh]">
      {/* Executive Navy Header Band */}
      <section className="relative pt-28 pb-24 sm:pt-36 sm:pb-28 bg-gradient-to-br from-[#07152e] via-[#0a2558] to-[#0046ad] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 hero-grid-pattern opacity-45 pointer-events-none"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs sm:text-sm font-semibold text-[#ff9c1a] tracking-wide mb-4">
            Direct Contact · TrustBridge Solutions
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.08]">
            Let&apos;s Build Your Website Together!
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">
            Have a project in mind? Contact us directly. We&apos;re ready to help your
            business grow online.
          </p>
        </div>
      </section>

      {/* Premium Clickable Contact Option Cards */}
      <section
        aria-label="Direct contact options"
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 -mt-12 pb-20 sm:pb-24 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* WhatsApp Card */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 shadow-lg shadow-slate-900/5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-orange-900/10 hover:border-[#f46a00]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f46a00]"
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200/80 text-[#f46a00] flex items-center justify-center transition-all duration-300 group-hover:bg-[#f46a00] group-hover:text-white group-hover:scale-105">
                <MessageSquare className="w-7 h-7" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-[#f46a00] tracking-wide">
                Fastest Reply
              </span>
            </div>

            <h2 className="font-display font-bold text-2xl text-[#07152e] tracking-tight">
              WhatsApp
            </h2>
            <p className="mt-2 font-mono text-lg sm:text-xl font-semibold text-[#0046ad] tabular-nums">
              {whatsappDisplay}
            </p>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed flex-1">
              Message us directly for quick questions, package guidance, pricing
              details, or to get started on your website right away.
            </p>

            <span className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#f46a00] group-hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors">
              Chat With Us on WhatsApp
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>

          {/* Email Card */}
          <a
            href={emailUrl}
            className="group flex flex-col rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 shadow-lg shadow-slate-900/5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-900/10 hover:border-[#0046ad]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0046ad]"
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200/80 text-[#0046ad] flex items-center justify-center transition-all duration-300 group-hover:bg-[#0046ad] group-hover:text-white group-hover:scale-105">
                <Mail className="w-7 h-7" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-[#0046ad] tracking-wide">
                Project Briefs
              </span>
            </div>

            <h2 className="font-display font-bold text-2xl text-[#07152e] tracking-tight">
              Email
            </h2>
            <p className="mt-2 font-mono text-base sm:text-lg font-semibold text-[#0046ad] break-all">
              {businessEmail}
            </p>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed flex-1">
              Share your website goals, pages, reference sites, or timeline via email
              and we&apos;ll reply with clear recommendations and next steps.
            </p>

            <span className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#07152e] group-hover:bg-[#0046ad] text-white text-sm font-semibold transition-colors">
              Send Us an Email
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>

        {/* Supporting Contact Strip */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <a
            href={phoneUrl}
            className="inline-flex items-center gap-3 text-slate-700 hover:text-[#0046ad] transition-colors group"
          >
            <span className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-[#07152e] group-hover:bg-[#07152e] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <Phone className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>
              <span className="font-semibold text-[#07152e]">Phone:</span>{' '}
              <span className="tabular-nums font-mono">{phoneDisplay}</span>
            </span>
          </a>

          <div className="inline-flex items-center gap-3 text-slate-600">
            <span className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 text-[#0046ad] flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>{regions}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
