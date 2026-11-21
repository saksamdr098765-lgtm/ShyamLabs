import Link from "next/link";
import TrackedWhatsappLink from "@/app/components/TrackedWhatsappLink";
import TrackedPhoneLink from "@/app/components/TrackedPhoneLink";
import { FiArrowRight, FiTag, FiMapPin, FiClock, FiPhoneCall } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "@/app/siteConfig";

const testSpecificLocalInfo = {
  "mp-antigen-test": {
    heading: "Malaria MP Antigen Test Price in Panchkula & Chandigarh",
    localDesc:
      "Get rapid malaria antigen testing (Plasmodium vivax & falciparum) with doorstep blood collection across Panchkula and Chandigarh. Same-day digital reports delivered directly to your WhatsApp.",
    prepNote: "No fasting required. Phlebotomist arrives at your doorstep in under 15 minutes.",
  },
  "vitamin-d-test": {
    heading: "Vitamin D Test Price in Panchkula & Chandigarh",
    localDesc:
      "Affordable 25-OH Vitamin D screening across Chandigarh, Panchkula, Mohali, and Zirakpur. Check bone health, fatigue, and deficiency levels without visiting a physical lab.",
    prepNote: "Fasting not mandatory. Morning sample collection slots available 7 days a week.",
  },
  "vitamin-b12-test": {
    heading: "Vitamin B12 Test Price in Panchkula & Chandigarh",
    localDesc:
      "Accurate Serum Cobalamin (Vitamin B12) testing in Panchkula and Chandigarh for nerve health, memory, and red blood cell production.",
    prepNote: "Overnight fasting of 8-10 hours recommended for optimal baseline measurement.",
  },
  "thyroid-profile-test": {
    heading: "Thyroid Profile Test Price in Panchkula & Chandigarh",
    localDesc:
      "Complete T3, T4, and TSH thyroid profile with home phlebotomy across Chandigarh Sectors 1-63 and Panchkula Sectors 1-28.",
    prepNote: "Morning fasting blood sample recommended before taking daily thyroid medication.",
  },
  "cbc-test": {
    heading: "CBC Blood Test Price in Panchkula & Chandigarh",
    localDesc:
      "Complete Blood Count (CBC) with 24+ hemogram parameters including Platelet count, Hemoglobin, TLC, and DLC. Fast same-day reporting across Tricity.",
    prepNote: "No fasting required. Hygienic sample collection using sterile vacuum collection tubes.",
  },
  "blood-sugar-test": {
    heading: "Blood Sugar Test Price in Panchkula & Chandigarh",
    localDesc:
      "Fasting (FBS), Postprandial (PPBS), or Random Blood Sugar (RBS) glucose checks with doorstep pickup in Panchkula, Chandigarh, and Mohali.",
    prepNote: "For FBS, 8-10 hours fasting needed; for PPBS, sample taken exactly 2 hours after a meal.",
  },
  "kidney-function-test": {
    heading: "Kidney Function Test (KFT) Price in Panchkula & Chandigarh",
    localDesc:
      "Comprehensive renal panel evaluating Serum Creatinine, Blood Urea, Uric Acid, and BUN with home sample collection throughout Panchkula and Chandigarh.",
    prepNote: "Fasting of 8-10 hours preferred. Digital report delivered within 24 hours.",
  },
  "lipid-profile": {
    heading: "Lipid Profile Test Price in Panchkula & Chandigarh",
    localDesc:
      "Complete cholesterol and cardiovascular risk screening (Total Cholesterol, HDL, LDL, VLDL, Triglycerides) across Chandigarh and Panchkula.",
    prepNote: "10-12 hours strict fasting required (water permitted) for accurate lipid fraction measurements.",
  },
  "liver-function-test": {
    heading: "Liver Function Test (LFT) Price in Panchkula & Chandigarh",
    localDesc:
      "Evaluate liver enzymes (SGOT, SGPT, Bilirubin Direct/Indirect, Alkaline Phosphatase) with convenient doorstep collection across Panchkula and Chandigarh.",
    prepNote: "Overnight fasting of 8-10 hours recommended. Reports typically within 24 hours.",
  },
  "widal-test": {
    heading: "Widal Typhoid Test Price in Panchkula & Chandigarh",
    localDesc:
      "Slide and tube agglutination test for Salmonella typhi enteric fever antibodies with doorstep blood draw across Panchkula and Chandigarh.",
    prepNote: "No fasting required. Same-day digital report on WhatsApp for prompt doctor consultation.",
  },
  "typhidot-test": {
    heading: "Typhidot Test (IgM & IgG) Price in Panchkula & Chandigarh",
    localDesc:
      "Early enteric fever detection with Typhidot IgM and IgG rapid antibody test, providing quick fever screening in Panchkula, Chandigarh, and Mohali.",
    prepNote: "No fasting required. Rapid results shared digitally within standard turnaround time.",
  },
  "hba1c-test": {
    heading: "HbA1c Test Price in Panchkula & Chandigarh",
    localDesc:
      "Glycated Hemoglobin 3-month average blood glucose monitoring with doorstep phlebotomy in Panchkula, Chandigarh, Mohali, and Zirakpur.",
    prepNote: "No fasting needed. Can be booked at any convenient time of the day.",
  },
  "dengue-test": {
    heading: "Dengue Test (NS1, IgM, IgG) Price in Panchkula & Chandigarh",
    localDesc:
      "Urgent dengue fever antigen and antibody testing with priority doorstep sample pickup in Panchkula, Chandigarh, and Zirakpur.",
    prepNote: "No fasting required. Timely digital reports to monitor platelet and infection levels.",
  },
  "urine-examination": {
    heading: "Urine Routine Test Price in Panchkula & Chandigarh",
    localDesc:
      "Routine and microscopic urine analysis (Urine R/M) for UTI detection, kidney screening, and pus cells in Panchkula and Chandigarh.",
    prepNote: "Sterile container provided. First morning mid-stream urine sample recommended.",
  },
};

