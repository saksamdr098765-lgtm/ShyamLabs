import SITE_CONFIG from "@/app/siteConfig";
import PageBreadcrumb from "@/app/components/PageBreadcrumb";
import { BASE_URL, makeBreadcrumbSchema, makeWebPageSchema } from "@/schema/schemaHelpers";

const url = `${BASE_URL}/terms`;
const isConfirmed = Boolean(SITE_CONFIG.trustFlags?.legalPagesConfirmed);

export const metadata = {
  title: "Terms & Conditions (Draft)",
  description: "Draft Terms and Conditions for Shyam Budget Friendly Labs awaiting client policy confirmation.",
  alternates: {
    canonical: url,
  },
  robots: {
    index: isConfirmed,
    follow: true,
  },
};

export default function TermsPage() {
  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: "Terms & Conditions",
      description: metadata.description,
    }),
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: "Terms & Conditions", href: "/terms" },
    ]),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main className="bg-white pt-28 pb-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <PageBreadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Terms & Conditions", href: "/terms" },
            ]}
          />

          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm font-semibold text-amber-700">
            DRAFT — Awaiting client review (`legalPagesConfirmed: false`)
          </p>

          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700 sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-slate-900">1. Service Operator</h2>
              <p className="mt-2">
                Services advertised on {SITE_CONFIG.url} are coordinated by {SITE_CONFIG.fullName}, located at {SITE_CONFIG.address.full} (Phone: {SITE_CONFIG.phone}, Email: {SITE_CONFIG.email}). Registered business entity / proprietor details: [CLIENT TO CONFIRM].
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">2. Test Bookings, Home Collection &amp; Turnaround</h2>
              <p className="mt-2">
                All diagnostic bookings requested via phone, contact enquiry, or WhatsApp are subject to slot confirmation. Sample collection fees, distance surcharge rules (if any beyond confirmed Panchkula sectors), and minimum order thresholds: [CLIENT TO CONFIRM].
              </p>
              <p className="mt-2">
                Samples are processed at a partner laboratory ([CLIENT TO CONFIRM partner lab details]). Report delivery timelines depend on the specific assay and sample adequacy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">3. Pricing &amp; Payment Terms</h2>
              <p className="mt-2">
                Displayed test and package rates are subject to confirmation against the active master price schedule at the time of booking. Accepted payment modes (UPI, cash at collection, online payment rules) and invoicing terms: [CLIENT TO CONFIRM].
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">4. Governing Law &amp; Jurisdiction</h2>
              <p className="mt-2">
                Jurisdiction and dispute resolution forum (e.g., Panchkula, Haryana): [CLIENT TO CONFIRM].
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
