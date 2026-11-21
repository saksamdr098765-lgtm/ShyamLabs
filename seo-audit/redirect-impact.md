# GSC Redirect Impact & Post-Deployment Monitoring Report

**Site:** `https://www.shyambudgetfriendlylabs.com`  
**Date:** November 21, 2026  
**Purpose:** Every URL redirected in Batch 1 that received impressions or clicks in Google Search Console (last 3 months) is mapped below with its destination URL, baseline performance metrics, and top associated search queries.  
**Action Plan:** Track these 301 redirects in GSC URL Inspection and monitor indexing transition to ensure link equity and rankings transfer seamlessly to the canonical `/tests/*` and `/services/*` pages.

---

## 1. Summary of Redirected URLs with Search Equity

- **Total Redirect Rules Configured:** 42
- **Redirected URLs with Historical GSC Search Footprint:** 26
- **Total Historical Impressions Affected:** 965
- **Total Historical Clicks Affected:** 4
- **Redirect Health:** Zero chains, zero loops, all targets return 200 OK.

---

## 2. Master Redirect Monitoring Matrix

| Old Redirected URL | Target Destination URL | Historical Impressions | Historical Clicks | GSC Baseline Position | Top Search Queries to Monitor |
|:---|:---|:---:|:---:|:---:|:---|
| `/prices/vitamin-d-test-price-chandigarh` | `/tests/vitamin-d-test` | **343** | **0** | 55.2 | `vitamin d test normal range` (200 impr, Pos 79.83)<br>`vitamin b12 test normal range` (177 impr, Pos 56.6)<br>`vitamin d test cost` (141 impr, Pos 60.21)<br>`vitamin d test price` (78 impr, Pos 65.81)<br>`vitamin d test price near me` (75 impr, Pos 34.72) |
| `/prices/cbc-test-price-chandigarh` | `/tests/cbc-test` | **108** | **2** | 14.0 | Direct / generic query footprint |
| `/locations/cbc-test-in-chandigarh` | `/tests/cbc-test` | **83** | **0** | 14.9 | Direct / generic query footprint |
| `/locations/vitamin-d-test-in-chandigarh` | `/tests/vitamin-d-test` | **79** | **0** | 13.9 | `vitamin d test normal range` (200 impr, Pos 79.83)<br>`vitamin b12 test normal range` (177 impr, Pos 56.6)<br>`vitamin d test cost` (141 impr, Pos 60.21)<br>`vitamin d test price` (78 impr, Pos 65.81)<br>`vitamin d test price near me` (75 impr, Pos 34.72) |
| `/locations/typhoid-test-in-chandigarh` | `/tests/widal-test` | **41** | **0** | 13.2 | `typhoid test normal range` (39 impr, Pos 25.1)<br>`typhoid normal range` (38 impr, Pos 33.84)<br>`typhoid normal value` (26 impr, Pos 45.81)<br>`typhoid range` (23 impr, Pos 42.96)<br>`types of typhoid test` (21 impr, Pos 39.14) |
| `/locations/liver-function-test-in-chandigarh` | `/tests/liver-function-test` | **36** | **0** | 12.6 | `lipid profile function` (2 impr, Pos 57)<br>`lipid function test` (2 impr, Pos 73.5)<br>`thyroid function test t3 t4 tsh` (2 impr, Pos 93.5)<br>`liver test price in punjab` (1 impr, Pos 39) |
| `/locations/blood-sugar-test-in-chandigarh` | `/tests/blood-sugar-test` | **35** | **0** | 18.9 | `cbc blood test` (198 impr, Pos 92.9)<br>`cbc blood test normal range` (141 impr, Pos 84.05)<br>`blood test in panchkula` (66 impr, Pos 28.44)<br>`blood test in chandigarh` (62 impr, Pos 35.4)<br>`blood test at home chandigarh` (60 impr, Pos 32.7) |
| `/locations/dengue-test-in-chandigarh` | `/tests/dengue-test` | **29** | **0** | 24.5 | `dengue test near me` (8 impr, Pos 23.5)<br>`dengue rapid test near me` (6 impr, Pos 44.17)<br>`dengue igm negative means` (6 impr, Pos 75)<br>`igm dengue positive means` (5 impr, Pos 47.6)<br>`how to identify dengue in blood test report` (4 impr, Pos 44.25) |
| `/prices/typhoid-test-price-chandigarh` | `/tests/widal-test` | **26** | **0** | 6.8 | `typhoid test normal range` (39 impr, Pos 25.1)<br>`typhoid normal range` (38 impr, Pos 33.84)<br>`typhoid normal value` (26 impr, Pos 45.81)<br>`typhoid range` (23 impr, Pos 42.96)<br>`types of typhoid test` (21 impr, Pos 39.14) |
| `/prices/blood-sugar-test-price-chandigarh` | `/tests/blood-sugar-test` | **24** | **1** | 35.3 | `cbc blood test` (198 impr, Pos 92.9)<br>`cbc blood test normal range` (141 impr, Pos 84.05)<br>`blood test in panchkula` (66 impr, Pos 28.44)<br>`blood test in chandigarh` (62 impr, Pos 35.4)<br>`blood test at home chandigarh` (60 impr, Pos 32.7) |
| `/prices/vitamin-b12-test-price-chandigarh` | `/tests/vitamin-b12-test` | **22** | **0** | 6.9 | `vitamin d test normal range` (200 impr, Pos 79.83)<br>`vitamin b12 test normal range` (177 impr, Pos 56.6)<br>`vitamin d test cost` (141 impr, Pos 60.21)<br>`vitamin d test price` (78 impr, Pos 65.81)<br>`vitamin d test price near me` (75 impr, Pos 34.72) |
| `/prices/urine-test-price-chandigarh` | `/tests/urine-examination` | **22** | **1** | 6.1 | `urine routine test normal values` (7 impr, Pos 3.57)<br>`urine routine test normal range` (4 impr, Pos 3)<br>`urine test price` (3 impr, Pos 3.33)<br>`normal urine test results chart pus cells` (3 impr, Pos 5.67)<br>`how much does a urine test cost` (2 impr, Pos 1) |
| `/prices/lipid-profile-test-price-chandigarh` | `/tests/lipid-profile` | **21** | **0** | 15.2 | `lipid profile test normal range` (193 impr, Pos 65.01)<br>`lipid profile test fasting` (23 impr, Pos 57)<br>`fasting lipid profile` (19 impr, Pos 55)<br>`cholesterol profile test` (19 impr, Pos 67.68)<br>`lipid profile` (17 impr, Pos 48.06) |
| `/prices/dengue-test-price-chandigarh` | `/tests/dengue-test` | **18** | **0** | 20.0 | `dengue test near me` (8 impr, Pos 23.5)<br>`dengue rapid test near me` (6 impr, Pos 44.17)<br>`dengue igm negative means` (6 impr, Pos 75)<br>`igm dengue positive means` (5 impr, Pos 47.6)<br>`how to identify dengue in blood test report` (4 impr, Pos 44.25) |
| `/prices/malaria-test-price-chandigarh` | `/tests/mp-antigen-test` | **17** | **0** | 7.1 | `malaria test` (14 impr, Pos 64.14)<br>`malaria test near me` (8 impr, Pos 30.88)<br>`test for malaria` (6 impr, Pos 68.67)<br>`mp test for malaria` (5 impr, Pos 32.2)<br>`malaria test report` (5 impr, Pos 51.8) |
| `/locations/malaria-test-in-chandigarh` | `/tests/mp-antigen-test` | **15** | **0** | 30.2 | `malaria test` (14 impr, Pos 64.14)<br>`malaria test near me` (8 impr, Pos 30.88)<br>`test for malaria` (6 impr, Pos 68.67)<br>`mp test for malaria` (5 impr, Pos 32.2)<br>`malaria test report` (5 impr, Pos 51.8) |
| `/locations/lipid-profile-test-in-chandigarh` | `/tests/lipid-profile` | **12** | **0** | 10.6 | `lipid profile test normal range` (193 impr, Pos 65.01)<br>`lipid profile test fasting` (23 impr, Pos 57)<br>`fasting lipid profile` (19 impr, Pos 55)<br>`cholesterol profile test` (19 impr, Pos 67.68)<br>`lipid profile` (17 impr, Pos 48.06) |
| `/prices/blood-test-price-panchkula` | `/tests/cbc-test` | **9** | **0** | 10.0 | `cbc blood test` (198 impr, Pos 92.9)<br>`cbc blood test normal range` (141 impr, Pos 84.05)<br>`blood test in panchkula` (66 impr, Pos 28.44)<br>`blood test in chandigarh` (62 impr, Pos 35.4)<br>`blood test at home chandigarh` (60 impr, Pos 32.7) |
| `/locations/vitamin-b12-test-in-chandigarh` | `/tests/vitamin-b12-test` | **8** | **0** | 30.9 | `vitamin d test normal range` (200 impr, Pos 79.83)<br>`vitamin b12 test normal range` (177 impr, Pos 56.6)<br>`vitamin d test cost` (141 impr, Pos 60.21)<br>`vitamin d test price` (78 impr, Pos 65.81)<br>`vitamin d test price near me` (75 impr, Pos 34.72) |
| `/prices/thyroid-test-price-chandigarh` | `/tests/thyroid-profile-test` | **6** | **0** | 35.5 | `thyroid test normal range` (71 impr, Pos 67.38)<br>`"""thyroid test"""` (4 impr, Pos 60.75)<br>`thyroid function test t3 t4 tsh` (2 impr, Pos 93.5)<br>`thyroid blood test price` (1 impr, Pos 1) |
| `/locations/urine-test-in-chandigarh` | `/tests/urine-examination` | **4** | **0** | 25.5 | `urine routine test normal values` (7 impr, Pos 3.57)<br>`urine routine test normal range` (4 impr, Pos 3)<br>`urine test price` (3 impr, Pos 3.33)<br>`normal urine test results chart pus cells` (3 impr, Pos 5.67)<br>`how much does a urine test cost` (2 impr, Pos 1) |
| `/services/liver-function-test-panchkula` | `/tests/liver-function-test` | **2** | **0** | 23.5 | `blood test in panchkula` (66 impr, Pos 28.44)<br>`blood test panchkula` (5 impr, Pos 36.6)<br>`labs in panchkula` (2 impr, Pos 34.5)<br>`lipid profile function` (2 impr, Pos 57)<br>`lipid function test` (2 impr, Pos 73.5) |
| `/services/urine-routine-examination` | `/tests/urine-examination` | **2** | **0** | 4.5 | `urine routine test normal values` (7 impr, Pos 3.57)<br>`urine routine test normal range` (4 impr, Pos 3)<br>`urine test price` (3 impr, Pos 3.33)<br>`normal urine test results chart pus cells` (3 impr, Pos 5.67)<br>`how much does a urine test cost` (2 impr, Pos 1) |
| `/services/kidney-function-test-panchkula` | `/tests/kidney-function-test` | **1** | **0** | 20.0 | `blood test in panchkula` (66 impr, Pos 28.44)<br>`blood test panchkula` (5 impr, Pos 36.6)<br>`labs in panchkula` (2 impr, Pos 34.5)<br>`lipid profile function` (2 impr, Pos 57)<br>`lipid function test` (2 impr, Pos 73.5) |
| `/services/malaria-test-panchkula` | `/tests/mp-antigen-test` | **1** | **0** | 4.0 | `blood test in panchkula` (66 impr, Pos 28.44)<br>`malaria test` (14 impr, Pos 64.14)<br>`malaria test near me` (8 impr, Pos 30.88)<br>`test for malaria` (6 impr, Pos 68.67)<br>`mp test for malaria` (5 impr, Pos 32.2) |
| `/package-detail-page/lipid-profile-test` | `/tests/lipid-profile` | **1** | **0** | 55.0 | `lipid profile test normal range` (193 impr, Pos 65.01)<br>`lipid profile test fasting` (23 impr, Pos 57)<br>`fasting lipid profile` (19 impr, Pos 55)<br>`cholesterol profile test` (19 impr, Pos 67.68)<br>`lipid profile` (17 impr, Pos 48.06) |


