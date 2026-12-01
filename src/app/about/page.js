import AboutClient from "./AboutClient";
import { aboutSchema } from "@/schema/aboutSchema";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Shyam Budget Friendly Labs in Panchkula, our mission, transparent pricing, and diagnostic testing services.",
  alternates: {
    canonical: "https://www.shyambudgetfriendlylabs.com/about",
  },
  openGraph: {
    title: "About Shyam Labs",
    description: "Learn about Shyam Budget Friendly Labs in Panchkula, our mission, and diagnostic services.",
    url: "https://www.shyambudgetfriendlylabs.com/about",
    siteName: "Shyam Labs",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "About Shyam Budget Friendly Labs",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Shyam Labs",
    description: "Learn about Shyam Budget Friendly Labs in Panchkula, our mission, and diagnostic services.",
    images: ["/og-default.jpg"],
  },
};

export default function AboutPage() {
  return (
    <>
      {aboutSchema.map((schema, index) => (
        <script
          key={schema["@id"] || index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
      <AboutClient />
    </>
  );
}
