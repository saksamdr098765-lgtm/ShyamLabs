# Client Decisions & Confirmations Log

**Brand:** Shyam Budget Friendly Labs  
**Premises:** Booth No. 199, Sector 21, Panchkula, Haryana 134117  
**Date:** November 21, 2026  
**Auditor / SEO Engineer:** Senior Technical SEO, Local SEO & YMYL Medical Content Specialist  
**Status:** AWAITING CLIENT DECISIONS

---

## 1. Package Names & Commercial Rights ("Rights to be confirmed by the client")

### Background
Multiple preventive health checkup packages on the website use recognizable industry brand names. Because these packages currently generate search impressions and clicks in Google Search Console (e.g. `swasthya-mitra-premium-package` drove 43 clicks in the last 3 months), **all URLs, package pages, and titles have been kept live and unchanged**.

However, commercial rights to use these package names must be confirmed by the client. The names have been isolated in `src/app/siteConfig.js` under the `packageRights` object and are flagged as `"client decision needed"` with `rightsConfirmed: false`.

### Packages Under Client Review

| Package Family | Slugs / Routes Live | Current Status | Client Decision Needed |
|:---|:---|:---:|:---|
| **Swasthya Mitra** | `swasthya-mitra-premium-package`<br>`swasthya-mitra-basic`<br>`swasthya-mitra-advance`<br>`swasthya-mitra-super` | Active & Live (Key Click Driver) | **Confirm rights or approve renaming.** If client has partnership/authorization, set `rightsConfirmed: true`. If client chooses to rebrand, a 301 migration plan will be prepared. |
| **Aarogyam** | `aarogyam-a-pro`<br>`aarogyam-b-pro`<br>`aarogyam-c-pro`<br>`aarogyam-d-pro`<br>`aarogyam-e-pro`<br>`aarogyam-xl-pro`<br>`aarogyam-x-pro-utsh`<br>`aarogyam-tax-saver-basic-utsh`<br>`aarogyam-tax-saver-advanced-utsh` | Active & Live | **Confirm rights or approve renaming.** Client to confirm whether packages are processed under formal Aarogyam franchise/partner arrangement. |
| **Jaanch** | `jaanch-heart-screening`<br>`jaanch-heart-advanced`<br>`jaanch-heart-comprehensive`<br>`jaanch-thyroid-profile-advanced`<br>`jaanch-heat-shield-basic`<br>`jaanch-heat-shield-advanced` | Active & Live | **Confirm rights or approve renaming.** Client to confirm whether packages are processed under formal Jaanch partner arrangement. |
| **Paleo** | `paleo-profile-basic-new` | Active & Live | **Confirm rights or approve renaming.** |

---

## 2. Accreditation & Laboratory Partnership Credentials

Under Indian Clinical Establishments regulations and Google Search Quality (E-E-A-T) standards for healthcare websites, diagnostic claims must reflect ground reality:

| Credential Item | Current Status in Codebase | Safe Replacement Implemented | Client Information Required |
|:---|:---:|:---|:---|
| **NABL Accreditation** | UNVERIFIED | All explicit NABL badges/claims removed or placed behind `SITE_CONFIG.trustFlags.nablStatus: false`. Live copy states: *"Tests processed at a partner laboratory."* | **Provide NABL Certificate Number** and issuing scope of the partner processing lab if accreditation claim is to be restored. |
| **Partner Processing Lab** | UNVERIFIED | Lab name withheld completely. Safe copy: *"Tests are processed at a partner laboratory (details on request)."* | **Provide official legal name & address** of the partner processing laboratory. |
| **Pathologist / Medical Reviewer** | UNVERIFIED | Zero doctor names or qualifications displayed. | **Provide name, qualifications (MD/DNB Pathology), and State Medical Council Registration Number** of the signing pathologist. |
| **Turnaround Time** | UNVERIFIED | Standardized via `SITE_CONFIG.trustFlags.reportTimeText`: *"Reports typically within 24 hours, depending on the test."* | **Confirm official turnaround times** per test category (routine blood, vitamins, specialized panels). |

---

## 3. Brand Name & Physical Location Conflict

### Search Console Finding
In Google Search Console query logs, two high-volume branded queries were discovered:
1. `"shyam diagnostic centre sector 33d chandigarh"` (233 impressions, 0.9% CTR, Pos 3.5)
2. `"shyam diagnostic centre sco 23 top floor sector 33d chandigarh"` (Impression footprint in Chandigarh)