---

## 3. Detailed Per-URL Analysis & Monitoring Directives

### 1. `/prices/vitamin-d-test-price-chandigarh`
- **Target Destination:** `/tests/vitamin-d-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 343 impressions, 0 clicks, Average Position 55.2, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/vitamin-d-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"vitamin d test normal range"**: 200 impr, 0 clicks, Pos 79.83
  - **"vitamin b12 test normal range"**: 177 impr, 0 clicks, Pos 56.6
  - **"vitamin d test cost"**: 141 impr, 0 clicks, Pos 60.21
  - **"vitamin d test price"**: 78 impr, 0 clicks, Pos 65.81
  - **"vitamin d test price near me"**: 75 impr, 0 clicks, Pos 34.72
- **Post-Deployment Verification:** Inspect `/prices/vitamin-d-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/vitamin-d-test`.

### 2. `/prices/cbc-test-price-chandigarh`
- **Target Destination:** `/tests/cbc-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 108 impressions, 2 clicks, Average Position 14.0, CTR 1.85%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/cbc-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - Low-volume long-tail searches.
- **Post-Deployment Verification:** Inspect `/prices/cbc-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/cbc-test`.

### 3. `/locations/cbc-test-in-chandigarh`
- **Target Destination:** `/tests/cbc-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 83 impressions, 0 clicks, Average Position 14.9, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/cbc-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - Low-volume long-tail searches.
- **Post-Deployment Verification:** Inspect `/locations/cbc-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/cbc-test`.

### 4. `/locations/vitamin-d-test-in-chandigarh`
- **Target Destination:** `/tests/vitamin-d-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 79 impressions, 0 clicks, Average Position 13.9, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/vitamin-d-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"vitamin d test normal range"**: 200 impr, 0 clicks, Pos 79.83
  - **"vitamin b12 test normal range"**: 177 impr, 0 clicks, Pos 56.6
  - **"vitamin d test cost"**: 141 impr, 0 clicks, Pos 60.21
  - **"vitamin d test price"**: 78 impr, 0 clicks, Pos 65.81
  - **"vitamin d test price near me"**: 75 impr, 0 clicks, Pos 34.72
