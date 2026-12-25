import type { PageRoute } from './types.ts';
import { toRoutePath } from './asset.ts';

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<PageRoute, RouteMeta> = {
  '/': {
    title: 'TrustBridge Solutions — Web Design & Digital Solutions',
    description:
      'Modern business websites, online booking systems, client portals, and SEO-ready digital solutions built by TrustBridge Solutions.',
  },
  '/services': {
    title: 'Services | TrustBridge Solutions',
    description:
      'Responsive business websites, consultation booking workflows, customer portals, technical SEO foundations, and documented QA handovers.',
  },
  '/packages': {
    title: 'Website Packages & Pricing | TrustBridge Solutions',
    description:
      'Compare Basic, Professional, Premium, and Enterprise website packages with transparent starting estimates in USD and QAR.',
  },
  '/work': {
    title: 'Selected Work & Concept Demos | TrustBridge Solutions',
    description:
      'Explore responsive website blueprints, full-stack client/admin platform architecture, and clearly labeled concept demonstrations.',
  },
  '/process': {
    title: 'Our Delivery Process | TrustBridge Solutions',
    description:
      'A structured four-stage workflow from discovery and planning through responsive development, QA testing, and client handover.',
  },
  '/booking': {
    title: 'Book a Consultation | TrustBridge Solutions',
    description:
      'Schedule a website discovery consultation using real-time slot availability and instant reference confirmation.',
  },
  '/contact': {
    title: 'Contact & Project Enquiry | TrustBridge Solutions',
    description:
      'Send your business website requirements, choose a package level, and request a tailored proposal from TrustBridge Solutions.',
  },
  '/portal': {
    title: 'Client Portal | TrustBridge Solutions',
    description:
      'Sign in or create an account to track your submitted enquiries and manage scheduled consultation bookings.',
  },
  '/admin': {
    title: 'Admin Console | TrustBridge Solutions',
    description:
      'Protected management console for TrustBridge Solutions enquiries, consultation bookings, and integration configuration checks.',
  },
  '/delivery': {
    title: 'Client Delivery & QA Report | TrustBridge Solutions',
    description:
      'Complete installation, hosting, domain connection, API configuration, security summary, and quality assurance report.',
  },
  '/privacy': {
    title: 'Privacy Policy | TrustBridge Solutions',
    description:
      'How TrustBridge Solutions handles contact enquiries, booking details, and customer portal account information.',
  },
  '/terms': {
    title: 'Terms of Service | TrustBridge Solutions',
    description:
      'Project scope, pricing estimates, third-party services, and website handover terms for TrustBridge Solutions.',
  },
};

export function applyRouteSeo(route: PageRoute): void {
  const meta = ROUTE_META[route] || ROUTE_META['/'];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);

  const canonicalUrl = `${window.location.origin}${toRoutePath(route)}`;
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.setAttribute('content', canonicalUrl);
}
