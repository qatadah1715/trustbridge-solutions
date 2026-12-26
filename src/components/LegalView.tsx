import { CONTACT_EMAIL, buildEmailUrl } from '../lib/contact.ts';

interface LegalViewProps {
  type: 'privacy' | 'terms';
}

export function LegalView({ type }: LegalViewProps) {
  const isPrivacy = type === 'privacy';

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-white min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <div>
          <p className="text-xs font-semibold text-[#0046ad] mb-2">
            Template legal notice · Review before production launch
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#07152e] tracking-tight">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
          <p className="mt-2 text-xs text-slate-500">
            Last updated: [INSERT_LAUNCH_DATE] · Entity: TrustBridge Solutions
            ([LEGAL_REGISTRATION_PLACEHOLDER])
          </p>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <div>
              <h2 className="font-display font-bold text-lg text-[#07152e] mb-2">
                1. Information We Collect
              </h2>
              <p>
                When you submit an enquiry, reserve a consultation slot, or create a
                Client Portal account, we collect only the details you provide (name,
                email address, optional phone/WhatsApp number, business name, and project
                notes). Account passwords are hashed using scrypt with a unique salt and
                are never stored in plain text.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#07152e] mb-2">
                2. How We Use Information
              </h2>
              <p>
                Submitted information is used solely to respond to enquiries, coordinate
                consultation appointments, prepare requested proposals, and display your
                own records inside the Client Portal. We do not sell personal data to
                third parties.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#07152e] mb-2">
                3. Data Retention &amp; Requests
              </h2>
              <p>
                To request access to, correction of, or deletion of your enquiry or
                account data, email{' '}
                <a
                  href={buildEmailUrl()}
                  className="text-[#0046ad] underline"
                >
                  {CONTACT_EMAIL}
                </a>
                . Replace this address and add your applicable regional privacy terms
                before publishing.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <div>
              <h2 className="font-display font-bold text-lg text-[#07152e] mb-2">
                1. Estimates &amp; Scope
              </h2>
              <p>
                Package pricing displayed on this website represents indicative starting
                estimates in USD or QAR. Final pricing, deliverables, revision limits, and
                timelines are confirmed in a written project proposal before work begins.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#07152e] mb-2">
                2. Third-Party Services
              </h2>
              <p>
                Domain registrations, hosting plans, SMTP email services, payment gateway
                fees, and licensed stock or software subscriptions are billed separately
                unless explicitly included in your signed agreement.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#07152e] mb-2">
                3. Search Rankings &amp; Availability
              </h2>
              <p>
                TrustBridge Solutions implements technical SEO best practices to prepare
                websites for search engine indexing, but does not guarantee specific
                ranking positions or commercial revenue outcomes.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#07152e] mb-2">
                4. Governing Jurisdiction
              </h2>
              <p>
                [INSERT_GOVERNING_COUNTRY_OR_JURISDICTION] — review and customise these
                terms with qualified legal counsel prior to commercial launch.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