- **Post-Deployment Verification:** Inspect `/locations/vitamin-d-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/vitamin-d-test`.

### 5. `/locations/typhoid-test-in-chandigarh`
- **Target Destination:** `/tests/widal-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 41 impressions, 0 clicks, Average Position 13.2, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/widal-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"typhoid test normal range"**: 39 impr, 0 clicks, Pos 25.1
  - **"typhoid normal range"**: 38 impr, 0 clicks, Pos 33.84
  - **"typhoid normal value"**: 26 impr, 0 clicks, Pos 45.81
  - **"typhoid range"**: 23 impr, 0 clicks, Pos 42.96
  - **"types of typhoid test"**: 21 impr, 0 clicks, Pos 39.14
- **Post-Deployment Verification:** Inspect `/locations/typhoid-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/widal-test`.

### 6. `/locations/liver-function-test-in-chandigarh`
- **Target Destination:** `/tests/liver-function-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 36 impressions, 0 clicks, Average Position 12.6, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/liver-function-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"lipid profile function"**: 2 impr, 0 clicks, Pos 57
  - **"lipid function test"**: 2 impr, 0 clicks, Pos 73.5
  - **"thyroid function test t3 t4 tsh"**: 2 impr, 0 clicks, Pos 93.5
  - **"liver test price in punjab"**: 1 impr, 0 clicks, Pos 39
