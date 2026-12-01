# Final SEO, Technical, Performance, Accessibility & Compliance Report

**Project:** Shyam Budget Friendly Labs (`https://www.shyambudgetfriendlylabs.com`)  
**Premises:** Booth No. 199, Sector 21, Panchkula, Haryana 134117  
**Branch:** `seo-phase2`  
**Date:** December 1, 2026

---

## 1. Summary of Changes by Batch (with Git Commits)

- **Batches 1–2.1 (Discovery, Claims Inventory, Package Cards & GSC Query Audit):**
  - Cataloged unverified claims, price conflicts (`seo-audit/price-conflicts.md`), and GSC export opportunities (`seo-audit/query-plan.csv`), and fixed missing package card images (`37e9220`).
- **Batch 3 & 3.1 (`d52170e`, `73f1b2b` — Homepage, Global Config, Claims Removal, Clean OG Image):**
  - Centralized `SITE_CONFIG` (`src/app/siteConfig.js`), restricted default `confirmedServiceAreas` to `["Panchkula"]` (`"Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request."`), stripped unverified `NABL`, `4.9 rating`, `99.8%`, `25,000+` claims behind `trustFlags`, sanitized `/public/og-default.jpg`, and added homepage Popular Tests & global title template.
- **Batch 4, 4.1 & 4.2 (`73f1b2b`, `c149822`, `fabb62b` — YMYL Content, Sources, Clinical Caution):**
  - Upgraded winnable query blogs/test pages (Malaria MP, Widal vs Typhidot, FBS/RBS/PPBS, Urine R/M, Vitamin B12/D, LFT/KFT, HbA1c), neutralized fixed titre/diagnostic/treatment statements, added source verification ledger (`seo-audit/ranges-sources.md`), deduplicated `/packages`, and consolidated opening hours into `SITE_CONFIG`.
- **Batch 5 & 5.1 (`44ccf5f`, `c203c56`, `68052e6`, `d599f9a` — Tests Hub, Hours Update, Locations Rewrite):**
  - Built searchable `/tests` directory, updated operating hours (`08:00 AM – 05:00 PM` daily), kept `/prices/*` and `/locations/*` live, retained `/services/*` (8 test URLs) and `/package-detail-page/*` (5 single-test/duplicate URLs) 301s, rewrote non-Panchkula city location copy (`<60%` similarity, on-request messaging), and restricted `/tests/[slug]` detail routes + links on `/tests` exclusively to the **14 published tests** (while keeping all 60 tests bookable via WhatsApp).
- **Batch 6 & 6.1 (`1c1b680`, `574a6bf` — Schema Consolidation, Near-Duplicate Noindex, Hours/Area Guardrails):**
  - Consolidated global `#business` (`MedicalBusiness`) and `#website` JSON-LD `@id` graph in `src/schema/layoutSchema.js` and added per-template schemas + visible `<PageBreadcrumb>` + `scripts/validate-schema.js`.
  - Noindexed all 14 `/prices/*` and 13 `/locations/*-in-chandigarh` near-duplicates (`seo-audit/batch6-1-prices-locations.md`), excluded them from `sitemap-0.xml` with self-referencing canonicals, restricted `locationSchema.js` `areaServed` to `confirmedServiceAreas` (`["Panchkula"]`), and reverted `hoursConfirmed: false` pending explicit Sunday confirmation.
- **Batch 7 (Performance, Accessibility & Legal/Policy Pages — Current Batch):**
  - Compressed `logo.png` (`2.48 MB -> 6.7 KB`), `logo.webp` (`237.2 KB -> 21.7 KB`), and 13 heavy `public/` images (`36.39 MB -> 21.35 MB`), stripped `framer-motion` from homepage & `/packages` cards, converted static landing sections to Server Components, removed unused `Geist_Mono`, added lazy footer map facade, and configured `headers()` in `next.config.mjs`.
  - Fixed `<html lang="en-IN">`, header navbar heading order (`Logo.js` `<h2>` -> `<span>`), `Step5Results` heading order, form labels, icon-only `aria-label`s, `44x44px` tap targets, WCAG AA green button contrast (`#15803d`), and mobile floating-button clearance (`seo-audit/a11y-fixes.md`).
  - Documented actual form/analytics behavior (`seo-audit/data-collection.md`), published `/privacy-policy` & `/medical-disclaimer` with footer + sitemap integration, and added noindexed draft `/terms` & `/refund-cancellation` behind `legalPagesConfirmed: false`.

