import {
  BASE_URL,
  BUSINESS_ID,
  makeWebPageSchema,
  makeBreadcrumbSchema,
  makeFaqSchema,
  toAbsoluteUrl,
} from "./schemaHelpers";

export function getTestSchema(test) {
  const url = `${BASE_URL}/tests/${test.slug}`;
  const description =
    test.seo?.description ||
    test.shortDescription ||
    test.hero?.description ||
    test.description ||
    `Book ${test.name} with home sample collection in Panchkula.`;

  const isIndexable = test.indexable === true;

  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: test.name,
      description,
      image: test.hero?.image,
      ...(isIndexable ? { mainEntity: { "@id": `${url}#medicaltest` } } : {}),
    }),
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: "Diagnostic Tests", href: "/tests" },
      { name: test.name, href: `/tests/${test.slug}` },
    ]),
  ];

  if (isIndexable) {
    const medicalTest = {
      "@context": "https://schema.org",
      "@type": "MedicalTest",
      "@id": `${url}#medicaltest`,
      name: test.name,
      description,
      url,
      ...(test.hero?.image ? { image: toAbsoluteUrl(test.hero.image) } : {}),
      provider: { "@id": BUSINESS_ID },
    };

    if (typeof test.price === "number" && test.price > 0) {
      medicalTest.offers = {
        "@type": "Offer",
        price: test.price,
        priceCurrency: "INR",
        url,
      };
    }

    schemas.push(medicalTest);

    if (test.faq?.items?.length) {
      schemas.push(makeFaqSchema(url, test.faq.items));
    }
  }

  return schemas;
}
