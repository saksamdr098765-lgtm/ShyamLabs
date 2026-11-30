# Batch 4 Implementation Plan: Winnable Query Captures & Clinical Upgrades

**Document:** `/seo-audit/batch4-plan.md`  
**Date:** November 30, 2026  
**Auditor / Specialist:** Senior Technical SEO, Local SEO & YMYL Medical Content Specialist  
**Execution Target:** Google Search Console Pos 3–13 Winnable Queries (0 Clicks -> Click Conversions)  

---

## 1. Strategy & Architecture Overview

Google Search Console logs demonstrate that Shyam Labs already ranks on Page 1 or top of Page 2 for high-intent, diagnostic queries (positions 1.0 to 13.0). However, these positions generate 0 clicks because:
1. **Search Snippet Misalignment:** Existing meta descriptions and titles are English promotional blurbs lacking direct clinical definitions or answering user search intent.
2. **Intent Cannibalization & Structural Gaps:**
   - Queries comparing **Widal vs Typhidot** (`"widal test vs typhidot which is better"`, Pos 9.9, 63 impr; `"widal or typhidot which is better"`, Pos 9.5, 16 impr; `"widal test vs typhidot"`, Pos 9.3, 13 impr) previously hit general typhoid symptom blogs that did not compare the two tests side-by-side.
   - Queries comparing **FBS vs PPBS vs RBS** (`"fbs rbs ppbs normal range"`, Pos 1.0; `"fbs rbs meaning"`, Pos 8.7, 25 impr; `"rbs vs ppbs"`, Pos 8.0, 10 impr) previously hit generic diabetes overviews without a clear comparison matrix of fasting vs postprandial vs random glucose.
3. **Absence of Direct Answer Boxes:** Searchers looking for `"mp test kya hota hai"` or `"lip test full form"` want an instant 2-sentence explanation and a reference range chart before reading laboratory booking details.

---

## 2. Justification for New Pages vs Existing Page Upgrades

In strict accordance with Rule 1, existing pages are upgraded whenever intent matches. A new page is created only when search intent represents a distinct, unserved comparative keyword cluster:

