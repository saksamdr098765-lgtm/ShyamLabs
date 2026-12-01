import {
  BASE_URL,
  BUSINESS_ID,
  makeWebPageSchema,
  makeBreadcrumbSchema,
  makeFaqSchema,
} from "./schemaHelpers";

export function getLocationSchema(location) {
  const url = `${BASE_URL}/locations/${location.slug}`;
  const city = location.city || "Panchkula";

  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: location.title,
      description: location.shortDescription,
      image: location.coverImage,
      mainEntity: { "@id": `${url}#service` },
    }),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: location.title,
      description: location.shortDescription,
      serviceType: "Diagnostic Sample Collection Services",
      url,
      provider: { "@id": BUSINESS_ID },
      areaServed: {
        "@type": "City",
        name: city,
      },
    },
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: location.title, href: `/locations/${location.slug}` },
    ]),
  ];

  if (location.faq?.length) {
    schemas.push(makeFaqSchema(url, location.faq));
  }

  return schemas;
}