- **Post-Deployment Verification:** Inspect `/locations/liver-function-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/liver-function-test`.

### 7. `/locations/blood-sugar-test-in-chandigarh`
- **Target Destination:** `/tests/blood-sugar-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 35 impressions, 0 clicks, Average Position 18.9, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/blood-sugar-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"cbc blood test"**: 198 impr, 0 clicks, Pos 92.9
  - **"cbc blood test normal range"**: 141 impr, 0 clicks, Pos 84.05
  - **"blood test in panchkula"**: 66 impr, 0 clicks, Pos 28.44
  - **"blood test in chandigarh"**: 62 impr, 0 clicks, Pos 35.4
  - **"blood test at home chandigarh"**: 60 impr, 0 clicks, Pos 32.7
- **Post-Deployment Verification:** Inspect `/locations/blood-sugar-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/blood-sugar-test`.

### 8. `/locations/dengue-test-in-chandigarh`
- **Target Destination:** `/tests/dengue-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 29 impressions, 0 clicks, Average Position 24.5, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/dengue-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"dengue test near me"**: 8 impr, 0 clicks, Pos 23.5
  - **"dengue rapid test near me"**: 6 impr, 0 clicks, Pos 44.17
  - **"dengue igm negative means"**: 6 impr, 0 clicks, Pos 75
  - **"igm dengue positive means"**: 5 impr, 0 clicks, Pos 47.6
  - **"how to identify dengue in blood test report"**: 4 impr, 0 clicks, Pos 44.25
