import { Download, CheckCircle2, AlertTriangle } from 'lucide-react';
import { DELIVERY_CHECKLIST } from '../lib/catalog.ts';

const STRUCTURE_TEXT = `trustbridge-solutions/
├── index.html                  # SEO meta, OpenGraph, fonts, JSON-LD
├── metadata.json               # App identity manifest
├── package.json                # dev/build/start/lint scripts
├── .env.example                # Environment variable template
├── server.ts                   # Express API, auth, sitemap, Vite middleware
├── CLIENT_DELIVERY_GUIDE.md    # Setup, hosting, domain & maintenance notes
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/aistudio/        # Client logo asset
├── src/
│   ├── main.tsx
│   ├── index.css               # Tailwind v4 tokens & motion safeguards
│   ├── App.tsx                 # SPA router & shared session state
│   ├── lib/                    # types.ts, catalog.ts, seo.ts
│   ├── assets/images/          # Generated local high-res brand imagery
│   └── components/             # Modular views & accessible UI components
└── data/
    └── store.json              # Created automatically at runtime (git-ignored)`;

export function DeliveryView() {
  function downloadChecklist() {
    const lines = [
      '# TrustBridge Solutions — Client Delivery & QA Summary',
      '',
      '## QA Testing Report',
      ...DELIVERY_CHECKLIST.qaTests.map(
        (t) => `- [${t.result}] **${t.area}**: ${t.detail}`
      ),
      '',
      '## Features Requiring External Configuration',
      ...DELIVERY_CHECKLIST.externalConfigRequired.map(
        (c) => `- **${c.name}** (${c.envVars}): ${c.status} — ${c.note}`
      ),
      '',
      '## Deployment Quickstart',
      '1. Run `npm install`',
      '2. Copy `.env.example` to `.env` and fill in your real values',
      '3. Run `npm run build`',
      '4. Run `npm start` (serves on port 3000 with Express)',
      '5. Point your custom domain DNS to your host with HTTPS enabled',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'TrustBridge-Delivery-QA-Report.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-slate-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0046ad] mb-3 tracking-wide">
              Handover documentation
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#07152e] tracking-tight">
              Client Delivery &amp; QA Report.
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              This page documents the verified test suite, project structure, hosting
              instructions, and every integration requiring your external credentials.
            </p>
          </div>
          <button
            type="button"
            onClick={downloadChecklist}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#07152e] hover:bg-[#0046ad] text-white text-sm font-semibold cursor-pointer transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download Report (.md)
          </button>
        </div>

        {/* External Configuration Required */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle className="w-5 h-5 text-[#f46a00]" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl text-[#07152e]">
              Features Requiring External Configuration
            </h2>
          </div>
          <div className="divide-y divide-slate-200">
            {DELIVERY_CHECKLIST.externalConfigRequired.map((item) => (
              <div
                key={item.name}
                className="py-4 flex flex-col lg:flex-row lg:items-start justify-between gap-3"
              >
                <div className="max-w-2xl">
                  <p className="font-semibold text-sm text-[#07152e]">{item.name}</p>
                  <p className="text-xs font-mono text-slate-500 mt-1 break-all">
                    {item.envVars}
                  </p>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {item.note}
                  </p>
                </div>
                <span className="text-xs font-semibold text-amber-800 whitespace-nowrap">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* QA Testing Report */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl text-[#07152e]">
              Quality Assurance Test Results
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[640px]">
              <thead className="border-b border-slate-200 text-xs text-slate-500">
                <tr>
                  <th className="py-3 pr-4 font-semibold">Check</th>
                  <th className="py-3 pr-4 font-semibold">Result</th>
                  <th className="py-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {DELIVERY_CHECKLIST.qaTests.map((t) => (
                  <tr key={t.area}>
                    <td className="py-3.5 pr-4 font-medium text-[#07152e] whitespace-nowrap">
                      {t.area}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-emerald-700 whitespace-nowrap">
                      {t.result}
                    </td>
                    <td className="py-3.5 text-xs text-slate-600 leading-relaxed">
                      {t.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Folder Structure & Deployment Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#07152e] text-slate-200 rounded-2xl p-6 sm:p-7 overflow-x-auto">
            <h2 className="font-display font-bold text-lg text-white mb-4">
              Project Folder Structure
            </h2>
            <pre className="font-mono text-xs leading-relaxed whitespace-pre">
              {STRUCTURE_TEXT}
            </pre>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-5 text-sm text-slate-600 leading-relaxed">
            <div>
              <h2 className="font-display font-bold text-lg text-[#07152e] mb-2">
                Installation &amp; Deployment
              </h2>
              <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm">
                <li>Install dependencies with <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">npm install</code>.</li>
                <li>Copy <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">.env.example</code> to <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">.env</code> and set real secrets.</li>
                <li>Run <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">npm run build</code> to compile the Vite frontend bundle.</li>
                <li>Start production server with <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">NODE_ENV=production npm start</code> (or <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">npx tsx server.ts</code> on older Node runtimes).</li>
                <li>Connect your domain DNS with HTTPS/TLS enabled (Cloud Run, Railway, Render, Fly.io, or VPS behind Nginx/Caddy).</li>
              </ol>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <h3 className="font-display font-bold text-base text-[#07152e] mb-1.5">
                Database &amp; Maintenance
              </h3>
              <p className="text-xs sm:text-sm">
                By default, enquiries, bookings, and hashed user accounts persist locally in{' '}
                <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">data/store.json</code>.
                For high-traffic or multi-instance production hosting, replace the{' '}
                <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">readStore</code> /{' '}
                <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">writeStore</code>{' '}
                helpers in <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">server.ts</code>{' '}
                with PostgreSQL or Firestore. Back up data regularly and run{' '}
                <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">npm audit</code>{' '}
                during monthly maintenance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