### Ground Reality & Policy
The client's confirmed primary collection centre is:
- **Booth No. 199, Sector 21, Panchkula, Haryana 134117**

### Client Decision Needed
- Is Sector 33D Chandigarh an affiliated branch, former location, or an unrelated separate entity?
- **Action Taken:** The Sector 33D address has **NOT** been added to the website. We await client clarification on whether to list Chandigarh as a branch or optimize purely for the Sector 21 Panchkula collection centre with Tricity home phlebotomy.

---

## 4. Master Price Schedule Confirmation

Multiple price inconsistencies exist across old packages and individual test pages (fully cataloged in `/seo-audit/price-conflicts.md`):
- **Lipid Profile:** ₹450 (tests.js) vs ₹600 (packages.js)
- **Vitamin D + B12 Combo:** ₹749 vs ₹599 vs ₹650 (promo text)
- **Essential Health Tests:** ₹250 bundle vs ₹1,160 sum of components
- **Full Body Checkup:** "126 Tests" marketing claim vs 13 clinical profiles in manifest

### Client Decision Needed
Client must review `/seo-audit/price-conflicts.md` and provide a signed-off Master Price Schedule before Phase 3 changes live customer pricing.

---

## 5. Authentic Patient Reviews Integration

All hardcoded patient testimonials and unverified "4.9 Average Patient Rating" have been hidden behind `SITE_CONFIG.trustFlags.testimonialsVerified: false` and replaced with an honest, patient-first care reassurance section.

### Client Decision Needed
Client to provide the direct Google Business Profile Maps review URL (e.g. `https://g.page/r/.../review`) to enable the "Review Us on Google" CTA for authentic patient feedback.

---

## 6. Doorstep Service Coverage & Geography Confirmation

### Current Status in Codebase
Default service area is configured strictly to:
- `confirmedServiceAreas: ["Panchkula"]`

Public homepage H1 subline and meta descriptions have been reworded with neutral copy that avoids promising doorstep collection across Chandigarh, Mohali, or Zirakpur unless confirmed in config:
- **Live Copy:** *"Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request."*

### Client Decision Needed
- Confirm whether doorstep sample collection is routinely available with dedicated phlebotomists in Chandigarh, Mohali, and Zirakpur.
- Once confirmed, these cities can be enabled in `SITE_CONFIG.confirmedServiceAreas: ["Panchkula", "Chandigarh", "Mohali", "Zirakpur"]` to update sitewide service promises.

---

## 7. Business Premises, Landmark, Contact & Operating Hours ("Pre-existing in repo, awaiting client confirmation")

The following operational details pre-existed in the codebase across legacy schemas, contact forms, and metadata. They have been unified into `SITE_CONFIG` and are currently flagged as awaiting formal client sign-off:

| Item | Value in Codebase | Source in Codebase | Current Status | Client Decision Needed |
|:---|:---|:---|:---:|:---|
| **Collection Centre Address** | Booth No. 199, Sector 21, Panchkula, Haryana | `src/app/siteConfig.js:30-36` | Pre-existing in repo | Client to confirm if Booth 199 is the official registered collection centre. |
| **Landmark** | "Near Doon Public School" | `src/app/siteConfig.js:35`, `src/app/layout.js:95` | Pre-existing in repo | Client to confirm if this landmark is accurate and recognized for patients. |
| **Postal Code** | 134117 | `src/app/siteConfig.js:33` | Pre-existing in repo | Client to confirm pincode 134117. |
| **Primary Phone** | +91 9914899300 | `src/app/siteConfig.js:17` | Pre-existing in repo | Client to confirm if this phone/WhatsApp number is the official customer line. |
| **Operating Hours** | Daily (Including Sunday): 08:00 AM – 05:00 PM | `src/app/siteConfig.js:16-34` | `PENDING CLIENT CONFIRMATION` (`hoursConfirmed: false`) | **Confirm operating hours and Sunday schedule:** Are walk-in / collection hours **08:00 AM – 05:00 PM daily including Sunday**, or are Sundays closed / reduced hours (legacy pre-Batch 5.1 schema listed Mon–Sat 08:00–20:00)? Set `SITE_CONFIG.trustFlags.hoursConfirmed: true` once verified. |

