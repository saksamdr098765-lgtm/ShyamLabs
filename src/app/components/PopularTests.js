import Link from "next/link";
import { FiArrowRight, FiClock, FiFileText, FiActivity, FiBookOpen } from "react-icons/fi";
import { SITE_CONFIG } from "../siteConfig";
import { tests } from "../data/tests";
import { packages } from "../data/packages";

const getCentralTestPrice = (slug, fallback) => {
  const match = (tests || []).find((t) => t.slug === slug);
  return match?.price ?? fallback;
};

const popularTests = [
  {
    slug: "cbc-test",
    name: "Complete Blood Count (CBC)",
    price: 200,
    parameters: "18+ Parameters",
    description: "Measures hemoglobin, RBC, WBC, and platelets to screen for anemia and infection.",
    ctaText: "View CBC Test Details & Book in Panchkula",
  },
  {
    slug: "lipid-profile",
    name: "Lipid Profile (Cholesterol)",
    price: 450,
    parameters: "8 Parameters",
    description: "Measures total cholesterol, HDL, LDL, and triglycerides for cardiovascular risk assessment.",
    ctaText: "View Lipid Profile Details & Pricing",
  },
  {
    slug: "thyroid-profile-test",
    name: "Thyroid Profile (T3, T4, TSH)",
    price: 360,
    parameters: "3 Parameters",
    description: "Evaluates thyroid gland function, screening for hypothyroidism and hyperthyroidism.",
    ctaText: "View Thyroid Profile Details & Book",
  },
  {
    slug: "vitamin-d-test",
    name: "Vitamin D (25-OH)",
    price: 450,
    parameters: "1 Parameter",
    description: "Assesses bone health, calcium absorption, and immune function.",
    ctaText: "View Vitamin D Test Details",
  },
  {
    slug: "vitamin-b12-test",
    name: "Vitamin B12 Test",
    price: 400,
    parameters: "1 Parameter",
    description: "Essential for nerve function, red blood cell production, and energy metabolism.",
    ctaText: "View Vitamin B12 Test Details",
  },
  {
    slug: "hba1c-test",
    name: "HbA1c (3-Month Blood Sugar)",
    price: 350,
    parameters: "2 Parameters",
    description: "Monitors average blood glucose levels over the preceding 2–3 months.",
    ctaText: "View HbA1c Test Details & Book",
  },
  {
    slug: "mp-antigen-test",
    name: "Malaria MP Antigen Test",
    price: 150,
    parameters: "Rapid Antigen",
    description: "Rapid immunochromatographic screen for Plasmodium falciparum and vivax malaria.",
    ctaText: "View Malaria MP Test Details",
  },
  {
    slug: "widal-test",
    name: "Widal Typhoid Test",
    price: 200,
    parameters: "Slide / Tube Agglutination",
    description: "Serological test measuring agglutinating antibody titres against Salmonella antigens.",
    ctaText: "View Widal Test Details & Meaning",
  },
  {
    slug: "typhidot-test",
    name: "Typhidot Test (IgM & IgG)",
    price: 400,
    parameters: "IgM & IgG Antibodies",
    description: "Rapid qualitative detection of specific antibodies to Salmonella typhi outer membrane protein.",
    ctaText: "View Typhidot Test Details",
  },
  {
    slug: "blood-sugar-test",
    name: "Blood Sugar Test (FBS / PPBS)",
    price: 49,
    parameters: "Glucose Level",
    description: "Routine screening for diabetes and hypoglycemia via fasting or post-prandial blood draw.",
    ctaText: "View Blood Sugar Test Details & Book",
  },
];

