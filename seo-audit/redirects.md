# Complete 301 Redirect Strategy & Implementation Specification

**Site Domain:** `https://www.shyambudgetfriendlylabs.com`  
**Date:** November 2026  
**Objective:** Eliminate 4-way cannibalization, resolve 404 broken links, clean non-www host mismatch, and retire thin doorway pages without losing Google index equity.

---

## 1. Domain & Host Level Redirects (P0 Critical)

All HTTP and non-WWW traffic must 301 permanently redirect to the primary HTTPS WWW origin:

```
Source: http://shyambudgetfriendlylabs.com/*
Source: http://www.shyambudgetfriendlylabs.com/*
Source: https://shyambudgetfriendlylabs.com/*
Target: https://www.shyambudgetfriendlylabs.com/$1
Status: 301 Permanent Redirect
```

---

## 2. Broken Internal Link Aliases (P0 Fix for 404s)

The codebase currently contains internal links referencing `/packages/:slug`, but the live Next.js route is `/package-detail-page/:slug`. Implement wildcard rewrite/redirect in `next.config.mjs`:

```javascript
{
  source: '/packages/:slug',
  destination: '/package-detail-page/:slug',
  permanent: true,
}
```

---

## 3. Detailed URL Consolidation Redirect Map

The table below lists every specific page-level 301 redirect required to resolve cannibalization and retire thin/doorway pages:

