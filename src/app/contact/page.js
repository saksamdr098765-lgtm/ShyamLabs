import ContactClient from "./ContactClient";
import { contactSchema } from "@/schema/contactSchema";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Shyam Budget Friendly Labs in Sector 21 Panchkula for test bookings, home collection, and digital reports support.",
  alternates: {
    canonical: "https://www.shyambudgetfriendlylabs.com/contact",
  },
  openGraph: {
    title: "Contact Shyam Labs",
    description: "Get in touch for diagnostic test booking, doorstep collection, and report support.",
    url: "https://www.shyambudgetfriendlylabs.com/contact",
    siteName: "Shyam Labs",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Shyam Budget Friendly Labs",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Shyam Labs",
    description: "Get in touch for diagnostic test booking, doorstep collection, and report support.",
    images: ["/og-default.jpg"],
  },
};

export default function ContactPage() {
  return (
    <>
      {contactSchema.map((schema, index) => (
        <script
          key={schema["@id"] || index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
      <ContactClient />
    </>
  );
}
