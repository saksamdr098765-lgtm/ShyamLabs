import { BASE_URL, makeWebPageSchema, makeBreadcrumbSchema } from "./schemaHelpers";

const url = `${BASE_URL}/health-assesment`;

export const healthAssessmentSchema = [
  makeWebPageSchema({
    url,
    type: "WebPage",
    name: "Health Assessment",
    description:
      "Choose your symptoms or health concern to receive personalized blood test recommendations and book diagnostic checkups in Panchkula.",
  }),
  makeBreadcrumbSchema(url, [
    { name: "Home", href: "/" },
    { name: "Health Assessment", href: "/health-assesment" },
  ]),
];
