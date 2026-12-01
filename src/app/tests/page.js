import Link from "next/link";
import { FiHome, FiChevronRight, FiActivity } from "react-icons/fi";
import { tests } from "@/app/data/tests";
import SITE_CONFIG from "@/app/siteConfig";
import TestsClient from "./TestsClient";
import { BASE_URL, makeWebPageSchema, makeBreadcrumbSchema } from "@/schema/schemaHelpers";

const totalTestsCount = (tests || []).length;
const indexableTests = (tests || []).filter((t) => t.indexable !== false);

export const metadata = {
  title: "Diagnostic Blood & Urine Tests in Panchkula - Price List & Home Collection",
  description: `Browse ${totalTestsCount} diagnostic blood and urine tests available at Shyam Budget Friendly Labs in Panchkula. Check listed prices, preparation requirements, and schedule doorstep sample collection.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/tests`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Diagnostic Blood & Urine Tests in Panchkula - Price List & Home Collection",
    description: `Browse ${totalTestsCount} diagnostic blood and urine tests available at Shyam Budget Friendly Labs in Panchkula. Check listed prices, preparation requirements, and schedule doorstep sample collection.`,
    url: `${SITE_CONFIG.url}/tests`,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_CONFIG.url}/og-default.jpg`,
        width: 1200,
        height: 630,
        alt: "Diagnostic Blood Tests in Panchkula - Shyam Budget Friendly Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diagnostic Blood & Urine Tests in Panchkula - Price List & Home Collection",
    description: `Browse ${totalTestsCount} diagnostic blood and urine tests available at Shyam Budget Friendly Labs in Panchkula. Check listed prices, preparation requirements, and schedule doorstep sample collection.`,
    images: [`${SITE_CONFIG.url}/og-default.jpg`],
  },
};

export default function TestsHubPage() {
  const url = `${BASE_URL}/tests`;
  const webPageSchema = makeWebPageSchema({
    url,
    type: "CollectionPage",
    name: "Diagnostic Blood & Urine Tests in Panchkula",
    description: metadata.description,
    image: SITE_CONFIG.ogImage,
  });

  const breadcrumbSchema = makeBreadcrumbSchema(url, [
    { name: "Home", href: "/" },
    { name: "Diagnostic Tests", href: "/tests" },
  ]);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#itemlist`,
    name: "Diagnostic Blood & Urine Tests",
    description:
      "Directory of indexable diagnostic laboratory tests and profiles available in Panchkula.",
    numberOfItems: indexableTests.length,
    itemListElement: indexableTests.map((test, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${BASE_URL}/tests/${test.slug}`,
      name: test.name,
    })),
  };

  return (
    <main className="bg-white min-h-screen">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListSchema),
        }}
      />

      {/* Hero Header Section */}
      <section className="bg-gradient-to-b from-blue-50/70 via-slate-50/40 to-white border-b border-slate-200/60 pt-24 pb-8 sm:pt-28 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Visible Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
            <ol className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <li>
                <Link
                  href="/"
                  className="flex items-center gap-1 hover:text-[#0A4F8A] transition-colors"
                >
                  <FiHome size={13} />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <FiChevronRight size={12} className="text-slate-400" />
              </li>
              <li className="text-slate-800 font-bold" aria-current="page">
                Diagnostic Tests
              </li>
            </ol>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-[#0A4F8A] text-xs font-bold uppercase tracking-wider mb-4">
            <FiActivity size={13} />
            <span>{totalTestsCount} Diagnostic Investigations</span>
          </div>

          {/* Exactly One H1 */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Diagnostic Blood &amp; Urine Tests in Panchkula
          </h1>

          {/* Unique Intro (60-100 words: exactly 93 words) */}
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 font-normal">
            Shyam Budget Friendly Labs provides a comprehensive catalogue of diagnostic
            blood and urine tests in Panchkula, with reliable home sample collection
            and prompt digital reports on WhatsApp. From essential baseline health
            markers like Complete Blood Count (CBC) and Erythrocyte Sedimentation Rate
            (ESR) to detailed lipid profiles, blood sugar assays (HbA1c &amp; Fasting
            Glucose), thyroid function tests, liver panels (LFT), and kidney
            evaluations (KFT), all tests are processed at a partner laboratory using
            standardized quality protocols. Browse by clinical category or search
            below to review test parameters, sample preparation guidelines, and
            transparent budget-friendly pricing.
          </p>
        </div>
      </section>

      {/* Interactive Hub Grid Component */}
      <TestsClient tests={tests} />
    </main>
  );
}