---

## 2. Verification Snapshot After Final Batch 7 Edit

- **Build:** `npm run build` exited `0`, **121/121** static pages built.
- **Schema Validation (`node scripts/validate-schema.js`):** Validated **116** built HTML pages (**639** JSON-LD blocks), **0** mismatches, **0** errors, **0** forbidden schema keys/types (`ratingValue`, `review`, `aggregateRating`, `hasCredential`, `accreditedBy`, `medicalSpecialty`, `SearchAction` all absent from JSON-LD).
- **Sitemap (`public/sitemap-0.xml`):** **114** canonical `https://www.shyambudgetfriendlylabs.com/...` URLs. Includes `/privacy-policy`, `/medical-disclaimer`, all **14 `/prices/*`** pages, and all **23 `/locations/*`** pages (`index, follow`); excludes the **2** draft legal pages (`/terms`, `/refund-cancellation` with `noindex, follow`) and the **46** unbuilt draft `/tests/*` slugs.
- **Link & HTML Checks:** **0** broken internal links across all 116 HTML pages, **0** redirect chains, **0** pages with `H1 != 1`.

---

## 3. Open Client Items Checklist (Requires Owner Sign-Off)

Every unresolved factual/legal/commercial item remains safely isolated in `SITE_CONFIG` (`src/app/siteConfig.js`), `seo-audit/client-decision.md`, and `seo-audit/price-conflicts.md`:

| # | Item | Code Flag / File | Action Needed From Client |
|---:|:---|:---|:---|
| 1 | **NABL Accreditation** | `trustFlags.nablStatus: false`, `nablCertNumber: null` | Provide valid NABL Certificate Number & scope of processing lab before enabling any NABL badge. |
| 2 | **Partner Laboratory Details** | `trustFlags.partnerLabName: null`, `partnerLabAccreditation: null` | Provide official legal name & address of the partner testing laboratory. |
| 3 | **Medical Reviewer / Pathologist** | `trustFlags.medicalReviewerName: null`, `medicalReviewerRegNo: null` | Provide signing MD/DNB Pathologist name & State Medical Council registration number for blog/test medical review badges. |
| 4 | **Master Price List Confirmation** | `seo-audit/price-conflicts.md` | Sign off canonical tariffs where conflicts exist (e.g., Lipid Profile ₹450 vs ₹600, Vitamin D+B12 combos ₹599/₹650/₹749, Essential Health Tests ₹250). |
| 5 | **Commercial Package Name Rights** | `packageRights` (`rightsConfirmed: false`) | Confirm commercial authorization for *Swasthya Mitra*, *Aarogyam*, *Jaanch*, and *Paleo* names, or approve rebranding. |
| 6 | **Sector 33D Chandigarh Entity** | `seo-audit/client-decision.md` §3 | Clarify whether "Shyam Diagnostic Centre, SCO 23 Top Floor, Sector 33D Chandigarh" is an affiliated branch or unrelated entity. |
| 7 | **Operating Hours & Sunday Schedule** | `trustFlags.hoursConfirmed: false` (`08:00-17:00`) | Explicitly confirm walk-in / collection hours (`08:00 AM – 05:00 PM`) and whether Sunday is open at those same hours (legacy repo had Mon–Sat 08:00–20:00). |
| 8 | **Service Areas Outside Panchkula** | `confirmedServiceAreas: ["Panchkula"]` | Confirm if routine doorstep collection is available in Chandigarh, Mohali, and Zirakpur before adding them to `confirmedServiceAreas`. |
| 9 | **Terms, Refund & Cancellation Policy** | `trustFlags.legalPagesConfirmed: false` | Fill `[CLIENT TO CONFIRM]` sections inside draft `/terms` & `/refund-cancellation` (entity registration, cancellation cutoff, refund timing, jurisdiction), then flip `legalPagesConfirmed: true` and add footer links. |
| 10 | **Google Reviews URL & Cookie Consent** | `trustFlags.googleReviewsUrl: null` / `src/app/layout.js` | Provide direct GBP review URL (`g.page/...`) and decide whether to add a cookie consent banner for GA4 (`G-GD0EY5KGY1`) and Google Ads (`AW-18240277765`). |

