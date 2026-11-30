# Batch 5: Preventive Health Packages Audit & Consolidation

**Document:** `/seo-audit/batch5-packages.md`  
**Purpose:** Compliance with Batch 5 Scope C — Audit all package URLs, cross-reference GSC impressions/clicks, testsCount, and prices; flag near-duplicate package families; and define 301 redirect/merge recommendations.  
**Date:** November 30, 2026  
**Auditor:** Technical SEO & Commercial Strategy Specialist  

---

## 1. Executive Summary & Policy Rules

Under Batch 5 Scope C and the Client Decision Policy:
1. **Preserve Commercial Package Families:** Do **NOT** delete or rename `Swasthya Mitra`, `Aarogyam`, `Jaanch`, or `Paleo` URLs, as these brand names drive essential search traffic (e.g. `swasthya-mitra-premium-package` drove 43 clicks and 530 impressions) and remain under formal client authorization review.
2. **Eliminate Single-Test & Service Duplicates:** Single blood tests that were erroneously published as packages (`fasting-blood-sugar`, `random-blood-sugar`, `lipid-profile-test`, `home-sample-collection`, and `vitamin-d3-vitamin-b12-screening`) are removed from the packages catalogue and 301 redirected to their canonical `/tests/[slug]` or `/services/` destinations.
3. **Propose Merges for Zero-Impression Tiers:** Near-duplicate tier packages with 0 GSC impressions are flagged for consolidation into their primary impression-bearing counterpart.
4. **Zero Price Changes:** All live pricing remains untouched pending receipt of the client's official Master Price Schedule.

---

## 2. Complete Packages Inventory & GSC Performance Audit

