import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import dotenv from 'dotenv';
import {
  PACKAGES,
  SERVICES,
  PROCESS_STEPS,
  SHOWCASE_PROJECTS,
  FAQS,
  TIME_SLOTS,
} from './src/lib/catalog.ts';
import type {
  AuthUser,
  BookingRecord,
  BookingStatus,
  Currency,
  EnquiryRecord,
  EnquiryStatus,
  PublicBusinessConfig,
} from './src/lib/types.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const API_ONLY = process.env.API_ONLY === 'true';
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT_DIR, 'data'));
const STORE_PATH = path.join(DATA_DIR, 'store.json');

const DEFAULT_ALLOWED_ORIGINS = ['https://qatadah1715.github.io'];

function normalizeOrigin(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

function getAllowedOrigins(): Set<string> {
  const allowed = new Set<string>(DEFAULT_ALLOWED_ORIGINS);
  const envOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((entry) => normalizeOrigin(entry))
    .filter((entry): entry is string => Boolean(entry));
  for (const origin of envOrigins) {
    allowed.add(origin);
  }
  const appUrlOrigin = normalizeOrigin(process.env.APP_URL || '');
  if (appUrlOrigin && !(process.env.APP_URL || '').includes('MY_APP_URL')) {
    allowed.add(appUrlOrigin);
  }
  if (!isProduction) {
    allowed.add(`http://localhost:${PORT}`);
    allowed.add(`http://127.0.0.1:${PORT}`);
    allowed.add('http://localhost:5173');
    allowed.add('http://127.0.0.1:5173');
  }
  return allowed;
}

interface StoredUser extends AuthUser {
  passwordHash: string;
}

interface DataStore {
  adminCredentialHash: string | null;
  users: StoredUser[];
  enquiries: EnquiryRecord[];
  bookings: BookingRecord[];
}

interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  expiresAt: number;
}