| Source URL Path | HTTP Status | Target URL Path | Strategic Justification |
|:---|:---:|:---|:---|
| `/prices/blood-test-price-panchkula` | **301** | `/tests` | Severe cannibalization with /tests. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/cbc-test-price-chandigarh` | **301** | `/tests/cbc-test` | Severe cannibalization with /tests/cbc-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/thyroid-test-price-chandigarh` | **301** | `/tests/thyroid-profile-test` | Severe cannibalization with /tests/thyroid-profile-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/lipid-profile-test-price-chandigarh` | **301** | `/tests/lipid-profile` | Severe cannibalization with /tests/lipid-profile. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/liver-function-test-price-chandigarh` | **301** | `/tests/liver-function-test` | Severe cannibalization with /tests/liver-function-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/vitamin-d-test-price-chandigarh` | **301** | `/tests/vitamin-d-test` | Severe cannibalization with /tests/vitamin-d-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/dengue-test-price-chandigarh` | **301** | `/tests/dengue-test` | Severe cannibalization with /tests/dengue-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/typhoid-test-price-chandigarh` | **301** | `/tests/widal-test` | Severe cannibalization with /tests/widal-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/hba1c-test-price-chandigarh` | **301** | `/tests/hba1c-test` | Severe cannibalization with /tests/hba1c-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/vitamin-b12-test-price-chandigarh` | **301** | `/tests/vitamin-b12-test` | Severe cannibalization with /tests/vitamin-b12-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/kidney-function-test-price-chandigarh` | **301** | `/tests/kidney-function-test` | Severe cannibalization with /tests/kidney-function-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/malaria-test-price-chandigarh` | **301** | `/tests/mp-antigen-test` | Severe cannibalization with /tests/mp-antigen-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/blood-sugar-test-price-chandigarh` | **301** | `/tests/blood-sugar-test` | Severe cannibalization with /tests/blood-sugar-test. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/prices/urine-test-price-chandigarh` | **301** | `/tests/urine-examination` | Severe cannibalization with /tests/urine-examination. Consolidate authority into canonical test landing page with integrated price transparency table. |
| `/locations/cbc-test-in-chandigarh` | **301** | `/tests/cbc-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/cbc-test. |
| `/locations/thyroid-test-in-chandigarh` | **301** | `/tests/thyroid-profile-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/thyroid-profile-test. |
| `/locations/lipid-profile-test-in-chandigarh` | **301** | `/tests/lipid-profile` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/lipid-profile. |
| `/locations/liver-function-test-in-chandigarh` | **301** | `/tests/liver-function-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/liver-function-test. |
| `/locations/vitamin-d-test-in-chandigarh` | **301** | `/tests/vitamin-d-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/vitamin-d-test. |
| `/locations/dengue-test-in-chandigarh` | **301** | `/tests/dengue-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/dengue-test. |
| `/locations/typhoid-test-in-chandigarh` | **301** | `/tests/widal-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/widal-test. |
| `/locations/hba1c-test-in-chandigarh` | **301** | `/tests/hba1c-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/hba1c-test. |
| `/locations/vitamin-b12-test-in-chandigarh` | **301** | `/tests/vitamin-b12-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/vitamin-b12-test. |
| `/locations/kidney-function-test-in-chandigarh` | **301** | `/tests/kidney-function-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/kidney-function-test. |
| `/locations/malaria-test-in-chandigarh` | **301** | `/tests/mp-antigen-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/mp-antigen-test. |
| `/locations/blood-sugar-test-in-chandigarh` | **301** | `/tests/blood-sugar-test` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/blood-sugar-test. |
| `/locations/urine-test-in-chandigarh` | **301** | `/tests/urine-examination` | Pure doorway page with templated filler sentences ("Chandigarh, Chandigarh"). Consolidate into canonical test page /tests/urine-examination. |
| `/locations/new-chandigarh-mullanpur` | **301** | `/locations/panchkula` | 0 GSC impressions, unconfirmed service area, thin duplicate doorway content. 301 redirect to primary Panchkula hub. |
| `/services/thyroid-test-panchkula` | **301** | `/tests/thyroid-profile-test` | Duplicate URL cannibalizing canonical test page /tests/thyroid-profile-test. Merge and 301 redirect. |
| `/services/vitamin-d-test-panchkula` | **301** | `/tests/vitamin-d-test` | Duplicate URL cannibalizing canonical test page /tests/vitamin-d-test. Merge and 301 redirect. |
| `/services/lipid-profile-test-panchkula` | **301** | `/tests/lipid-profile` | Duplicate URL cannibalizing canonical test page /tests/lipid-profile. Merge and 301 redirect. |
| `/services/liver-function-test-panchkula` | **301** | `/tests/liver-function-test` | Duplicate URL cannibalizing canonical test page /tests/liver-function-test. Merge and 301 redirect. |
| `/services/kidney-function-test-panchkula` | **301** | `/tests/kidney-function-test` | Duplicate URL cannibalizing canonical test page /tests/kidney-function-test. Merge and 301 redirect. |
| `/services/vitamin-b12-test-panchkula` | **301** | `/tests/vitamin-b12-test` | Duplicate URL cannibalizing canonical test page /tests/vitamin-b12-test. Merge and 301 redirect. |
| `/services/malaria-test-panchkula` | **301** | `/tests/mp-antigen-test` | Duplicate URL cannibalizing canonical test page /tests/mp-antigen-test. Merge and 301 redirect. |
| `/services/urine-routine-examination` | **301** | `/tests/urine-examination` | Duplicate URL cannibalizing canonical test page /tests/urine-examination. Merge and 301 redirect. |
| `/package-detail-page/lipid-profile-test` | **301** | `/tests/lipid-profile` | Duplicate of single test; redirect to canonical /tests/lipid-profile. |
| `/package-detail-page/home-sample-collection` | **301** | `/services/home-sample-collection` | Improperly categorized as a ₹0 package; redirect to real service page. |
| `/package-detail-page/fasting-blood-sugar` | **301** | `/tests/blood-sugar-test` | Duplicate of single test; redirect to /tests/blood-sugar-test. |
| `/package-detail-page/random-blood-sugar` | **301** | `/tests/blood-sugar-test` | Duplicate of single test; redirect to /tests/blood-sugar-test. |
| `/package-detail-page/vitamin-d3-vitamin-b12-screening` | **301** | `/package-detail-page/vitamin-d-b12-combo` | Duplicate combo package (₹599 vs ₹749); consolidate into /package-detail-page/vitamin-d-b12-combo at single verified price. |


---

## 4. Next.js Implementation Code (`next.config.mjs`)

Add the following `redirects()` async function to `next.config.mjs` (ready for Phase 2 implementation):

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // 1. Resolve broken package link pattern
      {
        source: '/packages/:slug((?!$).+)',
        destination: '/package-detail-page/:slug',
        permanent: true,
      },

      // 2. Consolidate thin /prices/ pages into canonical /tests/ pages
      { source: '/prices/blood-test-price-panchkula', destination: '/tests', permanent: true },
      { source: '/prices/cbc-test-price-chandigarh', destination: '/tests/cbc-test', permanent: true },
      { source: '/prices/thyroid-test-price-chandigarh', destination: '/tests/thyroid-profile-test', permanent: true },
      { source: '/prices/lipid-profile-test-price-chandigarh', destination: '/tests/lipid-profile', permanent: true },
      { source: '/prices/liver-function-test-price-chandigarh', destination: '/tests/liver-function-test', permanent: true },
      { source: '/prices/vitamin-d-test-price-chandigarh', destination: '/tests/vitamin-d-test', permanent: true },
      { source: '/prices/dengue-test-price-chandigarh', destination: '/tests/dengue-test', permanent: true },
      { source: '/prices/typhoid-test-price-chandigarh', destination: '/tests/widal-test', permanent: true },
      { source: '/prices/hba1c-test-price-chandigarh', destination: '/tests/hba1c-test', permanent: true },
      { source: '/prices/vitamin-b12-test-price-chandigarh', destination: '/tests/vitamin-b12-test', permanent: true },
      { source: '/prices/kidney-function-test-price-chandigarh', destination: '/tests/kidney-function-test', permanent: true },
      { source: '/prices/malaria-test-price-chandigarh', destination: '/tests/mp-antigen-test', permanent: true },
      { source: '/prices/blood-sugar-test-price-chandigarh', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/prices/urine-test-price-chandigarh', destination: '/tests/urine-examination', permanent: true },

      // 3. Consolidate programmatic doorway /locations/*-in-chandigarh pages
      { source: '/locations/cbc-test-in-chandigarh', destination: '/tests/cbc-test', permanent: true },
      { source: '/locations/thyroid-test-in-chandigarh', destination: '/tests/thyroid-profile-test', permanent: true },
      { source: '/locations/lipid-profile-test-in-chandigarh', destination: '/tests/lipid-profile', permanent: true },
      { source: '/locations/liver-function-test-in-chandigarh', destination: '/tests/liver-function-test', permanent: true },
      { source: '/locations/vitamin-d-test-in-chandigarh', destination: '/tests/vitamin-d-test', permanent: true },
      { source: '/locations/dengue-test-in-chandigarh', destination: '/tests/dengue-test', permanent: true },
      { source: '/locations/typhoid-test-in-chandigarh', destination: '/tests/widal-test', permanent: true },
      { source: '/locations/hba1c-test-in-chandigarh', destination: '/tests/hba1c-test', permanent: true },
      { source: '/locations/vitamin-b12-test-in-chandigarh', destination: '/tests/vitamin-b12-test', permanent: true },
      { source: '/locations/kidney-function-test-in-chandigarh', destination: '/tests/kidney-function-test', permanent: true },
      { source: '/locations/malaria-test-in-chandigarh', destination: '/tests/mp-antigen-test', permanent: true },
      { source: '/locations/blood-sugar-test-in-chandigarh', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/locations/urine-test-in-chandigarh', destination: '/tests/urine-examination', permanent: true },

      // 4. Consolidate duplicate /services/ test pages
      { source: '/services/thyroid-test-panchkula', destination: '/tests/thyroid-profile-test', permanent: true },
      { source: '/services/vitamin-d-test-panchkula', destination: '/tests/vitamin-d-test', permanent: true },
      { source: '/services/lipid-profile-test-panchkula', destination: '/tests/lipid-profile', permanent: true },
      { source: '/services/liver-function-test-panchkula', destination: '/tests/liver-function-test', permanent: true },
      { source: '/services/kidney-function-test-panchkula', destination: '/tests/kidney-function-test', permanent: true },
      { source: '/services/vitamin-b12-test-panchkula', destination: '/tests/vitamin-b12-test', permanent: true },
      { source: '/services/malaria-test-panchkula', destination: '/tests/mp-antigen-test', permanent: true },
      { source: '/services/urine-routine-examination', destination: '/tests/urine-examination', permanent: true },

      // 5. Consolidate duplicate package pages
      { source: '/package-detail-page/fasting-blood-sugar', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/package-detail-page/random-blood-sugar', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/package-detail-page/lipid-profile-test', destination: '/tests/lipid-profile', permanent: true },
      { source: '/package-detail-page/home-sample-collection', destination: '/services/home-sample-collection', permanent: true },
      { source: '/package-detail-page/vitamin-d3-vitamin-b12-screening', destination: '/package-detail-page/vitamin-d-b12-combo', permanent: true },

      // 6. Fix spelling of health assessment tool
      { source: '/health-assessment', destination: '/health-assesment', permanent: false }
    ];
  }
};

export default nextConfig;
```
