import SITE_CONFIG from "@/app/siteConfig";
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
  const confirmedCities = (SITE_CONFIG.confirmedServiceAreas || ["Panchkula"]).map((c) =>
    c.toLowerCase()
  );
  const isConfirmedArea = confirmedCities.includes(city.toLowerCase());

  const serviceNode = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: location.title,
    description: location.shortDescription,
    serviceType: isConfirmedArea
      ? "Diagnostic Sample Collection Services"
      : "Diagnostic Sample Collection Inquiries (On Request)",
    url,
    provider: { "@id": BUSINESS_ID },
  };

  if (isConfirmedArea) {
    serviceNode.areaServed = {
      "@type": "City",
      name: city,
    };
  }

  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: location.title,
      description: location.shortDescription,
      image: location.coverImage,
      mainEntity: { "@id": `${url}#service` },
    }),
    serviceNode,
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
