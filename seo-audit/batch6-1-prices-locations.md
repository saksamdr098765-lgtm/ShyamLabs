# Batch 6.1 Audit: `/prices/*` and `/locations/*-in-chandigarh` Near-Duplicate Analysis

**Date:** December 1, 2026  
**Updated Status (Client Override):** All **14 `/prices/*`** pages and all **13 `/locations/*-in-chandigarh`** pages were restored to **indexable (`index, follow`)**, kept live (`200 OK`, self-referencing canonicals), re-added to **`public/sitemap-0.xml`**, and linked from the site footer (`Test Price List` -> `/prices/blood-test-price-panchkula`, `Panchkula Centre` -> `/locations/panchkula`) alongside blog, price, location, and test interlinks. The metrics table below is preserved for reference.

---

## (a) Redirects Removed in Commit `c203c56` (`next.config.mjs`)

Commit `c203c56` removed 28 redirects from `next.config.mjs` (while keeping the `/services/*` and `/package-detail-page/*` redirects intact):
- **14 `/prices/*` redirects:** `/prices/blood-test-price-panchkula` -> `/tests`, and 13 `/prices/*-chandigarh` -> `/tests/*`
- **13 `/locations/*-in-chandigarh` redirects:** 13 `/locations/*-in-chandigarh` -> `/tests/*`
- **1 location redirect:** `/locations/new-chandigarh-mullanpur` -> `/locations/panchkula`

---

## (b) Live Status & Sitemap Status

Before Batch 6.1 (right after `c203c56`), **all 14 `/prices/*` URLs and all 13 `/locations/*-in-chandigarh` URLs** were live `200 OK` and included in `public/sitemap-0.xml` with self-referencing canonicals and default `index,follow`.

In Batch 6.1, based on the similarity and primary keyword metrics below, **all 27 URLs (14 `/prices/*` + 13 `/locations/*-in-chandigarh`)** are kept live `200 OK` with self-referencing canonicals, updated to `noindex,follow`, and excluded from `public/sitemap-0.xml` via `next-sitemap.config.js`.

---

## (c) & (d) GSC Performance, Word Counts, Similarity to `/tests/*`, and Action Taken

### 1. `/prices/*` Pages (14 Pages)

| Live URL | Target `/tests` Page | GSC Clicks | GSC Impr. | Words (Price / Target) | Cosine Sim. | 3-Gram Shingle | Action in Batch 6.1 | Alternative (If Chosen) |
|:---|:---|---:|---:|---:|---:|---:|:---|:---|
| `/prices/blood-test-price-panchkula` | `/tests` | 0 | 9 | 640 / 1,901 | 54.4% | 2.6% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests` |
| `/prices/cbc-test-price-chandigarh` | `/tests/cbc-test` | 2 | 108 | 872 / 1,411 | 84.6% | 11.8% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/cbc-test` |
| `/prices/thyroid-test-price-chandigarh` | `/tests/thyroid-profile-test` | 0 | 6 | 865 / 1,375 | 81.5% | 10.1% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/thyroid-profile-test` |
| `/prices/lipid-profile-test-price-chandigarh` | `/tests/lipid-profile` | 0 | 21 | 782 / 1,258 | 83.2% | 8.5% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/lipid-profile` |
| `/prices/liver-function-test-price-chandigarh` | `/tests/liver-function-test` | 0 | 0 | 884 / 1,432 | 86.8% | 10.4% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/liver-function-test` |
| `/prices/vitamin-d-test-price-chandigarh` | `/tests/vitamin-d-test` | 0 | 343 | 858 / 1,323 | 88.0% | 11.9% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/vitamin-d-test` |
| `/prices/dengue-test-price-chandigarh` | `/tests/dengue-test` | 0 | 18 | 876 / 1,413 | 86.4% | 10.6% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/dengue-test` |
| `/prices/typhoid-test-price-chandigarh` | `/tests/widal-test` | 0 | 26 | 943 / 1,372 | 85.7% | 11.6% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/widal-test` |
| `/prices/hba1c-test-price-chandigarh` | `/tests/hba1c-test` | 0 | 0 | 870 / 1,383 | 84.5% | 12.3% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/hba1c-test` |
| `/prices/vitamin-b12-test-price-chandigarh` | `/tests/vitamin-b12-test` | 0 | 22 | 874 / 1,349 | 86.8% | 11.1% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/vitamin-b12-test` |
| `/prices/kidney-function-test-price-chandigarh` | `/tests/kidney-function-test` | 0 | 0 | 921 / 1,429 | 87.0% | 10.7% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/kidney-function-test` |
| `/prices/malaria-test-price-chandigarh` | `/tests/mp-antigen-test` | 0 | 17 | 899 / 1,266 | 87.7% | 11.2% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/mp-antigen-test` |
| `/prices/blood-sugar-test-price-chandigarh` | `/tests/blood-sugar-test` | 1 | 24 | 926 / 1,369 | 87.3% | 10.9% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/blood-sugar-test` |
| `/prices/urine-test-price-chandigarh` | `/tests/urine-examination` | 1 | 22 | 924 / 1,432 | 88.5% | 14.1% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/urine-examination` |

