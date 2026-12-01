import SITE_CONFIG from "@/app/siteConfig";
import { BASE_URL, makeWebPageSchema } from "./schemaHelpers";

export const homeSchema = [
  makeWebPageSchema({
    url: `${BASE_URL}/`,
    name: "Shyam Labs – Diagnostic Centre & Blood Tests in Panchkula",
    description:
      "Book blood tests and health checkups with Shyam Labs. Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request. Fast digital reports on WhatsApp.",
    image: SITE_CONFIG.ogImage,
  }),
];