---

## 4. Google Search Console (GSC) Next Actions After Deployment

1. **Resubmit Sitemaps:** Open GSC -> *Sitemaps* -> resubmit `https://www.shyambudgetfriendlylabs.com/sitemap.xml` (and verify `sitemap-0.xml` parses **114** clean URLs with 0 fetch errors).
2. **Request Indexing on Priority Pages:** Use *URL Inspection -> Test Live URL -> Request Indexing* on:
   - `/` (Homepage)
   - `/tests` and top published tests (`/tests/cbc-test`, `/tests/widal-test`, `/tests/typhidot-test`, `/tests/mp-antigen-test`, `/tests/blood-sugar-test`, `/tests/lipid-profile`, `/tests/thyroid-profile-test`, `/tests/vitamin-d-test`)
   - `/packages`, `/locations/panchkula`, `/prices/blood-test-price-panchkula`, `/privacy-policy`, `/medical-disclaimer`
   - Upgraded blogs (`/blogs/widal-vs-typhidot-test`, `/blogs/malaria-test-symptoms-treatment-guide`, `/blogs/fbs-rbs-ppbs-normal-range`, `/blogs/urine-routine-test-guide`)
3. **Monitor GSC Indexing -> Pages Report:** Expect `/terms` & `/refund-cancellation` (2) as intentional `noindex,follow` drafts, and `404` cleanup of the 46 removed draft `/tests/*` URLs while all **114** canonical sitemap URLs remain indexed. Watch *Enhancements* (Breadcrumb & FAQ) for 0 schema errors.

---

## 5. 30 / 60 / 90-Day Growth Roadmap

- **Days 1–30 (Stabilize & Sign-Off):**
  - Deploy `seo-phase2` to production; verify live `Cache-Control` headers, mobile PageSpeed Insights scores, and GSC sitemap crawl.
  - Obtain client sign-off on `hoursConfirmed`, `price-conflicts.md`, `legalPagesConfirmed` (publish `/terms` & `/refund-cancellation`), and partner lab / pathologist credentials.
  - Decide on restoring 301 redirects vs keeping `noindex` on `/prices/vitamin-d-test-price-chandigarh` and `/prices/cbc-test-price-chandigarh` (see `batch6-1-prices-locations.md`).
- **Days 31–60 (Content Expansion & Local Signals):**
  - Author verified, unique clinical guides for top searched draft tests (e.g., `crp-quantitative-test`, `uric-acid-test`, `serum-creatinine`, `sgot-test`, `sgpt-test`), flipping `status: "published"` + `indexable: true` per test.
  - Align Google Business Profile hours, Booth 199 Sector 21 NAP, categories, and review collection link (`googleReviewsUrl`).
- **Days 61–90 (CTR Optimization & Conversion Lift):**
  - Review GSC positions 3–13 query CTRs after 60 days; refine titles/meta descriptions and FAQs on top-impression blogs (`widal-vs-typhidot`, `fbs-rbs-ppbs`, `malaria-test`, `cbc-test`).
  - Publish physician-reviewed schema (`reviewedBy`) once `medicalReviewerName` & registration number are confirmed.

---

## 6. Weekly KPIs to Track

1. **GSC Non-Branded Clicks & Avg. CTR** on target clusters (CBC, Thyroid, Lipid, Malaria MP, Widal vs Typhidot, Sugar, Panchkula).
2. **GSC Indexed Page Ratio** (`~85–87` valid indexed URLs; zero accidental `noindex` leakage or Soft 404s on canonical `/tests/*`).
3. **Mobile Core Web Vitals** (LCP < 2.5s, CLS < 0.1, INP < 200ms) in CrUX / PageSpeed Insights after deployment.
4. **Conversion Actions (`gtag`):** Weekly `whatsapp_click` / `whatsApp_click` and `phone_click` events segmented by `/tests/*`, `/packages`, and `/blogs/*`.
