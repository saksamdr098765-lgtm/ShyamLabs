import SITE_CONFIG from "@/app/siteConfig";
import {
  BASE_URL,
  BUSINESS_ID,
  makeWebPageSchema,
  makeBreadcrumbSchema,
  makeFaqSchema,
  toAbsoluteUrl,
} from "./schemaHelpers";

export function getServiceSchema(service) {
  const url = `${BASE_URL}/services/${service.slug}`;

  const schemas = [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: service.title,
      description: service.description,
      image: service.coverImage,
      mainEntity: { "@id": `${url}#service` },
    }),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      description: service.description,
      image: toAbsoluteUrl(service.coverImage),
      url,
      provider: { "@id": BUSINESS_ID },
      areaServed: (SITE_CONFIG.confirmedServiceAreas || ["Panchkula"]).map((city) => ({
        "@type": "City",
        name: city,
      })),
    },
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: service.title, href: `/services/${service.slug}` },
    ]),
  ];

  if (service.faq?.length) {
    schemas.push(makeFaqSchema(url, service.faq));
  }

  return schemas;
}
