import {
  ArrowRight,
  CalendarCheck,
  Globe,
  ShieldCheck,
  Search,
  Layers,
  ChevronDown,
  Mail,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import { SafeImage } from './SafeImage.tsx';
import { PackagesSection } from './PackagesSection.tsx';
import { WorkSection } from './WorkSection.tsx';
import type {
  Currency,
  FaqItem,
  PackageTier,
  PageRoute,
  ServiceItem,
  ServicePackage,
  ShowcaseProject,
} from '../lib/types.ts';

interface HomeViewProps {
  services: ServiceItem[];
  whyChooseItems: Array<{ title: string; summary: string }>;
  packages: ServicePackage[];
  projects: ShowcaseProject[];
  processSteps: Array<{ number: string; title: string; summary: string }>;
  faqs: FaqItem[];
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  onSelectPackage: (tier: PackageTier) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenVelocityDemo: () => void;
}

export function HomeView({
  services,
  whyChooseItems,
  packages,
  projects,
  processSteps,
  faqs,
  currency,
  onCurrencyChange,
  onSelectPackage,
  onNavigate,
  onOpenVelocityDemo,
}: HomeViewProps) {
  return (
    <div>
      {/* Full-Screen Luminous Executive Hero */}
      <section className="relative min-h-[92vh] lg:min-h-[820px] flex items-center bg-[#07152e] text-white overflow-hidden pt-[68px]">
        {/* Generated Architectural Bridge Background */}
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/hero_trustbridge_banner_1798179151542.jpg"
            alt="Modern glass headquarters and illuminated arched bridge at dusk"
            loading="eager"
            fallbackTitle="TrustBridge Solutions"
            className="w-full h-full object-cover object-center"
          />
          {/* Measured gradient scrim guaranteeing WCAG AAA contrast on left copy */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061229]/95 via-[#07152e]/78 to-[#07152e]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07152e] via-transparent to-[#061229]/45" />
          <div className="absolute inset-0 hero-grid-pattern opacity-60 pointer-events-none" />
        </div>

        {/* Subtle business-related floating glassmorphic icon tiles (desktop only, compositor transform) */}
        <div
          aria-hidden="true"
          className="hidden xl:block absolute inset-0 max-w-7xl mx-auto pointer-events-none"
        >
          <div className="glass-tile animate-tb-float-a absolute top-[24%] right-10 rounded-xl px-4 py-3 flex items-center gap-3 shadow-2xl">
            <span className="w-9 h-9 rounded-lg bg-[#0c5ed7]/30 border border-blue-400/30 flex items-center justify-center text-blue-200">
              <Globe className="w-4 h-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Responsive Web Design</p>
              <p className="text-[11px] text-slate-300">Mobile · Tablet · Desktop</p>
            </div>
          </div>

          <div className="glass-tile animate-tb-float-b absolute top-[48%] right-24 rounded-xl px-4 py-3 flex items-center gap-3 shadow-2xl">
            <span className="w-9 h-9 rounded-lg bg-[#f46a00]/25 border border-amber-400/35 flex items-center justify-center text-amber-300">
              <CalendarCheck className="w-4 h-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Online Booking Flows</p>
              <p className="text-[11px] text-slate-300">Live slot availability</p>
            </div>
          </div>

          <div className="glass-tile animate-tb-float-c absolute bottom-[18%] right-12 rounded-xl px-4 py-3 flex items-center gap-3 shadow-2xl">
            <span className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Client &amp; Admin Portals</p>
              <p className="text-[11px] text-slate-300">Protected server auth</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#ff9c1a] mb-5 tracking-wide">
              TrustBridge Solutions · Your Trusted Partner for Success
            </p>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight text-white">
              Websites built to earn trust and win enquiries.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Responsive business websites, consultation booking workflows, customer
              portals, and search-ready technical foundations—engineered cleanly for
              companies in Qatar, Sri Lanka, and worldwide.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-lg shadow-orange-950/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9c1a]"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>

              <a
                href={buildEmailUrl()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/18 border border-white/25 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Us
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/packages')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/18 border border-white/25 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Packages
              </button>
            </div>

            <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="font-semibold text-white">Custom Scope</p>
                <p className="text-slate-300 mt-1 text-xs leading-relaxed">
                  Tailored to your real pages, content, and workflows.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Full Source Handover</p>
                <p className="text-slate-300 mt-1 text-xs leading-relaxed">
                  Deployable codebase, setup guide, and QA report included.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Honest Integrations</p>
                <p className="text-slate-300 mt-1 text-xs leading-relaxed">
                  Clear disclosures for keys, SMTP, payments, and domains.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section id="services" className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
                  Core capabilities
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#07152e] tracking-tight">
                  From clear first impressions to working backend systems.
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Whether you need a crisp three-page launch site or a full-stack web
                  application with bookings, login, and admin management, every layer is
                  designed for long-term maintainability.
                </p>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-slate-200 min-h-[260px] flex-1">
                <SafeImage
                  src="/src/assets/images/service_web_architecture_1798179151366.jpg"
                  alt="Studio desk displaying structured web architecture layouts"
                  className="w-full h-full object-cover"
                  fallbackTitle="Web Architecture"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              {services.map((service) => (
                <article key={service.id} className="py-7 sm:py-8">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                    <span className="font-mono text-sm font-semibold text-[#f46a00] tabular-nums shrink-0 pt-0.5">
                      {service.index}.
                    </span>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 mb-1">{service.category}</p>
                      <h3 className="font-display font-bold text-xl text-[#07152e] tracking-tight mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {service.summary}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {service.deliverables.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate(service.route)}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer"
                      >
                        View service details
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Search className="w-4 h-4 text-[#0046ad] shrink-0" aria-hidden="true" />
              <span>
                Built with semantic HTML, sitemap.xml, robots.txt, OpenGraph cards, and
                Schema.org structured data.
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/delivery')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer whitespace-nowrap"
            >
              View Delivery &amp; QA Report
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose TrustBridge Section */}
      <section id="why-us" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
                Why choose us
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#07152e] tracking-tight">
                Honest engineering and direct support from start to handover.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/why-us')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0046ad] hover:text-[#f46a00] transition-colors cursor-pointer whitespace-nowrap"
            >
              Learn more about us
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-6 flex flex-col gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#f46a00] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-display font-bold text-base text-[#07152e] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages & USD/QAR Pricing */}
      <div className="bg-slate-50">
        <PackagesSection
          packages={packages}
          currency={currency}
          onCurrencyChange={onCurrencyChange}
          onSelectPackage={onSelectPackage}
        />
      </div>

      {/* Selected Work / Concept Demos */}
      <WorkSection projects={projects} onOpenVelocityDemo={onOpenVelocityDemo} />

      {/* Four-Stage Process */}
      <section id="process" className="py-20 sm:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
              How we work
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#07152e] tracking-tight">
              A structured process from first brief to documented handover.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col"
              >
                <span className="font-mono text-xs font-semibold text-[#f46a00] tabular-nums mb-4">
                  Step {step.number}
                </span>
                <h3 className="font-display font-bold text-lg text-[#07152e] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="py-20 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
              Before we begin
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#07152e] tracking-tight">
              Frequently asked questions.
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((item) => (
              <details key={item.id} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-semibold text-base text-[#07152e] hover:text-[#0046ad] transition-colors">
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
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#07152e] via-[#0a2558] to-[#0046ad] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-[#ff9c1a] mb-3">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Ready to plan your next website?</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
              Turn your project brief into a clear, deployable plan.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              Have a project in mind? Contact us directly on WhatsApp or by email—or
              visit our Contact page for full details.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href={buildEmailUrl()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Email Us
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
