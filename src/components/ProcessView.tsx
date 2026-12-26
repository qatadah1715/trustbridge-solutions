import { ChevronDown, Mail, MessageSquare } from 'lucide-react';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type { FaqItem, PageRoute } from '../lib/types.ts';

interface ProcessViewProps {
  steps: Array<{ number: string; title: string; summary: string }>;
  faqs: FaqItem[];
  onNavigate: (route: PageRoute) => void;
}

export function ProcessView({ steps, faqs }: ProcessViewProps) {
  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
            Delivery workflow
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#07152e] tracking-tight">
            Clear milestones from discovery to handover.
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            A structured process keeps expectations transparent, ensures supplied assets
            and integrations are accounted for early, and finishes with a documented QA
            pass.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl bg-white border border-slate-200 p-7 flex flex-col"
            >
              <span className="font-mono text-xs font-semibold text-[#f46a00] tabular-nums mb-4">
                Stage {step.number}
              </span>
              <h2 className="font-display font-bold text-xl text-[#07152e] mb-3">
                {step.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed flex-1">
                {step.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#07152e] tracking-tight mb-6">
            Common Questions
          </h2>
          <div className="divide-y divide-slate-200 border-t border-slate-200">
            {faqs.map((item) => (
              <details key={item.id} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-semibold text-base text-[#07152e] hover:text-[#0046ad]">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-3xl">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Ready to outline your scope and schedule?
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href={buildEmailUrl()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold cursor-pointer transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
