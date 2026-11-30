# Batch 5: Location Pages Strategic Audit & Consolidation

**Document:** `/seo-audit/batch5-locations.md`  
**Purpose:** Compliance with Batch 5 Scope B — Audit all remaining `/locations/*` pages against Google Search Console (GSC) clicks/impressions and `siteConfig.confirmedServiceAreas`.  
**Date:** November 30, 2026  
**Auditor:** Technical SEO & Local SEO Specialist  

---

## 1. Executive Summary & Policy Rules

Under Batch 5 Scope B:
1. **Panchkula is Confirmed:** Physically based at Booth No. 199, Sector 21, Panchkula. Kept and strengthened as the central geographic authority hub.
2. **Unconfirmed Service Areas with GSC Impressions/Clicks:** Kept as honest, concise informational landing pages (*"Home sample collection in [City] available on request. Call +91 9914899300 to confirm availability. Tests are processed at a partner laboratory."*). Zero claims of physical laboratory centres in these cities, zero templated duplicate strings (*"Chandigarh, Chandigarh"* eliminated).
3. **Unconfirmed Service Areas with 0 Impressions:** 301 redirected to `/locations/panchkula` to eliminate thin doorway sprawl. Specifically, `/locations/new-chandigarh-mullanpur` had 0 clicks and 0 impressions.
4. **Programmatic Test-City Doorway Pages:** All 13 test-in-chandigarh, test-in-panchkula, and test-in-mohali pages are 301 redirected to their primary canonical `/tests/[slug]` URLs to consolidate ranking authority.

---

## 2. Complete Location URLs Audit Table

