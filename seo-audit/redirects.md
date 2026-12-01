# Redirect Strategy & Client Policy

**Site Domain:** `https://www.shyambudgetfriendlylabs.com`  
**Updated:** December 1, 2026  
**Policy:**
- **Keep Separate Live Pages (`200 OK`):** Per client directive, do **NOT** consolidate `/prices/*` or `/locations/*` (including all 13 `/locations/*-in-chandigarh` pages and `/locations/new-chandigarh-mullanpur`). All 14 `/prices/*` pages and all 23 `/locations/*` pages remain live separate pages.
- **Keep Active Redirects (`301`):** Keep consolidation 301 redirects for the 8 duplicate `/services/*` test pages and 5 duplicate `/package-detail-page/*` single-test/service/combo pages, plus structural route aliases.

---

## 1. Domain & Host Level Redirects

All HTTP and non-WWW traffic permanently redirects (301) to the primary HTTPS WWW origin (`https://www.shyambudgetfriendlylabs.com`).

---

## 2. Active Redirect Rules (`next.config.mjs`)

| Source URL Path | HTTP Status | Destination URL Path | Category |
|:---|:---:|:---|:---|
| `/packages/:slug([a-zA-Z0-9_-]+)` | **301** | `/package-detail-page/:slug` | Broken package route alias |
| `/health-assessment` | **301** | `/health-assesment` | Spelling alias |
| `/services/thyroid-test-panchkula` | **301** | `/tests/thyroid-profile-test` | Duplicate test service page |
| `/services/vitamin-d-test-panchkula` | **301** | `/tests/vitamin-d-test` | Duplicate test service page |
| `/services/lipid-profile-test-panchkula` | **301** | `/tests/lipid-profile` | Duplicate test service page |
| `/services/liver-function-test-panchkula` | **301** | `/tests/liver-function-test` | Duplicate test service page |
| `/services/kidney-function-test-panchkula` | **301** | `/tests/kidney-function-test` | Duplicate test service page |
| `/services/vitamin-b12-test-panchkula` | **301** | `/tests/vitamin-b12-test` | Duplicate test service page |
| `/services/malaria-test-panchkula` | **301** | `/tests/mp-antigen-test` | Duplicate test service page |
| `/services/urine-routine-examination` | **301** | `/tests/urine-examination` | Duplicate test service page |
| `/package-detail-page/fasting-blood-sugar` | **301** | `/tests/blood-sugar-test` | Single-test package duplicate |
| `/package-detail-page/random-blood-sugar` | **301** | `/tests/blood-sugar-test` | Single-test package duplicate |
| `/package-detail-page/lipid-profile-test` | **301** | `/tests/lipid-profile` | Single-test package duplicate |
| `/package-detail-page/vitamin-d3-vitamin-b12-screening` | **301** | `/package-detail-page/vitamin-d-b12-combo` | Duplicate combo package |
| `/package-detail-page/home-sample-collection` | **301** | `/services/home-sample-collection` | Service placeholder |

---

## 3. Pages Kept Separate & Live (No Consolidation)

- **All 14 `/prices/*` pages** — kept live (`200 OK`) as dedicated pricing/booking pages.
- **All 23 `/locations/*` pages** — kept live (`200 OK`), including 9 city hubs, `/locations/new-chandigarh-mullanpur`, and all 13 `/locations/*-in-chandigarh` query pages.
- **All 60 `/tests/*` pages** and `/tests` hub.
- **`/services/home-sample-collection`** and all **35/36 non-redirected `/package-detail-page/*` packages**.
