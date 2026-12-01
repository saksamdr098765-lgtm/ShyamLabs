import PackagesClient from "./PackagesClient";
import { packagesSchema } from "@/schema/packagesSchema";

export const metadata = {
  title: "Health Packages & Full Body Checkups in Panchkula",
  description:
    "Explore preventive health checkup packages and full body tests in Panchkula with home sample collection. Transparent pricing with digital reports on WhatsApp.",
  alternates: {
    canonical: "https://www.shyambudgetfriendlylabs.com/packages",
  },
  openGraph: {
    title: "Health Packages & Full Body Checkups in Panchkula",
    description:
      "Explore preventive health checkup packages and full body tests in Panchkula with home sample collection.",
    url: "https://www.shyambudgetfriendlylabs.com/packages",
    siteName: "Shyam Labs",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shyam Budget Friendly Labs Packages",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health Packages & Full Body Checkups in Panchkula",
    description:
      "Explore preventive health checkup packages and full body tests in Panchkula with home sample collection.",
    images: ["/og-default.jpg"],
  },
};

export default function PackagesPage() {
  return (
    <>
      {packagesSchema.map((schema, index) => (
        <script
          key={schema["@id"] || index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
      <PackagesClient />
    </>
  );
}
