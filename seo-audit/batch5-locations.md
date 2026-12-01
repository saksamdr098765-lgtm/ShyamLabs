# Batch 5 & 5.1: Location Pages Audit & Similarity Analysis (No Consolidation)

**Document:** `/seo-audit/batch5-locations.md`  
**Updated:** December 1, 2026  
**Policy:** Per client directive, all `/locations/*` pages (including city pages, `new-chandigarh-mullanpur`, and all 13 `*-test-in-chandigarh` query pages) remain **separate live `200 OK` pages** with zero 301 consolidation redirects. Non-Panchkula city pages use city-specific, honest on-request wording with no physical centre/lab claim outside Panchkula.

---

## 1. City Pages Content Similarity & Claims Audit (Batch 5.1 #6)

*Methodology: Computed over all visible prose fields (`title`, `shortDescription`, `heroTitle`, `heroSubtitle`, `overview`, `sections`, `faq`, `cta`) after rewriting the 9 non-Panchkula city pages to replace copy-pasted boilerplate and unverified claims.*

| Slug | GSC Impr | Word Count | 3-Gram Sim vs Panchkula | Max 3-Gram Sim (Other City) | 1-Gram Sim vs Panchkula | Max 1-Gram Sim (Other City) | Promises Doorstep? | Claims Lab/Centre in That City? | Status |
|:---|---:|---:|---:|---:|---:|---:|:---:|:---:|:---|
| `panchkula` | 185 | 742 | 100.0% | 8.8% (`chandigarh`) | 100.0% | 47.4% (`rajpura`) | Yes (Confirmed area) | Yes — Collection Centre at Booth 199, Sec 21 | **LIVE (200 OK)** |
| `chandigarh` | 1,026 | 285 | 8.8% | 18.7% (`zirakpur`) | 46.5% | 59.1% (`mohali`) | No (On prior request only) | No (states Sector 21 Panchkula booth only) | **LIVE (Rewritten)** |
| `ambala` | 22 | 234 | 4.6% | 14.6% (`kalka`) | 36.5% | 51.3% (`pinjore`) | No (Special request only) | No (zero booths in Ambala) | **LIVE (Rewritten)** |
| `patiala` | 5 | 232 | 5.9% | 14.3% (`zirakpur`) | 45.3% | 50.7% (`ambala`) | No (Exception request only) | No (zero counters in Patiala) | **LIVE (Rewritten)** |
| `rajpura` | 12 | 214 | 5.1% | 14.2% (`pinjore`) | 47.4% | 53.3% (`pinjore`) | No (Prior request only) | No (zero offices in Rajpura) | **LIVE (Rewritten)** |
| `mohali` | 5 | 241 | 4.8% | 12.5% (`pinjore`) | 40.6% | 59.1% (`chandigarh`) | No (On prior request only) | No (zero desks in SAS Nagar) | **LIVE (Rewritten)** |
| `zirakpur` | 7 | 235 | 7.0% | 18.7% (`chandigarh`) | 45.9% | 58.0% (`chandigarh`) | No (On prior request only) | No (zero storefronts in Zirakpur) | **LIVE (Rewritten)** |
| `pinjore` | 41 | 230 | 6.8% | 17.6% (`chandigarh`) | 44.8% | 57.4% (`chandigarh`) | No (Prior confirmation) | No (zero outlets in Pinjore) | **LIVE (Rewritten)** |
| `kalka` | 24 | 223 | 5.3% | 14.6% (`ambala`) | 40.8% | 55.0% (`pinjore`) | No (Prior request only) | No (zero booths in Kalka) | **LIVE (Rewritten)** |
| `new-chandigarh-mullanpur` | 0 | 271 | 4.3% | 7.3% (`ambala`) | 42.5% | 47.2% (`chandigarh`) | No (Special request only) | No (zero booths in Mullanpur) | **LIVE (Rewritten)** |

**WhatsApp & Location Component Checks:**
- Verified zero `"Chandigarh, Chandigarh"` or `"Mohali, Chandigarh"` strings across all 23 built `/locations/*.html` pages.
- Removed hardcoded `"100+"`, `"100% Accurate"`, `"Modern Lab Equipment"`, `"Quality-Controlled Testing"`, and fake `testimonials` from location components/data.

---

## 2. Dedicated Test-in-Chandigarh Pages (13 Routes — All Live 200 OK)

Per client directive, all 13 dedicated test-in-Chandigarh query pages remain **live separate `200 OK` pages** (`cbc-test-in-chandigarh`, `vitamin-d-test-in-chandigarh`, `typhoid-test-in-chandigarh`, `liver-function-test-in-chandigarh`, `blood-sugar-test-in-chandigarh`, `dengue-test-in-chandigarh`, `malaria-test-in-chandigarh`, `lipid-profile-test-in-chandigarh`, `vitamin-b12-test-in-chandigarh`, `urine-test-in-chandigarh`, `thyroid-test-in-chandigarh`, `kidney-function-test-in-chandigarh`, `hba1c-test-in-chandigarh`).