- **Post-Deployment Verification:** Inspect `/locations/dengue-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/dengue-test`.

### 9. `/prices/typhoid-test-price-chandigarh`
- **Target Destination:** `/tests/widal-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 26 impressions, 0 clicks, Average Position 6.8, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/widal-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"typhoid test normal range"**: 39 impr, 0 clicks, Pos 25.1
  - **"typhoid normal range"**: 38 impr, 0 clicks, Pos 33.84
  - **"typhoid normal value"**: 26 impr, 0 clicks, Pos 45.81
  - **"typhoid range"**: 23 impr, 0 clicks, Pos 42.96
  - **"types of typhoid test"**: 21 impr, 0 clicks, Pos 39.14
- **Post-Deployment Verification:** Inspect `/prices/typhoid-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/widal-test`.

### 10. `/prices/blood-sugar-test-price-chandigarh`
- **Target Destination:** `/tests/blood-sugar-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 24 impressions, 1 clicks, Average Position 35.3, CTR 4.17%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/blood-sugar-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"cbc blood test"**: 198 impr, 0 clicks, Pos 92.9
  - **"cbc blood test normal range"**: 141 impr, 0 clicks, Pos 84.05
  - **"blood test in panchkula"**: 66 impr, 0 clicks, Pos 28.44
  - **"blood test in chandigarh"**: 62 impr, 0 clicks, Pos 35.4
  - **"blood test at home chandigarh"**: 60 impr, 0 clicks, Pos 32.7
- **Post-Deployment Verification:** Inspect `/prices/blood-sugar-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/blood-sugar-test`.

