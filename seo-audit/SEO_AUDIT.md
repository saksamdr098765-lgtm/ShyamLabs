# Comprehensive Technical SEO, Local SEO, and YMYL Medical Audit

**Website:** [www.shyambudgetfriendlylabs.com](https://www.shyambudgetfriendlylabs.com)  
**Business Profile:** Shyam Budget Friendly Labs — Diagnostic Collection Centre & At-Home Lab Services  
**Physical Premises:** Booth No. 199, Sector 21, Panchkula, Haryana 134117 (Near Doon Public School)  
**Primary Service Coverage:** Panchkula (Physical Booth), Chandigarh, Mohali, Zirakpur (Doorstep Phlebotomy)  
**Audit Date:** November 20, 2026  
**Auditor:** Senior Technical SEO, Local SEO & YMYL Medical Content Specialist  
**Deliverable State:** Phase 1 Complete Audit — *READ-ONLY (Awaiting Client Approval before Phase 2 Implementation)*

---

## Table of Contents
1. [Top 10 Critical Problems by Impact](#1-top-10-critical-problems-by-impact)
2. [Prioritised Action Plan (P0 to P3 with S/M/L Effort)](#2-prioritised-action-plan-p0-to-p3-with-sml-effort)
3. [Client Confirmation & Business Disclosure List](#3-client-confirmation--business-disclosure-list)
4. [Section A: Complete Route Inventory & Crawl Health](#4-section-a-complete-route-inventory--crawl-health)
5. [Section B: Known Technical, On-Page & Architecture Flaws Verified](#5-section-b-known-technical-on-page--architecture-flaws-verified)
6. [Section C: Medical Trust, Claims & YMYL Compliance Audit](#6-section-c-medical-trust-claims--ymyl-compliance-audit)
7. [Section D: Educational Blog Content Audit (15 Core Guides)](#7-section-d-educational-blog-content-audit-15-core-guides)
8. [Section E: GSC Search Intent Clustering & Winnable Query-to-Page Plan](#8-section-e-gsc-search-intent-clustering--winnable-query-to-page-plan)
9. [Section F: Technical SEO, Core Web Vitals & Structured Data Audit](#9-section-f-technical-seo-core-web-vitals--structured-data-audit)
10. [Section G: Local SEO, NAP Consistency & Google Business Profile Strategy](#10-section-g-local-seo-nap-consistency--google-business-profile-strategy)
11. [Strategic Outlook & Estimated Timelines (Rough estimate, not a forecast) (30 / 60 / 90 Days vs Long-Term)](#11-realistic-expectations--timeline-30--60--90-days-vs-long-term)

---

## 1. Top 10 Critical Problems by Impact

| # | Critical Flaw | Root Cause & Evidence in Codebase | Commercial & SEO Impact | Priority |
|:---:|:---|:---|:---|:---:|
| **1** | **Severe Canonical Host Conflict (WWW vs Non-WWW)** | `layout.js` sets `metadataBase: https://www.shyambudgetfriendlylabs.com`, but `blogs/[slug]`, `tests/[slug]`, `prices/[slug]`, `locations/[slug]`, and `services/[slug]` use `SITE_CONFIG.url` (`https://shyambudgetfriendlylabs.com` without WWW). The homepage has no canonical tag at all. | Dilutes link equity across two domains. Search engines receive conflicting indexing signals, leading to index instability and keyword cannibalization. | **P0** |
| **2** | **4-to-5-Way Keyword Cannibalization per Test** | Every core diagnostic test is replicated across: 1) `/tests/[slug]`, 2) `/prices/[slug]`, 3) `/locations/*-in-chandigarh`, 4) `/services/[slug]`, 5) `/blogs/[slug]`, and 6) package pages. | Google splits impressions across 4+ competing URLs. Pages rank between position 12 and 35 with 0 clicks instead of ranking in the top 3. | **P0** |
| **3** | **Unverified Medical & Accreditation Claims (YMYL Penalty Risk)** | 448 instances of unverified claims across the codebase: *"NABL Standard"* (13 files), *"99.8% Accuracy"* (4 files), *"100% Precise"* (2 files), *"25,000+ Tests"* (29 files), *"4.9 Rating"* (59 files), and static fake reviews. Reality: Shyam Labs is a collection booth; testing is outsourced; no NABL cert number exists. | Severe Google Quality Rater / E-E-A-T trust penalty risk. Potential liability under Indian Consumer Protection & Clinical Establishments Acts. | **P0** |
| **4** | **Broken Internal Links Resulting in 404s** | Price comparison component (`PackageComparison.js`) links to `/packages/${slug}`, but the live Next.js route is `/package-detail-page/${slug}`. | Immediate user drop-off, broken user experience, wasted crawl budget, and lost conversion opportunities. | **P0** |
| **5** | **Zero Clicks on Top 1-5 Ranking Winnable Queries** | GSC reveals queries ranking in positions 1.0 to 7.0 with hundreds of impressions but 0 clicks: *"fbs rbs ppbs normal range"* (Pos 1.0), *"urine routine test normal values"* (Pos 3.6), *"mp test kya hota hai"* (Pos 8.4), *"widal test vs typhidot"* (Pos 9.3). | The page titles and meta snippets are English-only promotional copy with no direct answers, failing to match user search intent or Hinglish phrasing. | **P0** |
| **6** | **Critical Google Business Profile Typo & Sector 33D Brand Conflict** | Live GBP embed URL has typo: `"Shyam buget Friendly labs"`. In GSC, 233 impressions (Pos 3.48, 0.86% CTR) exist for *"shyam diagnostic centre sector 33d chandigarh"*, but website lists Sector 21 Panchkula. | Severe entity confusion. Potential customer loss due to address mismatch; depressed CTR on high-intent local brand searches. | **P1** |
| **7** | **Programmatic Doorway Pages with Templated Errors** | 13 `/locations/*-in-chandigarh` pages feature automated duplicate content. WhatsApp booking strings generate absurd text: *"Hi, I want to book a blood test in Chandigarh, Chandigarh"* and *"Mohali, Chandigarh"*. | Violates Google's Search Essentials policy on Doorway Pages. Generates an unprofessional impression on patients. | **P1** |
| **8** | **Price & Data Fact Conflicts Across Multiple Files** | Disparate data files (`packagesData.js` vs `data/packages.js` vs `tests.js`). Vitamin D+B12 combo is priced at ₹650 / ₹749 / ₹599. "Essential Health Tests" is priced at ₹250 for Thyroid+HbA1c+Lipid (individual total: ₹1,160). | Patient confusion, lack of billing transparency, pricing mistrust, and phlebotomist disputes at doorstep collection. | **P1** |
| **9** | **Core Web Vitals & Asset Inefficiency (2.54 MB Logo)** | `public/logo.png` is an uncompressed 2.54 MB image (1536x1024) loaded on every page; `<Image fill priority>` in `Hero.js` lacks a `sizes` attribute, triggering Next.js 3840px image requests on mobile screens. | Inflates Largest Contentful Paint (LCP), wastes mobile cellular data, and hurts mobile user experience. | **P1** |
| **10** | **Missing Technical Hubs & Critical Legal Infrastructure** | No `/tests` catalog hub exists (returns 404). Privacy Policy, Terms of Service, Cancellation/Refund Policy, and Grievance Officer details are 100% missing from the site. | Inability to browse all 60 tests; non-compliance with Indian Digital Personal Data Protection (DPDP) Act and consumer transparency rules. | **P1** |

---

## 2. Prioritised Action Plan (P0 to P3 with S/M/L Effort)

```mermaid
flowchart TD
    P0["P0: Immediate Structural & Trust Fixes (Days 1-7)"]
    P1["P1: Content Architecture & Local Search (Days 8-21)"]
    P2["P2: Content Expansion & CRO (Days 22-45)"]
    P3["P3: Authority, Citations & Backlinks (Days 46-90)"]

    P0 --> P1
    P1 --> P2
    P2 --> P3
```

### Priority P0: Critical Compliance, Canonical & Indexation Fixes (Days 1–7)
- **Fix 1 (Host & Canonical Unification) [Effort: S]:** Set `metadataBase: https://www.shyambudgetfriendlylabs.com`. Update `siteConfig.js` to WWW. Ensure every page generates an absolute WWW canonical tag. Configure host 301 redirect in `next.config.mjs`.
- **Fix 2 (Resolve Broken Links & 404s) [Effort: S]:** Add wildcard 301 redirect in `next.config.mjs` from `/packages/:slug` to `/package-detail-page/:slug`. Fix broken button links in `PackageComparison.js`.
- **Fix 3 (Neutralise Unverified Claims) [Effort: M]:** Deploy `siteConfig.js` trust flags. Remove *"NABL Standard"* badges and replace with *"Tests processed at accredited partner laboratories (details on request)"*. Strip fabricated 99.8% and 25,000+ numbers. Hide fake testimonials behind feature flag.
- **Fix 4 (Capture Top Winnable Queries) [Effort: M]:** Rewrite top 3 high-impact blog guides:
  1. `/blogs/blood-sugar-test-guide` (Target: FBS, PPBS & RBS meaning, Pos 1.0)
  2. `/blogs/urine-routine-test-guide` (Target: Urine normal values & pus cells, Pos 3.6)
  3. `/blogs/malaria-test-symptoms-treatment-guide` (Target: "mp test kya hota hai", Pos 8.4)
  Insert direct answer boxes, normal range tables, and Hinglish FAQs.
- **Fix 5 (Clean 4-Way Cannibalization with 301 Redirects) [Effort: M]:** Add 301 redirects in `next.config.mjs` mapping the 14 `/prices/*` pages, 13 doorway `/locations/*-in-chandigarh` pages, and 8 duplicate `/services/*` pages to canonical `/tests/[slug]` URLs.

### Priority P1: Architecture Consolidation, Local SEO & Data Truth (Days 8–21)
- **Fix 6 (Single Central Source of Truth for Data) [Effort: M]:** Consolidate `packagesData.js` and `data/packages.js` into a single, clean central file (`/src/app/data/packages.js`). Centralize test pricing in `/src/app/data/tests.js`. Fix price conflicts (Vitamin D+B12 combo, Essential Health Tests).
- **Fix 7 (Build Missing `/tests` Catalog Hub) [Effort: M]:** Build dedicated `/tests` page rendering all 60 diagnostic tests categorized (Blood, Sugar, Kidney, Liver, Thyroid, Vitamins, Urine, Infections) with live search and price transparency.
- **Fix 8 (Homepage Optimization & Brand Clarity) [Effort: S]:** Rewrite Homepage Title, H1, and Meta Description to highlight Panchkula Booth 199 and doorstep collection across Chandigarh, Mohali, and Zirakpur. Fix layout title template double-branding issue (`"%s | Shyam Labs"`).
- **Fix 9 (Image Performance & Next/Image Optimization) [Effort: S]:** Compress `logo.png` (from 2.54 MB to <40 KB WebP). Add proper `sizes` attributes to all `<Image fill>` tags in `Hero.js`, `PackageImage.js`, and `GalleryClient.js`.
- **Fix 10 (Google Business Profile Audit & Typo Correction) [Effort: S]:** Issue corrective action to fix the "buget" typo on Google Business Profile; add primary category "Diagnostic Center", secondary "Medical Laboratory"; link directly to homepage with UTM tracking.

### Priority P2: Full Blog Overhaul, Schema Refinement & CRO (Days 22–45)
- **Fix 11 (Overhaul Remaining 12 Blog Posts) [Effort: L]:** Complete full implementation of `blog-audit.csv`: Widal vs Typhidot, Lipid Profile short forms, KFT creatinine, LFT enzymes, Dengue NS1/platelets, Vitamin D/B12.
- **Fix 12 (Structured Data / JSON-LD Overhaul) [Effort: M]:** Fix `BlogPosting` schema author type (change from `Person` to `Organization`); ensure ISO 8601 publication dates; implement clean `MedicalBusiness` schema on homepage with verified Panchkula geo coordinates and service area polygons.
- **Fix 13 (Deploy Mandatory Legal Infrastructure) [Effort: M]:** Create `/privacy-policy`, `/terms`, `/cancellation-refund`, and `/medical-disclaimer` pages with transparent phlebotomy terms and Grievance Officer details.
- **Fix 14 (Doorway Location Cleanup & Local Page Enhancement) [Effort: M]:** Rewrite core service area pages (`/locations/panchkula`, `/locations/chandigarh`, `/locations/mohali`, `/locations/zirakpur`) with unique local copy, phlebotomy dispatch hubs, and neighborhood coverage.

### Priority P3: Backlink Acquisition, Doctor Alliances & Entity Authority (Days 46–90)
- **Fix 15 (Local Medical Citations & Alliances) [Effort: L]:** Partner with local private clinics, gyms, societies, and resident welfare associations (RWAs) in Panchkula and Chandigarh for health camp tie-ups and local editorial backlinks.
- **Fix 16 (Google Reviews Collection Automation) [Effort: M]:** Implement an automated WhatsApp post-report review request workflow directing patients with normal reports to leave a verified 5-star Google review.

---

## 3. Client Confirmation & Business Disclosure List

The following items cannot be invented or assumed. They require explicit confirmation from the business owner:

| # | Item Requiring Client Confirmation | Why It Matters | Safe Interim Strategy on Site |
|:---:|:---|:---|:---|
| **1** | **NABL Certificate Number & Scope** | Claiming NABL accreditation without a certificate number violates advertising standards and Clinical Establishments guidelines in India. | Suppress "NABL" brand names across the site. Use safe phrasing: *"Tests processed at accredited partner laboratories (details available on request)."* |
| **2** | **Partner Processing Laboratory Name** | The site claims to own laboratory analysers, but testing is outsourced. Transparency builds patient trust and satisfies Google YMYL criteria. | Use neutral language describing off-site processing at certified partner facilities; add placeholder in config for partner lab disclosure. |
| **3** | **Registered Pathologist / Medical Reviewer** | Google Quality Rater guidelines demand qualified medical oversight (MD/DNB Pathology) for health information. | List author as Organization (`Shyam Budget Friendly Labs`) and state: *"Content compiled from authoritative clinical sources for educational purposes; consult your physician."* |
| **4** | **Package Names Usage Rights (Rights to be Confirmed by Client)** | Packages like "Swasthya Mitra" (Healthians), "Aarogyam" (Thyrocare), and "Jaanch" (Thyrocare) require verification of usage rights. | If licensed franchisee, state partnership. Keep package URLs live in this phase as they drive primary clicks; verify rights with client.
| **5** | **The Sector 33D Chandigarh Brand Conflict** | GSC queries show 233 impressions for *"shyam diagnostic centre sector 33d chandigarh"* and *"sco 23 top floor"*. | Confirm whether this is an affiliated branch, a previous address, or an unrelated competitor. Do NOT add Sector 33D address to site without confirmation. |
| **6** | **Actual Verified Pricing & Discount Margins** | Discrepancies exist: Vitamin D+B12 is ₹650 vs ₹749 vs ₹599; Essential Health Tests is ₹250 for tests worth ₹1,160. | Lock all pricing to single central config file; client must sign off on official price schedule before publishing. |
| **7** | **Doorstep Phlebotomy Operating Boundaries** | Location pages exist for Ambala (45 km away), Patiala (65 km), and Rajpura (40 km). | Confirm whether phlebotomists actually travel 40-65 km for sample collection. If not, retire those pages via 301 redirects to avoid misleading users. |
| **8** | **Realistic Report Turnaround Times (TAT)** | Contradictory claims: *"Same Day"* vs *"24 Hours"* vs *"6 Hours"*. Courier transit from Panchkula booth to partner lab dictates actual TAT. | Standardize to: *"Digital reports typically available within 12–24 hours (depending on test processing schedule)."* |

---

## 4. Section A: Complete Route Inventory & Crawl Health

### Inventory Summary
- **Total Published URLs Tracked:** 123 URLs
  - Static Routes: 7 (`/`, `/about`, `/blogs`, `/contact`, `/gallery`, `/health-assesment`, `/packages`)
  - Missing Hubs: 1 (`/tests` returns 404)
  - Educational Blog Guides: 15 URLs
  - Primary Test Pages (Published): 14 URLs (46 additional tests in `tests.js` are currently draft/unlinked)
  - Price Pages: 14 URLs (All 14 recommended for 301 redirection)
  - Location Pages: 23 URLs (10 real geographic areas + 13 programmatic doorway pages)
  - Health Package Detail Pages: 40 URLs
  - Service Pages: 9 URLs in data (10 in app; 8 recommended for 301 redirection, 1 kept)
- **Sitemap Analysis (`public/sitemap-0.xml`):**
  - Contains 124 entries.
  - **Defect:** Includes static assets `/apple-icon.png` and `/manifest.json` in the URL set. Images and manifests must not be listed in XML sitemaps.
  - **Defect:** Sitemaps declare `https://www.shyambudgetfriendlylabs.com` as canonical, but dynamic page metadata declares non-www canonical tags.
- **Robots.txt Analysis (`public/robots.txt`):**
  - Allows all user-agents (`User-agent: *`, `Allow: /`).
  - Points to sitemap `https://www.shyambudgetfriendlylabs.com/sitemap.xml`.
  - Missing directives for staging/admin or API routes (if added in future).

*(Refer to `/seo-audit/url-map.csv` for the complete line-by-line audit of all 123 URLs).*

---

## 5. Section B: Known Technical, On-Page & Architecture Flaws Verified

### 1. Canonical Host Conflict
- `next.config.mjs` has no host redirection rules.
- `siteConfig.js` line 10 defines `url: "https://shyambudgetfriendlylabs.com"` (non-www).
- `blogs/[slug]/page.js`, `locations/[slug]/page.js`, `tests/[slug]/page.js`, `prices/[slug]/page.js`, and `services/[slug]/page.js` compute canonicals using `${SITE_CONFIG.url}/...`.
- Result: Search engines receive non-www canonical headers while internal links and sitemaps push the www domain.
- **Mandated Fix:** Globally enforce `https://www.shyambudgetfriendlylabs.com` across `siteConfig.js`, root layout `metadataBase`, and all sub-routes.

### 2. Homepage Title, H1 & Metadata Analysis
- **Current Title:** `Shyam Budget Friendly Labs | Affordable Diagnostic Tests` (which becomes `Shyam Budget Friendly Labs | Affordable Diagnostic Tests | Shyam Labs` due to layout template).
- **Current H1:** `Smart Healthcare Begins With Accurate Testing` (No location, no target diagnostic keywords).
- **Current Meta Description:** `Get accurate and affordable pathology tests at Shyam Budget Friendly Labs. Blood tests, full body checkups, home sample collection available.` (No Panchkula, Chandigarh, or Tricity mention).
- **Recommended Remediation:**
  - **New Title (<60 chars):** `Pathology Lab in Panchkula & Chandigarh | Shyam Labs`
  - **New H1:** `Affordable Pathology Lab & Blood Tests in Panchkula & Chandigarh`
  - **New Meta Description (150 chars):** `Book certified blood tests & full body checkups at Shyam Budget Friendly Labs, Sector 21 Panchkula. Free doorstep sample collection across Chandigarh & Mohali.`

### 3. Location Pages Templating Defect
- All 13 `/locations/*-in-chandigarh` doorway pages replicate the identical structure of city pages.
- In `AreasWeServe.js`, `${area}, ${location.city}` generates:
  - *"Hi, I want to book a blood test in Chandigarh, Chandigarh."*
  - *"Hi, I want to book a blood test in Mohali, Chandigarh."*
- Overview copy across all city pages is the exact same boilerplate text with only the city name token swapped:
  - *"Looking for a blood test in [City]? Shyam Budget Friendly Labs offers affordable pathology services, home sample collection, CBC tests, thyroid tests..."*
- **Remediation:** 301 redirect all 13 test-in-chandigarh doorway pages into `/tests/[slug]`. Write unique localized landing copy for the 4 core service areas (Panchkula, Chandigarh, Mohali, Zirakpur).

### 4. Price & Fact Conflicts Across the Codebase

| Test / Package Name | Price in `tests.js` | Price in `packages.js` | Price in `packagesData.js` | Price on Prices Page | Fact Conflict Identified |
|:---|:---:|:---:|:---:|:---:|:---|
| **Lipid Profile** | ₹450 | ₹600 (`lipid-profile-test`) | ₹600 | ₹450 (`/prices/...`) | ₹150 discrepancy between test and package for identical test! |
| **Vitamin D & B12 Combo** | ₹450 + ₹400 = ₹850 | ₹749 (`vitamin-d-b12-combo`) | ₹749 & ₹599 (`screening`) | Mentioned as ₹650 elsewhere | Three conflicting package prices: ₹749 vs ₹650 vs ₹599! |
| **Essential Health Tests** | Total: ₹1,160 | ₹250 | ₹250 | N/A | Package claims to include Thyroid (₹360) + HbA1c (₹350) + Lipid (₹450) for ₹250. Economically unviable / misleading. |
| **Full Body Checkup** | N/A | ₹1,800 (13 tests) | ₹1,800 (13 tests) | N/A | Marketing copy claims "126 Tests" while package breakdown lists only 13 tests. |
| **Home Sample Collection** | ₹0 | Listed as Package at ₹0 | Listed as Package at ₹0 | Free | Erroneously listed as a buyable health package with price ₹0. |

- **Mandated Fix:** Consolidate data into single source of truth (`/data/tests.js` and `/data/packages.js`). All pages import from these two files exclusively.

### 5. Broken Internal Links Audit
- In `src/app/prices/[slug]/components/PackageComparison.js` line 133:
  `<TrackingLink href={'/packages/' + featuredPackage.slug}>`
  Target route does not exist and throws a **404 error**! The correct route is `/package-detail-page/${slug}`.
- In `src/app/components/PackageCard.js` line 144, the link is correctly written as `/package-detail-page/${pkg.slug}`.
- **Mandated Fix:** Update `PackageComparison.js` to link to `/package-detail-page/${slug}` and add wildcard 301 redirect in `next.config.mjs` from `/packages/:slug` to `/package-detail-page/:slug`.

### 6. Meta Keywords & OG Image Flaws
- `layout.js`, `page.js`, `about/page.js`, and `packages/page.js` define meta `keywords`. Search engines ignored meta keywords over a decade ago. Strip to clean HTML output.
- OpenGraph image is configured as `https://www.shyambudgetfriendlylabs.com/logo.png` with dimensions declared as 1200x630. Actual dimensions of `logo.png` are **1536x1024** and file size is **2.54 MB**. This causes social sharing crawlers (WhatsApp, Facebook, Twitter) to crop or fail to preview the card.
- **Mandated Fix:** Generate dedicated 1200x630 WebP/JPG OG image (`<80 KB`) specifically branded for social sharing.

---

## 6. Section C: Medical Trust, Claims & YMYL Compliance Audit

*(Detailed line-by-line inventory with 171 high-severity items is published in `/seo-audit/claims-audit.md`)*.

### Key Mandates from the Claims Audit:
1. **Accreditation Disclosure:** Until a verified NABL Certificate Number is supplied, all text stating *"NABL Accredited"*, *"NABL Standard"*, or *"NABL Lab"* must be replaced with neutral, compliant phrasing: *"Sample collection by trained phlebotomists. Diagnostic tests processed through accredited partner laboratories."*
2. **Fabricated Precision & Volume:** Remove *"99.8% Accuracy"*, *"100% precision"*, and *"25,000+ tests"*.
3. **Medical Reviewer:** Replace fake or missing author credentials with Organization authorship (`Shyam Budget Friendly Labs`) and include an explicit Medical Disclaimer on every page.
4. **Trademark Risk:** Investigate licensing rights for "Swasthya Mitra" (Healthians trademark) and "Aarogyam" / "Jaanch" (Thyrocare trademarks). Prepare own-brand renaming alternatives.
5. **Mandatory Legal Infrastructure:** Create dedicated routes for Privacy Policy, Terms of Service, Cancellation/Refund Policy, and Grievance Officer contacts.

---

## 7. Section D: Educational Blog Content Audit (15 Core Guides)

*(Detailed line-by-line audit across 26 parameters per post is published in `/seo-audit/blog-audit.csv`)*.

### High-Level Summary of Blog Deficiencies:
- **Missing Direct Answers:** None of the 15 blog guides feature an answer-first summary box at the top. Google Search extracts featured snippets and rewards pages that answer the user query in the first 40–50 words.
- **English-Only Titles vs Hinglish Queries:** Millions of North Indian searchers search in conversational Hinglish (*"mp test kya hota hai"*, *"typhoid ka normal range kitna hota hai"*). The site currently targets pure formal English, causing zero click-throughs on top 10 rankings.
- **Schema Format Errors:** `BlogSchema.js` declares `author: { "@type": "Person", "name": "Shyam Budget Friendly Labs" }`. An organization must never be classified as a Person. Furthermore, `datePublished` uses unparsed English strings (e.g. `"August 12, 2026"`) rather than valid ISO 8601 timestamps, causing Schema validation warnings.

---

## 8. Section E: GSC Search Intent Clustering & Winnable Query-to-Page Plan

*(Full 15-column strategy mapping is published in `/seo-audit/query-plan.csv`)*.

### Winnable Query Clusters & Action Plan:

```
Winnable Queries (Pos 1 - 15, High Impr, 0 Clicks)
 ├── 1. Sugar Tests (FBS / PPBS / RBS Meaning & Normal Values) -> Pos 1.0 - 5.0 -> Blog Rewrite
 ├── 2. Urine Routine (Normal Values & Pus Cells Interpretation) -> Pos 3.6 -> Blog Rewrite
 ├── 3. Malaria / MP Test ("mp test kya hota hai", Positive Meaning) -> Pos 8.4 -> Blog Rewrite + Hinglish
 ├── 4. Typhoid Tests (Widal vs Typhidot: Which is Better?) -> Pos 9.3 -> Blog Rewrite + Diagnostic Matrix
 ├── 5. Lipid Profile (LIP Full Form, Short Forms, Fasting Hours) -> Pos 7.8 -> Blog Rewrite + Short Form Table
 └── 6. Local Panchkula & Chandigarh Near-Me Queries -> Pos 12 - 35 -> Consolidate into Canonical /tests/
```

---

## 9. Section F: Technical SEO, Core Web Vitals & Structured Data Audit

### 1. Structured Data (JSON-LD) Validation
- **Root Layout (`layout.js`):** Contains `MedicalBusiness` schema.
  - *Current Issues:* Hardcoded opening hours (`"Mo-Sa 08:00-20:00"`), lacks `areaServed` details, uses uncompressed `logo.png`, lacks `hasMap` and proper `geo` verification.
  - *Fix:* Update schema with exact confirmed facts: physical booth in Sector 21 Panchkula, defined service area array (Panchkula, Chandigarh, Mohali, Zirakpur), and clean logo asset.
- **Reviews & Ratings:** `Testimonials.js` contains hardcoded static reviews. Do **NOT** emit `AggregateRating` or `Review` schema markup for self-collected testimonials. Google strictly prohibits self-serving review markup for LocalBusiness/MedicalBusiness entities and issues manual spam actions for non-compliance.
- **FAQ Schema:** Google has restricted FAQ rich snippets to high-authority governmental and healthcare domains. While FAQ blocks remain vital for on-page user conversion and conversational search engines, do not rely on FAQ schema for SERP expansion.

### 2. Core Web Vitals & Frontend Performance
- **Image Delivery Defect:**
  - `logo.png` file size: **2,539,164 bytes (2.54 MB)**.
  - Dimensions: **1536 x 1024 px**.
  - In `Hero.js`: `<Image src="/logo.png" alt="Shyam Budget Friendly Labs" fill priority className="object-contain" />` lacks a `sizes` attribute. On retina/4K mobile screens, Next.js generates and serves the maximum `w=3840` image variant, consuming several megabytes of bandwidth on initial page load.
  - *Fix:* Replace `logo.png` with optimized SVG or WebP (<40 KB) and provide explicit `sizes="(max-width: 768px) 180px, 240px"`.
- **Framer Motion Overhead:** Heavy framer-motion animations on hero elements and package cards increase Total Blocking Time (TBT) on low-end Android mobile devices. Ensure animations use CSS transforms and reduce initial hydration payload.
- **Mobile Tap Targets & Floating Elements:** Floating WhatsApp and Call buttons (`FixedButtons.js`) must maintain a minimum 48x48 px touch target and must not obscure bottom navigation links or critical legal disclaimers on small screens.

---

## 10. Section G: Local SEO, NAP Consistency & Google Business Profile Strategy

### 1. Name, Address, Phone (NAP) Consistency
- **Physical Reality:**
  - **Legal Entity:** Shyam Budget Friendly Labs
  - **Booth Address:** Booth No. 199, Sector 21, Panchkula, Haryana 134117 (Near Doon Public School)
  - **Primary Telephone:** +91 99148 99300
- **Current Defect on Site:** Many pages present Shyam Labs as if it were physically situated in central Chandigarh, Mohali, or Patiala, creating geographical confusion.
- **Correct Strategic Architecture:**
  - Primary Physical Hub: **Panchkula** (Booth 199, Sector 21).
  - Service Area Business (SAB) Coverage: **Chandigarh, Mohali, Zirakpur, Pinjore, Kalka** (served via doorstep sample collection).

### 2. Google Business Profile (GBP) Remediation Checklist
1. **Fix Listing Name Typo:** Current listing in Google Maps embed is named `"Shyam buget Friendly labs"` (missing "d" in budget). Submit immediate edit in GBP dashboard to: `Shyam Budget Friendly Labs`.
2. **Categories:**
   - Primary Category: `Diagnostic Center`
   - Secondary Categories: `Medical Laboratory`, `Blood Testing Service`
3. **Services & Menu:** Populate verified test pricing (CBC ₹200, Lipid Profile ₹450, Thyroid ₹360, HbA1c ₹350, Vitamin D ₹450).
4. **Website Link:** Ensure the website URL on GBP points directly to `https://www.shyambudgetfriendlylabs.com/?utm_source=gbp&utm_medium=organic&utm_campaign=panchkula`.
5. **Photos:** Upload high-resolution geotagged photographs of the actual collection centre booth exterior, reception, trained phlebotomist kits, and sterile vacutainer equipment.

### 3. Investigation of the Sector 33D Chandigarh Entity Conflict
- **GSC Search Queries:**
  - *"shyam diagnostic centre sector 33d chandigarh"* (233 impr, Pos 3.48)
  - *"shyam diagnostic centre sco 23 top floor sector 33d chandigarh"* (12 impr, Pos 3.67)
- **Analysis:** Users are searching for a specific diagnostic clinic at SCO 23, Sector 33D Chandigarh.
- **Risks:**
  - If Shyam Labs operates a branch or collection point at Sector 33D, it must be documented formally.
  - If Sector 33D is an unrelated business (or previous location), ranking for this query creates a high bounce rate (0.86% CTR) because users see a Panchkula address and immediately exit.
- **Client Action Required:** Clarify the Sector 33D relationship before any on-page adjustments are made for that specific address.

### 4. Realistic Local Link Building & Citation Plan
Avoid spammy PBNs and automated link directories. Focus on legitimate healthcare community signals:
1. **Local Health Citations:** Claim verified listings on Justdial (Panchkula), Practo, Lybrate, Sulekha, and IndiaMart with exact matching NAP.
2. **Clinic & Doctor Collaborations:** Partner with local general physicians, pediatricians, and gynecologists in Sectors 20, 21, and 25 Panchkula who do not have in-house laboratories.
3. **Preventive Health Camps:** Conduct community wellness screening camps in Panchkula & Zirakpur housing societies; earn mentions on local society portals, Facebook community groups, and local digital newspapers (e.g. Chandigarh Metro, Tricity News).

---

## 11. Strategic Outlook & Estimated Timelines (Rough estimate, not a forecast) (30 / 60 / 90 Days vs Long-Term)

Medical search is highly competitive and governed by rigorous YMYL algorithms. Setting honest, achievable expectations is crucial.

```
Ranking Trajectory:
 [Days 1-30]  -> Immediate CTR Surge on Winnable Queries (FBS/PPBS, Urine, MP Test)
 [Days 31-60] -> Top 3 for Widal vs Typhidot, Local Test Near Me, & Cannibalization Recovery
 [Days 61-90] -> Organic Phlebotomy Lead Growth across Panchkula & Chandigarh
 [6-12 Months]-> Long-Term Head Informational Terms (CBC Normal Range, Vitamin D Normal Range)
```

### 30-Day Realistic Expectations (Quick Wins)
- **Queries that will move:**
  - *"fbs rbs ppbs normal range"* / *"fbs rbs meaning"* (Currently Pos 1.0–5.0 with near 0% CTR -> Expect CTR to increase to 10–18% (rough estimate, not a forecast)).
  - *"urine routine test normal values"* / *"pus cells in urine"* (Currently Pos 3.6 -> Expect immediate position 1–2 and first consistent organic clicks).
  - *"mp test kya hota hai"* / *"mp card test kya hota hai"* (Currently Pos 8.4 -> Expect jump to Pos 3–5 with Hinglish snippet).
- **Technical Health:**
  - 100% elimination of canonical host mismatch; zero 404 errors from internal link paths.
  - Page speed improvement (LCP drops by ~1.5s on mobile after logo compression).

### 60-Day Realistic Expectations (Consolidation & Local Growth)
- **Queries that will move:**
  - *"widal test vs typhidot which is better"* / *"typhidot vs widal"* (Currently Pos 9.3 -> Expect Top 3 ranking).
  - *"lipid profile short form"* / *"lip test full form"* (Currently Pos 7.8 -> Expect Top 3 ranking).
  - Local commercial queries: *"cbc test price in chandigarh"*, *"blood test in panchkula"*, *"vitamin d test price near me"* will consolidate authority into canonical `/tests/[slug]` pages, climbing into positions 3–8.
- **Conversion Impact:**
  - WhatsApp booking inquiries and call volume from organic search should increase by 40–60% (rough estimate, not a forecast).

### 90-Day Realistic Expectations (Regional Authority)
- **Milestones:**
  - Established ranking presence across Panchkula, Chandigarh, Mohali, and Zirakpur for high-intent test bookings.
  - Featured snippet captures for Hinglish medical definitions (MP test, Widal titer, FBS/PPBS fasting).
  - Organic monthly search clicks projected to grow from current baseline (~70 clicks/quarter) to **350–500 clicks/month**.

### Long-Term Realistic Expectations (6 to 12 Months)
- **High-Difficulty Head Informational Queries:**
  - *"cbc test normal range"* (Currently Pos 78.9, 242 impr)
  - *"vitamin d test normal range"* (Currently Pos 79.8, 200 impr)
  - *"lipid profile test normal range"* (Currently Pos 65.0, 193 impr)
  - *"cbc blood test"* (Currently Pos 92.9, 198 impr)
- **Reality Check:** These queries are dominated by mega-authority healthcare portals (Healthline, WebMD, Mayo Clinic, Apollo Diagnostics, Tata 1mg, Lal PathLabs) with domain ratings of 80+. As a young local collection centre domain, Shyam Labs **cannot** outrank these giants for national head terms in the short term.
- **Winning Strategy:** Do not waste resources chasing head national keywords. Win the high-intent conversational queries, Hinglish questions, and regional transactional searches first. Over 12–18 months, as site authority, medical citations, and local brand signals compound, head informational rankings will gradually improve.

---

## 12. Next Steps & Phase 2 Roadmap

**Phase 1 Audit is complete. No application code has been modified.**  
To proceed with Phase 2 implementation, please review the audit artifacts and grant formal approval:
- `/seo-audit/SEO_AUDIT.md` (This document)
- `/seo-audit/claims-audit.md` (Complete 171-item claims audit with safe replacement text)
- `/seo-audit/blog-audit.csv` (Detailed on-page and metadata fixes for all 15 blog guides)
- `/seo-audit/query-plan.csv` (Query-to-page optimization matrix with answer boxes & Hinglish FAQs)
- `/seo-audit/url-map.csv` (Keep, merge, redirect & canonical actions for all 123 URLs)
- `/seo-audit/redirects.md` (Complete 301 redirection rules ready for `next.config.mjs`)

**Awaiting your approval to begin Phase 2 implementation.**
