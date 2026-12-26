import { ArrowRight, CheckCircle2, Globe, Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { SafeImage } from './SafeImage.tsx';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type { PageRoute } from '../lib/types.ts';

interface AboutViewProps {
  mode: 'about' | 'why-us';
  whyChooseItems: Array<{ title: string; summary: string }>;
  onNavigate: (route: PageRoute) => void;
}

export function AboutView({ mode, whyChooseItems, onNavigate }: AboutViewProps) {
  const isWhy = mode === 'why-us';

  return (
    <div className="bg-white min-h-[80vh]">
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
              {isWhy ? 'Why choose TrustBridge Solutions' : 'About TrustBridge Solutions'}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#07152e] tracking-tight leading-[1.08]">
              {isWhy
                ? 'Built for clarity, honesty, and long-term ownership.'
                : 'Your trusted partner for dependable digital foundations.'}
            </h1>
            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              {isWhy
                ? 'We focus on what actually helps a business convert visitors online: clear positioning, fast responsive pages, direct contact options, honest technical SEO, and clean source code you fully own.'
                : 'TrustBridge Solutions designs and builds responsive business websites, booking platforms, client portals, and search-ready digital foundations for companies across Qatar, Sri Lanka, and worldwide via remote delivery.'}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href={buildEmailUrl()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3]">
            <SafeImage
              src={
                isWhy
                  ? '/src/assets/images/service_web_architecture_1798179151366.jpg'
                  : '/src/assets/images/service_enterprise_portal_1798179153205.jpg'
              }
              alt={
                isWhy
                  ? 'Clean studio workspace showing responsive web architecture layouts'
                  : 'Modern glass office interior representing TrustBridge Solutions'
              }
              className="w-full h-full object-cover"
              fallbackTitle="TrustBridge Solutions"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#07152e] tracking-tight">
              What you can expect on every project
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              No inflated claims, fake testimonials, or surprise renewal lock-ins—just
              straightforward engineering and clear communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyChooseItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-7 flex flex-col gap-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#0046ad] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <h3 className="font-display font-bold text-xl text-[#07152e] tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pl-8">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0046ad]">
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>Service Areas</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-[#07152e] tracking-tight">
                Qatar, Sri Lanka &amp; Worldwide
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                All projects are delivered remotely with clear milestones, responsive
                preview links, and direct WhatsApp and email communication so you always
                know what is in progress.
              </p>
            </div>
            <div className="space-y-3 md:border-l md:border-slate-200 md:pl-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#f46a00]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Explore Further</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Compare transparent starting estimates in USD or QAR, review our
                structured four-stage workflow, or read the full QA handover checklist.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/packages')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer"
                >
                  View Packages
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/process')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer"
                >
                  Our Process
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/delivery')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer"
                >
                  QA Report
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