| Query Cluster | Primary Target Queries & GSC Metrics | Page Action | Target URL | Architectural Justification |
|:---|:---|:---:|:---|:---|
| **Widal vs Typhidot Comparison** | • `"widal test vs typhidot which is better"` (Pos 9.9, 63 impr)<br>• `"widal full form"` (Pos 9.5, 38 impr)<br>• `"typhidot vs widal test"` (Pos 10.2, 20 impr)<br>• `"widal or typhidot which is better"` (Pos 9.5, 16 impr)<br>• `"widal test vs typhidot"` (Pos 9.3, 13 impr) | **NEW DEDICATED BLOG** | `/blogs/widal-vs-typhidot-test` | **Distinct Comparative Intent:** Searchers comparing two separate diagnostic technologies need an explicit side-by-side comparison table (Antigen vs Antibody, Day 2 vs Day 7 timing, sensitivity/specificity, normal reference cutoffs). Forcing this comparison into the general fever/symptom blog dilutes both queries. |
| **FBS vs PPBS vs RBS Explainer** | • `"fbs rbs ppbs normal range"` (Pos 1.0, 4 impr)<br>• `"fbs rbs meaning"` (Pos 8.7, 25 impr)<br>• `"fbs ppbs test"` (Pos 21.9, 23 impr)<br>• `"fbs and rbs meaning"` (Pos 8.4, 14 impr)<br>• `"rbs and fbs"` (Pos 9.8, 12 impr)<br>• `"rbs vs ppbs"` (Pos 8.0, 10 impr)<br>• `"ppbs full form"` (Pos 3.0, 4 impr) | **NEW DEDICATED BLOG** | `/blogs/fbs-rbs-ppbs-normal-range` | **Multi-Parameter Normal Range Intent:** The existing `blood-sugar-test-guide` covers diabetes symptoms and general diagnosis. Searchers looking specifically for `FBS vs PPBS vs RBS` require an instant comparative chart comparing fasting requirements (0 vs 8 vs 2 hrs), diagnostic threshold ranges (<100, <140, etc.), and clinical use-cases. |
| **MP / Malaria Parasite Antigen** | • `"mp test kya hota hai"` (Pos 10.7, 69 impr)<br>• `"mp card test kya hota hai"` (Pos 9.0, 47 impr)<br>• `"mp test kya hai"` (Pos 10.8, 44 impr)<br>• `"mp antigen test"` (Pos 29.4, 29 impr)<br>• `"mp test positive means"` (Pos 10.2, 22 impr)<br>• `"mp test normal range"` (Pos 11.9, 18 impr)<br>• `"mp jach kya hota hai"` (Pos 10.3, 11 impr) | **UPGRADE EXISTING BLOG** | `/blogs/malaria-test-symptoms-treatment-guide` | **Existing Page Intent Matches:** The existing blog already addresses malaria diagnosis. Adding a direct answer box for MP test full form, MP card test Hindi explanation, positive/negative report interpretation table, and Hinglish FAQ directly fulfills user intent without creating URL cannibalization. |
| **Lipid Profile (Short Forms & Fasting)** | • `"lipid profile test normal range"` (Pos 65.0, 193 impr)<br>• `"lip test full form"` (Pos 9.2, 27 impr)<br>• `"lipid profile test fasting"` (Pos 57.0, 23 impr)<br>• `"fasting lipid profile"` (Pos 55.0, 19 impr)<br>• `"lipid profile test short form"` (Pos 7.6, 9 impr) [Low-conf]<br>• `"lipid profile short form"` (Pos 10.2, 6 impr) [Low-conf] | **UPGRADE EXISTING BLOG** | `/blogs/cholesterol-lipid-profile-test-guide` | **Existing Page Intent Matches:** Upgrading with a clear Answer Box for `"LIP test full form: Lipid Profile"`, explicit table of short forms (TC, TG, HDL, LDL, VLDL) with normal ranges, and strict 10–12 hour overnight fasting protocol. |
| **Urine Routine Normal Values** | • `"urine routine test normal values"` (Pos 3.6, 7 impr) [Low-conf]<br>• `"urine routine test normal range"` (Pos 3.0, 4 impr) [Low-conf]<br>• `"normal urine test results chart pus cells"` (Pos 5.7, 3 impr) [Low-conf] | **UPGRADE EXISTING BLOG** | `/blogs/urine-routine-test-guide` | **Existing Page Intent Matches:** Upgrading with complete clinical microscopy and chemical reference table (pus cells 0–5 HPF, RBCs 0–2 HPF, epithelial cells, protein nil, sugar nil) and Hinglish FAQ. |
| **Typhoid Symptoms & Diagnosis** | • `"typhoid normal range"` (Pos 33.8, 38 impr)<br>• `"widal test normal range"` (Pos 51.8, 101 impr)<br>• `"typhoid test name"` (Pos 22.9, 17 impr) | **UPGRADE EXISTING BLOG** | `/blogs/typhoid-test-symptoms-guide` | **Existing Page Intent Matches:** Upgrading existing typhoid overview to clarify Widal titers (1:160 significant) and interlinking deeply with the new Widal vs Typhidot comparison. |
| **Blood Sugar Test Guide** | • `"fbs test normal range"` (Pos 54.6, 29 impr)<br>• `"rbs test normal range"` (Pos 56.5, 17 impr) | **UPGRADE EXISTING BLOG** | `/blogs/blood-sugar-test-guide` | **Existing Page Intent Matches:** Upgraded with standard ADA blood sugar thresholds and deep contextual link to the FBS/PPBS/RBS explainer. |
| **Local Panchkula Hub & Intent** | • `"blood test in panchkula"` (Pos 28.4, 66 impr)<br>• `"cbc test price in chandigarh"` (Pos 12.2, 60 impr)<br>• `"blood test at home chandigarh"` (Pos 32.7, 60 impr)<br>• `"vitamin d test price near me"` (Pos 34.7, 75 impr) | **STRENGTHEN LOCAL PAGE** | `/locations/panchkula` | **Physical Centre Authority:** Strengthen `/locations/panchkula` with explicit physical address (Booth No. 199, Sector 21, Panchkula), transparent test pricing, doorstep phlebotomy protocol, and two-way internal links to/from primary test pages. |

---

## 3. Human-Written Page Structure & Safety Requirements

Every touched and new page strictly follows the standardized layout rules:
1. **Direct Answer Box:** The top 2–3 sentences immediately answer the search query with factual, zero-fluff definitions (e.g. *"MP test stands for Malaria Parasite test..."*).
2. **Clinical Reference / Comparison Table:** Clean, mobile-responsive HTML table containing verified clinical reference intervals or comparative parameters.
3. **In-Depth Clinical Explanation:** Explaining why the test is performed, sample requirements, and what influences results.
4. **"When to See a Doctor" Safety Section:** Explicit medical disclaimer emphasizing that test results represent screening information only, abnormal values must be reviewed by a physician, and medical treatment/prescriptions can only be determined by a qualified doctor. Zero self-medication, zero dosage advice.
5. **Authoritative Evidence Citations:** Displayed under *"Information is based on the sources listed below"* with direct outbound citations to MedlinePlus, NIH, WHO, ADA, or ICMR.
6. **5–6 Question FAQ Section in Simple Roman Hindi (Hinglish):** Matching conversational query intent (e.g. *"MP card test positive aane par kya hota hai?"*).
7. **Schema & Internal Links:**
   - `BlogPosting` JSON-LD with `author: { "@type": "MedicalOrganization", name: "Shyam Budget Friendly Labs" }` and ISO 8601 timestamps.
   - Descriptive anchor text links connecting each blog to its matching `/tests/[slug]` page and 2–3 related clinical blogs.
