import SITE_CONFIG from "@/app/siteConfig";
import PageBreadcrumb from "@/app/components/PageBreadcrumb";
import { BASE_URL, makeBreadcrumbSchema, makeWebPageSchema } from "@/schema/schemaHelpers";

const url = `${BASE_URL}/medical-disclaimer`;

export const metadata = {
  title: "Medical Disclaimer",
  description:
    "Important medical disclaimer for Shyam Budget Friendly Labs: educational content notice, partner laboratory processing, reference range guidance, and physician consultation.",
  alternates: {
    canonical: url,
  },
  openGraph: {
    title: "Medical Disclaimer | Shyam Labs",
    description:
      "Medical information notice, reference range variations, and partner laboratory processing details.",
    url,
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shyam Budget Friendly Labs",
      },
    ],
  },
};

export default function MedicalDisclaimerPage() {
  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: "Medical Disclaimer | Shyam Labs",
      description: metadata.description,
    }),
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: "Medical Disclaimer", href: "/medical-disclaimer" },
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
              { name: "Medical Disclaimer", href: "/medical-disclaimer" },
            ]}
          />

          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Medical Disclaimer
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Important notice for visitors and patients of {SITE_CONFIG.fullName}
          </p>

          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700 sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-slate-900">1. General Information Only — Not Medical Advice</h2>
              <p className="mt-2">
                All descriptions of diagnostic tests, health checkup packages, symptoms, test preparations, and health articles published on {SITE_CONFIG.url} are provided strictly for general educational and informational purposes. Content on this website is not a substitute for professional medical advice, clinical diagnosis, or treatment.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">2. Reference Ranges &amp; Report Interpretation</h2>
              <p className="mt-2">
                Laboratory reference ranges vary across laboratories, testing methodologies, analyzers, patient age, sex, and clinical context. Any numerical reference intervals mentioned on informational pages are general examples only — <strong>the specific reference range printed on your own official laboratory report always applies</strong>.
              </p>
              <p className="mt-2">
                Do not start, stop, or adjust any medication, diet, or treatment solely on the basis of website articles or unguided reading of numbers. Always consult a qualified physician or healthcare provider to interpret your test reports alongside your symptoms and medical history.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">3. Sample Collection &amp; Partner Laboratory Processing</h2>
              <p className="mt-2">
                {SITE_CONFIG.fullName} operates a diagnostic collection centre at {SITE_CONFIG.address.full} and arranges home sample collection in Panchkula (with Chandigarh, Mohali, and Zirakpur subject to confirmation on request). Diagnostic samples collected through our service are processed at a partner laboratory.
              </p>
              <p className="mt-2">
                This website makes no representation or claim regarding laboratory accreditation or third-party certifications unless expressly stated with verified details.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">4. Emergency Notice</h2>
              <p className="mt-2">
                Diagnostic website pages and booking channels are not intended for medical emergencies. If you experience urgent or severe symptoms, please seek immediate medical attention at the nearest hospital or emergency department.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">5. Contact</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li><strong>Centre:</strong> {SITE_CONFIG.fullName}</li>
                <li><strong>Address:</strong> {SITE_CONFIG.address.full}</li>
                <li><strong>Phone / WhatsApp:</strong> {SITE_CONFIG.phone}</li>
                <li><strong>Email:</strong> {SITE_CONFIG.email}</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
