# Pre-Deploy Verification Report (`seo-phase2` -> Production)

**Date:** December 1, 2026  
**Compared Commits:** `1c1b680` (Batch 6 baseline: 163 built routes, 112 sitemap URLs) -> Current Build (**121 built routes**, **114 sitemap URLs**)  
**Status Note:** Restored full `index, follow` + `sitemap-0.xml` inclusion for all 14 `/prices/*` and 13 `/locations/*-in-chandigarh` pages per owner instruction.

---

## 1. Route Diff (`1c1b680` vs Current Build `1be9682`)

At `1c1b680`, `next build` generated **163 routes** (`60` `/tests/[slug]` paths — 14 `published` + 46 `draft` — plus 103 other app/static/metadata routes).  
At `1be9682`, `next build` generates **121 routes** (`163 - 46 + 4 = 121`):
- **Added (+4 routes in Batch 7):** `/privacy-policy`, `/medical-disclaimer`, `/terms` (`noindex`), `/refund-cancellation` (`noindex`).
- **Removed (-46 routes in `d599f9a`):** All **46 `status: "draft"` tests** under `/tests/[slug]` were removed from `generateStaticParams()` (with `dynamicParams = false` + `notFound()`) per the request to keep them bookable via WhatsApp only on `/tests` and generate detail pages solely for the 14 `published` tests.
- **No routes were deleted via file removal or broken redirects.** All `/prices/*` (14) and `/locations/*` (23) routes remain built (`200 OK`).
- **GSC Impressions Check:** Checked all 46 removed `/tests/[slug]` slugs against `seo-data/extracted/Pages.csv` — **0 of the 46 had GSC impressions or clicks** (`[]`).

### Complete List of 46 Removed `/tests/[slug]` Routes (Reason: Removed from `generateStaticParams()` for `status: "draft"`; GSC Impressions = 0 for all 46)

1. `/tests/esr-test` (draft, GSC: 0 impr / 0 clicks)
2. `/tests/platelet-count` (draft, GSC: 0 impr / 0 clicks)
3. `/tests/absolute-eosinophil-count` (draft, GSC: 0 impr / 0 clicks)
4. `/tests/peripheral-blood-film` (draft, GSC: 0 impr / 0 clicks)
5. `/tests/bleeding-time-clotting-time` (draft, GSC: 0 impr / 0 clicks)
6. `/tests/glucose-tolerance-test` (draft, GSC: 0 impr / 0 clicks)
7. `/tests/glucose-challenge-test` (draft, GSC: 0 impr / 0 clicks)
8. `/tests/blood-urea` (draft, GSC: 0 impr / 0 clicks)
9. `/tests/serum-creatinine` (draft, GSC: 0 impr / 0 clicks)
10. `/tests/uric-acid-test` (draft, GSC: 0 impr / 0 clicks)
11. `/tests/total-protein-test` (draft, GSC: 0 impr / 0 clicks)
12. `/tests/serum-albumin` (draft, GSC: 0 impr / 0 clicks)
13. `/tests/serum-globulin` (draft, GSC: 0 impr / 0 clicks)
14. `/tests/total-cholesterol` (draft, GSC: 0 impr / 0 clicks)
15. `/tests/triglycerides-test` (draft, GSC: 0 impr / 0 clicks)
16. `/tests/hdl-cholesterol` (draft, GSC: 0 impr / 0 clicks)
17. `/tests/ldl-cholesterol` (draft, GSC: 0 impr / 0 clicks)
18. `/tests/vldl-cholesterol` (draft, GSC: 0 impr / 0 clicks)
19. `/tests/bilirubin-total` (draft, GSC: 0 impr / 0 clicks)
20. `/tests/bilirubin-direct` (draft, GSC: 0 impr / 0 clicks)
21. `/tests/bilirubin-indirect` (draft, GSC: 0 impr / 0 clicks)
22. `/tests/sgot-test` (draft, GSC: 0 impr / 0 clicks)
23. `/tests/sgpt-test` (draft, GSC: 0 impr / 0 clicks)
24. `/tests/alkaline-phosphatase-test` (draft, GSC: 0 impr / 0 clicks)
25. `/tests/crp-quantitative-test` (draft, GSC: 0 impr / 0 clicks)
26. `/tests/aso-quantitative-test` (draft, GSC: 0 impr / 0 clicks)
27. `/tests/vdrl-test` (draft, GSC: 0 impr / 0 clicks)
28. `/tests/hiv-1-2-test` (draft, GSC: 0 impr / 0 clicks)
29. `/tests/hbsag-test` (draft, GSC: 0 impr / 0 clicks)
30. `/tests/hcv-test` (draft, GSC: 0 impr / 0 clicks)
31. `/tests/blood-group-test` (draft, GSC: 0 impr / 0 clicks)
32. `/tests/mantoux-test` (draft, GSC: 0 impr / 0 clicks)
33. `/tests/ra-factor-quantitative-test` (draft, GSC: 0 impr / 0 clicks)
34. `/tests/electrolyte-profile` (draft, GSC: 0 impr / 0 clicks)
35. `/tests/serum-sodium` (draft, GSC: 0 impr / 0 clicks)
36. `/tests/serum-potassium` (draft, GSC: 0 impr / 0 clicks)
37. `/tests/serum-chloride` (draft, GSC: 0 impr / 0 clicks)
38. `/tests/serum-calcium` (draft, GSC: 0 impr / 0 clicks)
39. `/tests/serum-amylase` (draft, GSC: 0 impr / 0 clicks)
40. `/tests/cpk-mb-test` (draft, GSC: 0 impr / 0 clicks)
41. `/tests/troponin-t-test` (draft, GSC: 0 impr / 0 clicks)
42. `/tests/chikungunya-igm-test` (draft, GSC: 0 impr / 0 clicks)
43. `/tests/semen-examination` (draft, GSC: 0 impr / 0 clicks)
44. `/tests/stool-examination` (draft, GSC: 0 impr / 0 clicks)
45. `/tests/sputum-afb-test` (draft, GSC: 0 impr / 0 clicks)
46. `/tests/gram-stain-test` (draft, GSC: 0 impr / 0 clicks)

