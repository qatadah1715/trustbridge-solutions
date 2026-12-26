import { ChevronDown, Mail, MessageSquare } from 'lucide-react';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type { FaqItem } from '../lib/types.ts';

interface FaqViewProps {
  faqs: FaqItem[];
}

export function FaqView({ faqs }: FaqViewProps) {
  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <div>
          <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
            Frequently Asked Questions
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#07152e] tracking-tight">
            Clear answers before you start.
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
            Honest details on timelines, domain ownership, WhatsApp and email contact
            setup, payment integrations, SEO expectations, and maintenance.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 px-6 sm:px-9 py-2 divide-y divide-slate-200">
          {faqs.map((item) => (
            <details key={item.id} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-semibold text-base text-[#07152e] hover:text-[#0046ad] transition-colors">
                <span>{item.question}</span>
                <ChevronDown
                  className="w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-[#07152e] via-[#0a2558] to-[#0046ad] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl">
              Still have a question?
            </h2>
            <p className="mt-2 text-sm text-slate-200 leading-relaxed">
              Reach out directly on WhatsApp or send us an email and we will gladly
              walk through your requirements.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href={buildEmailUrl()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
