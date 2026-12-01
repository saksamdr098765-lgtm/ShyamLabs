"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  FiSearch,
  FiClock,
  FiDroplet,
  FiArrowRight,
  FiCheckCircle,
  FiActivity,
  FiHome,
  FiLayers,
  FiPhoneCall,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "@/app/siteConfig";

const CLINICAL_CATEGORIES = [
  "All Tests",
  "Haematology",
  "Diabetes",
  "Thyroid",
  "Lipid & Heart",
  "Vitamins & Minerals",
  "Liver & Kidney",
  "Fever & Infection",
  "Urine & Clinical Pathology",
  "Other Investigations",
];

export function getTestClinicalCategory(test) {
  const c = (test.category || "").toLowerCase();
  const n = (test.name || "").toLowerCase();
  const s = (test.slug || "").toLowerCase();

  if (
    s.includes("sugar") ||
    s.includes("glucose") ||
    s.includes("hba1c") ||
    s.includes("insulin") ||
    s.includes("gtt") ||
    n.includes("sugar") ||
    n.includes("glucose") ||
    n.includes("diabetes")
  ) {
    return "Diabetes";
  }
  if (
    s.includes("thyroid") ||
    s.includes("t3") ||
    s.includes("t4") ||
    s.includes("tsh") ||
    n.includes("thyroid")
  ) {
    return "Thyroid";
  }
  if (
    c.includes("vitamin") ||
    s.includes("vitamin") ||
    n.includes("vitamin") ||
    s.includes("calcium") ||
    s.includes("iron") ||
    s.includes("ferritin") ||
    s.includes("phosphorus")
  ) {
    return "Vitamins & Minerals";
  }
  if (
    c.includes("cholesterol") ||
    c.includes("cardiac") ||
    s.includes("lipid") ||
    s.includes("cholesterol") ||
    s.includes("triglyceride") ||
    s.includes("troponin") ||
    s.includes("ck-mb") ||
    n.includes("lipid")
  ) {
    return "Lipid & Heart";
  }
  if (
    c.includes("liver") ||
    c.includes("kidney") ||
    s.includes("liver") ||
    s.includes("kidney") ||
    s.includes("lft") ||
    s.includes("kft") ||
    s.includes("creatinine") ||
    s.includes("urea") ||
    s.includes("bilirubin") ||
    s.includes("sgot") ||
    s.includes("sgpt") ||
    s.includes("uric-acid")
  ) {
    return "Liver & Kidney";
  }
  if (
    s.includes("malaria") ||
    s.includes("dengue") ||
    s.includes("widal") ||
    s.includes("typhidot") ||
    s.includes("typhoid") ||
    c.includes("serology") ||
    c.includes("infectious") ||
    s.includes("crp") ||
    s.includes("ra-factor") ||
    s.includes("vdrl") ||
    s.includes("aso") ||
    c.includes("microbiology")
  ) {
    return "Fever & Infection";
  }
  if (
    s.includes("urine") ||
    s.includes("stool") ||
    c.includes("urine") ||
    c.includes("stool")
  ) {
    return "Urine & Clinical Pathology";
  }
  if (
    c.includes("haematology") ||
    s.includes("cbc") ||
    s.includes("esr") ||
    s.includes("platelet") ||
    s.includes("blood") ||
    s.includes("hemoglobin") ||
    s.includes("eosinophil") ||
    s.includes("bleeding")
  ) {
    return "Haematology";
  }
  return "Other Investigations";
}

