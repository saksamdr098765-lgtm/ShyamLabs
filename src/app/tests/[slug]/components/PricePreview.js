import Link from "next/link";
import TrackedWhatsappLink from "@/app/components/TrackedWhatsappLink";
import TrackedPhoneLink from "@/app/components/TrackedPhoneLink";
import { FiTag, FiMapPin, FiClock, FiPhoneCall, FiBookOpen } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "@/app/siteConfig";

const testBlogGuideMap = {
  "cbc-test": {
    title: "Complete Blood Count (CBC) Guide: Normal Range Chart & Full Form",
    href: "/blogs/complete-blood-count-cbc-test",
  },
  "thyroid-profile-test": {
    title: "Thyroid Test Guide: Symptoms, T3 T4 TSH Range",
    href: "/blogs/thyroid-test-symptoms-guide",
  },
  "lipid-profile": {
    title: "LIP Test Full Form & Lipid Profile Normal Range Chart",
    href: "/blogs/cholesterol-lipid-profile-test-guide",
  },
  "vitamin-d-test": {
    title: "Vitamin D Test Guide: Normal Range & Symptoms",
    href: "/blogs/vitamin-d-test-guide",
  },
  "vitamin-b12-test": {
    title: "Vitamin B12 Test Guide: Symptoms & Normal Range",
    href: "/blogs/vitamin-b12-test-guide",
  },
  "hba1c-test": {
    title: "HbA1c Diabetes Test Guide: Normal Levels & Meaning",
    href: "/blogs/hba1c-diabetes-test-guide",
  },
  "blood-sugar-test": {
    title: "FBS, PPBS & RBS Normal Range: Differences & Chart",
    href: "/blogs/fbs-rbs-ppbs-normal-range",
  },
  "mp-antigen-test": {
    title: "MP Test Kya Hota Hai? Card Test Meaning & Normal Range",
    href: "/blogs/malaria-test-symptoms-treatment-guide",
  },
  "widal-test": {
    title: "Widal vs Typhidot Test: Which Is Better & Differences",
    href: "/blogs/widal-vs-typhidot-test",
  },
  "typhidot-test": {
    title: "Widal vs Typhidot Test: Which Is Better & Differences",
    href: "/blogs/widal-vs-typhidot-test",
  },
  "urine-examination": {
    title: "Urine Routine Test Normal Values: Report Reading Chart",
    href: "/blogs/urine-routine-test-guide",
  },
  "kidney-function-test": {
    title: "Kidney Function Test (KFT) Guide: Normal Values",
    href: "/blogs/kidney-function-test-kft-guide",
  },
  "liver-function-test": {
    title: "Liver Function Test (LFT) Guide: Enzymes & Bilirubin",
    href: "/blogs/liver-health-lft-test-guide",
  },
  "dengue-test": {
    title: "Dengue Test Guide: NS1, IgM, IgG & Platelet Count",
    href: "/blogs/dengue-test-symptoms-guide",
  },
};

const generalPrepGuidance =
  "Follow the instructions given at booking and on your lab slip; fasting requirements vary by lab.";

