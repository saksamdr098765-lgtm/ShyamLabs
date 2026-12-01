import { packages } from "@/app/data/packages";
import SITE_CONFIG from "@/app/siteConfig";
import { BASE_URL, makeWebPageSchema, makeBreadcrumbSchema } from "./schemaHelpers";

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

const url = `${BASE_URL}/packages`;

export const packagesSchema = [
  makeWebPageSchema({
    url,
    type: "CollectionPage",
    name: "Health Packages",
    description: `Browse preventive health checkup packages including full body checkups, diabetes screening, thyroid profiles, and cardiac panels at ${SITE_CONFIG.name}.`,
  }),
  makeBreadcrumbSchema(url, [
    { name: "Home", href: "/" },
    { name: "Health Packages", href: "/packages" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#itemlist`,
    name: "Health Checkup Packages",
    numberOfItems: activePackages.length,
    itemListElement: activePackages.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${BASE_URL}/package-detail-page/${pkg.slug}`,
      name: pkg.name,
    })),
  },
];
