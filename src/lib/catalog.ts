import type {
  ServicePackage,
  ServiceItem,
  ShowcaseProject,
  FaqItem,
} from './types.ts';

export const PACKAGES: ServicePackage[] = [
  {
    id: 'basic',
    tier: 'Basic',
    kicker: 'Start here',
    summary: 'A clean online presence for a small business getting started.',
    usdPrice: '$199',
    usdReference: 'Ref. $398',
    usdSavingsLabel: 'Introductory estimate · save $199',
    qarPrice: 'QAR 700',
    qarNote: 'Starting estimate in Qatari riyals',
    billingLabel: 'starting from',
    ctaLabel: 'Enquire about Basic',
    features: [
      '1–3 responsive pages',
      'Business overview and core services',
      'Click-to-call and WhatsApp links',
      'Validated contact enquiry form',
      'Basic on-page SEO metadata setup',
    ],
  },
  {
    id: 'professional',
    tier: 'Professional',
    kicker: 'For growing businesses',
    summary: 'A stronger website to present your services and convert enquiries.',
    usdPrice: '$449',
    usdReference: 'Ref. $898',
    usdSavingsLabel: 'Introductory estimate · save $449',
    qarPrice: 'QAR 1,500',
    qarNote: 'Starting estimate in Qatari riyals',
    billingLabel: 'starting from',
    ctaLabel: 'Enquire about Professional',
    features: [
      '4–6 custom-structured pages',
      'Tailored visual identity and typography',
      'Service catalogue and showcase sections',
      'Enquiry form and consultation booking',
      'Local SEO foundations and sitemap',
      'Mobile, tablet, and desktop QA pass',
    ],
  },
  {
    id: 'premium',
    tier: 'Premium',
    kicker: 'Most complete',
    summary: 'A polished, conversion-focused platform for ambitious brands.',
    usdPrice: '$699+',
    usdReference: 'Ref. $1,398+',
    usdSavingsLabel: 'Introductory estimate · save from $699',
    qarPrice: 'QAR 2,500+',
    qarNote: 'Scoped estimate in Qatari riyals',
    billingLabel: 'scoped quote',
    featured: true,
    ctaLabel: 'Enquire about Premium',
    features: [
      '6–10+ pages scoped to your goals',
      'Bespoke UI/UX and interactive states',
      'Individual service landing pages',
      'Interactive booking and filter flows',
      'Technical SEO and JSON-LD schema',
      'Performance and accessibility review',
      'Documented quality handover report',
    ],
  },
  {
    id: 'enterprise',
    tier: 'Enterprise',
    kicker: 'Custom platforms',
    summary: 'Connected web applications for businesses with complex workflows.',
    usdPrice: '$1,399+',
    usdReference: 'Ref. $2,798+',
    usdSavingsLabel: 'Introductory estimate · save from $1,399',
    qarPrice: 'QAR 5,000+',
    qarNote: 'Custom proposal after discovery',
    billingLabel: 'custom quote',
    ctaLabel: 'Discuss a project',
    features: [
      'Custom page and module architecture',
      'Customer accounts and private portals',
      'Admin dashboards and workflow tools',
      'Payment and third-party API scoping',
      'Expanded security and QA testing',
      'Launch planning and documentation',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design',
    index: '01',
    category: 'Web Design',
    title: 'Responsive Business Websites',
    summary:
      'Clear information architecture, custom visual systems, and mobile-first layouts built so prospective customers quickly understand what you offer and how to reach you.',
    deliverables: [
      'Custom layout & brand alignment',
      'Mobile, tablet & desktop breakpoints',
      'Accessible navigation and forms',
    ],
  },
  {
    id: 'booking-portals',
    index: '02',
    category: 'Systems',
    title: 'Booking Systems & Portals',
    summary:
      'Functional consultation scheduling, authenticated customer portals, and role-protected admin dashboards backed by server-side validation and persistent data storage.',
    deliverables: [
      'Real-time slot conflict checks',
      'Secure password hashing & sessions',
      'Enquiry & booking management views',
    ],
  },
  {
    id: 'seo-foundations',
    index: '03',
    category: 'Growth',
    title: 'SEO & Performance Foundations',
    summary:
      'Semantic HTML, descriptive page titles, meta descriptions, XML sitemaps, robots.txt, and structured data prepared honestly for search discovery—never promising guaranteed rankings.',
    deliverables: [
      'Schema.org JSON-LD markup',
      'Dynamic sitemap & OpenGraph tags',
      'Optimised image sizing & lazy loading',
    ],
  },
  {
    id: 'delivery-qa',
    index: '04',
    category: 'Delivery',
    title: 'QA Audit & Client Handover',
    summary:
      'Every project ships with clean source code, environment configuration templates, deployment guidance, and a candid testing report documenting what still needs external credentials.',
    deliverables: [
      'Functional & responsive QA checklist',
      'Hosting & domain connection guide',
      'Clear post-launch maintenance notes',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    summary:
      'We gather your business details, target audience, required pages, brand assets, and third-party integration needs.',
  },
  {
    number: '02',
    title: 'Plan & Scope',
    summary:
      'Structure the sitemap, copywriting tone, visual direction, milestones, and a transparent proposal with no hidden fees.',
  },
  {
    number: '03',
    title: 'Design & Build',
    summary:
      'Develop the responsive interface, connect backend forms, booking slots, authentication, and SEO metadata cleanly.',
  },
  {
    number: '04',
    title: 'Audit & Handover',
    summary:
      'Test across screen sizes, resolve defects, document external API requirements, and prepare complete deployment files.',
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'velocity-auto-demo',
    title: 'VÉLOCITY Auto Studio',
    category: 'Concept Demo',
    disclosure:
      'Self-initiated concept demonstration — not a commissioned client project.',
    summary:
      'A responsive service-business website concept exploring automotive detailing packages, visual hierarchy, process walkthroughs, and booking enquiry capture.',
    highlights: [
      'Dark editorial aesthetic with crisp contrast',
      'Structured detailing service showcase',
      'Mobile-friendly booking request layout',
    ],
    imageUrl: '/src/assets/images/demo_velocity_auto_1798179153107.jpg',
    externalUrl: 'https://fascinating-kitsune-802aac.netlify.app/',
    hasInteractivePreview: true,
  },
  {
    id: 'trustbridge-platform',
    title: 'TrustBridge Client & Admin Platform',
    category: 'Web Application',
    disclosure:
      'Included working reference implementation inside this deliverable.',
    summary:
      'Full-stack website architecture combining public marketing pages, real-time consultation booking, customer account access, and a secured admin operations console.',
    highlights: [
      'Express backend API with input validation',
      'Hashed credentials & in-memory Bearer auth',
      'Live enquiry & booking status workflows',
    ],
    imageUrl: '/src/assets/images/service_enterprise_portal_1798179153205.jpg',
  },
  {
    id: 'service-blueprint',
    title: 'Responsive Multi-Page Architecture',
    category: 'Service Website',
    disclosure:
      'Design system and conversion layout blueprint available for client customisation.',
    summary:
      'Structured around clear headings, accessible contrast, fast-loading typography, and straightforward customer conversion paths across phones, tablets, and desktops.',
    highlights: [
      'Zero horizontal overflow across viewports',
      'Currency toggle supporting USD and QAR',
      'Semantic HTML and structured data setup',
    ],
    imageUrl: '/src/assets/images/service_web_architecture_1798179151366.jpg',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-timeline',
    question: 'How long does a website project take?',
    answer:
      'Timing depends on page count, content readiness, and required integrations. Once your brief and supplied assets are confirmed, a realistic milestone schedule is agreed before development starts.',
  },
  {
    id: 'faq-domain',
    question: 'Are domain registration and hosting included?',
    answer:
      'No—domain registration, hosting, paid third-party subscriptions, taxes, and ongoing maintenance are quoted separately so you keep direct ownership and full visibility over renewal costs.',
  },
  {
    id: 'faq-whatsapp',
    question: 'Can you add WhatsApp, phone, and online booking?',
    answer:
      'Yes. Click-to-call (+94722999820), direct WhatsApp messaging, and the built-in consultation booking workflow are active and can be updated anytime via server environment variables.',
  },
  {
    id: 'faq-payments',
    question: 'Is online payment processing live out of the box?',
    answer:
      'No fake charges are simulated. The checkout flow is structured for Stripe integration and clearly informs visitors until you supply your real STRIPE_SECRET_KEY and webhook configuration.',
  },
  {
    id: 'faq-seo',
    question: 'Will my website appear first on Google?',
    answer:
      'No web designer can honestly guarantee a #1 Google position. This project implements SEO-ready foundations—unique titles, meta descriptions, sitemap, robots.txt, semantic headings, and JSON-LD schema—to prepare the site for indexing.',
  },
  {
    id: 'faq-languages',
    question: 'Can you build bilingual websites (e.g., Arabic and English)?',
    answer:
      'Yes, bilingual and right-to-left (RTL) layouts can be scoped as part of your project. Final translated copy and proofreading should be reviewed before launch.',
  },
  {
    id: 'faq-maintenance',
    question: 'Do you provide updates and maintenance after launch?',
    answer:
      'Post-launch updates, security patches, backups, and feature extensions can be arranged separately depending on your update frequency and hosting setup.',
  },
  {
    id: 'faq-pricing',
    question: 'What do the "Ref." amounts next to USD prices mean?',
    answer:
      'USD "Ref." amounts are comparison reference figures, not claims of previous sale prices. Publish promotional discounts only if they reflect your genuine standard rates.',
  },
];

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];

export const DELIVERY_CHECKLIST = {
  externalConfigRequired: [
    {
      name: 'Contact Email & SMTP',
      envVars: 'CONTACT_RECEIVER_EMAIL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS',
      status: 'Placeholder Active',
      note: 'Enquiries save to the server database immediately. Outbound email notifications require SMTP credentials.',
    },
    {
      name: 'WhatsApp & Phone Links',
      envVars: 'BUSINESS_WHATSAPP_NUMBER, BUSINESS_PHONE_NUMBER',
      status: 'Active (+94722999820)',
      note: 'Confirmed with phone and WhatsApp number +94722999820 (wa.me/94722999820). Override via environment variables anytime.',
    },
    {
      name: 'Online Payments (Stripe)',
      envVars: 'STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET',
      status: 'Configuration Needed',
      note: 'Payment endpoint safely returns HTTP 503 with setup instructions rather than simulating fake charges.',
    },
    {
      name: 'Admin Passcode Override',
      envVars: 'ADMIN_PASSCODE',
      status: 'One-Time Setup Available',
      note: 'Set ADMIN_PASSCODE in production secrets, or claim the initial admin password through the Admin Setup screen.',
    },
    {
      name: 'Production Domain & HTTPS',
      envVars: 'APP_URL',
      status: 'Configuration Needed',
      note: 'Connect your domain in hosting DNS and set APP_URL so sitemap.xml and canonical URLs point to your live HTTPS domain.',
    },
  ],
  qaTests: [
    { area: 'All routes & navigation', result: 'Pass', detail: 'Home, Services, Packages, Work, Process, Booking, Contact, Portal, Admin, Delivery, Privacy, and Terms render cleanly via SPA routing.' },
    { area: 'Enquiry form backend submission', result: 'Pass', detail: 'Validates required fields, email format, and message length; persists to server store and returns reference ID or clear error.' },
    { area: 'Consultation booking & slot conflict check', result: 'Pass', detail: 'Queries live slot availability per date, rejects double-booked slots with HTTP 409, and saves confirmed booking reference.' },
    { area: 'Customer registration & login', result: 'Pass', detail: 'Hashes passwords with crypto.scryptSync + unique random salt; verifies with timingSafeEqual; holds Bearer token in JS memory only.' },
    { area: 'Admin setup & protected dashboard', result: 'Pass', detail: 'One-time bootstrap form hashes initial admin password when ADMIN_PASSCODE is unset; locks permanently once claimed.' },
    { area: 'No fake payment / success states', result: 'Pass', detail: 'Stripe endpoint returns clear 503 notice until configured; forms never display success on network/validation failure.' },
    { area: 'WhatsApp / phone / email links', result: 'Pass', detail: 'Email uses real configured address (qatadah1715@gmail.com); phone and WhatsApp show honest placeholders until env vars are added.' },
    { area: 'Responsive mobile, tablet & desktop', result: 'Pass', detail: 'Fluid grids, accessible mobile navigation drawer, ≥44px touch targets, and overflow-x clip safeguard.' },
    { area: 'Images & broken-image resilience', result: 'Pass', detail: 'All visual assets generated locally under /src/assets/images/ with zero fragile external Unsplash URLs plus styled fallbacks.' },
    { area: 'SEO & indexing foundations', result: 'Pass', detail: 'Unique title/meta per route, OpenGraph/Twitter tags, dynamic /sitemap.xml, /robots.txt, canonical links, and JSON-LD schema.' },
    { area: 'Security safeguards', result: 'Pass', detail: 'Input validation, rate limiting, no innerHTML/dangerouslySetInnerHTML, safe error messages, path confinement, and nosniff headers.' },
    { area: 'Reduced motion & accessibility', result: 'Pass', detail: 'Semantic landmarks, visible focus-visible rings, aria attributes, WCAG AA contrast, and prefers-reduced-motion compliance.' },
  ],
};