### 11. `/prices/vitamin-b12-test-price-chandigarh`
- **Target Destination:** `/tests/vitamin-b12-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 22 impressions, 0 clicks, Average Position 6.9, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/vitamin-b12-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"vitamin d test normal range"**: 200 impr, 0 clicks, Pos 79.83
  - **"vitamin b12 test normal range"**: 177 impr, 0 clicks, Pos 56.6
  - **"vitamin d test cost"**: 141 impr, 0 clicks, Pos 60.21
  - **"vitamin d test price"**: 78 impr, 0 clicks, Pos 65.81
  - **"vitamin d test price near me"**: 75 impr, 0 clicks, Pos 34.72
- **Post-Deployment Verification:** Inspect `/prices/vitamin-b12-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/vitamin-b12-test`.

### 12. `/prices/urine-test-price-chandigarh`
- **Target Destination:** `/tests/urine-examination`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 22 impressions, 1 clicks, Average Position 6.1, CTR 4.55%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/urine-examination`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"urine routine test normal values"**: 7 impr, 0 clicks, Pos 3.57
  - **"urine routine test normal range"**: 4 impr, 0 clicks, Pos 3
  - **"urine test price"**: 3 impr, 0 clicks, Pos 3.33
  - **"normal urine test results chart pus cells"**: 3 impr, 0 clicks, Pos 5.67
  - **"how much does a urine test cost"**: 2 impr, 1 clicks, Pos 1
- **Post-Deployment Verification:** Inspect `/prices/urine-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/urine-examination`.

### 13. `/prices/lipid-profile-test-price-chandigarh`
- **Target Destination:** `/tests/lipid-profile`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 21 impressions, 0 clicks, Average Position 15.2, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/lipid-profile`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"lipid profile test normal range"**: 193 impr, 0 clicks, Pos 65.01
  - **"lipid profile test fasting"**: 23 impr, 0 clicks, Pos 57
  - **"fasting lipid profile"**: 19 impr, 0 clicks, Pos 55
  - **"cholesterol profile test"**: 19 impr, 0 clicks, Pos 67.68
  - **"lipid profile"**: 17 impr, 0 clicks, Pos 48.06
- **Post-Deployment Verification:** Inspect `/prices/lipid-profile-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/lipid-profile`.

### 14. `/prices/dengue-test-price-chandigarh`
- **Target Destination:** `/tests/dengue-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 18 impressions, 0 clicks, Average Position 20.0, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/dengue-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"dengue test near me"**: 8 impr, 0 clicks, Pos 23.5
  - **"dengue rapid test near me"**: 6 impr, 0 clicks, Pos 44.17
  - **"dengue igm negative means"**: 6 impr, 0 clicks, Pos 75
  - **"igm dengue positive means"**: 5 impr, 0 clicks, Pos 47.6
  - **"how to identify dengue in blood test report"**: 4 impr, 0 clicks, Pos 44.25
- **Post-Deployment Verification:** Inspect `/prices/dengue-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/dengue-test`.

### 15. `/prices/malaria-test-price-chandigarh`
- **Target Destination:** `/tests/mp-antigen-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 17 impressions, 0 clicks, Average Position 7.1, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/mp-antigen-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"malaria test"**: 14 impr, 0 clicks, Pos 64.14
  - **"malaria test near me"**: 8 impr, 0 clicks, Pos 30.88
  - **"test for malaria"**: 6 impr, 0 clicks, Pos 68.67
  - **"mp test for malaria"**: 5 impr, 0 clicks, Pos 32.2
  - **"malaria test report"**: 5 impr, 0 clicks, Pos 51.8
- **Post-Deployment Verification:** Inspect `/prices/malaria-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/mp-antigen-test`.

### 16. `/locations/malaria-test-in-chandigarh`
- **Target Destination:** `/tests/mp-antigen-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 15 impressions, 0 clicks, Average Position 30.2, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/mp-antigen-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"malaria test"**: 14 impr, 0 clicks, Pos 64.14
  - **"malaria test near me"**: 8 impr, 0 clicks, Pos 30.88
  - **"test for malaria"**: 6 impr, 0 clicks, Pos 68.67
  - **"mp test for malaria"**: 5 impr, 0 clicks, Pos 32.2
  - **"malaria test report"**: 5 impr, 0 clicks, Pos 51.8
- **Post-Deployment Verification:** Inspect `/locations/malaria-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/mp-antigen-test`.

