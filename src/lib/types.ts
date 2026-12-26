export type Currency = 'USD' | 'QAR';

export type PackageTier = 'Basic' | 'Professional' | 'Premium' | 'Enterprise';

export type EnquiryStatus = 'New' | 'In Review' | 'Quoted' | 'Closed';

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export type ServiceRoute =
  | '/services/web-design'
  | '/services/booking-portals'
  | '/services/seo-foundations'
  | '/services/delivery-qa';

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | ServiceRoute
  | '/why-us'
  | '/packages'
  | '/work'
  | '/process'
  | '/faq'
  | '/booking'
  | '/contact'
  | '/signin'
  | '/signup'
  | '/reset-password'
  | '/portal'
  | '/admin'
  | '/delivery'
  | '/privacy'
  | '/terms';

export interface ServicePackage {
  id: string;
  tier: PackageTier;
  kicker: string;
  summary: string;
  usdPricePrefix?: string;
  usdPrice: string;
  usdReference?: string;
  usdSavingsLabel?: string;
  qarPrice: string;
  qarNote: string;
  billingLabel: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  route: ServiceRoute;
  index: string;
  category: 'Web Design' | 'Systems' | 'Growth' | 'Delivery';
  title: string;
  summary: string;
  longSummary: string;
  audience: string;
  benefits: string[];
  deliverables: string[];
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: 'Concept Demo' | 'Web Application' | 'Service Website';
  disclosure: string;
  summary: string;
  highlights: string[];
  imageUrl: string;
  externalUrl?: string;
  hasInteractivePreview?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PublicBusinessConfig {
  brandName: string;
  tagline: string;
  email: string;
  phoneNumber: string | null;
  whatsappNumber: string | null;
  addressPlaceholder: string;
  regionsServed: string;
  smtpConfigured: boolean;
  stripeConfigured: boolean;
  appUrlConfigured: boolean;
}

export interface EnquiryRecord {
  id: string;
  reference: string;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  business: string;
  packageTier: string;
  currency: Currency;
  budgetNote: string;
  message: string;
  status: EnquiryStatus;
  adminNotes: string;
  emailNotified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BookingRecord {
  id: string;
  reference: string;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  business: string;
  serviceType: string;
  packageTier: string;
  preferredDate: string;
  preferredTime: string;
  timezone: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  business: string;
  role: 'customer' | 'admin';
  createdAt: string;
}

export interface AdminOverviewResponse {
  enquiries: EnquiryRecord[];
  bookings: BookingRecord[];
  customerCount: number;
  configStatus: {
    adminPasscodeFromEnv: boolean;
    smtpConfigured: boolean;
    stripeConfigured: boolean;
    whatsappConfigured: boolean;
    phoneConfigured: boolean;
    appUrlConfigured: boolean;
  };
}
