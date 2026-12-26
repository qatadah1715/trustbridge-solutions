import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MessageSquare } from 'lucide-react';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type { PageRoute, ServiceItem } from '../lib/types.ts';

interface ServiceDetailViewProps {
  service: ServiceItem;
  allServices: ServiceItem[];
  onNavigate: (route: PageRoute) => void;
}

export function ServiceDetailView({
  service,
  allServices,
  onNavigate,
}: ServiceDetailViewProps) {
  const otherServices = allServices.filter((item) => item.id !== service.id);

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Services
          </button>

          <p className="font-mono text-xs font-semibold text-[#f46a00] tabular-nums mb-2">
            Service {service.index} · {service.category}
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#07152e] tracking-tight leading-[1.08]">
            {service.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {service.longSummary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(
                undefined,
                `Hello TrustBridge Solutions! I'm interested in ${service.title}. I'd like to know more about your packages and pricing.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href={buildEmailUrl(
                undefined,
                `${service.title} Enquiry - TrustBridge Solutions`
              )}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Email Us
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/packages')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              Compare Packages
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-7 space-y-4">
            <h2 className="font-display font-bold text-xl text-[#07152e]">
              Key Benefits
            </h2>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#0046ad] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-7 space-y-5">
            <div>
              <h2 className="font-display font-bold text-xl text-[#07152e] mb-3">
                What&apos;s Included
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#f46a00] font-bold" aria-hidden="true">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-200">
              <h3 className="font-display font-bold text-base text-[#07152e] mb-2">
                Best Suited For
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {service.audience}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 space-y-4">
          <h2 className="font-display font-bold text-lg text-[#07152e]">
            Explore Other Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherServices.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="text-left rounded-xl bg-white border border-slate-200 p-5 hover:border-[#0046ad]/50 hover:shadow-md transition-all cursor-pointer group"
              >
                <p className="font-mono text-xs text-[#f46a00] tabular-nums mb-1">
                  {item.index} · {item.category}
                </p>
                <p className="font-display font-bold text-base text-[#07152e] group-hover:text-[#0046ad] transition-colors">
                  {item.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