const helpfulGuides = [
  {
    title: "Complete Blood Count (CBC) Guide: Normal Ranges & Interpretation",
    slug: "complete-blood-count-cbc-test",
    desc: "Understand what high or low hemoglobin, WBC, and platelets mean on your blood report.",
  },
  {
    title: "Cholesterol & Lipid Profile Guide: Good vs Bad Cholesterol",
    slug: "cholesterol-lipid-profile-test-guide",
    desc: "Learn about LDL, HDL, triglycerides and why fasting is recommended before this test.",
  },
  {
    title: "Blood Sugar Test Guide: Fasting vs PPBS vs HbA1c",
    slug: "blood-sugar-test-guide",
    desc: "A patient-friendly comparison of FBS, PPBS, and 3-month average glucose testing.",
  },
];

export default function PopularTests() {
  const displayedPackagesCount = packages.filter(
    (p) =>
      ![
        "home-sample-collection",
        "fasting-blood-sugar",
        "random-blood-sugar",
        "lipid-profile-test",
        "vitamin-d3-vitamin-b12-screening",
      ].includes(p.slug) && Number(p.price) > 0
  ).length;

  return (
    <section className="relative bg-slate-50/70 py-12 sm:py-16 lg:py-20 border-y border-slate-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-[#0A4F8A] text-xs font-bold uppercase tracking-wider">
              <FiActivity size={13} />
              <span>Diagnostic Blood Tests</span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Popular Blood Tests in Panchkula &amp; Tricity
            </h2>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Routine diagnostic screening with transparent pricing, doorstep sample collection, and digital reports delivered on WhatsApp. Tests processed at a partner laboratory.
            </p>
          </div>
          <Link
            href="/tests"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-[#0A4F8A]/30 bg-white px-4 py-2.5 text-xs font-bold text-[#0A4F8A] hover:bg-[#0A4F8A] hover:text-white transition shadow-2xs self-start md:self-auto"
          >
            <span>Browse All {tests.length} Tests</span>
            <FiArrowRight size={13} />
          </Link>
        </div>

        {/* 10 Popular Test Cards Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {popularTests.map((t) => (
            <div
              key={t.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#0A4F8A]/40 hover:shadow-md transition"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-block rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#0A4F8A]">
                    {t.parameters}
                  </span>
                  <div className="text-right">
                    <span className="text-lg font-black text-slate-900">₹{getCentralTestPrice(t.slug, t.price)}</span>
                  </div>
                </div>

                <h3 className="mt-2.5 text-base font-bold text-slate-900 leading-snug">
                  {t.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {t.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1 text-[11px]">
                  <FiClock size={12} className="text-[#0A4F8A]" />
                  <span>{SITE_CONFIG.safeReportTimeText}</span>
                </span>
                <Link
                  href={`/tests/${t.slug}`}
                  title={t.ctaText}
                  className="inline-flex items-center gap-1 font-bold text-[#0A4F8A] hover:text-[#083d6c] hover:underline"
                >
                  <span>Book Test</span>
                  <FiArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Contextual Link to Packages Banner */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#0A4F8A] to-[#08345c] p-6 text-white shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
              Preventive Health Screening
            </span>
            <h3 className="mt-1.5 text-lg sm:text-xl font-bold">
              Looking for a comprehensive full body checkup?
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-blue-100 max-w-2xl">
              Explore {displayedPackagesCount} curated health packages including Executive Full Body Checkup, Diabetes Screening, and Fever Panels. Home sample collection available; confirm charges when booking.
            </p>
          </div>
          <Link
            href="/packages"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#0A4F8A] hover:bg-blue-50 transition shadow-xs"
          >
            <span>Explore All {displayedPackagesCount} Health Packages</span>
            <FiArrowRight size={14} />
          </Link>
        </div>

        {/* Helpful Clinical Guides */}
        <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <FiBookOpen size={16} className="text-[#0A4F8A]" />
            <h3 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-wider">
              Helpful Blood Test Guides &amp; Normal Ranges
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {helpfulGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/blogs/${g.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-4 hover:border-[#0A4F8A]/40 hover:shadow-xs transition"
              >
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#0A4F8A] transition leading-snug">
                  {g.title}
                </h4>
                <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                  {g.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0A4F8A]">
                  <span>Read Guide</span>
                  <FiArrowRight size={11} className="group-hover:translate-x-0.5 transition" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
