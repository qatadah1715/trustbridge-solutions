import { ArrowRight, Mail, MessageSquare } from 'lucide-react';
import { SafeImage } from './SafeImage.tsx';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type { PageRoute, ServiceItem } from '../lib/types.ts';

interface ServicesViewProps {
  services: ServiceItem[];
  onNavigate: (route: PageRoute) => void;
}

export function ServicesView({ services, onNavigate }: ServicesViewProps) {
  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-white min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
              Services &amp; capabilities
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#07152e] tracking-tight">
              Digital systems engineered around real business goals.
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Every project combines thoughtful responsive layout design with clean code,
              server-validated forms, search-ready markup, and practical handover
              documentation.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/packages')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                Compare Packages
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold cursor-pointer transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href={buildEmailUrl()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold cursor-pointer transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3]">
            <SafeImage
              src="/src/assets/images/service_enterprise_portal_1798179153205.jpg"
              alt="Executive boardroom at twilight representing enterprise digital solutions"
              className="w-full h-full object-cover"
              fallbackTitle="TrustBridge Services"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-7 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs font-semibold text-[#f46a00] tabular-nums">
                  {service.index}
                </span>
                <span className="text-xs text-slate-500">{service.category}</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-[#07152e] tracking-tight mb-3">
                {service.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                {service.summary}
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-4 border-t border-slate-200">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="text-[#0046ad] font-bold" aria-hidden="true">
                      ·
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate(service.route)}
                className="mt-5 self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer"
              >
                Explore {service.category} Details
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