export default function TestsClient({ tests = [] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Tests");

  const getCentralTestPrice = (slug, fallback) => {
    const match = (tests || []).find((t) => t.slug === slug);
    return match?.price ?? fallback;
  };

  const filteredTests = useMemo(() => {
    return (tests || []).filter((test) => {
      const category = getTestClinicalCategory(test);
      const matchesCategory =
        selectedCategory === "All Tests" || category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (test.name || "").toLowerCase().includes(q) ||
        (test.slug || "").toLowerCase().includes(q) ||
        (test.shortName || "").toLowerCase().includes(q) ||
        (test.description || "").toLowerCase().includes(q) ||
        category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [tests, selectedCategory, searchQuery]);

  const openWhatsApp = (testName, price) => {
    const msg = `Hello, I want to book the *${testName}* (Price: ₹${price}) with home sample collection in Panchkula. Please share available time slots.`;
    const url = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Search Bar & Category Controls */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Search Input */}
        <div className="relative w-full sm:max-w-md">
          <FiSearch
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            aria-label="Search diagnostic tests by name or parameter"
            placeholder="Search test by name or parameter (e.g. CBC, Thyroid, Sugar)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm text-slate-800 placeholder-slate-500 shadow-2xs transition focus:border-[#0A4F8A] focus:outline-hidden focus:ring-2 focus:ring-[#0A4F8A]/20"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search query"
              onClick={() => setSearchQuery("")}
              className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              <FiX size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Status Counter */}
        <div className="text-xs font-bold text-slate-500">
          Showing{" "}
          <span className="text-[#0A4F8A] font-black">
            {filteredTests.length}
          </span>{" "}
          of {tests.length} Diagnostic Tests
        </div>
      </div>

      {/* Category Pills (Horizontal Scroll on Mobile) */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CLINICAL_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 min-h-[44px] rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#0A4F8A] text-white shadow-xs shadow-[#0A4F8A]/30"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid of Test Cards */}
      {filteredTests.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-200 p-12 text-center">
          <p className="text-sm font-semibold text-slate-600">
            No diagnostic tests match your search query &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All Tests");
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0A4F8A] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-[#08345c]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTests.map((test) => {
            const clinicalCat = getTestClinicalCategory(test);
            const price = getCentralTestPrice(test.slug, test.price);
            const fastingText = test.fasting
              ? "10-12 Hrs Fasting"
              : "Fasting Not Required";
            const isPublished = test.status === "published";

            return (
              <div
                key={test.slug}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0A4F8A]/40 hover:shadow-lg"
              >
                {/* Top Accent Strip */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0A4F8A] via-[#08345c] to-[#78BE43] opacity-0 transition-opacity group-hover:opacity-100" />

                <div>
                  {/* Top Badges: Category & Price */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex rounded-md bg-blue-50 border border-blue-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0A4F8A]">
                      {clinicalCat}
                    </span>
                    <span className="text-xl font-black text-slate-900">
                      ₹{price}
                    </span>
                  </div>

                  {/* Test Name */}
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-[#0A4F8A] transition-colors leading-snug">
                    {isPublished ? (
                      <Link href={`/tests/${test.slug}`}>{test.name}</Link>
                    ) : (
                      <span>{test.name}</span>
                    )}
                  </h3>

                  {/* 1-Line Description */}
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 line-clamp-2">
                    {test.description ||
                      test.shortDescription ||
                      `Diagnostic ${test.name} with convenient doorstep sample collection in Panchkula.`}
                  </p>

                  {/* Spec Pills */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-600 font-medium">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 border border-slate-100 px-2 py-0.5">
                      <FiDroplet size={10} className="text-[#0A4F8A]" />
                      {test.sampleType || "Blood"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 border border-slate-100 px-2 py-0.5">
                      <FiClock size={10} className="text-[#78BE43]" />
                      {test.reportTime || "Within 24 Hours"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 border border-amber-100 px-2 py-0.5 text-amber-800">
                      {fastingText}
                    </span>
                  </div>
                </div>

                {/* Card CTAs */}
                <div className="mt-5 pt-3 border-t border-slate-100">
                  {isPublished ? (
                    <div className="grid grid-cols-[1fr_auto] gap-2">
                      <Link
                        href={`/tests/${test.slug}`}
                        className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0A4F8A] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#08345c]"
                      >
                        <span>View Test Details</span>
                        <FiArrowRight size={12} aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openWhatsApp(test.name, price)}
                        aria-label={`Quick book ${test.name} on WhatsApp`}
                        title="Quick Book on WhatsApp"
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#15803d] text-white transition hover:bg-[#166534] cursor-pointer"
                      >
                        <FaWhatsapp size={16} aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openWhatsApp(test.name, price)}
                      className="w-full min-h-[44px] cursor-pointer flex items-center justify-center gap-2 rounded-xl bg-[#15803d] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#166534]"
                    >
                      <FaWhatsapp size={15} aria-hidden="true" />
                      <span>Book Test via WhatsApp</span>
                      <FiArrowRight size={12} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Service Reassurance Banner */}
      <div className="mt-14 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
              Doorstep Phlebotomy in Panchkula
            </span>
            <h3 className="mt-1 text-lg sm:text-xl font-bold text-slate-900">
              Need Help Choosing the Right Blood Test?
            </h3>
            <p className="mt-1 text-xs text-slate-600 max-w-xl">
              Home sample collection is provided across Panchkula (Chandigarh, Mohali, and Zirakpur on request). Contact our support team for test advice and time slots.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-[#0A4F8A] hover:text-[#0A4F8A] transition shadow-2xs"
            >
              <FiPhoneCall size={14} className="text-[#0A4F8A]" aria-hidden="true" />
              <span>Call Lab</span>
            </a>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
                "Hello, I need guidance selecting a diagnostic blood test for home collection in Panchkula."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#15803d] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#166534] transition shadow-2xs"
            >
              <FaWhatsapp size={15} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
