import { BASE_URL, makeWebPageSchema, makeBreadcrumbSchema } from "./schemaHelpers";

const url = `${BASE_URL}/about`;

export const aboutSchema = [
  makeWebPageSchema({
    url,
    type: "AboutPage",
    name: "About Us",
    description:
      "Learn about Shyam Budget Friendly Labs in Panchkula, our collection centre model, partner laboratory processing, and digital reporting.",
  }),
  makeBreadcrumbSchema(url, [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
  ]),
];
