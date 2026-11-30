# Master Diagnostic Price & Package Fact Conflicts Audit

**Status:** AWAITING CLIENT MASTER PRICE LIST  
**Rule:** NO LIVE PRICES MODIFIED IN THIS PHASE. All conflicting values are preserved exactly as currently published until client approves an official master price schedule.  
**Audit Date:** November 21, 2026  
**Auditor:** Technical SEO & Diagnostic Content Engineer  

---

## 1. Executive Summary: Price Inconsistencies & Commercial Risk

During our architectural audit of `tests.js`, `packages.js`, `prices.js`, and static component templates, multiple price, test count, and package bundling contradictions were identified. Leaving conflicting prices live creates:
1. **Patient Mistrust:** A patient booking a test at one advertised rate who is billed a different rate at doorstep phlebotomy will likely cancel or leave negative reviews.
2. **Economic Imbalance:** In several packages, the bundled discount rate is mathematically below lab reagent/processing cost (e.g. ₹250 for 3 major tests whose individual components total ₹1,160).
3. **Advertising Vulnerability:** Advertising "126 Tests" when the package manifest lists only 13 clinical parameters violates Indian consumer protection standards.

---

## 2. Table of Identified Price & Fact Conflicts

| Conflict Item | Location 1 (File & Line) | Value 1 | Location 2 (File & Line) | Value 2 | Nature of Discrepancy | Proposed Consensus Value | Client Confirmation Status |
|:---|:---|:---:|:---|:---:|:---|:---:|:---:|
| **Lipid Profile (Single Test vs Package)** | `src/app/data/tests.js` (slug: `lipid-profile`) | **₹450** (MRP: ₹800) | `src/app/data/packages.js` (slug: `lipid-profile-test`) | **₹600** (MRP: ₹900) | Identical diagnostic panel (Total Cholesterol, Triglycerides, HDL, LDL, VLDL) sold under two different prices on the same website. | **₹450** (Standardize single panel rate) | *prices subject to master price list confirmation* |
| **Vitamin D & B12 Combo** | `src/app/data/packages.js` (slug: `vitamin-d-b12-combo`) | **₹749** (MRP: ₹1,500) | `src/app/data/packages.js` (slug: `vitamin-d3-vitamin-b12-screening`) | **₹599** (MRP: ₹2,000) | Two identical 2-parameter vitamin screening packages priced at ₹749 vs ₹599 (and ₹650 cited in promo copy). | **₹699** or **₹749** (Client to select one) | *prices subject to master price list confirmation* |
| **Essential Health Tests** | `src/app/data/packages.js` (slug: `essential-health-tests`) | **₹250** (MRP: ₹650) | `src/app/data/tests.js` (Thyroid ₹360 + HbA1c ₹350 + Lipid ₹450) | **₹1,160** individual total | Package bundles Thyroid Profile + HbA1c + Lipid Profile for ₹250. Individual tests sum to ₹1,160. Pricing ₹250 is likely an unviable loss-leader or typo. | **₹699** or **₹799** (Proposed combo bundle) | *prices subject to master price list confirmation* |
| **Full Body Checkup Test Count** | `src/app/data/packages.js` (slug: `executive-full-body-checkup`) | Manifest lists **13 tests** | Marketing descriptions & hero chips | Claims **"126 Tests"** | Manifest lists 13 diagnostic parameters (CBC, KFT, LFT, Lipid, Sugar, Thyroid, Urine, etc.), but banner claims "126 tests" (likely counting sub-parameters). | Clarify: **"13 Profiles (60+ Parameters)"** | *prices subject to master price list confirmation* |
| **Fasting Blood Sugar (Test vs Package)** | `src/app/data/tests.js` (slug: `blood-sugar-test`) | **₹49** | `src/app/data/packages.js` (slug: `fasting-blood-sugar`) | **₹49** (testsCount: 1) | Single blood sugar test was duplicated as both a test and a package. (Resolved via 301 redirect in Batch 1). | **₹49** | *prices subject to master price list confirmation* |
| **Random Blood Sugar (Test vs Package)** | `src/app/data/tests.js` (slug: `blood-sugar-test`) | **₹49** | `src/app/data/packages.js` (slug: `random-blood-sugar`) | **₹49** (testsCount: 1) | Single blood sugar test was duplicated as a package. (Resolved via 301 redirect in Batch 1). | **₹49** | *prices subject to master price list confirmation* |
| **Home Sample Collection "Package"** | `src/app/data/packages.js` (slug: `home-sample-collection`) | **₹0** ("₹00" badge bug) | `src/app/data/services.js` (slug: `home-sample-collection`) | **Free service** | Phlebotomy service was mistakenly entered into packages catalog, causing an empty/₹0 card to render on the packages page. | Retire package card; promote as **Free Service** | *prices subject to master price list confirmation* |
| **Mega Health Checkup Camp - Advance** | `src/app/data/packages.js` (slug: `mega-health-checkup-advance-package`) | **₹799** (testsCount: 89) | `src/app/data/packages.js` (slug: `mega-health-checkup-super-package`) | **₹1,199** (testsCount: 16) | Advance package claims 89 tests for ₹799, while Super package lists 16 tests for ₹1,199. Parameter count vs test count confusion. | Standardize parameter count nomenclature | *prices subject to master price list confirmation* |
| **Kidney Function Test (KFT)** | `src/app/data/tests.js` (slug: `kidney-function-test`) | **₹500** | `/locations/panchkula` overview list | **₹500** | Individual renal markers (Blood Urea ₹100, Creatinine ₹100, Uric Acid ₹80) total ₹280 vs full KFT panel at ₹500. | Standardize KFT panel parameters and rates | *prices subject to master price list confirmation* |
| **Liver Function Test (LFT)** | `src/app/data/tests.js` (slug: `liver-function-test`) | **₹350** | `/locations/panchkula` overview list | **₹350** | Individual hepatic markers (Total Bilirubin ₹100, SGOT ₹120, SGPT ₹120, Total Protein ₹100, Alk Phos ₹100) total ₹540 vs LFT panel at ₹350. | Confirm standard bundled LFT panel pricing | *prices subject to master price list confirmation* |
| **Rapid Fever Screening (Malaria MP Antigen, Widal, Typhidot)** | `src/app/data/tests.js` (slugs: `mp-antigen-test`, `widal-test`, `typhidot-test`) | **MP: ₹150, Widal: ₹200, Typhidot: ₹400** | `/locations/panchkula` & fever blog posts | **MP: ₹150, Widal: ₹200, Typhidot: ₹400** | Rapid antigen/antibody fever tests vs fever panel package bundles (`fever-panel-basic` ₹500, `fever-panel-advance` ₹1,100). | Verify fever test pricing across single tests vs fever packages | *prices subject to master price list confirmation* |

---

## 3. Recommended Client Resolution Process

1. **Client Action:** Client must provide their official printed/internal Price Schedule for all 60 individual tests and active preventive packages.
2. **Standardization:**
   - Clearly delineate between **Clinical Profiles** (e.g. CBC, KFT, LFT, Lipid) and **Total Test Parameters** (e.g. 24 parameters in CBC, 10 in KFT).
   - Ensure bundled package rates represent a logical 30%–50% discount against the sum of individual test prices.
3. **Phase 2 Implementation:** Until the client confirms the official price list, **all live prices remain unchanged in the codebase**. Central data consolidation preserves existing live values without altering customer-facing prices.
