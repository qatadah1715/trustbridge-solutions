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
  '/about': {
    title: 'About Us | TrustBridge Solutions',
    description:
      'Learn how TrustBridge Solutions builds transparent, responsive business websites and digital systems for clients in Qatar, Sri Lanka, and worldwide.',
  },
  '/services': {
    title: 'Services | TrustBridge Solutions',
    description:
      'Responsive business websites, consultation booking workflows, customer portals, technical SEO foundations, and documented QA handovers.',
  },
  '/services/web-design': {
    title: 'Responsive Business Websites | TrustBridge Solutions',
    description:
      'Mobile-first business websites designed for clarity, trust, and direct WhatsApp or email enquiries across phone, tablet, and desktop.',
  },
  '/services/booking-portals': {
    title: 'Booking Systems & Portals | TrustBridge Solutions',
    description:
      'Online appointment scheduling, authenticated client portals, and role-protected admin dashboards backed by server-side validation.',
  },
  '/services/seo-foundations': {
    title: 'SEO & Performance Foundations | TrustBridge Solutions',
    description:
      'Semantic HTML, unique titles and meta descriptions, XML sitemaps, robots.txt, and JSON-LD schema prepared honestly for search indexing.',
  },
  '/services/delivery-qa': {
    title: 'QA Audit & Client Handover | TrustBridge Solutions',
    description:
      'Complete source code handover, deployment documentation, environment templates, and transparent quality assurance audit reports.',
  },
  '/why-us': {
    title: 'Why Choose Us | TrustBridge Solutions',
    description:
      'See why businesses choose TrustBridge Solutions: direct WhatsApp and email access, clear USD/QAR estimates, honest integrations, and full code ownership.',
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
  '/faq': {
    title: 'Frequently Asked Questions | TrustBridge Solutions',
    description:
      'Answers about website timelines, domains and hosting, WhatsApp integration, payments, SEO expectations, languages, and maintenance.',
  },
  '/booking': {
    title: 'Book a Consultation | TrustBridge Solutions',
    description:
      'Schedule a website discovery consultation using real-time slot availability and instant reference confirmation.',
  },
  '/contact': {
    title: 'Contact Us | TrustBridge Solutions',
    description:
      'Contact TrustBridge Solutions directly via WhatsApp (+94 72 299 9820) or email (qatadah1715@gmail.com) to discuss your website project.',
  },
  '/signin': {
    title: 'Sign In | TrustBridge Solutions',
    description:
      'Sign in securely to your TrustBridge Solutions Client Portal to track bookings and account records.',
  },
  '/signup': {
    title: 'Create Account | TrustBridge Solutions',
    description:
      'Create a TrustBridge Solutions Client Portal account to manage bookings and stay connected with your project.',
  },
  '/reset-password': {
    title: 'Reset Password | TrustBridge Solutions',
    description:
      'Securely reset your TrustBridge Solutions Client Portal password using a single-use time-limited link.',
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
