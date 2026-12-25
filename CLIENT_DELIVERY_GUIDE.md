# TrustBridge Solutions — Client Delivery Guide

## 1. Project Overview
Full-stack website and digital platform built with React 19, Vite 8, Tailwind CSS v4, TypeScript, and Express (`server.ts`).

### Pages & Features Included
- **Home (`/`)**: Full-screen architectural hero with floating glassmorphic capability tiles, services overview, packages (USD/QAR toggle), filterable selected work, process, and FAQs.
- **Services (`/services`)**: Responsive web design, booking/portals, SEO foundations, and QA handover deliverables.
- **Packages (`/packages`)**: Basic, Professional, Premium, and Enterprise tiers with indicative USD & QAR estimates.
- **Work (`/work`)**: Filterable showcase with interactive modal preview for the *VÉLOCITY Auto Studio* self-initiated concept demo.
- **Process (`/process`)**: Four-stage workflow and FAQ accordions.
- **Booking (`/booking`)**: Live consultation slot availability checker backed by `/api/bookings/available-slots` and conflict-checked `POST /api/bookings`.
- **Contact (`/contact`)**: Validated enquiry form backed by `POST /api/enquiries` with honeypot spam guard, unique reference generation, and honest Stripe readiness check.
- **Client Portal (`/portal`)**: Real customer registration & sign-in (`crypto.scryptSync` + `timingSafeEqual`), in-memory Bearer token session, personal enquiries/bookings view, and booking cancellation.
- **Admin Console (`/admin`)**: One-time first-run password setup (locked once claimed or overridden by `ADMIN_PASSCODE`), enquiry status/notes editor, booking status manager, record deletion, and live integration readiness checklist.
- **Delivery & QA Report (`/delivery`)**: Downloadable delivery summary and quality assurance matrix.
- **Legal (`/privacy`, `/terms`)**: Editable Privacy Policy and Terms of Service templates with placeholder markers.

## 2. Folder Structure
```text
trustbridge-solutions/
├── index.html                  # SEO meta, OpenGraph, fonts, JSON-LD
├── metadata.json               # App identity manifest
├── package.json                # Scripts (dev, build, start, lint)
├── .env.example                # Environment variable placeholders
├── server.ts                   # Express API, auth, dynamic sitemap/robots, Vite middleware
├── CLIENT_DELIVERY_GUIDE.md    # This guide
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/aistudio/        # TrustBridge Solutions logo asset
├── src/
│   ├── main.tsx
│   ├── index.css               # Tailwind v4 tokens & motion safeguards
│   ├── App.tsx                 # SPA router & shared state
│   ├── lib/                    # types.ts, catalog.ts, seo.ts
│   ├── assets/images/          # Generated high-res local imagery
│   └── components/             # Modular pages & accessible UI components
└── data/
    └── store.json              # Created automatically at runtime
```

## 3. Installation & Local Development
```bash
npm install
cp .env.example .env
# Edit .env with your desired settings (do not commit .env)
npm run dev
```
The server runs on `http://localhost:3000`.

## 4. Production Build & Hosting
```bash
npm run build
NODE_ENV=production npm start
```
> Note: On Node.js versions prior to native TypeScript stripping, start with `NODE_ENV=production npx tsx server.ts` or compile `server.ts` with `esbuild`.

### Recommended Hosting Platforms
- **Cloud Run / Railway / Render / Fly.io**: Supports Node.js + persistent volume (mount `/data` if keeping JSON storage).
- **VPS (Ubuntu + PM2 + Nginx/Caddy)**: Reverse proxy port `3000` with automatic Let's Encrypt HTTPS certificates.

## 5. Connecting Your Custom Domain
1. Add your domain inside your hosting provider's dashboard.
2. Create the DNS records requested by your host (`A`/`AAAA` or `CNAME`).
3. Confirm automatic HTTPS/TLS certificate issuance.
4. Set `APP_URL="https://yourdomain.com"` in your production environment so `/sitemap.xml` and `/robots.txt` emit the exact live HTTPS URL.

## 6. Database Setup & Scaling
Out of the box, records persist in `data/store.json` (created automatically with atomic temp-file writes). For high-traffic or multi-instance production deployments, replace `readStore()` and `writeStore()` in `server.ts` with **PostgreSQL** (via Drizzle or Prisma) or **Firebase Firestore** using parameterized queries and environment-stored connection strings.

## 7. API & Environment Variables Required Before Commercial Launch
| Variable | Purpose | Status in Deliverable |
| --- | --- | --- |
| `APP_URL` | Canonical HTTPS URL for sitemap & SEO | Placeholder |
| `ADMIN_PASSCODE` | Strong passcode protecting `/admin` | Optional (one-time setup available when unset) |
| `CONTACT_RECEIVER_EMAIL` | Destination inbox for enquiries | Defaults to `qatadah1715@gmail.com` |
| `BUSINESS_PHONE_NUMBER` | Click-to-call phone number | Defaults to `0722999820` |
| `BUSINESS_WHATSAPP_NUMBER` | Direct WhatsApp link (international digits) | Defaults to `94722999820` (`+94`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Automated email alerts on submit | Needs provider credentials |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Real online card checkout | Needs Stripe account keys |

## 8. Security & Performance Summary
- Passwords hashed with `crypto.scryptSync` and unique 16-byte random salts; verified with `crypto.timingSafeEqual`.
- Bearer session tokens signed with HMAC-SHA256 using an ephemeral server secret fallback and held strictly in React/JS memory (never `localStorage`/`sessionStorage`).
- Rate limiting on enquiry, booking, registration, and login routes; hidden honeypot spam field on enquiries.
- All user inputs validated and length-capped server-side; zero raw `innerHTML`/`dangerouslySetInnerHTML` usage.
- Static files served with path traversal confinement and safe headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).
- High-resolution imagery stored locally under `/src/assets/images/` with `loading="lazy"` on below-the-fold images and styled CSS fallbacks.
- Full `prefers-reduced-motion` support and compositor-only (`transform`) animations.

## 9. Remaining Items & Maintenance
- Replace placeholder legal text (`[LEGAL_REGISTRATION_PLACEHOLDER]`, `[INSERT_LAUNCH_DATE]`, `[INSERT_GOVERNING_COUNTRY_OR_JURISDICTION]`) in `src/components/LegalView.tsx`.
- Configure real business phone, WhatsApp number, and office address.
- Verify SMTP email delivery and live Stripe checkout before accepting automated notifications or online payments.
- Back up `data/store.json` (or your production database) regularly and run `npm audit` monthly to keep dependencies patched.
- This site is NOT live on a public custom domain until you deploy it and verify DNS/HTTPS.
