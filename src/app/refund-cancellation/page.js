import SITE_CONFIG from "@/app/siteConfig";
import PageBreadcrumb from "@/app/components/PageBreadcrumb";
import { BASE_URL, makeBreadcrumbSchema, makeWebPageSchema } from "@/schema/schemaHelpers";

const url = `${BASE_URL}/refund-cancellation`;
const isConfirmed = Boolean(SITE_CONFIG.trustFlags?.legalPagesConfirmed);

export const metadata = {
  title: "Refund & Cancellation Policy (Draft)",
  description: "Draft Refund and Cancellation Policy for Shyam Budget Friendly Labs awaiting client confirmation.",
  alternates: {
    canonical: url,
  },
  robots: {
    index: isConfirmed,
    follow: true,
  },
};

export default function RefundCancellationPage() {
  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: "Refund & Cancellation Policy",
      description: metadata.description,
    }),
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: "Refund & Cancellation Policy", href: "/refund-cancellation" },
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
              { name: "Refund & Cancellation Policy", href: "/refund-cancellation" },
            ]}
          />

          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-3 text-sm font-semibold text-amber-700">
            DRAFT — Awaiting client policy confirmation (`legalPagesConfirmed: false`)
          </p>

          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700 sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-slate-900">1. Appointment Cancellation</h2>
              <p className="mt-2">
                Cut-off time before a scheduled home sample collection or walk-in slot to cancel without charges: [CLIENT TO CONFIRM — e.g., hours before slot / before phlebotomist dispatch].
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">2. Rescheduling</h2>
              <p className="mt-2">
                Rescheduling policy and notice window via phone or WhatsApp ({SITE_CONFIG.phone}): [CLIENT TO CONFIRM].
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">3. Refunds &amp; Processing Timelines</h2>
              <p className="mt-2">
                Eligibility for refunds once sample collection has or has not occurred, home visit/conveyance deduction (if applicable), and refund settlement timeline (business days): [CLIENT TO CONFIRM].
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">4. Contact for Cancellations</h2>
              <p className="mt-2">
                To request a cancellation or rescheduling while confirming exact policy details, contact {SITE_CONFIG.fullName} at {SITE_CONFIG.phone} or {SITE_CONFIG.email}.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
