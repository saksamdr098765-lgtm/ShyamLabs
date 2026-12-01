import SITE_CONFIG from "@/app/siteConfig";
import {
  BASE_URL,
  BUSINESS_ID,
  makeWebPageSchema,
  makeBreadcrumbSchema,
  toAbsoluteUrl,
} from "./schemaHelpers";

export function getPackageDetailSchema(pkg) {
  const url = `${BASE_URL}/package-detail-page/${pkg.slug}`;
  const description =
    pkg.shortDescription ||
    pkg.description ||
    `Book ${pkg.name} with home sample collection in Panchkula from ${SITE_CONFIG.name}. Digital reports delivered on WhatsApp.`;

  const serviceNode = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: pkg.name,
    description,
    url,
    image: toAbsoluteUrl(pkg.image || SITE_CONFIG.ogImage),
    provider: { "@id": BUSINESS_ID },
  };

  if (typeof pkg.price === "number" && pkg.price > 0) {
    serviceNode.offers = {
      "@type": "Offer",
      price: pkg.price,
      priceCurrency: "INR",
      url,
    };
  }

  return [
    makeWebPageSchema({
      url,
      type: "WebPage",
      name: pkg.name,
      description,
      image: pkg.image || SITE_CONFIG.ogImage,
      mainEntity: { "@id": `${url}#service` },
    }),
    serviceNode,
    makeBreadcrumbSchema(url, [
      { name: "Home", href: "/" },
      { name: "Health Packages", href: "/packages" },
      { name: pkg.name, href: `/package-detail-page/${pkg.slug}` },
    ]),
  ];
}