| URL Path | GSC Clicks | GSC Impr | Avg Pos | Action | Destination / Status | Strategic Justification |
|:---|:---:|:---:|:---:|:---:|:---|:---|
| `/locations/panchkula` | **1** | **185** | 18.8 | **KEEP & STRENGTHEN** | `/locations/panchkula` (200 OK) | Primary registered physical collection centre (Booth 199, Sector 21). Central geographic hub. |
| `/locations/chandigarh` | **16** | **1,026** | 9.4 | **KEEP (Honest On-Request)** | `/locations/chandigarh` (200 OK) | Major click/impression driver. Honest copy: home collection on request; no physical lab claim. |
| `/locations/ambala` | **3** | **22** | 9.1 | **KEEP (Honest On-Request)** | `/locations/ambala` (200 OK) | Demonstrates active search demand (3 clicks). Honest on-request doorstep phlebotomy copy. |
| `/locations/kalka` | **1** | **24** | 7.7 | **KEEP (Honest On-Request)** | `/locations/kalka` (200 OK) | Border city near Pinjore with impressions and clicks. Kept as honest on-request page. |
| `/locations/mohali` | **1** | **5** | 19.4 | **KEEP (Honest On-Request)** | `/locations/mohali` (200 OK) | Core Tricity area with search demand. Kept as honest on-request page. |
| `/locations/pinjore` | **0** | **41** | 8.9 | **KEEP (Honest On-Request)** | `/locations/pinjore` (200 OK) | Substantial impressions (41 impr, Pos 8.9). Kept as honest on-request page. |
| `/locations/rajpura` | **0** | **12** | 9.4 | **KEEP (Honest On-Request)** | `/locations/rajpura` (200 OK) | Existing search impression footprint (Pos 9.4). Kept as honest on-request page. |
| `/locations/zirakpur` | **0** | **7** | 9.9 | **KEEP (Honest On-Request)** | `/locations/zirakpur` (200 OK) | Adjacent Tricity municipal area. Kept as honest on-request page. |
| `/locations/patiala` | **0** | **5** | 11.0 | **KEEP (Honest On-Request)** | `/locations/patiala` (200 OK) | Existing search footprint in Malwa Punjab. Kept as honest on-request page. |
| `/locations/new-chandigarh-mullanpur` | **0** | **0** | 0.0 | **301 REDIRECT** | `/locations/panchkula` | **0 impressions**, unconfirmed service area, thin duplicate doorway content. |
| `/locations/cbc-test-in-chandigarh` | **0** | **83** | 14.9 | **301 REDIRECT** | `/tests/cbc-test` | Programmatic doorway cannibalizing canonical `/tests/cbc-test`. 301 consolidated. |
| `/locations/vitamin-d-test-in-chandigarh` | **0** | **79** | 13.9 | **301 REDIRECT** | `/tests/vitamin-d-test` | Programmatic doorway cannibalizing canonical `/tests/vitamin-d-test`. 301 consolidated. |
| `/locations/typhoid-test-in-chandigarh` | **0** | **41** | 13.2 | **301 REDIRECT** | `/tests/widal-test` | Programmatic doorway cannibalizing canonical `/tests/widal-test`. 301 consolidated. |
| `/locations/liver-function-test-in-chandigarh` | **0** | **36** | 12.6 | **301 REDIRECT** | `/tests/liver-function-test` | Programmatic doorway cannibalizing canonical `/tests/liver-function-test`. 301 consolidated. |
| `/locations/blood-sugar-test-in-chandigarh` | **0** | **35** | 18.9 | **301 REDIRECT** | `/tests/blood-sugar-test` | Programmatic doorway cannibalizing canonical `/tests/blood-sugar-test`. 301 consolidated. |
| `/locations/dengue-test-in-chandigarh` | **0** | **29** | 24.5 | **301 REDIRECT** | `/tests/dengue-test` | Programmatic doorway cannibalizing canonical `/tests/dengue-test`. 301 consolidated. |
| `/locations/malaria-test-in-chandigarh` | **0** | **15** | 30.2 | **301 REDIRECT** | `/tests/mp-antigen-test` | Programmatic doorway cannibalizing canonical `/tests/mp-antigen-test`. 301 consolidated. |
| `/locations/lipid-profile-test-in-chandigarh` | **0** | **12** | 10.6 | **301 REDIRECT** | `/tests/lipid-profile` | Programmatic doorway cannibalizing canonical `/tests/lipid-profile`. 301 consolidated. |
| `/locations/vitamin-b12-test-in-chandigarh` | **0** | **8** | 30.9 | **301 REDIRECT** | `/tests/vitamin-b12-test` | Programmatic doorway cannibalizing canonical `/tests/vitamin-b12-test`. 301 consolidated. |
| `/locations/urine-test-in-chandigarh` | **0** | **4** | 25.5 | **301 REDIRECT** | `/tests/urine-examination` | Programmatic doorway cannibalizing canonical `/tests/urine-examination`. 301 consolidated. |
| `/locations/thyroid-test-in-chandigarh` | **0** | **0** | 0.0 | **301 REDIRECT** | `/tests/thyroid-profile-test` | Programmatic doorway cannibalizing canonical `/tests/thyroid-profile-test`. 301 consolidated. |
| `/locations/kidney-function-test-in-chandigarh` | **0** | **0** | 0.0 | **301 REDIRECT** | `/tests/kidney-function-test` | Programmatic doorway cannibalizing canonical `/tests/kidney-function-test`. 301 consolidated. |
| `/locations/hba1c-test-in-chandigarh` | **0** | **0** | 0.0 | **301 REDIRECT** | `/tests/hba1c-test` | Programmatic doorway cannibalizing canonical `/tests/hba1c-test`. 301 consolidated. |

---

## 3. Summary of Retained Location Routes
Exactly **9 location routes** remain live (200 OK) in the site architecture and sitemap:
1. `/locations/panchkula` (Primary Verified Hub)
2. `/locations/chandigarh` (On-Request Home Phlebotomy)
3. `/locations/mohali` (On-Request Home Phlebotomy)
4. `/locations/zirakpur` (On-Request Home Phlebotomy)
5. `/locations/pinjore` (On-Request Home Phlebotomy)
6. `/locations/kalka` (On-Request Home Phlebotomy)
7. `/locations/ambala` (On-Request Home Phlebotomy)
8. `/locations/patiala` (On-Request Home Phlebotomy)
9. `/locations/rajpura` (On-Request Home Phlebotomy)
