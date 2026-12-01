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

  const isIndexable = test.indexable === true;

  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: isIndexable,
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
    badge: "Home Sample Collection",
    title: `${test.name} in Panchkula`,
    description:
      test.description ||
      test.shortDescription ||
      `Book ${test.name} with home sample collection in Panchkula. Tests are processed at a partner laboratory. Price: ₹${test.price} (subject to master price list).`,
    reportTime: SITE_CONFIG.trustFlags.reportTimeText,
    homeCollection: "Available in Panchkula",
    trustPoints: [
      "Home Sample Collection",
      "Digital Reports",
      `₹${test.price} (subject to master price list)`,
      "Tests processed at a partner laboratory",
    ],
    bookButton: `Book ${test.name}`,
    phone: `tel:${SITE_CONFIG.phone}`,
  };

  const effectiveQuickFacts = test.quickFacts || {
    sample: test.sampleType || "Blood Sample",
    reportTime: SITE_CONFIG.trustFlags.reportTimeText,
    fasting: test.fasting ? "10-12 Hrs Fasting" : "Not Required",
    homeCollection: "Available in Panchkula",
    ageGroup: "All Age Groups",
  };

  const effectiveWhyChooseUs = test.whyChooseUs || {
    title: `${test.name} — Sample Collection & Reporting`,
    description: `Home sample collection in Panchkula. Tests are processed at a partner laboratory.`,
    items: [
      {
        title: "Home Sample Collection",
        description: "Doorstep sample collection available in Panchkula.",
      },
      {
        title: "Published Test Price",
        description: `Listed test price is ₹${test.price} (subject to master price list).`,
      },
      {
        title: "Digital Reports",
        description: `Digital test reports are shared via WhatsApp. ${SITE_CONFIG.trustFlags.reportTimeText}.`,
      },
      {
        title: "Partner Lab Processing",
        description: "Tests are processed at a partner laboratory.",
      },
    ],
  };

  const effectiveBookingProcess = test.bookingProcess || {
    title: `How to Book Your ${test.name} in Panchkula`,
    description: `Schedule home sample collection or visit our Sector 21, Panchkula collection centre.`,
    steps: [
      {
        title: "Select Test",
        description: `Select ${test.name} and submit your booking request via WhatsApp or phone.`,
      },
      {
        title: "Sample Collection",
        description: "Sample collection at your home in Panchkula or at Booth 199, Sector 21, Panchkula.",
      },
      {
        title: "Partner Lab Testing",
        description: "Tests are processed at a partner laboratory.",
      },
      {
        title: "Receive Report",
        description: `${SITE_CONFIG.trustFlags.reportTimeText}.`,
      },
    ],
  };

  const effectivePricePreview = test.pricePreview || {
    title: `${test.name} Price in Panchkula`,
    description: `Listed price for ${test.name} (subject to master price list). Home sample collection available in Panchkula.`,
    price: test.price,
  };

  const effectiveCTA = test.cta || {
    title: `Book ${test.name} in Panchkula`,
    description: `Home sample collection available in Panchkula, with digital report delivery. Contact Shyam Labs to schedule an appointment.`,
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
