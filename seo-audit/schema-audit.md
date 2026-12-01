# Structured Data (JSON-LD) Audit & Implementation Report (Batch 6)

**Site Domain:** `https://www.shyambudgetfriendlylabs.com`  
**Audit Date:** December 1, 2026  
**Validator:** `scripts/validate-schema.js` (158 built HTML pages, 807 JSON-LD blocks)  

---

## 1. Pre-Fix Schema Inventory (Before Batch 6)

The table below documents every JSON-LD block emitted in the pre-Batch 6 built HTML across all site templates, along with identified defects.

| Template | `@types` Emitted (Before) | Source File | Problems Found |
|:---|:---|:---|:---|
| **Global Layout** (`/*`) | None in SSR HTML (`<Script>` injected client-side only); unused `layoutSchema.js` (`MedicalBusiness`, `WebSite`, `Organization`) | `src/app/layout.js`, `src/schema/layoutSchema.js` | Used `next/script` `<Script>` instead of native `<script type="application/ld+json">` so crawlers saw zero global business schema in SSR HTML; hardcoded `priceRange: "₹₹"`, `image: logo.png`, unused `layoutSchema.js` had `SearchAction` to non-functional `/packages?search=...` and redundant `#organization` node. |
| **Home** (`/`) | *(None emitted)* (`homeSchema.js` unused) | `src/app/page.js`, `src/schema/homeSchema.js` | `homeSchema` was defined in `src/schema/homeSchema.js` but never imported or emitted; included an unnecessary 1-item `BreadcrumbList` for Home. |
| **About** (`/about`) | *(None emitted)* (`aboutSchema.js` unused) | `src/app/about/page.js`, `src/schema/aboutSchema.js` | Unused schema; description contained unverified claim (`"advanced diagnostics"`); no visible breadcrumb on page. |
| **Contact** (`/contact`) | *(None emitted)* (`contactSchema.js` unused) | `src/app/contact/page.js`, `src/schema/contactSchema.js` | Unused schema; contained a hardcoded `FAQPage` even though `/contact` renders no visible FAQ section; no visible breadcrumb. |
| **Gallery** (`/gallery`) | *(None emitted)* | `src/app/gallery/page.js` | Missing `CollectionPage` and `BreadcrumbList` schema; no visible breadcrumb. |
| **Packages Hub** (`/packages`) | *(None emitted)* (`packagesSchema.js` unused) | `src/app/packages/page.js`, `src/schema/packagesSchema.js` | Unused schema; included secondary `#tests` `ItemList` on packages catalog; no visible breadcrumb. |
| **Package Detail** (`/package-detail-page/[slug]`) | `BreadcrumbList` | `src/app/package-detail-page/[slug]/page.js` | Only emitted `BreadcrumbList` without a visible breadcrumb UI; missing `Service` and `Offer` (`priceCurrency: "INR"`) for visible package price. |
| **Tests Hub** (`/tests`) | `BreadcrumbList`, `ItemList` | `src/app/tests/page.js` | Missing `CollectionPage` (`WebPage`) node referencing `#website` and `#business`. |
| **Test Page** (`/tests/[slug]`) | `BreadcrumbList` | `src/app/tests/[slug]/page.js` | Missing `WebPage`, `MedicalTest` (with `provider` & `Offer`), and `FAQPage` for indexable tests. |
| **Blogs Index** (`/blogs`) | *(None emitted)* (`blogsSchema.js` unused) | `src/app/blogs/page.js`, `src/schema/blogsSchema.js` | Unused schema; no visible breadcrumb on `/blogs`. |
| **Blog Post** (`/blogs/[slug]`) | `BlogPosting`, `MedicalWebPage`, `BreadcrumbList`, `FAQPage` | `src/schema/BlogSchema.js` | 15 of 17 posts emitted human-readable dates (`"August 12, 2026"`) instead of ISO 8601 `+05:30`; `publisher` used forbidden `@type: "MedicalOrganization"` with relative `/logo.png`; `author` omitted `#business` `@id` link; breadcrumb label `"Health Blog"` differed from visible `"Blogs"`. |
| **Locations** (`/locations/[slug]`) | `MedicalClinic`, `MedicalWebPage`, `BreadcrumbList`, `Service`, `FAQPage` | `src/schema/locationSchema.js` | Emitted forbidden `MedicalClinic` and `medicalSpecialty: "Diagnostic Laboratory"` + `priceRange: "₹₹"`, attributing Panchkula's address to unconfirmed cities (Chandigarh, Ambala, Patiala, etc.); `/locations` breadcrumb target is a 404; no visible breadcrumb UI. |
| **Prices** (`/prices/[slug]`) | `MedicalWebPage`, `MedicalTest`, `BreadcrumbList`, `FAQPage` | `src/schema/priceSchema.js` | Inline `MedicalOrganization` inside `Offer.seller`; fabricated generic `usedToDiagnose`; `/prices` breadcrumb target is a 404; no visible breadcrumb UI. |
| **Services** (`/services/[slug]`) | `MedicalWebPage`, `MedicalProcedure`, `BreadcrumbList`, `FAQPage` | `src/schema/serviceSchema.js` | Inline `MedicalOrganization`; `/services` breadcrumb target is a 404; no visible breadcrumb UI. |
| **Health Assessment** (`/health-assesment`) | `["WebPage", "MedicalWebPage"]`, `BreadcrumbList` | `src/schema/healthAssessmentSchema.js` | Missing visible breadcrumb UI matching `BreadcrumbList`; referenced old `#medicalbusiness` ID. |