| Package URL Path | Package Name | Tests Count | Published Price | GSC Clicks | GSC Impr | Avg Pos | Near-Duplicate Family | Strategic Status & Recommendation |
|:---|:---|:---:|:---:|:---:|:---:|:---:|:---|:---|
| `/package-detail-page/swasthya-mitra-premium-package` | Swasthya Mitra Premium Package | 12 | ₹1,099 | **43** | **530** | 4.8 | Swasthya Mitra | **KEEP (P0 Click Driver).** Primary preventive package; preserved under client decision policy. |
| `/package-detail-page/swasthya-mitra-basic` | Swasthya Mitra Basic | 8 | ₹1,000 | **2** | **43** | 4.0 | Swasthya Mitra | **KEEP.** Active search impression driver; preserved under client decision policy. |
| `/package-detail-page/swasthya-mitra-advance` | Swasthya Mitra Advance | 10 | ₹1,300 | **1** | **9** | 3.7 | Swasthya Mitra | **KEEP.** Active search impression driver; preserved under client decision policy. |
| `/package-detail-page/swasthya-mitra-super` | Swasthya Mitra Super | 15 | ₹2,300 | **1** | **7** | 3.9 | Swasthya Mitra | **KEEP.** Active search impression driver; preserved under client decision policy. |
| `/package-detail-page/senior-citizen-male-package` | Swasthya Mitra Senior Citizen Male Package | 16 | ₹1,400 | **1** | **4** | 8.5 | Senior Citizen | **KEEP.** Specialized demographic package with verified impressions and clicks. |
| `/package-detail-page/senior-citizen-female-package` | Swasthya Mitra Senior Citizen Female Package | 15 | ₹1,400 | **0** | **2** | 2.0 | Senior Citizen | **KEEP.** Companion to male package; active ranking (Pos 2.0). |
| `/package-detail-page/aarogyam-a-pro` | Aarogyam A Pro | 11 | ₹999 | **0** | **14** | 9.3 | Aarogyam Pro | **KEEP.** Entry-tier Aarogyam with 14 impressions; preserved under client review. |
| `/package-detail-page/jaanch-heart-comprehensive` | Jaanch Heart Comprehensive | 11 | ₹3,499 | **0** | **8** | 5.9 | Jaanch Heart | **KEEP.** Top-tier cardiac panel with verified impressions (Pos 5.9); preserved under client review. |
| `/package-detail-page/vitamin-d-b12-combo` | Vitamin D & B12 Combo | 2 | ₹749 | **0** | **4** | 8.3 | Vitamin Screening | **KEEP (Canonical Combo).** Primary dual-vitamin screening package. |
| `/package-detail-page/aarogyam-x-pro-utsh` | Aarogyam X Pro with UTSH | 24 | ₹8,470 | **0** | **3** | 5.7 | Aarogyam Pro | **KEEP.** High-parameter profile with search impressions; preserved under client review. |
| `/package-detail-page/women-basic-profile-utsh` | Women Basic Profile with UTSH | 73 | ₹2,055 | **0** | **3** | 7.0 | Women's Health | **KEEP.** Demographic screening panel with verified impressions. |
| `/package-detail-page/aarogyam-c-pro` | Aarogyam C Pro | 21 | ₹3,999 | **0** | **2** | 7.5 | Aarogyam Pro | **KEEP.** Mid-tier Aarogyam with search impressions; preserved under client review. |
| `/package-detail-page/fever-panel-basic` | Fever Panel Basic | 8 | ₹500 | **0** | **1** | 1.0 | Fever Screening | **KEEP.** Primary acute fever evaluation panel with search impressions (Pos 1.0). |
| `/package-detail-page/aarogyam-b-pro` | Aarogyam B Pro | 15 | ₹1,999 | **0** | **1** | 2.0 | Aarogyam Pro | **KEEP.** Mid-tier Aarogyam with impressions (Pos 2.0); preserved under client review. |
| `/package-detail-page/mega-health-checkup-premium-package` | Mega Health Checkup Camp - Premium | 14 | ₹999 | **0** | **1** | 2.0 | Health Camps | **KEEP (Anchor Camp).** Camp profile with verified impressions. |
| `/package-detail-page/skin-aura-package-1` | Skin Aura Package 1 | 9 | ₹1,499 | **0** | **1** | 3.0 | Specialized Wellness | **KEEP.** Dermatology/dermatopathology screening with verified impressions. |
| `/package-detail-page/aarogyam-e-pro` | Aarogyam E Pro | 86 | ₹6,999 | **0** | **1** | 6.0 | Aarogyam Pro | **KEEP.** Comprehensive profile with search impressions; preserved under client review. |
| `/package-detail-page/aarogyam-d-pro` | Aarogyam D Pro | 79 | ₹5,499 | **0** | **1** | 8.0 | Aarogyam Pro | **KEEP.** High-parameter profile with search impressions; preserved under client review. |
| `/package-detail-page/aarogyam-tax-saver-advanced-utsh` | Aarogyam Tax Saver Advanced with UTSH | 136 | ₹4,500 | **0** | **1** | 8.0 | Tax Saver 80D | **KEEP.** Preventive 80D tax checkup with impressions; preserved under client review. |
| `/package-detail-page/fertility-comprehensive-panel-female` | Fertility Comprehensive Panel (Female) | 8 | ₹2,800 | **0** | **1** | 11.0 | Specialized Wellness | **KEEP.** Reproductive hormone panel with verified impressions. |
| `/package-detail-page/lipid-profile-test` | Lipid Profile Test | 9 | ₹600 | **0** | **1** | 55.0 | Single Test Duplicate | **301 REDIRECT -> `/tests/lipid-profile`.** Single blood test duplicated as a package with price conflict (₹600 vs ₹450). |
| `/package-detail-page/fasting-blood-sugar` | Fasting Blood Sugar | 1 | ₹49 | **0** | **0** | 0.0 | Single Test Duplicate | **301 REDIRECT -> `/tests/blood-sugar-test`.** Single test duplicated as package; consolidate to canonical test. |
| `/package-detail-page/random-blood-sugar` | Random Blood Sugar | 1 | ₹49 | **0** | **0** | 0.0 | Single Test Duplicate | **301 REDIRECT -> `/tests/blood-sugar-test`.** Single test duplicated as package; consolidate to canonical test. |
| `/package-detail-page/vitamin-d3-vitamin-b12-screening` | Vitamin D3 + Vitamin B12 Screening | 2 | ₹599 | **0** | **0** | 0.0 | Vitamin Screening | **301 REDIRECT -> `/package-detail-page/vitamin-d-b12-combo`.** Duplicate combo package with conflicting price (₹599 vs ₹749). |
| `/package-detail-page/home-sample-collection` | Home Sample Collection | 0 | ₹0 | **0** | **0** | 0.0 | Service Placeholder | **301 REDIRECT -> `/services/home-sample-collection`.** Non-package service placeholder; redirect to live service page. |
| `/package-detail-page/essential-health-tests` | Essential Health Tests | 3 | ₹250 | **0** | **0** | 0.0 | General Checkup | **KEEP.** Low-cost entry bundle (CBC, Sugar, Urine) suitable for budget-conscious patients. |
| `/package-detail-page/health-checkup-camp` | Health Checkup Camp | 13 | ₹1,250 | **0** | **0** | 0.0 | Health Camps | **PROPOSED MERGE -> `/package-detail-page/mega-health-checkup-premium-package`.** Zero impressions; identical camp positioning. |
| `/package-detail-page/fever-panel-advance` | Fever Panel Advance | 7 | ₹1,100 | **0** | **0** | 0.0 | Fever Screening | **PROPOSED MERGE -> `/package-detail-page/fever-panel-basic`.** Zero impressions; near-duplicate of Fever Panel Basic. |
| `/package-detail-page/jaanch-heart-screening` | Jaanch Heart Screening | 7 | ₹899 | **0** | **0** | 0.0 | Jaanch Heart | **PROPOSED MERGE -> `/package-detail-page/jaanch-heart-comprehensive`.** Zero impressions; lower tier of Jaanch Heart Comprehensive. |
| `/package-detail-page/jaanch-heart-advanced` | Jaanch Heart Advanced | 7 | ₹2,199 | **0** | **0** | 0.0 | Jaanch Heart | **PROPOSED MERGE -> `/package-detail-page/jaanch-heart-comprehensive`.** Zero impressions; intermediate tier of Jaanch Heart Comprehensive. |
| `/package-detail-page/aarogyam-xl-pro` | Aarogyam XL Pro | 21 | ₹9,999 | **0** | **0** | 0.0 | Aarogyam Pro | **KEEP (Preserved).** Ultra-premium tier (₹9,999); preserved under client authorization policy. |
| `/package-detail-page/aarogyam-tax-saver-basic-utsh` | Aarogyam Tax Saver Basic with UTSH | 15 | ₹2,500 | **0** | **0** | 0.0 | Tax Saver 80D | **PROPOSED MERGE -> `/package-detail-page/aarogyam-tax-saver-advanced-utsh`.** Basic tier with 0 impressions; consolidate into Advanced tier. |
| `/package-detail-page/monsoon-gastro-infection-panel` | Monsoon Gastro Infection Panel | 15 | ₹1,999 | **0** | **0** | 0.0 | Seasonal Panel | **KEEP.** Highly specific clinical panel for waterborne enteric illnesses (typhoid, cholera, hepatitis). |
| `/package-detail-page/executive-full-body-checkup` | Executive Full Body Checkup | 13 | ₹1,800 | **0** | **0** | 0.0 | Full Body Corporate | **KEEP.** Essential anchor corporate wellness package. |
| `/package-detail-page/jaanch-thyroid-profile-advanced` | Jaanch Thyroid Profile Advanced | 8 | ₹2,500 | **0** | **0** | 0.0 | Jaanch Thyroid | **KEEP (Preserved).** Specialized antibody/thyroid panel; preserved under client decision policy. |
| `/package-detail-page/jaanch-heat-shield-basic` | Jaanch Heat Shield Basic | 7 | ₹1,199 | **0** | **0** | 0.0 | Seasonal Heat Shield | **PROPOSED MERGE -> `/package-detail-page/jaanch-heat-shield-advanced`.** Zero impressions; lower tier of Heat Shield. |
| `/package-detail-page/jaanch-heat-shield-advanced` | Jaanch Heat Shield Advanced | 12 | ₹2,499 | **0** | **0** | 0.0 | Seasonal Heat Shield | **KEEP.** Seasonal electrolyte/hydration heat stress panel. |
| `/package-detail-page/paleo-profile-basic-new` | Paleo Profile - Basic New | 95 | ₹2,900 | **0** | **0** | 0.0 | Paleo Diet Profile | **KEEP (Preserved).** Specialized lifestyle screening; preserved under client decision policy. |
| `/package-detail-page/mega-health-checkup-advance-package` | Mega Health Checkup Camp - Advance | 89 | ₹799 | **0** | **0** | 0.0 | Health Camps | **PROPOSED MERGE -> `/package-detail-page/mega-health-checkup-premium-package`.** Zero impressions; near-duplicate of Premium camp. |
| `/package-detail-page/mega-health-checkup-super-package` | Mega Health Checkup Camp - Super | 16 | ₹1,199 | **0** | **0** | 0.0 | Health Camps | **PROPOSED MERGE -> `/package-detail-page/mega-health-checkup-premium-package`.** Zero impressions; near-duplicate of Premium camp. |

