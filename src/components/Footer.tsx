import { Mail, Phone, MessageSquare, MapPin } from 'lucide-react';
import { BrandMark } from './BrandMark.tsx';
import { withBase } from '../lib/asset.ts';
import type { PageRoute, PublicBusinessConfig } from '../lib/types.ts';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  config: PublicBusinessConfig | null;
}

export function Footer({ onNavigate, config }: FooterProps) {
  const email = config?.email || 'qatadah1715@gmail.com';
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#07152e] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff9c1a] rounded-lg"
            >
              <BrandMark inverted />
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Your Trusted Partner for Success. Responsive business websites, booking flows,
              client portals, and search-ready digital foundations.
            </p>
            <p className="text-xs text-slate-400">
              {config?.regionsServed || 'Qatar, Sri Lanka & Worldwide (Remote Delivery)'}
            </p>
          </div>

          {/* Explore */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['Services', '/services'],
                  ['Packages & Pricing', '/packages'],
                  ['Selected Work', '/work'],
                  ['Our Process', '/process'],
                  ['Book Consultation', '/booking'],
                ] as Array<[string, PageRoute]>
              ).map(([label, target]) => (
                <li key={target}>
                  <button
                    type="button"
                    onClick={() => onNavigate(target)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Handover */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4">Account & Handover</h2>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['Contact & Enquiry', '/contact'],
                  ['Client Portal', '/portal'],
                  ['Admin Console', '/admin'],
                  ['Delivery & QA Report', '/delivery'],
                  ['Privacy Policy', '/privacy'],
                  ['Terms of Service', '/terms'],
                ] as Array<[string, PageRoute]>
              ).map(([label, target]) => (
                <li key={target}>
                  <button
                    type="button"
                    onClick={() => onNavigate(target)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4">Contact</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#ff9c1a] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${email}`}
                  className="text-slate-200 hover:text-white transition-colors break-all"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#ff9c1a] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${(config?.phoneNumber || '+94722999820').replace(/\s+/g, '')}`}
                  className="text-slate-200 hover:text-white transition-colors tabular-nums"
                >
                  {config?.phoneNumber || '+94722999820'}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare
                  className="w-4 h-4 text-[#ff9c1a] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`https://wa.me/${config?.whatsappNumber || '94722999820'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  WhatsApp · <span className="tabular-nums">+{config?.whatsappNumber || '94722999820'}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ff9c1a] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-slate-400 text-xs leading-relaxed">
                  {config?.addressPlaceholder || '[Business address placeholder]'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} TrustBridge Solutions. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href={withBase('/sitemap.xml')} className="hover:text-white transition-colors">
              XML Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <a href={withBase('/robots.txt')} className="hover:text-white transition-colors">
              Robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
