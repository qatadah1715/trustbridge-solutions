import { useState, useEffect, useRef, type ComponentType } from 'react';
import {
  Briefcase,
  ChevronDown,
  Home,
  Layers,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Package,
  ShieldCheck,
  User,
  Workflow,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark.tsx';
import { buildEmailUrl, buildWhatsAppUrl } from '../lib/contact.ts';
import type { AuthUser, PageRoute } from '../lib/types.ts';

interface HeaderProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isScrolled: boolean;
  user: AuthUser | null;
  onSignOut: () => void;
}

interface MenuItem {
  label: string;
  description: string;
  route: PageRoute;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const SERVICE_WORK_ITEMS: MenuItem[] = [
  {
    label: 'Home',
    description: 'Return to the homepage',
    route: '/',
    icon: Home,
  },
  {
    label: 'Services',
    description: 'All available website & digital services',
    route: '/services',
    icon: Layers,
  },
  {
    label: 'Packages',
    description: 'Pricing packages & transparent tiers',
    route: '/packages',
    icon: Package,
  },
  {
    label: 'Work / Portfolio',
    description: 'Portfolio projects & live demonstrations',
    route: '/work',
    icon: Briefcase,
  },
  {
    label: 'Process',
    description: 'How we work with clients step by step',
    route: '/process',
    icon: Workflow,
  },
  {
    label: 'Contact',
    description: 'WhatsApp & email contact options',
    route: '/contact',
    icon: MessageSquare,
  },
  {
    label: 'Client Portal',
    description: 'Access your existing client login area',
    route: '/portal',
    icon: ShieldCheck,
  },
];

export function Header({
  route,
  onNavigate,
  isScrolled,
  user,
  onSignOut,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [route]);

  useEffect(() => {
    if (!menuOpen && !mobileOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, mobileOpen]);

  const overDarkHero = route === '/' && !isScrolled && !mobileOpen;

  const isRouteActive = (target: PageRoute) => {
    if (target === '/services') {
      return route === '/services' || route.startsWith('/services/');
    }
    return route === target;
  };

  const handleLink = (target: PageRoute) => {
    onNavigate(target);
    setMenuOpen(false);
    setMobileOpen(false);
  };

  const handleSignOutClick = () => {
    onSignOut();
    setMenuOpen(false);
    setMobileOpen(false);
  };

  const toggleMenu = () => {
    setMobileOpen(false);
    setMenuOpen((prev) => !prev);
  };

  const toggleMobile = () => {
    setMenuOpen(false);
    setMobileOpen((prev) => !prev);
  };

  const isSignedInCustomer = Boolean(user && user.role === 'customer');
  const firstName = user?.name?.trim().split(/\s+/)[0] || 'Account';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        overDarkHero
          ? 'bg-[#07152e]/65 backdrop-blur-md border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between gap-4 sm:gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          aria-label="TrustBridge Solutions Home"
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f46a00] rounded-lg whitespace-nowrap shrink-0"
        >
          <BrandMark inverted={overDarkHero} compact />
        </button>

        {/* Zone 2: Clearly visible SERVICE & WORK dropdown navigation button */}
        <div ref={dropdownRef} className="relative hidden md:flex items-center">
          <button
            type="button"
            onClick={toggleMenu}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-controls="service-work-menu"
            className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold tracking-wider uppercase whitespace-nowrap shrink-0 border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f46a00] ${
              overDarkHero
                ? menuOpen
                  ? 'bg-[#f46a00] border-[#f46a00] text-white shadow-lg shadow-[#f46a00]/30'
                  : 'bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-[#ff9c1a]'
                : menuOpen
                  ? 'bg-[#f46a00] border-[#f46a00] text-white shadow-md shadow-[#f46a00]/25'
                  : 'bg-[#07152e] border-[#07152e] text-white hover:bg-[#0046ad] hover:border-[#0046ad] shadow-xs'
            }`}
          >
            <Layers
              className={`w-4 h-4 shrink-0 transition-colors ${
                menuOpen ? 'text-white' : 'text-[#ff9c1a]'
              }`}
              aria-hidden={true}
            />
            <span>SERVICE &amp; WORK</span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                menuOpen ? 'rotate-180 text-white' : 'text-white/80'
              }`}
              aria-hidden={true}
            />
          </button>

          {/* Animated dropdown panel */}
          <div
            id="service-work-menu"
            role="menu"
            aria-label="Service and Work navigation"
            aria-hidden={!menuOpen}
            className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+12px)] w-[23rem] max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-[#07152e]/20 overflow-hidden transition-all duration-200 ease-out origin-top ${
              menuOpen
                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
                : 'opacity-0 -translate-y-2 scale-95 pointer-events-none invisible'
            }`}
          >
            <div className="bg-[#07152e] px-4 py-3 flex items-center justify-between border-b-2 border-[#f46a00]">
              <span className="text-xs font-bold tracking-wider uppercase text-white">
                SERVICE &amp; WORK
              </span>
              <span className="text-xs font-medium text-slate-300">
                Full Site Navigation
              </span>
            </div>

            <div className="p-2 flex flex-col gap-0.5">
              {SERVICE_WORK_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(item.route);
                return (
                  <button
                    key={item.route}
                    type="button"
                    role="menuitem"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => handleLink(item.route)}
                    className={`group w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f46a00] ${
                      active
                        ? 'bg-orange-50/80 text-[#07152e]'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#f46a00] text-white'
                          : 'bg-slate-100 text-[#07152e] group-hover:bg-[#07152e] group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden={true} />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex items-center gap-2 text-sm font-semibold leading-tight">
                        <span className="truncate">{item.label}</span>
                        {active && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#f46a00] shrink-0"
                            aria-hidden={true}
                          />
                        )}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5 truncate">
                        {item.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-slate-50 border-t border-slate-100 px-3 py-2.5 grid grid-cols-2 gap-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                WhatsApp
              </a>
              <a
                href={buildEmailUrl()}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-[#07152e] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                Email Us
              </a>
            </div>
          </div>
        </div>

        {/* Zone 3: Sign In / Sign Up (or signed-in account + Sign Out) + mobile menu trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          {isSignedInCustomer ? (
            <>
              <button
                type="button"
                onClick={() => handleLink('/portal')}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  overDarkHero
                    ? 'border-white/25 text-white hover:bg-white/10'
                    : 'border-slate-300 text-[#07152e] hover:bg-slate-50'
                }`}
              >
                <User className="w-4 h-4 shrink-0" aria-hidden={true} />
                {firstName}
              </button>
              <button
                type="button"
                onClick={handleSignOutClick}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9c1a]"
              >
                <LogOut className="w-4 h-4 shrink-0" aria-hidden={true} />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleLink('/signin')}
                className={`hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f46a00] ${
                  overDarkHero
                    ? 'border-white/25 text-white hover:bg-white/10'
                    : 'border-slate-300 text-slate-800 hover:bg-slate-50'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleLink('/signup')}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9c1a]"
              >
                Sign Up
              </button>
            </>
          )}

          <button
            type="button"
            onClick={toggleMobile}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f46a00] ${
              overDarkHero
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-slate-200 text-slate-800 hover:bg-slate-100'
            }`}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden={true} />
            ) : (
              <Menu className="w-5 h-5" aria-hidden={true} />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile & tablet navigation drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`lg:hidden bg-white border-t border-slate-200 shadow-xl overflow-hidden transition-all duration-200 ease-out origin-top ${
          mobileOpen
            ? 'max-h-[calc(100vh-68px)] opacity-100 overflow-y-auto'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1"
        >
          <div className="flex items-center gap-2 px-3 pb-2 mb-1 border-b border-slate-100">
            <Layers className="w-4 h-4 text-[#f46a00]" aria-hidden={true} />
            <span className="text-xs font-bold tracking-wider uppercase text-[#07152e]">
              SERVICE &amp; WORK
            </span>
          </div>

          {SERVICE_WORK_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.route);
            return (
              <button
                key={item.route}
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => handleLink(item.route)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left cursor-pointer transition-colors ${
                  active
                    ? 'bg-orange-50 text-[#07152e]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[#f46a00] text-white'
                      : 'bg-slate-100 text-[#07152e]'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden={true} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold leading-tight">
                    {item.label}
                  </span>
                  <span className="block text-xs text-slate-500 truncate">
                    {item.description}
                  </span>
                </span>
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
            {isSignedInCustomer ? (
              <>
                <button
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => handleLink('/portal')}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold text-center cursor-pointer transition-colors"
                >
                  <User className="w-4 h-4" aria-hidden={true} />
                  {firstName}&apos;s Portal
                </button>
                <button
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={handleSignOutClick}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold text-center cursor-pointer transition-colors"
                >
                  <LogOut className="w-4 h-4" aria-hidden={true} />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 sm:hidden">
                <button
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => handleLink('/signin')}
                  className="w-full py-3 px-4 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold text-center cursor-pointer transition-colors"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => handleLink('/signup')}
                  className="w-full py-3 px-4 rounded-lg bg-[#f46a00] hover:bg-[#dc5e00] text-white text-sm font-semibold text-center cursor-pointer transition-colors"
                >
                  Sign Up
                </button>
              </div>
            )}

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-sm font-semibold text-center cursor-pointer transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden={true} />
              Chat on WhatsApp
            </a>
            <a
              href={buildEmailUrl()}
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-semibold text-center cursor-pointer transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden={true} />
              Email Us
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