---

## 3. Summary of Applied 301 Redirects & Proposed Merges

### Applied 301 Redirects (Phase 2):
1. `/package-detail-page/fasting-blood-sugar` -> `/tests/blood-sugar-test` (Single test duplicate)
2. `/package-detail-page/random-blood-sugar` -> `/tests/blood-sugar-test` (Single test duplicate)
3. `/package-detail-page/lipid-profile-test` -> `/tests/lipid-profile` (Single test duplicate)
4. `/package-detail-page/vitamin-d3-vitamin-b12-screening` -> `/package-detail-page/vitamin-d-b12-combo` (Conflicting price duplicate)
5. `/package-detail-page/home-sample-collection` -> `/services/home-sample-collection` (Service placeholder)

### Proposed Merges for Client Approval (Phase 3):
- **Health Camps:** Merge zero-impression camp variations (`health-checkup-camp`, `mega-health-checkup-advance-package`, `mega-health-checkup-super-package`) into the primary `mega-health-checkup-premium-package`.
- **Fever Panels:** Merge zero-impression `fever-panel-advance` into `fever-panel-basic`.
- **Jaanch Heart:** Merge zero-impression tiers (`jaanch-heart-screening`, `jaanch-heart-advanced`) into `jaanch-heart-comprehensive`.
- **Aarogyam Tax Saver:** Merge zero-impression `aarogyam-tax-saver-basic-utsh` into `aarogyam-tax-saver-advanced-utsh`.
