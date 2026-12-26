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
    usdReference: '',
    usdSavingsLabel: '',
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
    usdReference: '',
    usdSavingsLabel: '',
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
    usdPrice: '$1,111',
    usdReference: '',
    usdSavingsLabel: '',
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
    usdPricePrefix: 'Starting from',
    usdPrice: '$1,999',
    usdReference: '',
    usdSavingsLabel: '',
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
    route: '/services/web-design',
    index: '01',
    category: 'Web Design',
    title: 'Responsive Business Websites',
    summary:
      'Clear information architecture, custom visual systems, and mobile-first layouts built so prospective customers quickly understand what you offer and how to reach you.',
    longSummary:
      'Your website is often the first place a customer evaluates your credibility. We design structured, mobile-first business websites tailored to your real services, brand identity, and customer journey—making it straightforward for visitors to trust your business and get in touch on any device.',
    audience:
      'Small businesses, service providers, agencies, and growing companies that need a modern website built to earn trust and generate direct enquiries.',
    benefits: [
      'Consistent visual hierarchy that highlights your core value within seconds',
      'Smooth, readable layouts across phones, tablets, laptops, and large monitors',
      'Prominent WhatsApp, email, and click-to-call actions placed where visitors decide',
      'Semantic HTML and accessible contrast for every visitor',
    ],
    deliverables: [
      'Custom layout & brand alignment',
      'Mobile, tablet & desktop breakpoints',
      'Accessible navigation and contact flows',
    ],
  },
  {
    id: 'booking-portals',
    route: '/services/booking-portals',
    index: '02',
    category: 'Systems',
    title: 'Booking Systems & Portals',
    summary:
      'Functional consultation scheduling, authenticated customer portals, and role-protected admin dashboards backed by server-side validation and persistent data storage.',
    longSummary:
      'When your business needs more than brochure pages, we build structured web applications with real backend logic—including appointment slot availability checks, customer accounts, and role-protected admin management screens so you can manage requests cleanly.',
    audience:
      'Service firms, consultancies, clinics, studios, and B2B teams looking to organize bookings or customer records inside one reliable platform.',
    benefits: [
      'Prevents double-booked consultation slots with server-side conflict checks',
      'Password hashing with scrypt and unique salt for secure customer authentication',
      'In-memory Bearer session tokens and role-protected admin management endpoints',
      'Clear separation between public website pages and backend API routes',
    ],
    deliverables: [
      'Real-time slot conflict checks',
      'Secure password hashing & sessions',
      'Protected client & admin management views',
    ],
  },
  {
    id: 'seo-foundations',
    route: '/services/seo-foundations',
    index: '03',
    category: 'Growth',
    title: 'SEO & Performance Foundations',
    summary:
      'Semantic HTML, descriptive page titles, meta descriptions, XML sitemaps, robots.txt, and structured data prepared honestly for search discovery—never promising guaranteed rankings.',
    longSummary:
      'Good technical SEO starts with clean structure, fast rendering, and honest metadata. Every page we deliver is prepared with unique titles, concise descriptions, logical heading hierarchy, OpenGraph social cards, canonical URLs, and crawlable sitemap files ready for Google Search Console submission.',
    audience:
      'Businesses targeting customers in Qatar, Sri Lanka, or international markets that want clean indexing readiness without inflated ranking promises.',
    benefits: [
      'Unique SEO titles, meta descriptions, and canonical tags across every route',
      'Schema.org JSON-LD structured data describing your services and FAQs',
      'XML sitemap and robots.txt configured for clean search engine crawling',
      'Optimised local assets, lazy loading, and responsive image sizing',
    ],
    deliverables: [
      'Schema.org JSON-LD markup',
      'Dynamic sitemap & OpenGraph tags',
      'Optimised image sizing & lazy loading',
    ],
  },
  {
    id: 'delivery-qa',
    route: '/services/delivery-qa',
    index: '04',
    category: 'Delivery',
    title: 'QA Audit & Client Handover',
    summary:
      'Every project ships with clean source code, environment configuration templates, deployment guidance, and a candid testing report documenting what still needs external credentials.',
    longSummary:
      'A website is only ready for launch once links, layouts, metadata, and security basics have been carefully checked. We deliver complete source code with practical documentation covering installation, hosting, domain DNS setup, environment variables, and ongoing maintenance.',
    audience:
      'Business owners and teams who want full ownership of their source code plus clear, honest documentation on how to deploy and maintain it.',
    benefits: [
      'Complete, readable codebase with zero vendor lock-in',
      'Clear .env.example template separating secrets from source code',
      'Transparent QA report marking passed checks and external setup items',
      'Deployment instructions covering GitHub Pages, Node.js hosting, and custom domains',
    ],
    deliverables: [
      'Functional & responsive QA checklist',
      'Hosting & domain connection guide',
      'Clear post-launch maintenance notes',
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Direct Communication, Zero Friction',
    summary:
      'Reach us straight on WhatsApp (+94 72 299 9820) or email (qatadah1715@gmail.com) instead of waiting behind ticket queues or generic forms.',
  },
  {
    title: 'Transparent Scope & Currency Options',
    summary:
      'Compare Basic, Professional, Premium, and Enterprise starting estimates in both USD and QAR before committing to a written proposal.',
  },
  {
    title: 'Honest Integrations & Claims',
    summary:
      'We never invent reviews, fake statistics, guaranteed Google rankings, or simulated payment confirmations. External keys are disclosed clearly.',
  },
  {
    title: 'Complete Source Code Ownership',
    summary:
      'Every deliverable includes clean, documented code, SEO foundations, environment examples, and a candid QA handover report.',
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
      'Yes. Direct WhatsApp messaging (+94 72 299 9820), direct email (qatadah1715@gmail.com), click-to-call links, and the optional booking workflow are ready and can be customized anytime via environment variables.',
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
      status: 'Email Active (qatadah1715@gmail.com)',
      note: 'Direct email links open qatadah1715@gmail.com with a pre-filled subject. Outbound server SMTP notifications require SMTP credentials.',
    },
    {
      name: 'WhatsApp & Phone Links',
      envVars: 'BUSINESS_WHATSAPP_NUMBER, BUSINESS_PHONE_NUMBER',
      status: 'Active (+94 72 299 9820)',
      note: 'Direct WhatsApp links open wa.me/94722999820 with a pre-filled enquiry message. Override via environment variables anytime.',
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
    { area: 'All routes & navigation', result: 'Pass', detail: 'Home, About, Services, Individual Service Pages, Why Choose Us, Packages, Work, Process, FAQ, Booking, Contact, Portal, Admin, Delivery, Privacy, and Terms render cleanly via SPA routing.' },
    { area: 'Direct Contact page (no old enquiry form)', result: 'Pass', detail: 'Old enquiry form and POST /api/enquiries route removed completely; replaced with clickable WhatsApp and Email contact cards.' },
    { area: 'Consultation booking & slot conflict check', result: 'Pass', detail: 'Queries live slot availability per date, rejects double-booked slots with HTTP 409, and saves confirmed booking reference.' },
    { area: 'Customer registration & login', result: 'Pass', detail: 'Hashes passwords with crypto.scryptSync + unique random salt; verifies with timingSafeEqual; holds Bearer token in JS memory only.' },
    { area: 'Admin setup & protected dashboard', result: 'Pass', detail: 'One-time bootstrap form hashes initial admin password when ADMIN_PASSCODE is unset; locks permanently once claimed.' },
    { area: 'No fake payment / success states', result: 'Pass', detail: 'Stripe endpoint returns clear 503 notice until configured; forms never display success on network/validation failure.' },
    { area: 'WhatsApp / phone / email links', result: 'Pass', detail: 'All buttons and icons point to wa.me/94722999820 (with pre-filled message), tel:+94722999820, and mailto:qatadah1715@gmail.com (with subject line).' },
    { area: 'Responsive mobile, tablet & desktop', result: 'Pass', detail: 'Fluid grids, accessible mobile navigation drawer, ≥44px touch targets, and overflow-x clip safeguard.' },
    { area: 'Images & broken-image resilience', result: 'Pass', detail: 'All visual assets generated locally under /src/assets/images/ with zero fragile external Unsplash URLs plus styled fallbacks.' },
    { area: 'SEO & indexing foundations', result: 'Pass', detail: 'Unique title/meta per route, OpenGraph/Twitter tags, /sitemap.xml, /robots.txt, canonical links, and JSON-LD schema.' },
    { area: 'Security safeguards', result: 'Pass', detail: 'Input validation, rate limiting, no innerHTML/dangerouslySetInnerHTML, safe error messages, path confinement, and nosniff headers.' },
    { area: 'Reduced motion & accessibility', result: 'Pass', detail: 'Semantic landmarks, visible focus-visible rings, aria attributes, WCAG AA contrast, and prefers-reduced-motion compliance.' },
  ],
};
