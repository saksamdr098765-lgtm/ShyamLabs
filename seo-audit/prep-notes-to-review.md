# Preparation Notes & Clinical Guidance Review Log

**Brand:** Shyam Budget Friendly Labs  
**Date:** November 21, 2026  
**Auditor / SEO Engineer:** Senior Technical SEO & YMYL Medical Content Specialist  
**Status:** AWAITING MEDICAL DIRECTOR / PATHOLOGIST SIGN-OFF

---

## 1. Executive Summary & Safe Baseline Rule

Under YMYL guidelines, patient preparation guidance (such as fasting duration, medication withholding, and specimen timing) must never be invented or stated as universal medical advice without verified laboratory standard operating procedures.

### Safe Universal Baseline Applied Across Test Pages
In `src/app/tests/[slug]/components/PricePreview.js`, the general preparation guidance has been standardized to:
> *"Follow the instructions given at booking and on your lab slip; fasting requirements vary by lab."*

---

## 2. Inventory of Preparation Guidance in Codebase

Below is the complete inventory of preparation notes found in `src/app/data/tests.js` (pre-existing in repository) and `/tests/*` page templates, along with recognized clinical sources for doctor/pathologist review:

| Test Slug | Test Name | Existing Repository Guidance (`test.preparation` in `tests.js`) | Recommended General Standard Guidance | Standard Clinical Source | Medical Review Status |
|:---|:---|:---|:---|:---|:---:|
| `blood-sugar-test` | Blood Sugar (FBS / PPBS) | "8–10 hours fasting for Fasting Blood Sugar; for PPBS, sample 2 hours after start of meal." | Follow the instructions given at booking and on your lab slip; fasting requirements vary by test type (FBS vs PPBS). | [MedlinePlus - Blood Glucose Test](https://medlineplus.gov/lab-tests/blood-glucose-test/) / ADA Guidelines | *Needs Pathologist Sign-off* |
| `lipid-profile` | Lipid Profile | "10–12 hours overnight fasting (water is allowed)." | Fasting (typically 9–12 hours) is commonly required; follow the specific fasting instructions on your test requisition slip. | [MedlinePlus - Lipid Panel](https://medlineplus.gov/lab-tests/cholesterol-levels/) / NCEP ATP III | *Needs Pathologist Sign-off* |
| `thyroid-profile-test` | Thyroid Profile (T3, T4, TSH) | "Morning sample preferred; consult doctor regarding taking thyroid medication before blood draw." | Morning blood collection recommended; consult your prescribing doctor regarding taking thyroid medication before sample collection. | [MedlinePlus - Thyroid Tests](https://medlineplus.gov/lab-tests/thyroid-tests/) / ATA Guidelines | *Needs Pathologist Sign-off* |
| `cbc-test` | Complete Blood Count | "No fasting required. Inform lab staff if taking any medications." | No fasting required for routine CBC unless ordered alongside fasting tests. | [MedlinePlus - Complete Blood Count](https://medlineplus.gov/lab-tests/complete-blood-count/) | *Needs Pathologist Sign-off* |
| `kidney-function-test` | Kidney Function Test (KFT) | "Fasting of 8–10 hours preferred; stay normally hydrated." | Follow instructions given at booking; stay normally hydrated unless advised otherwise by your doctor. | [NIH / NIDDK - Kidney Tests](https://www.niddk.nih.gov/health-information/kidney-disease) | *Needs Pathologist Sign-off* |
| `liver-function-test` | Liver Function Test (LFT) | "Overnight fasting of 8–10 hours recommended." | Follow instructions given at booking; avoid heavy meals or alcohol prior to liver function testing. | [MedlinePlus - Liver Function Tests](https://medlineplus.gov/lab-tests/liver-function-tests/) | *Needs Pathologist Sign-off* |
| `vitamin-d-test` | Vitamin D (25-OH) | "No fasting required. Can be done at any time of day." | No fasting required; can be collected at any convenient time unless ordered with a fasting panel. | [MedlinePlus - Vitamin D Test](https://medlineplus.gov/lab-tests/vitamin-d-test/) | *Needs Pathologist Sign-off* |
| `vitamin-b12-test` | Vitamin B12 | "Overnight fasting of 8–10 hours recommended." | Fasting (6–8 hours) may be requested by your doctor; follow the instructions on your lab slip. | [MedlinePlus - Vitamin B12 Test](https://medlineplus.gov/lab-tests/vitamin-b12-test/) | *Needs Pathologist Sign-off* |
| `hba1c-test` | HbA1c (Glycated Hemoglobin) | "No fasting required. Reflects 3-month average glucose." | No fasting required; test can be completed at any time of day. | [MedlinePlus - HbA1c Test](https://medlineplus.gov/lab-tests/hemoglobin-a1c-hba1c-test/) | *Needs Pathologist Sign-off* |
| `widal-test` | Widal Test | "No fasting required." | No fasting required; blood sample can be collected during fever episodes. | Standard Clinical Microbiology Protocols | *Needs Pathologist Sign-off* |
| `typhidot-test` | Typhidot Test (IgM & IgG) | "No fasting required." | No fasting required. | Standard Clinical Microbiology Protocols | *Needs Pathologist Sign-off* |
| `dengue-test` | Dengue (NS1, IgM, IgG) | "No fasting required." | No fasting required; urgent sample collection for fever investigation. | WHO Dengue Clinical Management Protocols | *Needs Pathologist Sign-off* |
| `mp-antigen-test` | Malaria MP Antigen | "No fasting required." | No fasting required; rapid blood test for parasite screening. | WHO Malaria Microscopy & RDT Guidelines | *Needs Pathologist Sign-off* |
| `urine-examination` | Urine Routine & Microscopy | "First morning mid-stream urine sample in a sterile container is preferred." | Use sterile collection container provided; first morning mid-stream clean-catch urine specimen recommended. | [MedlinePlus - Urinalysis](https://medlineplus.gov/lab-tests/urinalysis/) | *Needs Pathologist Sign-off* |

---

## 3. Client Action Required

1. **Pathologist Review:** The signing pathologist must review and confirm the lab's specific SOP requirements (e.g. strict vs non-fasting lipid profile).
2. **Patient Requisition Slip:** Ensure all phlebotomists carry printed or digital preparation instructions matching the partner lab's analyzer specifications.
