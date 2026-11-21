import React from "react";
import HealthAssessmentPage from "./HealthAssesmentClient";
import { healthAssessmentSchema } from "@/schema/healthAssessmentSchema";
import SITE_CONFIG from "@/app/siteConfig";

export const metadata = {
  title: "Health Assessment & Blood Test Recommendations",
  description:
    "Choose your symptoms or health concern to receive personalized blood test recommendations and book diagnostic checkups in Panchkula.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/health-assesment`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Health Assessment & Blood Test Recommendations",
    description:
      "Find the right blood tests based on your symptoms or health concern.",
    url: `${SITE_CONFIG.url}/health-assesment`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Health Assessment - Shyam Budget Friendly Labs",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health Assessment & Blood Test Recommendations",
    description:
      "Find the right blood tests based on your symptoms or health concern.",
    images: ["/og-default.jpg"],
  },
};

export default function page() {
  return (
    <main className="bg-white">
      {healthAssessmentSchema.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
      <HealthAssessmentPage />
    </main>
  );
}
