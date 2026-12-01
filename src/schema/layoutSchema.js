import SITE_CONFIG from "@/app/siteConfig";
import { BASE_URL, BUSINESS_ID, WEBSITE_ID, toAbsoluteUrl } from "./schemaHelpers";

export const layoutSchema = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": BUSINESS_ID,
    name: SITE_CONFIG.fullName,
    alternateName: SITE_CONFIG.name,
    url: `${BASE_URL}/`,
    logo: toAbsoluteUrl(SITE_CONFIG.logo),
    image: toAbsoluteUrl(SITE_CONFIG.ogImage),
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Booth No. 199, Sector 21, Near Doon Public School",
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.6758976,
      longitude: 76.8636953,
    },
    openingHoursSpecification: SITE_CONFIG.openingHoursSpecification,
    sameAs: [SITE_CONFIG.social?.instagram].filter(Boolean),
    areaServed: (SITE_CONFIG.confirmedServiceAreas || ["Panchkula"]).map((city) => ({
      "@type": "City",
      name: city,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_CONFIG.fullName,
    url: `${BASE_URL}/`,
  },
];
