import { useState, useEffect } from 'react';
import { Mail, Menu, MessageSquare, X } from 'lucide-react';
import { BrandMark } from './BrandMark.tsx';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type { PageRoute } from '../lib/types.ts';

interface HeaderProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isScrolled: boolean;
}

const NAV_LINKS: Array<{ label: string; route: PageRoute }> = [
  { label: 'Services', route: '/services' },
  { label: 'Packages', route: '/packages' },
  { label: 'Work', route: '/work' },
  { label: 'Process', route: '/process' },
  { label: 'Portal', route: '/portal' },
];

export function Header({ route, onNavigate, isScrolled }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const overDarkHero = route === '/' && !isScrolled && !mobileOpen;

  const handleLink = (target: PageRoute) => {
    onNavigate(target);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        overDarkHero
          ? 'bg-[#07152e]/65 backdrop-blur-md border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          aria-label="TrustBridge Solutions Home"
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f46a00] rounded-lg whitespace-nowrap shrink-0"
        >
          <BrandMark inverted={overDarkHero} compact />
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLink(item.route)}
                className={`cursor-pointer text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f46a00] ${
                  overDarkHero
                    ? active
                      ? 'text-white border-[#ff9c1a]'
                      : 'text-slate-200 border-transparent hover:text-white hover:border-white/40'
                    : active
                      ? 'text-[#0046ad] border-[#f46a00]'
                      : 'text-slate-600 border-transparent hover:text-[#07152e] hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9c1a]"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            Chat on WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f46a00] ${
              overDarkHero
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-slate-200 text-slate-800 hover:bg-slate-100'
            }`}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1"
          >
            <button
              type="button"
              onClick={() => handleLink('/')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                route === '/'
                  ? 'bg-blue-50 text-[#0046ad]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Home
            </button>
            {NAV_LINKS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLink(item.route)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                  route === item.route
                    ? 'bg-blue-50 text-[#0046ad]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLink('/contact')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                route === '/contact'
                  ? 'bg-blue-50 text-[#0046ad]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Contact
            </button>
            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold text-center cursor-pointer transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href={buildEmailUrl()}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold text-center cursor-pointer transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Us
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