---

## 2. Status of All `1c1b680` Sitemap URLs Today

Every single URL that was in `public/sitemap-0.xml` at `1c1b680` (**112 URLs**) still resolves cleanly today:

| Category | Count | Details |
|:---|---:|:---|
| **Live `200 OK` & Indexable (Still in `sitemap-0.xml`)** | **112** | All 112 URLs from `1c1b680` (`14 /prices/*` and `13 /locations/*-in-chandigarh` restored to `index, follow` + `sitemap-0.xml`) |
| **Live `200 OK` & Intentionally `noindex, follow`** | **0** | *(0 of `1c1b680`'s URLs are noindexed now)* |
| **301 Redirected** | **0** | *(None of `1c1b680`'s 112 sitemap URLs became 301s)* |
| **Missing / 404** | **0** | **0 missing** |
| **Total `1c1b680` Sitemap URLs Accounted For** | **112** | **100% accounted for** |
| **New Indexable URLs Added in Batch 7 (`sitemap-0.xml`)** | **+2** | `/privacy-policy`, `/medical-disclaimer` -> **Current sitemap total = 114 URLs** |

*(Also built as intentionally `noindex, follow` drafts excluded from sitemap: `/terms`, `/refund-cancellation` = **2 total `noindex` HTML pages** built.)*

---

## 3. Colour Audit: `#78BE43` -> `#15803d` vs Remaining `#78BE43`

### A. Files Where `#78BE43` Was Changed to `#15803d` (24 Files, 30 Occurrences)

Changed in Batch 7 solely on white-text green CTA buttons, small pill badges on light backgrounds, and icon badges where `#78BE43` failed WCAG AA 4.5:1 contrast (~2.29:1 vs `#15803d` 4.75:1):

1. `src/app/about/AboutClient.js` (1 CTA button: `Book Diagnostic Test`)
2. `src/app/blogs/[slug]/components/BlogSideBar.js` (1 CTA link: `View Packages`)
3. `src/app/blogs/components/HealthPackagesCTA.js` (1 CTA link: `Explore Packages`)
4. `src/app/components/CTA.js` (1 pill badge + 1 button: `WhatsApp Booking`)
5. `src/app/components/DaignosticTechnology.js` (1 pill badge: `DIAGNOSTIC PROCESS`)
6. `src/app/components/FixedButtons.js` (1 floating WhatsApp action button)
7. `src/app/components/Hero.js` (1 shield icon inside quality pill)
8. `src/app/components/PackageCard.js` (1 discount badge + 1 quick WhatsApp icon button)
9. `src/app/components/PopularPackages.js` (1 pill badge: `HEALTH PACKAGES`)
10. `src/app/components/TestCategories.js` (1 pill badge + 1 button: `WhatsApp Inquiry`)
11. `src/app/components/Testimonials.js` (1 clock icon box)
12. `src/app/components/WeekendOffers.js` (1 pill badge: `WEEKEND SPECIAL OFFERS`)
13. `src/app/components/WhyShyamLabs.js` (1 pill badge: `WHY CHOOSE SHYAM LABS`)
14. `src/app/components/footer/Location.js` (1 eyebrow label: `VISIT OUR COLLECTION CENTRE`)
15. `src/app/components/navbar/Logo.js` (1 tagline text: `YOUR HEALTH, OUR PRIORITY`)
16. `src/app/locations/[slug]/components/CTA.js` (1 CTA link: `View Packages`)
17. `src/app/locations/[slug]/components/Hero.js` (1 CTA link: `View Packages`)
18. `src/app/locations/[slug]/components/WhyChooseUs.js` (1 CTA link: `Schedule Appointment`)
19. `src/app/package-detail-page/[slug]/components/PackageImage.js` (1 badge: `Package Overview`)
20. `src/app/packages/PackagesClient.js` (2 buttons: `Book Test via WhatsApp`, `Book Home Collection`)
21. `src/app/prices/[slug]/components/PackageComparison.js` (1 CTA link: `View Package Details`)
22. `src/app/services/[slug]/components/RelatedPackages.js` (1 CTA link: `Explore All Packages`)
23. `src/app/services/[slug]/components/ServiceCTA.js` (1 CTA link: `Explore Health Packages`)
24. `src/app/tests/TestsClient.js` (1 quick WhatsApp icon button, 1 `Book Test via WhatsApp` button, 1 eyebrow label, 1 `WhatsApp Us` link)

### B. Where `#78BE43` Still Remains in `src/` (By Design / Decorative / Secondary)

Remaining active `#78BE43` usages fall into three groups if you decide to revert or standardize later:
- **Decorative icons, top card borders, dots, gradients & dark-card accents (non-text or large accent):**
  - `Blogs.js` (`L16`, `L72` small labels), `CTA.js` (`L92, L97, L102` icons), `DaignosticTechnology.js` (`L81` icon), `Hero.js` (`L142` icon), `PackageCard.js` (`L48` top gradient border, `L105` test count text), `Testimonials.js` (`L185` star icons), `FooterAction.js` (`L30` status dot), `MainFooter.js` (`L48, L53, L58` checkmark icons), `navbar/CTA.js` (`L18` phone icon), `HealthAssesment/Hero.js` (`L44` dot), `Step5Results.js` (`L20` icon), `BlogCTA.js` (`L41`), `ReadingProgress.js` (`L43`), `BlogHero.js` (`L34`), `HealthPackagesCTA.js` (`L68`), `PackageImage.js` (`L72`), `TestsClient.js` (`L264, L300`), `tests/[slug]/components/CTA.js` & `Hero.js`, `prices/[slug]/components/CTA.js`, `PackageComparison.js` (`L84, L85` dark text `text-slate-950` badge, `L100` large price, `L117, L121, L125` icons), `locations/[slug]/components/*` icons & gradient card (`AreasWeServe.js` `L93`), `services/[slug]/components/*` icons, border & gradient (`ServiceAreasWeServe.js` `L120`), `package-detail-page/[slug]/components/*` gradient banners (`CTA.js` `L234`, `Eligibility.js` `L127`, `FAQ.js` `L162`, `Hero.js` `L343`, `IncludedTest.js` `L175`, `Prepration.js` `L135, L167`).
- **Remaining light-bg pill/eyebrow text still using `#78BE43` (if you want strict consistency either way):**
  - `AboutClient.js` (`L97, L142`), `blogs/page.js` (`L73, L108`), `Blogs.js` (`L16, L72`), `contact/components/Hero.js` (`L16`), `GalleryClient.js` (`L68`), `PackagesClient.js` (`L152, L273, L386, L413`), `services/[slug]/ServicesClient.js` (`L80`), and `package-detail-page/[slug]/components/{Benefits,CTA,Eligibility,FAQ,Hero,IncludedTest,Overview,Prepration}.js` pill labels.
- **Commented legacy code:** `packagedetailpageClient.js` (`L63, L110, L143`).

---

## 4. Full Text & Statement Verification of `/privacy-policy` and `/medical-disclaimer`

### A. `/privacy-policy` (`src/app/privacy-policy/page.js`) — Full Rendered Text

> **Privacy Policy**  
> Applies to `https://www.shyambudgetfriendlylabs.com` operated by Shyam Budget Friendly Labs
>
> **1. Overview**  
> Shyam Budget Friendly Labs provides diagnostic test information, collection centre details, and home sample collection booking support via phone and WhatsApp. This page explains accurately what information is collected when you browse our website or submit an enquiry.
>
> **2. Contact & Booking Enquiries**  
> When you fill in the contact enquiry form (name, phone number, optional email, test or package name, and message) and click submit, the website formats your message locally in your browser and opens WhatsApp (`wa.me`) so you can send the enquiry directly to `+919914899300`. The website itself does not store form submissions in an online web database.  
> Similarly, clicking any WhatsApp booking button or calling `+919914899300` connects you directly via WhatsApp or your phone dialer. Information you choose to share during scheduling (such as your pickup address, preferred slot, and test selection) is used to coordinate sample collection and share diagnostic reports via WhatsApp or email.
>
> **3. Self-Guided Health Assessment Tool**  
> Inputs selected inside the interactive Health Assessment tool (health concern category, symptom area, age bracket, gender, symptom duration, and selected conditions) remain strictly inside your active browser session memory while suggestions are generated. Those inputs are not uploaded to a backend server or saved in browser cookies by this website.
>
> **4. Analytics, Advertising Tags & Embedded Maps**  
> This website loads Google Analytics 4 (`G-GD0EY5KGY1`) and Google Ads conversion tagging (`AW-18240277765`) using Google's `gtag.js` script to measure aggregate page traffic and click events (such as WhatsApp or phone CTA clicks). Google tags may set standard analytics and ad-measurement cookies in your browser.  
> When you view or load the interactive map embed in the footer or on the Contact page, your browser connects to Google Maps (`google.com/maps/embed`), which is governed by Google's privacy terms.
>
> **5. Your Choices**  
> You may control or clear cookies through your browser settings, and you may opt out of Google Analytics measurement via browser privacy controls or Google's opt-out tools. You may also contact us directly by phone without using website forms.
>
> **6. Contact Details**  
> For questions regarding test bookings or privacy inquiries, contact:  
> - Centre: Shyam Budget Friendly Labs  
> - Address: Booth No. 199, Sector 21, Panchkula, Near Doon Public School, 134117  
> - Phone / WhatsApp: +919914899300  
> - Email: Shyambudgetfriendlylabs@gmail.com

#### `/privacy-policy` Statement-by-Statement Source Mapping

| Category | Statement Made on Page | Source in Codebase / `data-collection.md` | Verdict |
|:---|:---|:---|:---|
| Operator & URL | `https://www.shyambudgetfriendlylabs.com` / `Shyam Budget Friendly Labs` | `src/app/siteConfig.js:6,11` | Verified |
| Contact Form fields | Collects `name`, `phone` (required), `email` (optional), `package`, `message` | `src/app/contact/components/Form.js:8-14,72-118`, `data-collection.md` §1A | Verified |
| Form destination & no web DB | Formats message in browser, opens `https://wa.me/+919914899300`, no backend API/DB | `src/app/contact/components/Form.js:22-55`, `data-collection.md` §1A | Verified |
| Phone / WhatsApp CTAs | Direct `wa.me` and `tel:+919914899300`; pickup/slot/test info shared on WhatsApp/call used for collection & digital reports via WhatsApp/email | `FixedButtons.js`, `TrackedWhatsappLink.js`, `Hero.js:85`, `TestsClient.js:166`, `data-collection.md` §2 | Verified |
| Health Assessment | Inputs (`concern`, `bodyArea`, `symptoms`, `age`, `gender`, `duration`, `conditions`) stay in React `useState`; not uploaded or saved in cookies | `HealthAssesmentClient.js:17-25`, `Step5Results.js`, `data-collection.md` §1B | Verified |
| Analytics & Ads Cookies | Loads `gtag.js` (`G-GD0EY5KGY1` GA4, `AW-18240277765` Google Ads); tracks click events (`trackEvent`); sets Google cookies (`_ga`, `_gcl_au`) | `src/app/layout.js:57-71`, `src/app/utils/Analytics.js`, `data-collection.md` §3 | Verified |
| Third-Party Maps | Embeds `https://www.google.com/maps/embed?...` in Footer and Contact Map | `siteConfig.js:57`, `footer/Location.js`, `contact/components/Map.js`, `data-collection.md` §3 | Verified |
| Data Retention / Grievance Officer / Legal Entity | *None claimed or invented* | Intentionally omitted (no backend retention exists in code; legal entity awaiting client confirmation) | Clean |
| Contact Details | Booth No. 199, Sector 21, Panchkula, Near Doon Public School, 134117; `+919914899300`; `Shyambudgetfriendlylabs@gmail.com` | `src/app/siteConfig.js:37-55` *(pre-existing repo NAP flagged in `client-decision.md`)* | Verified |

---

### B. `/medical-disclaimer` (`src/app/medical-disclaimer/page.js`) — Full Rendered Text

> **Medical Disclaimer**  
> Important notice for visitors and patients of Shyam Budget Friendly Labs
>
> **1. General Information Only — Not Medical Advice**  
> All descriptions of diagnostic tests, health checkup packages, symptoms, test preparations, and health articles published on `https://www.shyambudgetfriendlylabs.com` are provided strictly for general educational and informational purposes. Content on this website is not a substitute for professional medical advice, clinical diagnosis, or treatment.
>
> **2. Reference Ranges & Report Interpretation**  
> Laboratory reference ranges vary across laboratories, testing methodologies, analyzers, patient age, sex, and clinical context. Any numerical reference intervals mentioned on informational pages are general examples only — **the specific reference range printed on your own official laboratory report always applies**.  
> Do not start, stop, or adjust any medication, diet, or treatment solely on the basis of website articles or unguided reading of numbers. Always consult a qualified physician or healthcare provider to interpret your test reports alongside your symptoms and medical history.
>
> **3. Sample Collection & Partner Laboratory Processing**  
> Shyam Budget Friendly Labs operates a diagnostic collection centre at Booth No. 199, Sector 21, Panchkula, Near Doon Public School, 134117 and arranges home sample collection in Panchkula (with Chandigarh, Mohali, and Zirakpur subject to confirmation on request). Diagnostic samples collected through our service are processed at a partner laboratory.  
> This website makes no representation or claim regarding laboratory accreditation or third-party certifications unless expressly stated with verified details.
>
> **4. Emergency Notice**  
> Diagnostic website pages and booking channels are not intended for medical emergencies. If you experience urgent or severe symptoms, please seek immediate medical attention at the nearest hospital or emergency department.
>
> **5. Contact**  
> - Centre: Shyam Budget Friendly Labs  
> - Address: Booth No. 199, Sector 21, Panchkula, Near Doon Public School, 134117  
> - Phone / WhatsApp: +919914899300  
> - Email: Shyambudgetfriendlylabs@gmail.com

#### `/medical-disclaimer` Statement-by-Statement Source Mapping

| Statement | Source in Codebase / Docs | Verdict |
|:---|:---|:---|
| General educational info, not medical advice | `SITE_CONFIG.safeCopy.reportDisclaimer` (`siteConfig.js:89-90`), `ranges-sources.md` | Verified |
| Reference ranges vary; printed lab report range applies; consult a doctor | `siteConfig.js:89-90`, `ranges-sources.md`, `tests.js`, `blogs.js` | Verified |
| Collection centre at Booth 199 Sector 21 Panchkula; Panchkula home collection; other cities on request; partner lab processing | `siteConfig.js:40-56,83-92` (`confirmedServiceAreas`, `sublineServiceAreas`, `safeCopy.facilityNotice`, `safeCopy.labDescription`) | Verified |
| No claim regarding accreditation/certifications | `SITE_CONFIG.trustFlags.nablStatus: false`, `partnerLabAccreditation: null` (`siteConfig.js:65-69`) | Verified |
| Contact details | `SITE_CONFIG` (`siteConfig.js:37-55`) | Verified |

Every statement in both live pages has an explicit source in `src/` or `data-collection.md`; nothing required removal or code edits.

---

## 5. Pages Where Animations (`framer-motion`) Were Removed

`framer-motion` animations (`<motion.*>`, `<AnimatePresence>`) were removed from **11 component files**, affecting the following routes/pages:

| Component File | Replacement Applied | Pages / Routes Affected |
|:---|:---|:---|
| `src/app/components/Hero.js` | CSS `animate-fade-up` | `/` (Homepage) |
| `src/app/components/WeekendOffers.js` | CSS `hover:-translate-y-2` | `/` (Homepage) |
| `src/app/components/PopularPackages.js` | CSS `animate-fade-up` keyed swap | `/` (Homepage) |
| `src/app/components/TestCategories.js` | Static layout containers | `/` (Homepage) |
| `src/app/components/WhyShyamLabs.js` | Converted to Server Component (`0` animation JS) | `/` (Homepage) |
| `src/app/components/DaignosticTechnology.js` | Converted to Server Component (`0` animation JS) | `/` (Homepage) |
| `src/app/components/Testimonials.js` | Converted to Server Component (`0` animation JS) | `/` (Homepage) |
| `src/app/components/CTA.js` | Static layout container | `/` (Homepage) |
| `src/app/components/PackageCard.js` | CSS `hover:-translate-y-1` | `/packages` (36 cards), `/locations/[slug]` (23 pages — `HealthPackages.js`) |
| `src/app/packages/PackagesClient.js` | CSS `hover:-translate-y-1` (`TestCardNoImage`) | `/packages` |
| `src/app/package-detail-page/[slug]/components/PackageImage.js` | Static layout container | All 35 `/package-detail-page/[slug]` pages |

*(Note: Remaining `package-detail-page/[slug]/components/{Hero,Overview,IncludedTest,Benefits,Prepration,Eligibility,Process,QuickInfo,FAQ,RelatedTest,WhyChooseUs,SEOContent,CTA}.js` still use `framer-motion`.)*

---

## 6. Final Grep on Built HTML (`.next/server/app`, 116 Content HTML Files)

| Search Term | Whole-Word / Intended Claim Hits | Raw Substring Hits & Exact Context (Non-Claim False Positives) |
|:---|---:|:---|
| `nabl` | **0** files | 15 files matched the substring `nabl` inside the English words `e`**`nabl`**`es` / `e`**`nabl`**`ing` (e.g., *"enabling early diagnosis"*). Zero occurrences of `NABL`. |
| `accredit` | **1** file (disclaimer only) | `medical-disclaimer.html` only: *"makes no representation or claim regarding laboratory **accredit**ation or third-party certifications"*. Zero accreditation claims. |
| `certified` | **0** files | **0** occurrences anywhere in built HTML. |
| `99.8` | **0** files | 1 file (`index.html`) matched inside an SVG vector path coordinate (`l193.5 199.8c12.5`). Zero `99.8%` claims. |
| `25,000` | **0** files | **0** occurrences anywhere in built HTML. |
| `state-of-the-art` | **0** files | **0** occurrences anywhere in built HTML. |
| `"our lab"` | **0** files | 15 files matched substring `"our lab"` inside `"y`**`our lab`**` report"` (`blogs/widal-vs-typhidot-test.html`) and `"y`**`our lab`**` slip"` (14 published `/tests/*.html` pages). Zero `"our lab"` phrasing. |
| `bhangal` | **0** files | **0** occurrences anywhere in built HTML. |
| `ratingValue` | **0** files | **0** occurrences anywhere in built HTML. |
| `aggregateRating` | **0** files | **0** occurrences anywhere in built HTML. |
| `"medically reviewed"` | **0** files | **0** occurrences anywhere in built HTML. |
