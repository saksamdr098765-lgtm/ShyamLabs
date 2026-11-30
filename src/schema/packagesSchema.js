import { packages } from "@/app/data/packages";
import { tests } from "@/app/data/tests";
import SITE_CONFIG from "@/app/siteConfig";

const activePackages = (packages || []).filter(
  (pkg) =>
    ![
      "home-sample-collection",
      "fasting-blood-sugar",
      "random-blood-sugar",
      "lipid-profile-test",
      "vitamin-d3-vitamin-b12-screening",
    ].includes(pkg.slug) && Number(pkg.price) > 0
);

export const packagesSchema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_CONFIG.url}/packages#webpage`,
    url: `${SITE_CONFIG.url}/packages`,
    name: "Health Packages",
    description: `Browse affordable health checkup packages including full body checkups, diabetes screening, thyroid profiles, heart health packages, and preventive diagnostic tests at ${SITE_CONFIG.name}.`,
    isPartOf: {
      "@id": `${SITE_CONFIG.url}/#website`,
    },
    about: {
      "@id": `${SITE_CONFIG.url}/#medicalbusiness`,
    },
    inLanguage: "en-IN",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE_CONFIG.url}/packages#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Health Packages",
        item: `${SITE_CONFIG.url}/packages`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_CONFIG.url}/packages#itemlist`,
    name: "Health Checkup Packages",
    numberOfItems: activePackages.length,
    itemListElement: activePackages.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_CONFIG.url}/package-detail-page/${pkg.slug}`,
      name: pkg.name,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_CONFIG.url}/packages#tests`,
    name: "Popular Blood Tests",
    numberOfItems: tests ? tests.length : 0,
    itemListElement: (tests || []).map((test, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_CONFIG.url}/tests/${test.slug}`,
      name: test.name,
    })),
  },
];