### 17. `/locations/lipid-profile-test-in-chandigarh`
- **Target Destination:** `/tests/lipid-profile`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 12 impressions, 0 clicks, Average Position 10.6, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/lipid-profile`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"lipid profile test normal range"**: 193 impr, 0 clicks, Pos 65.01
  - **"lipid profile test fasting"**: 23 impr, 0 clicks, Pos 57
  - **"fasting lipid profile"**: 19 impr, 0 clicks, Pos 55
  - **"cholesterol profile test"**: 19 impr, 0 clicks, Pos 67.68
  - **"lipid profile"**: 17 impr, 0 clicks, Pos 48.06
- **Post-Deployment Verification:** Inspect `/locations/lipid-profile-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/lipid-profile`.

### 18. `/prices/blood-test-price-panchkula`
- **Target Destination:** `/tests/cbc-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 9 impressions, 0 clicks, Average Position 10.0, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/cbc-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"cbc blood test"**: 198 impr, 0 clicks, Pos 92.9
  - **"cbc blood test normal range"**: 141 impr, 0 clicks, Pos 84.05
  - **"blood test in panchkula"**: 66 impr, 0 clicks, Pos 28.44
  - **"blood test in chandigarh"**: 62 impr, 0 clicks, Pos 35.4
  - **"blood test at home chandigarh"**: 60 impr, 0 clicks, Pos 32.7
- **Post-Deployment Verification:** Inspect `/prices/blood-test-price-panchkula` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/cbc-test`.

### 19. `/locations/vitamin-b12-test-in-chandigarh`
- **Target Destination:** `/tests/vitamin-b12-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 8 impressions, 0 clicks, Average Position 30.9, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/vitamin-b12-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"vitamin d test normal range"**: 200 impr, 0 clicks, Pos 79.83
  - **"vitamin b12 test normal range"**: 177 impr, 0 clicks, Pos 56.6
  - **"vitamin d test cost"**: 141 impr, 0 clicks, Pos 60.21
  - **"vitamin d test price"**: 78 impr, 0 clicks, Pos 65.81
  - **"vitamin d test price near me"**: 75 impr, 0 clicks, Pos 34.72
- **Post-Deployment Verification:** Inspect `/locations/vitamin-b12-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/vitamin-b12-test`.

### 20. `/prices/thyroid-test-price-chandigarh`
- **Target Destination:** `/tests/thyroid-profile-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 6 impressions, 0 clicks, Average Position 35.5, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/thyroid-profile-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"thyroid test normal range"**: 71 impr, 0 clicks, Pos 67.38
  - **""""thyroid test""""**: 4 impr, 0 clicks, Pos 60.75
  - **"thyroid function test t3 t4 tsh"**: 2 impr, 0 clicks, Pos 93.5
  - **"thyroid blood test price"**: 1 impr, 0 clicks, Pos 1
- **Post-Deployment Verification:** Inspect `/prices/thyroid-test-price-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/thyroid-profile-test`.

### 21. `/locations/urine-test-in-chandigarh`
- **Target Destination:** `/tests/urine-examination`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 4 impressions, 0 clicks, Average Position 25.5, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/urine-examination`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"urine routine test normal values"**: 7 impr, 0 clicks, Pos 3.57
  - **"urine routine test normal range"**: 4 impr, 0 clicks, Pos 3
  - **"urine test price"**: 3 impr, 0 clicks, Pos 3.33
  - **"normal urine test results chart pus cells"**: 3 impr, 0 clicks, Pos 5.67
  - **"how much does a urine test cost"**: 2 impr, 1 clicks, Pos 1
