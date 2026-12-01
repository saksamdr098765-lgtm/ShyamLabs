import { BASE_URL, makeWebPageSchema, makeBreadcrumbSchema } from "./schemaHelpers";

const url = `${BASE_URL}/gallery`;

export const gallerySchema = [
  makeWebPageSchema({
    url,
    type: "CollectionPage",
    name: "Gallery",
    description:
      "View our collection centre facilities and diagnostic services at Shyam Budget Friendly Labs in Panchkula.",
  }),
  makeBreadcrumbSchema(url, [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery" },
  ]),
];
