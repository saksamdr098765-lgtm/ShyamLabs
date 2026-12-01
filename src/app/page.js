import dynamic from "next/dynamic";
import Hero from "./components/Hero";
import PopularTests from "./components/PopularTests";
import WhyShyamLabs from "./components/WhyShyamLabs";
import DiagnosticTechnology from "./components/DaignosticTechnology";
import Blogs from "./components/Blogs";
import Testimonials from "./components/Testimonials";
import { homeSchema } from "@/schema/homeSchema";

const WeekendOffers = dynamic(() => import("./components/WeekendOffers"));
const PopularPackages = dynamic(() => import("./components/PopularPackages"));
const TestCategories = dynamic(() => import("./components/TestCategories"));
const CTA = dynamic(() => import("./components/CTA"));

export const metadata = {
  title: {
    absolute: "Shyam Labs – Diagnostic Centre & Blood Tests in Panchkula",
  },
  description:
    "Book blood tests and health checkups with Shyam Labs. Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request. Fast digital reports on WhatsApp.",
  alternates: {
    canonical: "https://www.shyambudgetfriendlylabs.com/",
  },
  openGraph: {
    title: "Shyam Labs – Diagnostic Centre & Blood Tests in Panchkula",
    description:
      "Book blood tests and health checkups with Shyam Labs. Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request. Fast digital reports on WhatsApp.",
    url: "https://www.shyambudgetfriendlylabs.com/",
    siteName: "Shyam Labs",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shyam Budget Friendly Labs",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shyam Labs – Diagnostic Centre & Blood Tests in Panchkula",
    description:
      "Book blood tests and health checkups with Shyam Labs. Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request. Fast digital reports on WhatsApp.",
    images: ["/og-default.jpg"],
  },
};

export default function Home() {
  return (
    <>
      {homeSchema.map((schema, index) => (
        <script
          key={schema["@id"] || index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
      <Hero />
      <PopularTests />
      <WeekendOffers />
      <PopularPackages />
      <TestCategories />
      <WhyShyamLabs />
      <DiagnosticTechnology />
      <Blogs />
      <Testimonials />
      <CTA />
    </>
  );
}