---

## 2. Batch 6 Remediation Architecture

1. **Single Canonical Business & WebSite Graph (`src/schema/layoutSchema.js` + `src/app/layout.js`):**
   - Rendered natively as `<script type="application/ld+json">` inside `RootLayout` so every page in SSR HTML defines:
     - `MedicalBusiness` (`@id: "https://www.shyambudgetfriendlylabs.com/#business"`): contains strictly `name`, `alternateName`, `url`, `logo` (absolute `/logo.png`), `image` (absolute `/og-default.jpg`), `telephone`, `address` (Booth No. 199, Sector 21, Panchkula, Near Doon Public School, Haryana, `134117`, `IN`), `geo` (`30.6758976`, `76.8636953`), `openingHoursSpecification` (`Monday`–`Sunday`, `08:00`–`17:00` from `SITE_CONFIG.openingHoursSpecification`), `sameAs` (`[SITE_CONFIG.social.instagram]`), and `areaServed` built solely from `SITE_CONFIG.confirmedServiceAreas` (`["Panchkula"]`).
     - `WebSite` (`@id: "https://www.shyambudgetfriendlylabs.com/#website"`): contains `name` and `url` with no `SearchAction`.
   - Zero duplicate business/organization definitions elsewhere in the codebase; every page schema references `BUSINESS_ID` and `WEBSITE_ID` by `@id`.

2. **Clean Page & Entity Schemas:**
   - **Blog Posts (`src/schema/BlogSchema.js`):** `BlogPosting` with ISO 8601 `+05:30` `datePublished`/`dateModified` via `toIso8601IST()`, absolute `image` URL, `author` & `publisher` referencing `BUSINESS_ID`, `mainEntityOfPage` referencing `#webpage`, no `Person`/`reviewedBy`/`MedicalOrganization`.
   - **Test Pages (`src/schema/testSchema.js`):** `WebPage` + `BreadcrumbList` on all 60 test routes; `MedicalTest` (with `provider` `@id` and `Offer` in `INR` matching central `test.price`) and `FAQPage` emitted **only** for the 14 indexable tests (`indexable: true`). The 46 `noindex,follow` fallback test pages emit zero `MedicalTest`/offer schema.
   - **Tests Hub (`src/app/tests/page.js`):** `CollectionPage` + `BreadcrumbList` + `ItemList` containing strictly the **14 indexable tests** (`positions 1–14`).
   - **Package Detail Pages (`src/schema/packageDetailSchema.js`):** `WebPage` + `Service` (with `provider` `@id` and `Offer` in `INR` using visible `pkg.price`) + `BreadcrumbList`. Zero rating/review fields leak from `packages.js`. Zero `FAQPage` (no visible FAQ rendered).
   - **Location Pages (`src/schema/locationSchema.js`):** `WebPage` + `Service` (`provider: { "@id": BUSINESS_ID }`, `areaServed: { "@type": "City", name: location.city }`) + `BreadcrumbList` + `FAQPage` (matching visible `location.faq`). Zero `MedicalClinic`, `LocalBusiness`, or out-of-city street addresses.
   - **Contact (`/contact`), About (`/about`), Gallery (`/gallery`), Packages (`/packages`), Blogs (`/blogs`), Health Assessment (`/health-assesment`), Prices (`/prices/[slug]`), Services (`/services/[slug]`):** All templates emit matching visible `<PageBreadcrumb>` UI + exact `BreadcrumbList` schema with valid intermediate targets (no `/prices`, `/services`, or `/locations` 404 breadcrumb targets). `FAQPage` removed from `/contact` (no visible FAQ).
   - **Note on FAQ Rich Results:** Google restricts `FAQPage` rich results primarily to authoritative government and healthcare authority sites. `FAQPage` schema is preserved on pages with visible Q&As for semantic clarity, though **Google FAQ rich results are not expected** in Search.