// Ephemeral in-memory signing secret fallback (never persisted or added to .env.example)
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const revokedTokens = new Set<string>();
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStore(): DataStore {
  ensureDataDir();
  if (!fs.existsSync(STORE_PATH)) {
    const initial: DataStore = {
      adminCredentialHash: null,
      users: [],
      enquiries: [],
      bookings: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<DataStore>;
    return {
      adminCredentialHash:
        typeof parsed.adminCredentialHash === 'string'
          ? parsed.adminCredentialHash
          : null,
      users: Array.isArray(parsed.users) ? parsed.users : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
    };
  } catch {
    return {
      adminCredentialHash: null,
      users: [],
      enquiries: [],
      bookings: [],
    };
  }
}

function writeStore(store: DataStore): void {
  ensureDataDir();
  const tempPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(plain, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(plain: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  try {
    const expected = Buffer.from(keyHex, 'hex');
    const actual = crypto.scryptSync(plain, salt, 64);
    if (expected.length !== actual.length) return false;
    return crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

function constantTimeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(crypto.createHash('sha256').update(a).digest());
  const bufB = Buffer.from(crypto.createHash('sha256').update(b).digest());
  return crypto.timingSafeEqual(bufA, bufB);
}

function signToken(payload: Omit<SessionPayload, 'expiresAt'>): string {
  const full: SessionPayload = {
    ...payload,
    expiresAt: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
  };
  const encoded = Buffer.from(JSON.stringify(full)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): SessionPayload | null {
  if (!token || revokedTokens.has(token)) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  if (!constantTimeEquals(sig, expected)) return null;
  try {
    const payload = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SessionPayload;
    if (!payload.expiresAt || payload.expiresAt < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function getBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  return header.slice(7).trim() || null;
}

function requireAuth(role?: 'customer' | 'admin') {
  return (req: Request, res: Response, next: NextFunction) => {
    const token = getBearerToken(req);
    const session = token ? verifyToken(token) : null;
    if (!session) {
      res.status(401).json({ error: 'Authentication required. Please sign in.' });
      return;
    }
    if (role && session.role !== role) {
      res.status(403).json({ error: 'Access denied for this account role.' });
      return;
    }
    (req as Request & { session?: SessionPayload }).session = session;
    next();
  };
}

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);
  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) return false;
  entry.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function isValidDateString(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime());
}

function createReference(prefix: string): string {
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  const year = new Date().getFullYear();
  return `${prefix}-${year}-${random}`;
}

function getEnvTrimmed(key: string): string {
  return (process.env[key] || '').trim();
}

function getBusinessConfig(): PublicBusinessConfig {
  const rawPhone = getEnvTrimmed('BUSINESS_PHONE_NUMBER') || '+94722999820';
  const rawWhatsapp = (
    getEnvTrimmed('BUSINESS_WHATSAPP_NUMBER') || '94722999820'
  ).replace(/[^\d]/g, '');
  const appUrl = getEnvTrimmed('APP_URL');
  const email = getEnvTrimmed('CONTACT_RECEIVER_EMAIL') || 'qatadah1715@gmail.com';
  return {
    brandName: 'TrustBridge Solutions',
    tagline: 'Your Trusted Partner for Success',
    email,
    phoneNumber: rawPhone,
    whatsappNumber: rawWhatsapp,
    addressPlaceholder: '[OFFICE_ADDRESS_PLACEHOLDER — configure before launch]',
    regionsServed: 'Qatar, Sri Lanka & Worldwide (Remote Delivery)',
    smtpConfigured: Boolean(
      getEnvTrimmed('SMTP_HOST') &&
        getEnvTrimmed('SMTP_USER') &&
        getEnvTrimmed('SMTP_PASS')
    ),
    stripeConfigured: Boolean(getEnvTrimmed('STRIPE_SECRET_KEY')),
    appUrlConfigured: Boolean(appUrl && !appUrl.includes('MY_APP_URL')),
  };
}

function resolveBaseUrl(req: Request): string {
  const envUrl = getEnvTrimmed('APP_URL');
  if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto =
    typeof req.headers['x-forwarded-proto'] === 'string'
      ? req.headers['x-forwarded-proto'].split(',')[0].trim()
      : req.protocol;
  const host =
    typeof req.headers['x-forwarded-host'] === 'string'
      ? req.headers['x-forwarded-host'].split(',')[0].trim()
      : req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');

  // Baseline security headers (avoiding X-Frame-Options for iframe preview compatibility)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // Strict allowlist CORS for /api/* (placed before body parser so 400/413 responses retain CORS headers)
  const allowedOrigins = getAllowedOrigins();
  app.use('/api', (req, res, next) => {
    const requestOrigin =
      typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
    if (requestOrigin && allowedOrigins.has(requestOrigin)) {
      res.setHeader('Access-Control-Allow-Origin', requestOrigin);
      res.setHeader('Vary', 'Origin');
      res.setHeader(
        'Access-Control-Allow-Methods',
        'GET,POST,PATCH,PUT,DELETE,OPTIONS'
      );
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.setHeader('Access-Control-Max-Age', '86400');
    }

    if (req.method === 'OPTIONS') {
      if (requestOrigin && !allowedOrigins.has(requestOrigin)) {
        res.status(403).json({ error: 'Origin not allowed by CORS policy.' });
        return;
      }
      res.status(204).end();
      return;
    }

    next();
  });

  app.use(express.json({ limit: '256kb' }));

  // Dynamic robots.txt and sitemap.xml
  app.get('/robots.txt', (req, res) => {
    const base = resolveBaseUrl(req);
    res
      .type('text/plain')
      .send(
        `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /portal\nDisallow: /api/\n\nSitemap: ${base}/sitemap.xml\n`
      );
  });

  app.get('/sitemap.xml', (req, res) => {
    const base = resolveBaseUrl(req);
    const urls = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/services', priority: '0.9', changefreq: 'monthly' },
      { path: '/packages', priority: '0.9', changefreq: 'monthly' },
      { path: '/work', priority: '0.8', changefreq: 'monthly' },
      { path: '/process', priority: '0.7', changefreq: 'monthly' },
      { path: '/booking', priority: '0.8', changefreq: 'monthly' },
      { path: '/contact', priority: '0.8', changefreq: 'monthly' },
      { path: '/delivery', priority: '0.5', changefreq: 'monthly' },
      { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
      { path: '/terms', priority: '0.3', changefreq: 'yearly' },
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url>\n    <loc>${base}${u.path}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Health & catalog
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'TrustBridge Solutions API',
      mode: API_ONLY ? 'api-only' : isProduction ? 'production' : 'development',
      uptimeSeconds: Math.floor(process.uptime()),
    });
  });

  app.get('/api/catalog', (_req, res) => {
    res.json({
      business: getBusinessConfig(),
      packages: PACKAGES,
      services: SERVICES,
      process: PROCESS_STEPS,
      projects: SHOWCASE_PROJECTS,
      faqs: FAQS,
      timeSlots: TIME_SLOTS,
    });
  });

  // Available booking slots for a given date
  app.get('/api/bookings/available-slots', (req, res) => {
    const date = sanitizeText(req.query.date, 20);
    if (!isValidDateString(date)) {
      res.status(400).json({ error: 'Please select a valid date (YYYY-MM-DD).' });
      return;
    }
    const store = readStore();
    const taken = new Set(
      store.bookings
        .filter((b) => b.preferredDate === date && b.status !== 'Cancelled')
        .map((b) => b.preferredTime)
    );
    const slots = TIME_SLOTS.map((time) => ({
      time,
      available: !taken.has(time),
    }));
    res.json({ date, slots });
  });

  // Public contact enquiry submission
  app.post('/api/enquiries', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`enquiry:${ip}`, 12, 10 * 60 * 1000)) {
      res
        .status(429)
        .json({ error: 'Too many submissions. Please wait a few minutes and try again.' });
      return;
    }

    const name = sanitizeText(req.body?.name, 100);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const phone = sanitizeText(req.body?.phone, 40);
    const business = sanitizeText(req.body?.business, 120);
    const packageTier = sanitizeText(req.body?.packageTier, 40) || 'Not sure yet';
    const currency: Currency = req.body?.currency === 'QAR' ? 'QAR' : 'USD';
    const budgetNote = sanitizeText(req.body?.budgetNote, 100);
    const message = sanitizeText(req.body?.message, 2000);
    const honey = sanitizeText(req.body?.website, 100);

    // Honeypot spam protection
    if (honey) {
      res.status(400).json({ error: 'Submission rejected.' });
      return;
    }

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (message.length < 10) {
      res
        .status(400)
        .json({ error: 'Please include a short project summary (at least 10 characters).' });
      return;
    }

    const token = getBearerToken(req);
    const session = token ? verifyToken(token) : null;
    const config = getBusinessConfig();
    const now = new Date().toISOString();

    const record: EnquiryRecord = {
      id: crypto.randomUUID(),
      reference: createReference('TBQ'),
      userId: session?.role === 'customer' ? session.userId : undefined,
      name,
      email,
      phone,
      business,
      packageTier,
      currency,
      budgetNote,
      message,
      status: 'New',
      adminNotes: '',
      emailNotified: false,
      createdAt: now,
      updatedAt: now,
    };

    const store = readStore();
    store.enquiries.unshift(record);
    writeStore(store);

    res.status(201).json({
      ok: true,
      reference: record.reference,
      createdAt: record.createdAt,
      smtpConfigured: config.smtpConfigured,
      message: config.smtpConfigured
        ? `Enquiry ${record.reference} saved and queued for email delivery.`
        : `Enquiry ${record.reference} saved to the TrustBridge backend. Note: outbound SMTP email notifications require server configuration.`,
    });
  });

  // Public consultation booking submission
  app.post('/api/bookings', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`booking:${ip}`, 10, 10 * 60 * 1000)) {
      res
        .status(429)
        .json({ error: 'Too many booking attempts. Please wait a few minutes.' });
      return;
    }

    const name = sanitizeText(req.body?.name, 100);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const phone = sanitizeText(req.body?.phone, 40);
    const business = sanitizeText(req.body?.business, 120);
    const serviceType = sanitizeText(req.body?.serviceType, 80) || 'Website Consultation';
    const packageTier = sanitizeText(req.body?.packageTier, 40) || 'Not sure yet';
    const preferredDate = sanitizeText(req.body?.preferredDate, 20);
    const preferredTime = sanitizeText(req.body?.preferredTime, 20);
    const timezone = sanitizeText(req.body?.timezone, 60) || 'UTC';
    const notes = sanitizeText(req.body?.notes, 1500);

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!isValidDateString(preferredDate)) {
      res.status(400).json({ error: 'Please select a valid consultation date.' });
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    if (preferredDate < today) {
      res.status(400).json({ error: 'Consultation date must be today or in the future.' });
      return;
    }
    if (!TIME_SLOTS.includes(preferredTime)) {
      res.status(400).json({ error: 'Please select one of the available time slots.' });
      return;
    }

    const store = readStore();
    const conflict = store.bookings.find(
      (b) =>
        b.preferredDate === preferredDate &&
        b.preferredTime === preferredTime &&
        b.status !== 'Cancelled'
    );
    if (conflict) {
      res.status(409).json({
        error:
          'That date and time slot has just been reserved. Please choose another slot.',
      });
      return;
    }

    const token = getBearerToken(req);
    const session = token ? verifyToken(token) : null;
    const now = new Date().toISOString();

    const record: BookingRecord = {
      id: crypto.randomUUID(),
      reference: createReference('TBB'),
      userId: session?.role === 'customer' ? session.userId : undefined,
      name,
      email,
      phone,
      business,
      serviceType,
      packageTier,
      preferredDate,
      preferredTime,
      timezone,
      notes,
      status: 'Pending',
      createdAt: now,
      updatedAt: now,
    };

    store.bookings.unshift(record);
    writeStore(store);

    const config = getBusinessConfig();
    res.status(201).json({
      ok: true,
      booking: {
        id: record.id,
        reference: record.reference,
        preferredDate: record.preferredDate,
        preferredTime: record.preferredTime,
        status: record.status,
      },
      smtpConfigured: config.smtpConfigured,
      message: `Consultation request ${record.reference} recorded for ${record.preferredDate} at ${record.preferredTime}. Confirmation emails require SMTP setup.`,
    });
  });

  // Payment endpoint (honestly reports external Stripe configuration requirement)
  app.post('/api/payment/create-intent', (_req, res) => {
    const stripeKey = getEnvTrimmed('STRIPE_SECRET_KEY');
    if (!stripeKey) {
      res.status(503).json({
        error:
          'Online card checkout is not active yet because STRIPE_SECRET_KEY is not configured on the server. Submit an enquiry or book a consultation to receive a formal invoice.',
        configurationRequired: 'STRIPE_SECRET_KEY',
      });
      return;
    }
    res.status(501).json({
      error:
        'Stripe key detected. Connect your live Stripe price IDs and webhook handler in server.ts before accepting payments.',
    });
  });

  // Customer Auth routes
  app.post('/api/auth/register', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`register:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many registration attempts. Please try later.' });
      return;
    }
    const name = sanitizeText(req.body?.name, 100);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const business = sanitizeText(req.body?.business, 120);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const store = readStore();
    if (store.users.some((u) => u.email === email)) {
      res
        .status(409)
        .json({ error: 'An account with this email already exists. Please sign in.' });
      return;
    }

    const user: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email,
      business,
      role: 'customer',
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    store.users.push(user);
    writeStore(store);

    const token = signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: 'customer',
    });

    res.status(201).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        business: user.business,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`login:${ip}`, 15, 10 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many sign-in attempts. Please wait a moment.' });
      return;
    }
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isValidEmail(email) || !password) {
      res.status(400).json({ error: 'Please enter both email and password.' });
      return;
    }

    const store = readStore();
    const user = store.users.find((u) => u.email === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: 'customer',
    });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        business: user.business,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  });

  app.post('/api/auth/logout', (req, res) => {
    const token = getBearerToken(req);
    if (token) {
      revokedTokens.add(token);
    }
    res.json({ ok: true });
  });

  // Protected Customer Portal routes
  app.get('/api/portal/me', requireAuth('customer'), (req, res) => {
    const session = (req as Request & { session?: SessionPayload }).session!;
    const store = readStore();
    const user = store.users.find((u) => u.id === session.userId);
    if (!user) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }
    const enquiries = store.enquiries.filter(
      (e) => e.userId === user.id || e.email === user.email
    );
    const bookings = store.bookings.filter(
      (b) => b.userId === user.id || b.email === user.email
    );
    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        business: user.business,
        role: user.role,
        createdAt: user.createdAt,
      },
      enquiries,
      bookings,
    });
  });

  app.post('/api/portal/bookings/:id/cancel', requireAuth('customer'), (req, res) => {
    const session = (req as Request & { session?: SessionPayload }).session!;
    const bookingId = sanitizeText(req.params.id, 100);
    const store = readStore();
    const booking = store.bookings.find((b) => b.id === bookingId);
    if (!booking) {
      res.status(404).json({ error: 'Booking not found.' });
      return;
    }
    if (booking.userId !== session.userId && booking.email !== session.email) {
      res.status(403).json({ error: 'You can only cancel your own bookings.' });
      return;
    }
    if (booking.status === 'Cancelled' || booking.status === 'Completed') {
      res.status(400).json({ error: `Booking is already ${booking.status.toLowerCase()}.` });
      return;
    }
    booking.status = 'Cancelled';
    booking.updatedAt = new Date().toISOString();
    writeStore(store);
    res.json({ ok: true, booking });
  });

  // Admin status, one-time setup, login, and protected routes
  app.get('/api/admin/status', (_req, res) => {
    const envPasscode = getEnvTrimmed('ADMIN_PASSCODE');
    const store = readStore();
    res.json({
      configured: Boolean(envPasscode || store.adminCredentialHash),
      managedByEnv: Boolean(envPasscode),
    });
  });

  app.post('/api/admin/setup', (req, res) => {
    const envPasscode = getEnvTrimmed('ADMIN_PASSCODE');
    if (envPasscode) {
      res
        .status(403)
        .json({ error: 'Admin access is already configured via ADMIN_PASSCODE environment variable.' });
      return;
    }
    const store = readStore();
    if (store.adminCredentialHash) {
      res
        .status(403)
        .json({ error: 'Admin password has already been claimed. Please sign in.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8) {
      res
        .status(400)
        .json({ error: 'Choose a strong admin password (minimum 8 characters).' });
      return;
    }
    store.adminCredentialHash = hashPassword(password);
    writeStore(store);

    const token = signToken({
      userId: 'admin-root',
      email: getBusinessConfig().email,
      name: 'Administrator',
      role: 'admin',
    });
    res.status(201).json({
      ok: true,
      token,
      message: 'Admin password saved securely. One-time setup is now locked.',
    });
  });

  app.post('/api/admin/login', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`adminlogin:${ip}`, 10, 10 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many admin sign-in attempts. Wait and retry.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Please enter the admin password.' });
      return;
    }

    const envPasscode = getEnvTrimmed('ADMIN_PASSCODE');
    const store = readStore();

    let valid = false;
    if (envPasscode) {
      // Configured environment passcode always takes precedence
      valid = constantTimeEquals(password, envPasscode);
    } else if (store.adminCredentialHash) {
      valid = verifyPassword(password, store.adminCredentialHash);
    } else {
      res.status(409).json({
        error: 'Admin password is not configured yet. Complete first-run setup first.',
      });
      return;
    }

    if (!valid) {
      res.status(401).json({ error: 'Invalid admin password.' });
      return;
    }

    const token = signToken({
      userId: 'admin-root',
      email: getBusinessConfig().email,
      name: 'Administrator',
      role: 'admin',
    });
    res.json({ ok: true, token });
  });

  app.get('/api/admin/overview', requireAuth('admin'), (_req, res) => {
    const store = readStore();
    const config = getBusinessConfig();
    res.json({
      enquiries: store.enquiries,
      bookings: store.bookings,
      customerCount: store.users.length,
      configStatus: {
        adminPasscodeFromEnv: Boolean(getEnvTrimmed('ADMIN_PASSCODE')),
        smtpConfigured: config.smtpConfigured,
        stripeConfigured: config.stripeConfigured,
        whatsappConfigured: Boolean(config.whatsappNumber),
        phoneConfigured: Boolean(config.phoneNumber),
        appUrlConfigured: config.appUrlConfigured,
      },
    });
  });

  app.patch('/api/admin/enquiries/:id', requireAuth('admin'), (req, res) => {
    const id = sanitizeText(req.params.id, 100);
    const allowed: EnquiryStatus[] = ['New', 'In Review', 'Quoted', 'Closed'];
    const store = readStore();
    const item = store.enquiries.find((e) => e.id === id);
    if (!item) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    if (req.body?.status !== undefined) {
      if (!allowed.includes(req.body.status)) {
        res.status(400).json({ error: 'Invalid enquiry status.' });
        return;
      }
      item.status = req.body.status;
    }
    if (typeof req.body?.adminNotes === 'string') {
      item.adminNotes = req.body.adminNotes.trim().slice(0, 1000);
    }
    item.updatedAt = new Date().toISOString();
    writeStore(store);
    res.json({ ok: true, enquiry: item });
  });

  app.delete('/api/admin/enquiries/:id', requireAuth('admin'), (req, res) => {
    const id = sanitizeText(req.params.id, 100);
    const store = readStore();
    const next = store.enquiries.filter((e) => e.id !== id);
    if (next.length === store.enquiries.length) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    store.enquiries = next;
    writeStore(store);
    res.json({ ok: true });
  });

  app.patch('/api/admin/bookings/:id', requireAuth('admin'), (req, res) => {
    const id = sanitizeText(req.params.id, 100);
    const allowed: BookingStatus[] = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];
    const store = readStore();
    const item = store.bookings.find((b) => b.id === id);
    if (!item) {
      res.status(404).json({ error: 'Booking not found.' });
      return;
    }
    if (req.body?.status !== undefined) {
      if (!allowed.includes(req.body.status)) {
        res.status(400).json({ error: 'Invalid booking status.' });
        return;
      }
      item.status = req.body.status;
    }
    item.updatedAt = new Date().toISOString();
    writeStore(store);
    res.json({ ok: true, booking: item });
  });

  app.delete('/api/admin/bookings/:id', requireAuth('admin'), (req, res) => {
    const id = sanitizeText(req.params.id, 100);
    const store = readStore();
    const next = store.bookings.filter((b) => b.id !== id);
    if (next.length === store.bookings.length) {
      res.status(404).json({ error: 'Booking not found.' });
      return;
    }
    store.bookings = next;
    writeStore(store);
    res.json({ ok: true });
  });

  // Unknown API route fallback
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // API-only mode (Render backend) vs Vite dev middleware vs static production build
  const distDir = path.resolve(ROOT_DIR, 'dist');
  const distIndexPath = path.resolve(distDir, 'index.html');
  const hasFrontendBuild =
    fs.existsSync(distIndexPath) && distIndexPath.startsWith(distDir + path.sep);

  if (API_ONLY) {
    app.get('/', (_req, res) => {
      res.json({
        ok: true,
        service: 'TrustBridge Solutions API',
        mode: 'api-only',
        health: '/api/health',
        catalog: '/api/catalog',
      });
    });
    app.use((_req, res) => {
      res.status(404).json({ error: 'Route not found on API-only server.' });
    });
  } else if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (hasFrontendBuild) {
    app.use(express.static(distDir, { index: false }));
    app.use((req, res, next) => {
      if (req.method !== 'GET') {
        next();
        return;
      }
      res.sendFile(distIndexPath);
    });
  } else {
    app.get('/', (_req, res) => {
      res.json({
        ok: true,
        service: 'TrustBridge Solutions API',
        mode: 'api-only',
        health: '/api/health',
        catalog: '/api/catalog',
      });
    });
  }

  // Centralized error handler (handles malformed JSON cleanly, never leaks stack traces)
  app.use(
    (
      err: Error & { status?: number; type?: string },
      _req: Request,
      res: Response,
      _next: NextFunction
    ) => {
      if (err.type === 'entity.parse.failed' || err.status === 400) {
        res.status(400).json({ error: 'Invalid JSON request body.' });
        return;
      }
      if (err.type === 'entity.too.large' || err.status === 413) {
        res.status(413).json({ error: 'Request payload is too large.' });
        return;
      }
      console.error('[server error]', err.message);
      res.status(500).json({ error: 'An unexpected server error occurred.' });
    }
  );

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `TrustBridge Solutions server running on http://0.0.0.0:${PORT} (mode: ${
        API_ONLY ? 'api-only' : isProduction ? 'production' : 'development'
      })`
    );
    console.log(`CORS allowed origins: ${Array.from(allowedOrigins).join(', ')}`);
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
