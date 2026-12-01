import SITE_CONFIG from "@/app/siteConfig";
import PageBreadcrumb from "@/app/components/PageBreadcrumb";
import { BASE_URL, makeBreadcrumbSchema, makeWebPageSchema } from "@/schema/schemaHelpers";

const url = `${BASE_URL}/privacy-policy`;

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Shyam Budget Friendly Labs handles contact inquiries, WhatsApp test bookings, health assessment inputs, analytics cookies, and embedded maps.",
  alternates: {
    canonical: url,
  },
  openGraph: {
    title: "Privacy Policy | Shyam Labs",
    description:
      "Privacy practices for Shyam Budget Friendly Labs regarding contact enquiries, WhatsApp booking, and website analytics.",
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

export default function PrivacyPolicyPage() {
  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: "Privacy Policy | Shyam Labs",
      description: metadata.description,
    }),
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: "Privacy Policy", href: "/privacy-policy" },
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
              { name: "Privacy Policy", href: "/privacy-policy" },
            ]}
          />

          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Applies to {SITE_CONFIG.url} operated by {SITE_CONFIG.fullName}
          </p>

          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700 sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-slate-900">1. Overview</h2>
              <p className="mt-2">
                {SITE_CONFIG.fullName} provides diagnostic test information, collection centre details, and home sample collection booking support via phone and WhatsApp. This page explains accurately what information is collected when you browse our website or submit an enquiry.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">2. Contact &amp; Booking Enquiries</h2>
              <p className="mt-2">
                When you fill in the contact enquiry form (name, phone number, optional email, test or package name, and message) and click submit, the website formats your message locally in your browser and opens WhatsApp (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">wa.me</code>) so you can send the enquiry directly to {SITE_CONFIG.phone}. The website itself does not store form submissions in an online web database.
              </p>
              <p className="mt-2">
                Similarly, clicking any WhatsApp booking button or calling {SITE_CONFIG.phone} connects you directly via WhatsApp or your phone dialer. Information you choose to share during scheduling (such as your pickup address, preferred slot, and test selection) is used to coordinate sample collection and share diagnostic reports via WhatsApp or email.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">3. Self-Guided Health Assessment Tool</h2>
              <p className="mt-2">
                Inputs selected inside the interactive Health Assessment tool (health concern category, symptom area, age bracket, gender, symptom duration, and selected conditions) remain strictly inside your active browser session memory while suggestions are generated. Those inputs are not uploaded to a backend server or saved in browser cookies by this website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">4. Analytics, Advertising Tags &amp; Embedded Maps</h2>
              <p className="mt-2">
                This website loads Google Analytics 4 (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">G-GD0EY5KGY1</code>) and Google Ads conversion tagging (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">AW-18240277765</code>) using Google&apos;s <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">gtag.js</code> script to measure aggregate page traffic and click events (such as WhatsApp or phone CTA clicks). Google tags may set standard analytics and ad-measurement cookies in your browser.
              </p>
              <p className="mt-2">
                When you view or load the interactive map embed in the footer or on the Contact page, your browser connects to Google Maps (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">google.com/maps/embed</code>), which is governed by Google&apos;s privacy terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">5. Your Choices</h2>
              <p className="mt-2">
                You may control or clear cookies through your browser settings, and you may opt out of Google Analytics measurement via browser privacy controls or Google&apos;s opt-out tools. You may also contact us directly by phone without using website forms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900">6. Contact Details</h2>
              <p className="mt-2">
                For questions regarding test bookings or privacy inquiries, contact:
              </p>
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