---

## 3. Automated Validation Results (`scripts/validate-schema.js`)

Run after final `npm run build` (`163/163` static routes generated):

```text
> node scripts/validate-schema.js
Validated 158 built HTML pages (807 JSON-LD blocks).
Schema vs Visible Text: 0 mismatches found.

ALL SCHEMA CHECKS PASSED WITH 0 ERRORS.
```

### Schema vs. Visible Text Alignment Audit
- **Breadcrumbs:** Visible `<nav aria-label="Breadcrumb">` trails match `BreadcrumbList` item labels and order across all non-home pages (`0` mismatches).
- **Prices & Offers:** All `MedicalTest.offers.price` (`/tests/*`, `/prices/*`) and `Service.offers.price` (`/package-detail-page/*`) match visible rendered `₹<price>` values.
- **FAQs:** Every `FAQPage` block matches visible Q&A accordions on `blogs/[slug]`, `locations/[slug]`, `prices/[slug]`, `services/[slug]`, and `tests/[slug]`; `/contact` and `/package-detail-page/[slug]` emit zero `FAQPage` blocks.
- **Schema-only metadata:** Concise schema `description` fields and normalized ISO `+05:30` `BlogPosting` timestamps match the human-readable dates shown on blog headers (`August 12, 2026` → `2026-08-12T10:00:00+05:30`).

---

## 4. Recommended 6 URLs for Manual Validation

Test these 6 representative live URLs in **Google Rich Results Test** (`https://search.google.com/test/rich-results`) and **Schema.org Validator** (`https://validator.schema.org/`):

1. **Homepage (`WebPage` + `#business` `MedicalBusiness` + `#website` `WebSite`):**  
   `https://www.shyambudgetfriendlylabs.com/`
2. **Indexable Test Page (`WebPage` + `MedicalTest` + `Offer` + `BreadcrumbList` + `FAQPage`):**  
   `https://www.shyambudgetfriendlylabs.com/tests/cbc-test`
3. **Preventive Health Package (`WebPage` + `Service` + `Offer` + `BreadcrumbList`):**  
   `https://www.shyambudgetfriendlylabs.com/package-detail-page/swasthya-mitra-premium-package`
4. **Tests Hub (`CollectionPage` + `ItemList` of 14 indexable tests + `BreadcrumbList`):**  
   `https://www.shyambudgetfriendlylabs.com/tests`
5. **Blog Clinical Guide (`BlogPosting` with ISO `+05:30` dates + `WebPage` + `BreadcrumbList` + `FAQPage`):**  
   `https://www.shyambudgetfriendlylabs.com/blogs/complete-blood-count-cbc-test`
6. **Location Page (`WebPage` + `Service` with `areaServed` + `BreadcrumbList` + `FAQPage`, no local address leakage):**  
   `https://www.shyambudgetfriendlylabs.com/locations/chandigarh`