### 2. `/locations/*-in-chandigarh` Pages (13 Pages)

| Live URL | Target `/tests` Page | GSC Clicks | GSC Impr. | Words (Loc / Target) | Cosine Sim. | 3-Gram Shingle | Action in Batch 6.1 | Alternative (If Chosen) |
|:---|:---|---:|---:|---:|---:|---:|:---|:---|
| `/locations/cbc-test-in-chandigarh` | `/tests/cbc-test` | 0 | 83 | 1,529 / 1,411 | 69.0% | 4.6% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/cbc-test` |
| `/locations/thyroid-test-in-chandigarh` | `/tests/thyroid-profile-test` | 0 | 0 | 1,494 / 1,375 | 67.8% | 3.8% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/thyroid-profile-test` |
| `/locations/lipid-profile-test-in-chandigarh` | `/tests/lipid-profile` | 0 | 12 | 1,520 / 1,258 | 71.0% | 4.9% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/lipid-profile` |
| `/locations/liver-function-test-in-chandigarh` | `/tests/liver-function-test` | 0 | 36 | 1,538 / 1,432 | 69.0% | 4.1% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/liver-function-test` |
| `/locations/vitamin-d-test-in-chandigarh` | `/tests/vitamin-d-test` | 0 | 79 | 1,537 / 1,323 | 70.6% | 4.4% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/vitamin-d-test` |
| `/locations/dengue-test-in-chandigarh` | `/tests/dengue-test` | 0 | 29 | 1,447 / 1,413 | 70.7% | 4.2% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/dengue-test` |
| `/locations/typhoid-test-in-chandigarh` | `/tests/widal-test` | 0 | 41 | 1,464 / 1,372 | 69.2% | 4.1% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/widal-test` |
| `/locations/hba1c-test-in-chandigarh` | `/tests/hba1c-test` | 0 | 0 | 1,492 / 1,383 | 69.2% | 4.4% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/hba1c-test` |
| `/locations/vitamin-b12-test-in-chandigarh` | `/tests/vitamin-b12-test` | 0 | 8 | 1,547 / 1,349 | 72.0% | 5.4% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/vitamin-b12-test` |
| `/locations/kidney-function-test-in-chandigarh` | `/tests/kidney-function-test` | 0 | 0 | 1,538 / 1,429 | 66.3% | 4.4% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/kidney-function-test` |
| `/locations/malaria-test-in-chandigarh` | `/tests/mp-antigen-test` | 0 | 15 | 1,454 / 1,266 | 70.0% | 3.8% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/mp-antigen-test` |
| `/locations/blood-sugar-test-in-chandigarh` | `/tests/blood-sugar-test` | 0 | 35 | 1,529 / 1,369 | 71.1% | 4.2% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/blood-sugar-test` |
| `/locations/urine-test-in-chandigarh` | `/tests/urine-examination` | 0 | 4 | 1,515 / 1,432 | 66.3% | 4.5% | `noindex,follow` + self-canonical + exclude sitemap | Restore 301 -> `/tests/urine-examination` |

### Summary Note for Client / SEO Review
- **Every `/prices/*` page (14/14)** has **54.4%–88.5%** cosine similarity to `/tests` or its canonical `/tests/*` page (plus `"Blood Test Price"` / `"[Test] Price"` keyword overlap) -> set to `noindex,follow` + self-canonical + removed from sitemap.
- **Every `/locations/*-in-chandigarh` page (13/13)** has **66.3%–72.0%** cosine similarity to its canonical `/tests/*` page (plus identical primary test topic targeting an unconfirmed city) -> set to `noindex,follow` + self-canonical + removed from sitemap.
- Because all 27 URLs remain live (`200 OK`) and implemented via metadata/sitemap rules rather than deletion, if you prefer to consolidate authority into `/tests/*` instead (especially for `/prices/cbc-test-price-chandigarh` [2 clicks, 108 impr.] and `/prices/vitamin-d-test-price-chandigarh` [343 impr.]), the 301 redirects from pre-`c203c56` `next.config.mjs` can be restored cleanly at any time.
