import React from "react";
import Hero from "./components/Hero";
import QuickFacts from "./components/QuickFacts";
import WhyChooseUs from "./components/WhyChooseUs";
import TestDetails from "./components/TestDetails";
import Preparation from "./components/Preparation";
import BookingProcess from "./components/BookingProcess";
import PricePreview from "./components/PricePreview";
import RelatedTests from "./components/RelatedTest";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import { tests } from "@/app/data/tests";
import { notFound } from "next/navigation";
import SITE_CONFIG from "@/app/siteConfig";

export async function generateStaticParams() {
  return (tests || []).map((test) => ({
    slug: test.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const test = (tests || []).find((t) => t.slug === slug);

  if (!test) return {};

  const url = `${SITE_CONFIG.url}/tests/${test.slug}`;
  const rawTitle =
    test.seo?.title ||
    test.hero?.title ||
    `${test.name} in Panchkula - Price, Normal Range & Home Collection`;
  const cleanTitle = rawTitle
    .replace(/\s*\|\s*(Shyam Labs|Shyam Budget Friendly Labs|Shyam Pathology Lab)\s*$/i, "")
    .trim();
  const description =
    test.seo?.description ||
    test.shortDescription ||
    test.hero?.description ||
    test.description ||
    `Book ${test.name} at ₹${test.price} with doorstep sample collection in Panchkula from Shyam Labs. Fast digital reports.`;
  const image = test.hero?.image
    ? `${SITE_CONFIG.url}${test.hero.image}`
    : `${SITE_CONFIG.url}/og-default.jpg`;

  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: cleanTitle,
      description,
      url,
      siteName: SITE_CONFIG.name,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: test.hero?.imageAlt || test.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description,
      images: [image],
    },
  };
}

export default async function TestSlugPage({ params }) {
  const { slug } = await params;
  const test = (tests || []).find((t) => t.slug === slug);

  if (!test) {
    notFound();
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_CONFIG.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Diagnostic Tests",
        item: `${SITE_CONFIG.url}/tests`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: test.name,
        item: `${SITE_CONFIG.url}/tests/${test.slug}`,
      },
    ],
  };

  const effectiveHero = test.hero || {
    badge: "Home Sample Collection Available",
    title: `${test.name} in Panchkula`,
    description:
      test.description ||
      test.shortDescription ||
      `Book ${test.name} with convenient home sample collection in Panchkula from Shyam Labs. Affordable price of ₹${test.price} with fast digital reports.`,
    reportTime: test.reportTime || "Reports typically within 24 hours",
    homeCollection: "Available in Panchkula",
    trustPoints: [
      "Home Sample Collection",
      "Digital Reports",
      `₹${test.price} Test Price`,
      "Partner Lab Processing",
    ],
    bookButton: `Book ${test.name}`,
    phone: `tel:${SITE_CONFIG.phone}`,
  };

  const effectiveQuickFacts = test.quickFacts || {
    sample: test.sampleType || "Blood Sample",
    reportTime: test.reportTime || "Reports typically within 24 hours",
    fasting: test.fasting ? "10-12 Hrs Fasting" : "Not Required",
    homeCollection: "Available in Panchkula",
    ageGroup: "All Age Groups",
  };

  const effectiveWhyChooseUs = test.whyChooseUs || {
    title: `Why Choose Shyam Labs for ${test.name}?`,
    description: `Convenient sample collection, accurate partner laboratory testing, and transparent pricing in Panchkula.`,
    items: [
      {
        title: "Home Sample Collection",
        description: "Doorstep phlebotomy service across Panchkula.",
      },
      {
        title: "Affordable Pricing",
        description: `Published test price of ₹${test.price} with transparent billing.`,
      },
      {
        title: "Digital Report Delivery",
        description: "Receive PDF diagnostic test reports directly on WhatsApp.",
      },
      {
        title: "Partner Lab Processing",
        description: "All patient samples are processed at an accredited partner laboratory.",
      },
    ],
  };

  const effectiveBookingProcess = test.bookingProcess || {
    title: `How to Book Your ${test.name} in Panchkula`,
    description: `Booking diagnostic tests with Shyam Labs is fast and simple.`,
    steps: [
      {
        title: "Select Test",
        description: `Select ${test.name} and submit your booking request online or via call.`,
      },
      {
        title: "Sample Collection",
        description: "A phlebotomist arrives at your home in Panchkula to collect your sample.",
      },
      {
        title: "Partner Lab Testing",
        description: "Your specimen is transported and tested under controlled laboratory conditions.",
      },
      {
        title: "Receive Report",
        description: "Your digital test report is delivered within the standard turnaround period.",
      },
    ],
  };

  const effectivePricePreview = test.pricePreview || {
    title: `${test.name} Price in Panchkula`,
    description: `Check the latest price for ${test.name} and schedule convenient doorstep sample collection in Panchkula.`,
    price: test.price,
  };

  const effectiveCTA = test.cta || {
    title: `Book ${test.name} with Home Collection`,
    description: `Convenient doorstep sample collection in Panchkula with digital report delivery. Contact Shyam Labs to schedule your appointment.`,
    buttonText: `Book ${test.name}`,
  };

  const effectiveRelatedTests =
    test.relatedTests ||
    (tests || [])
      .filter((t) => t.category === test.category && t.slug !== test.slug)
      .slice(0, 4)
      .map((t) => t.slug);

  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <Hero hero={effectiveHero} slug={slug} testName={test.name} />
      <QuickFacts quickFacts={effectiveQuickFacts} />
      <WhyChooseUs whyChooseUs={effectiveWhyChooseUs} />
      {test.testDetails && <TestDetails testDetails={test.testDetails} />}
      {test.preparation && <Preparation preparation={test.preparation} />}
      <BookingProcess bookingProcess={effectiveBookingProcess} />
      <PricePreview test={test} pricePreview={effectivePricePreview} slug={slug} />
      {effectiveRelatedTests?.length > 0 && (
        <RelatedTests relatedTests={effectiveRelatedTests} />
      )}
      {test.faq && <FAQ faq={test.faq} />}
      <CTA cta={effectiveCTA} slug={slug} testName={test.name} />
    </main>
  );
}