- **Post-Deployment Verification:** Inspect `/locations/urine-test-in-chandigarh` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/urine-examination`.

### 22. `/services/liver-function-test-panchkula`
- **Target Destination:** `/tests/liver-function-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 2 impressions, 0 clicks, Average Position 23.5, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/liver-function-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"blood test in panchkula"**: 66 impr, 0 clicks, Pos 28.44
  - **"blood test panchkula"**: 5 impr, 0 clicks, Pos 36.6
  - **"labs in panchkula"**: 2 impr, 0 clicks, Pos 34.5
  - **"lipid profile function"**: 2 impr, 0 clicks, Pos 57
  - **"lipid function test"**: 2 impr, 0 clicks, Pos 73.5
- **Post-Deployment Verification:** Inspect `/services/liver-function-test-panchkula` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/liver-function-test`.

### 23. `/services/urine-routine-examination`
- **Target Destination:** `/tests/urine-examination`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 2 impressions, 0 clicks, Average Position 4.5, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/urine-examination`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"urine routine test normal values"**: 7 impr, 0 clicks, Pos 3.57
  - **"urine routine test normal range"**: 4 impr, 0 clicks, Pos 3
  - **"urine test price"**: 3 impr, 0 clicks, Pos 3.33
  - **"normal urine test results chart pus cells"**: 3 impr, 0 clicks, Pos 5.67
  - **"how much does a urine test cost"**: 2 impr, 1 clicks, Pos 1
- **Post-Deployment Verification:** Inspect `/services/urine-routine-examination` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/urine-examination`.

### 24. `/services/kidney-function-test-panchkula`
- **Target Destination:** `/tests/kidney-function-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 1 impressions, 0 clicks, Average Position 20.0, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/kidney-function-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"blood test in panchkula"**: 66 impr, 0 clicks, Pos 28.44
  - **"blood test panchkula"**: 5 impr, 0 clicks, Pos 36.6
  - **"labs in panchkula"**: 2 impr, 0 clicks, Pos 34.5
  - **"lipid profile function"**: 2 impr, 0 clicks, Pos 57
  - **"lipid function test"**: 2 impr, 0 clicks, Pos 73.5
- **Post-Deployment Verification:** Inspect `/services/kidney-function-test-panchkula` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/kidney-function-test`.

### 25. `/services/malaria-test-panchkula`
- **Target Destination:** `/tests/mp-antigen-test`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 1 impressions, 0 clicks, Average Position 4.0, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/mp-antigen-test`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"blood test in panchkula"**: 66 impr, 0 clicks, Pos 28.44
  - **"malaria test"**: 14 impr, 0 clicks, Pos 64.14
  - **"malaria test near me"**: 8 impr, 0 clicks, Pos 30.88
  - **"test for malaria"**: 6 impr, 0 clicks, Pos 68.67
  - **"mp test for malaria"**: 5 impr, 0 clicks, Pos 32.2
- **Post-Deployment Verification:** Inspect `/services/malaria-test-panchkula` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/mp-antigen-test`.

### 26. `/package-detail-page/lipid-profile-test`
- **Target Destination:** `/tests/lipid-profile`
- **HTTP Status:** 301 Permanent Redirect
- **GSC Search Footprint:** 1 impressions, 0 clicks, Average Position 55.0, CTR 0%
- **Why It Was Redirected:** Resolved keyword cannibalization against canonical test landing page `/tests/lipid-profile`. Removed thin doorway/price variation.
- **Top Queries to Watch:**
  - **"lipid profile test normal range"**: 193 impr, 0 clicks, Pos 65.01
  - **"lipid profile test fasting"**: 23 impr, 0 clicks, Pos 57
  - **"fasting lipid profile"**: 19 impr, 0 clicks, Pos 55
  - **"cholesterol profile test"**: 19 impr, 0 clicks, Pos 67.68
  - **"lipid profile"**: 17 impr, 0 clicks, Pos 48.06
- **Post-Deployment Verification:** Inspect `/package-detail-page/lipid-profile-test` in GSC URL Inspection tool 7–14 days post-deploy to confirm Google recognizes the 301 redirect and canonicalizes to `/tests/lipid-profile`.

