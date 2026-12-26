import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { HomeView } from './components/HomeView.tsx';
import { AboutView } from './components/AboutView.tsx';
import { ServicesView } from './components/ServicesView.tsx';
import { ServiceDetailView } from './components/ServiceDetailView.tsx';
import { PackagesSection } from './components/PackagesSection.tsx';
import { WorkSection } from './components/WorkSection.tsx';
import { ProcessView } from './components/ProcessView.tsx';
import { FaqView } from './components/FaqView.tsx';
import { BookingView } from './components/BookingView.tsx';
import { ContactView } from './components/ContactView.tsx';
import { AuthView } from './components/AuthView.tsx';
import { ResetPasswordView } from './components/ResetPasswordView.tsx';
import { PortalView } from './components/PortalView.tsx';
import { AdminView } from './components/AdminView.tsx';
import { DeliveryView } from './components/DeliveryView.tsx';
import { LegalView } from './components/LegalView.tsx';
import { VelocityDemoModal } from './components/VelocityDemoModal.tsx';
import {
  FAQS,
  PACKAGES,
  PROCESS_STEPS,
  SERVICES,
  SHOWCASE_PROJECTS,
  WHY_CHOOSE_ITEMS,
} from './lib/catalog.ts';
import { applyRouteSeo } from './lib/seo.ts';
import { apiFetch, readApiJson, stripBase, toRoutePath } from './lib/asset.ts';
import type {
  AuthUser,
  Currency,
  PackageTier,
  PageRoute,
  PublicBusinessConfig,
} from './lib/types.ts';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/services',
  '/services/web-design',
  '/services/booking-portals',
  '/services/seo-foundations',
  '/services/delivery-qa',
  '/why-us',
  '/packages',
  '/work',
  '/process',
  '/faq',
  '/booking',
  '/contact',
  '/signin',
  '/signup',
  '/reset-password',
  '/portal',
  '/admin',
  '/delivery',
  '/privacy',
  '/terms',
];

function readCurrentRoute(): PageRoute {
  const path = stripBase(window.location.pathname) as PageRoute;
  return VALID_ROUTES.includes(path) ? path : '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(readCurrentRoute);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedPackage, setSelectedPackage] = useState<PackageTier | 'Not sure yet'>(
    'Not sure yet'
  );
  const [businessConfig, setBusinessConfig] = useState<PublicBusinessConfig | null>(null);
  const [velocityOpen, setVelocityOpen] = useState(false);

  // Auth tokens kept strictly in JS/React memory (never persisted to localStorage)
  const [customerToken, setCustomerToken] = useState<string | null>(null);
  const [customerUser, setCustomerUser] = useState<AuthUser | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const navigate = useCallback((target: PageRoute) => {
    const fullPath = toRoutePath(target);
    if (window.location.pathname !== fullPath) {
      window.history.pushState({}, '', fullPath);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    const onPop = () => setRoute(readCurrentRoute());
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('popstate', onPop);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    let active = true;
    apiFetch('/api/catalog', {}, 15000)
      .then((res) => (res.ok ? readApiJson<{ business?: PublicBusinessConfig }>(res) : null))
      .then((data) => {
        if (active && data?.business) {
          setBusinessConfig(data.business);
        }
      })
      .catch(() => {
        // Fallback metadata remains active gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSelectPackage = useCallback(
    (tier: PackageTier) => {
      setSelectedPackage(tier);
      navigate('/contact');
    },
    [navigate]
  );

  const handleSignOut = useCallback(() => {
    if (customerToken) {
      apiFetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${customerToken}` },
      }).catch(() => {});
    }
    setCustomerToken(null);
    setCustomerUser(null);
    navigate('/');
  }, [customerToken, navigate]);

  const velocityProject = SHOWCASE_PROJECTS.find(
    (p) => p.id === 'velocity-auto-demo'
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#07152e] focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      <Header
        route={route}
        onNavigate={navigate}
        isScrolled={isScrolled}
        user={customerUser}
        onSignOut={handleSignOut}
      />

      <main id="main-content" className="flex-1">
        {route === '/' && (
          <HomeView
            services={SERVICES}
            whyChooseItems={WHY_CHOOSE_ITEMS}
            packages={PACKAGES}
            projects={SHOWCASE_PROJECTS}
            processSteps={PROCESS_STEPS}
            faqs={FAQS}
            currency={currency}
            onCurrencyChange={setCurrency}
            onSelectPackage={handleSelectPackage}
            onNavigate={navigate}
            onOpenVelocityDemo={() => setVelocityOpen(true)}
          />
        )}

        {(route === '/about' || route === '/why-us') && (
          <AboutView
            mode={route === '/about' ? 'about' : 'why-us'}
            whyChooseItems={WHY_CHOOSE_ITEMS}
            onNavigate={navigate}
          />
        )}

        {route === '/services' && (
          <ServicesView services={SERVICES} onNavigate={navigate} />
        )}

        {SERVICES.some((s) => s.route === route) && (
          <ServiceDetailView
            service={SERVICES.find((s) => s.route === route)!}
            allServices={SERVICES}
            onNavigate={navigate}
          />
        )}

        {route === '/packages' && (
          <div className="bg-slate-50 min-h-[80vh]">
            <PackagesSection
              packages={PACKAGES}
              currency={currency}
              onCurrencyChange={setCurrency}
              onSelectPackage={handleSelectPackage}
              standalone
            />
          </div>
        )}

        {route === '/work' && (
          <div className="bg-white min-h-[80vh]">
            <WorkSection
              projects={SHOWCASE_PROJECTS}
              onOpenVelocityDemo={() => setVelocityOpen(true)}
              standalone
            />
          </div>
        )}

        {route === '/process' && (
          <ProcessView
            steps={PROCESS_STEPS}
            faqs={FAQS}
            onNavigate={navigate}
          />
        )}

        {route === '/faq' && <FaqView faqs={FAQS} />}

        {route === '/booking' && (
          <BookingView
            defaultPackage={selectedPackage}
            authToken={customerToken}
            config={businessConfig}
            onNavigate={navigate}
          />
        )}

        {route === '/contact' && <ContactView config={businessConfig} />}

        {(route === '/signin' || route === '/signup') && (
          <AuthView
            mode={route === '/signin' ? 'signin' : 'signup'}
            existingUser={customerUser}
            onAuthSuccess={(tok, usr) => {
              setCustomerToken(tok);
              setCustomerUser(usr);
            }}
            onNavigate={navigate}
          />
        )}

        {route === '/reset-password' && (
          <ResetPasswordView onNavigate={navigate} />
        )}

        {route === '/portal' && (
          <PortalView
            token={customerToken}
            user={customerUser}
            onAuthChange={(tok, usr) => {
              setCustomerToken(tok);
              setCustomerUser(usr);
            }}
            onNavigate={navigate}
          />
        )}

        {route === '/admin' && (
          <AdminView
            adminToken={adminToken}
            onAdminTokenChange={setAdminToken}
          />
        )}

        {route === '/delivery' && <DeliveryView />}

        {route === '/privacy' && <LegalView type="privacy" />}

        {route === '/terms' && <LegalView type="terms" />}
      </main>

      <Footer onNavigate={navigate} config={businessConfig} />

      <VelocityDemoModal
        open={velocityOpen}
        onClose={() => setVelocityOpen(false)}
        externalUrl={velocityProject?.externalUrl}
      />
    </div>
  );
}
