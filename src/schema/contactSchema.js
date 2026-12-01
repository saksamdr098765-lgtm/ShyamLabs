import { BASE_URL, BUSINESS_ID, makeWebPageSchema, makeBreadcrumbSchema } from "./schemaHelpers";

const url = `${BASE_URL}/contact`;

export const contactSchema = [
  makeWebPageSchema({
    url,
    type: "ContactPage",
    name: "Contact Us",
    description:
      "Contact Shyam Budget Friendly Labs in Sector 21 Panchkula for test bookings, home collection, and digital reports support.",
    mainEntity: { "@id": BUSINESS_ID },
  }),
  makeBreadcrumbSchema(url, [
    { name: "Home", href: "/" },
    { name: "Contact Us", href: "/contact" },
  ]),
];