const testSpecificLocalInfo = {
  "mp-antigen-test": {
    heading: "Malaria MP Antigen Test Price in Panchkula",
    localDesc:
      "Rapid malaria antigen test for Plasmodium parasite detection with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "vitamin-d-test": {
    heading: "Vitamin D Test Price in Panchkula",
    localDesc:
      "25-OH Vitamin D screening with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "vitamin-b12-test": {
    heading: "Vitamin B12 Test Price in Panchkula",
    localDesc:
      "Serum Cobalamin (Vitamin B12) test with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "thyroid-profile-test": {
    heading: "Thyroid Profile Test Price in Panchkula",
    localDesc:
      "Thyroid profile test (T3, T4, TSH) with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "cbc-test": {
    heading: "CBC Blood Test Price in Panchkula",
    localDesc:
      "Complete Blood Count (CBC) test with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "blood-sugar-test": {
    heading: "Blood Sugar Test Price in Panchkula",
    localDesc:
      "Blood sugar test (fasting, PP or random) with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "kidney-function-test": {
    heading: "Kidney Function Test (KFT) Price in Panchkula",
    localDesc:
      "Kidney Function Test (KFT / RFT) with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "lipid-profile": {
    heading: "Lipid Profile Test Price in Panchkula",
    localDesc:
      "Lipid Profile cholesterol test with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "liver-function-test": {
    heading: "Liver Function Test (LFT) Price in Panchkula",
    localDesc:
      "Liver Function Test (LFT) with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "widal-test": {
    heading: "Widal Typhoid Test Price in Panchkula",
    localDesc:
      "Widal test for typhoid fever screening with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "typhidot-test": {
    heading: "Typhidot Test Price in Panchkula",
    localDesc:
      "Typhidot IgM & IgG rapid antibody test with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "hba1c-test": {
    heading: "HbA1c Test Price in Panchkula",
    localDesc:
      "HbA1c glycated hemoglobin 3-month sugar test with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "dengue-test": {
    heading: "Dengue Test Price in Panchkula",
    localDesc:
      "Dengue antigen and antibody test with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
  "urine-examination": {
    heading: "Urine Routine Test Price in Panchkula",
    localDesc:
      "Urine Routine & Microscopy (Urine R/M) test with home sample collection in Panchkula. Reports typically within 24 hours.",
  },
};

export default function PricePreview({ pricePreview, slug, test }) {
  if (!pricePreview && !test) return null;

  const testInfo = testSpecificLocalInfo[slug] || {
    heading: `${test?.shortName || test?.name || pricePreview?.title || "Diagnostic Test"} Price in Panchkula`,
    localDesc:
      pricePreview?.description ||
      `Check the latest ${test?.name || "test"} price and book home sample collection.`,
  };

  const displayPrice = test?.price || pricePreview?.price || null;
  const phone = SITE_CONFIG?.phone || "+919914899300";
  const confirmedAreas = SITE_CONFIG?.confirmedServiceAreas || ["Panchkula"];
  const blogGuide = testBlogGuideMap[slug];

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
                  Test Price &amp; Home Booking
                </span>
              </div>

              <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
                {testInfo.heading}
              </h2>

              <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm">
                {testInfo.localDesc}
              </p>

              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 w-fit">
                <FiClock className="text-[#0A4F8A] shrink-0" />
                <span>{generalPrepGuidance}</span>
              </div>
            </div>

            {/* Right Price & CTAs */}
            <div className="w-full sm:w-auto text-left lg:text-right shrink-0">
              <p className="text-xs text-slate-500 font-medium">Starting From</p>

              <p className="mt-1 text-4xl font-extrabold text-[#0A4F8A] sm:text-5xl">
                {typeof displayPrice === "number" ? `₹${displayPrice}` : displayPrice ? `₹${displayPrice}` : "Contact for Price"}
              </p>
              {test?.indexable === false && (
                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  Prices subject to master price list.
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2.5 items-center justify-start lg:justify-end">
                <TrackedWhatsappLink
                  text={`Hi, I want to book the ${test?.name || "test"} ${displayPrice ? `at ₹${displayPrice}` : ""} with home collection.`}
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
                  Call Support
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
                  <span>Home Sample Collection Areas:</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Home sample collection available in {confirmedAreas.join(", ")}.
                </p>
              </div>

              {/* City Link Pills */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500">Service Locations:</span>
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

          {/* Related Clinical Blog Guide Link */}
          {blogGuide && (
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-blue-50/50 rounded-2xl p-4">
              <div className="flex items-center gap-2.5">
                <FiBookOpen className="text-[#0A4F8A] text-lg shrink-0" />
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Clinical Interpretation Guide</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900">{blogGuide.title}</span>
                </div>
              </div>
              <Link
                href={blogGuide.href}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white border border-blue-200 px-3.5 py-2 text-xs font-bold text-[#0A4F8A] hover:bg-blue-50 hover:border-[#0A4F8A] transition shadow-2xs"
              >
                <span>Read Normal Range Guide</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