export default function PricePreview({ pricePreview, slug, test }) {
  if (!pricePreview && !test) return null;

  const testInfo = testSpecificLocalInfo[slug] || {
    heading: `${test?.shortName || test?.name || pricePreview?.title || "Diagnostic Test"} Price in Panchkula & Chandigarh`,
    localDesc:
      pricePreview?.description ||
      `Check the latest ${test?.name || "test"} price in Panchkula & Chandigarh and book convenient doorstep sample collection.`,
    prepNote: "Standard sample collection by trained phlebotomists. Reports typically within 24 hours.",
  };

  const displayPrice = test?.price || pricePreview?.price || "On Request";
  const phone = SITE_CONFIG?.phone || "+919914899300";

  return (
    <section className="bg-gradient-to-b from-blue-50/70 to-slate-50 py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-6 shadow-sm border border-blue-200 lg:p-10">
          {/* Top Banner Row */}
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            {/* Left Info */}
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-[#0A4F8A]">
                <FiTag />
                <span className="font-semibold text-xs uppercase tracking-wider">
                  Test Price &amp; Local Booking
                </span>
              </div>

              <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
                {testInfo.heading}
              </h2>

              <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm">
                {testInfo.localDesc}
              </p>

              {testInfo.prepNote && (
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200/80 rounded-xl px-3 py-1.5 w-fit">
                  <FiClock className="text-emerald-600 shrink-0" />
                  <span>{testInfo.prepNote}</span>
                </div>
              )}
            </div>

            {/* Right Price & CTAs */}
            <div className="w-full sm:w-auto text-left lg:text-right shrink-0">
              <p className="text-xs text-slate-500 font-medium">Starting From</p>

              <p className="mt-1 text-4xl font-extrabold text-[#0A4F8A] sm:text-5xl">
                {typeof displayPrice === "number" ? `₹${displayPrice}` : displayPrice}
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5 items-center justify-start lg:justify-end">
                <TrackedWhatsappLink
                  text={`Hi, I want to book the ${test?.name || "test"} at ₹${displayPrice} in Panchkula / Chandigarh.`}
                  location={`test-price-preview-whatsapp-${slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-green-700 sm:text-sm shadow-2xs"
                >
                  <FaWhatsapp className="text-base" />
                  Book via WhatsApp
                </TrackedWhatsappLink>

                <TrackedPhoneLink
                  phone={phone}
                  tracking={`test-price-call-${slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-100 transition sm:text-sm"
                >
                  <FiPhoneCall className="text-base text-[#0A4F8A]" />
                  Call Lab Support
                </TrackedPhoneLink>
              </div>
            </div>
          </div>

          {/* Local Service Area & Nearest City Navigation Links */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <FiMapPin className="text-[#0A4F8A]" />
                  <span>Doorstep Collection Areas:</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Panchkula (Sectors 1–28, MDC, Pinjore, Kalka), Chandigarh (Sectors 1–63, Manimajra), Mohali (Phases 1–11, Sectors 67–82), and Zirakpur.
                </p>
              </div>

              {/* City Link Pills */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500">Nearest City Hubs:</span>
                <Link
                  href="/locations/panchkula"
                  className="rounded-lg bg-blue-50 border border-blue-200 px-2.5 py-1 font-bold text-[#0A4F8A] hover:bg-blue-100 transition"
                >
                  Panchkula
                </Link>
                <Link
                  href="/locations/chandigarh"
                  className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200 transition"
                >
                  Chandigarh
                </Link>
                <Link
                  href="/locations/mohali"
                  className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200 transition"
                >
                  Mohali
                </Link>
                <Link
                  href="/locations/zirakpur"
                  className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200 transition"
                >
                  Zirakpur
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
