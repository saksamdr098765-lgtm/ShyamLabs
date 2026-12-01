import {
  BASE_URL,
  BUSINESS_ID,
  makeWebPageSchema,
  makeBreadcrumbSchema,
  makeFaqSchema,
  toAbsoluteUrl,
} from "./schemaHelpers";

export function getPriceSchema(priceData) {
  const slug = priceData.slug;
  const url = `${BASE_URL}${priceData.seo?.canonical || `/prices/${slug}`}`;
  const title = priceData.hero?.title || priceData.seo?.title || "Blood Test Price";
  const description = priceData.seo?.description || priceData.hero?.subtitle || "";
  const offerPrice = priceData.priceCard?.offerPrice;

  const medicalTest = {
    "@context": "https://schema.org",
    "@type": "MedicalTest",
    "@id": `${url}#medicaltest`,
    name: title,
    description,
    url,
    ...(priceData.hero?.image ? { image: toAbsoluteUrl(priceData.hero.image) } : {}),
    provider: { "@id": BUSINESS_ID },
  };

  if (typeof offerPrice === "number" && offerPrice > 0) {
    medicalTest.offers = {
      "@type": "Offer",
      price: offerPrice,
      priceCurrency: "INR",
      url,
    };
  }

  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: title,
      description,
      image: priceData.hero?.image,
      mainEntity: { "@id": `${url}#medicaltest` },
    }),
    medicalTest,
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: "Diagnostic Tests", href: "/tests" },
      { name: title, href: `/prices/${slug}` },
    ]),
  ];

  const faqsList = priceData.faqs || priceData.faq;
  if (faqsList && faqsList.length > 0) {
    schemas.push(makeFaqSchema(url, faqsList));
  }

  return schemas;
}
