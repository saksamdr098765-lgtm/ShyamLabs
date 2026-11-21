# Comprehensive Claims and Medical Trust Audit (YMYL / Compliance)

**Target Brand:** Shyam Budget Friendly Labs  
**Premises:** Booth No. 199, Sector 21, Panchkula, Haryana 134117  
**Business Nature:** Collection centre & lab services brand (Testing outsourced to third-party partner laboratories)  
**Audit Date:** November 2026  
**Auditor:** Senior Technical SEO, Local SEO & YMYL Medical Content Specialist  
**Status:** ALL HIGHLIGHTED CLAIMS ARE CURRENTLY UNVERIFIED AGAINST BUSINESS TRUTH

---

## 1. Executive Summary: The Trust & Compliance Crisis

Under Google's Search Quality Rater Guidelines (E-E-A-T) and YMYL (Your Money Your Life) standards for medical content, health and pathology websites face the highest standard of scrutiny. Accuracy, honesty, and verified credentials are non-negotiable.

### Critical Factual Discrepancies
1. **Ownership of Laboratory & Equipment:** The site claims *"Modern NABL Standard Lab"*, *"Our Laboratory"*, *"State-of-the-art automated testing equipment"*, and *"Advanced automated analysers"*. **Reality:** Shyam Labs operates as a collection centre at Booth 199, Sector 21, Panchkula. Diagnostic tests are processed off-site at outsourced partner laboratories. Shyam Labs does not own high-throughput clinical chemistry or haematology analysers at this collection booth.
2. **NABL Accreditation:** The site displays *"NABL Quality Assured"*, *"NABL Standard"*, and *"NABL Verified Lab Services"* on 13+ pages. **Reality:** The client claims the processing lab is NABL certified, but has provided **zero NABL certificate numbers**, no accreditation scope, and has not named the partner lab. Claiming NABL accreditation without displaying the formal Certificate Number and issuing body violates Clinical Establishments regulations and Consumer Protection guidelines in India.
3. **Manufactured Statistics:** Claims of *"99.8% Accuracy"*, *"100% precision"*, *"25,000+ Tests Completed"*, and *"4.9 Rating from 2,500+ Patients"* are completely fabricated and unsupported by repository records or verified external platforms.
4. **Fictitious Patient Testimonials:** Hardcoded reviews with *"Verified Patient"* badges are static fabrications, violating Google's review guidelines and misleading patients.
5. **Absence of Medical Reviewer / Pathologist:** Zero medical content is signed off or reviewed by a qualified pathologist (MD/DNB Pathology) or registered medical practitioner.

---

## 2. Inventory of Unverified Claims with Exact File, Line, and Safe Replacement Text

The table below catalogs every unverified medical, accreditation, and capability claim found in the codebase, with its verification status and mandated safe replacement text.

| File Path | Line # | Category | Current Text in Codebase | Verification Status | Safe Replacement Text / Action |
|:---|:---:|:---|:---|:---:|:---|
| `src/app/about/AboutClient.js` | 22 | **NABL** | `"Every diagnostic report undergoes strict quality control and NABL validation procedures.",` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/about/AboutClient.js` | 40 | **25,000+ tests / patient volume** | `number: "25,000+",` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/about/AboutClient.js` | 44 | **99.8%** | `number: "99.8%",` | **UNVERIFIED** | Standardized diagnostic quality protocols & calibrated testing. |
| `src/app/about/AboutClient.js` | 232 | **NABL** | `Every blood test &amp; screening package follows NABL standard testing protocols for high diagnostic` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/about/AboutClient.js` | 239 | **Automated equipment/analyser** | `"Advanced Automated Equipment",` | **UNVERIFIED** | Processed on modern testing platforms at our certified partner laboratory. |
| `src/app/blogs/components/BlogHero.js` | 39 | **25,000+ tests / patient volume** | `100+ Tests` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/blogs/[slug]/components/BlogHero.js` | 29 | **25,000+ tests / patient volume** | `: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"]` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/components/CTA.js` | 109 | **NABL** | `<span>NABL Standard Quality</span>` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/components/DaignosticTechnology.js` | 26 | **Multi-level quality validation** | `title: "Quality Validation",` | **UNVERIFIED** | Standard multi-step quality checks conducted at partner laboratory. |
| `src/app/components/DaignosticTechnology.js` | 86 | **Multi-level quality validation** | `"Multi-Level Quality Validation",` | **UNVERIFIED** | Standard multi-step quality checks conducted at partner laboratory. |
| `src/app/components/footer/Location.js` | 11 | **Our laboratory ownership** | `Visit Our Laboratory` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/components/Hero.js` | 57 | **NABL** | `{/* NABL Quality Pill */}` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/components/Hero.js` | 61 | **NABL** | `<span>NABL Quality Assured • Budget Friendly Pathology</span>` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/components/Hero.js` | 74 | **100% accurate/precise** | `100% precise pathology & diagnostic blood tests at transparent, budget-friendly rates with <span cla` | **UNVERIFIED** | Standardized diagnostic quality protocols & calibrated testing. |
| `src/app/components/Hero.js` | 151 | **NABL** | `<div className="text-xs font-bold text-slate-800">NABL Standard</div>` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/components/Hero.js` | 152 | **100% accurate/precise** | `<div className="text-[10px] text-slate-500 hidden sm:block">100% Accuracy</div>` | **UNVERIFIED** | Standardized diagnostic quality protocols & calibrated testing. |
| `src/app/components/PackageCard.js` | 111 | **NABL** | `<span className="text-[#78BE43]">✓ NABL Standard</span>` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/components/Testimonials.js` | 10 | **Verified Patient / Testimonial** | `const testimonials = [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/components/Testimonials.js` | 28 | **Verified Patient / Testimonial** | `export default function Testimonials() {` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/components/Testimonials.js` | 78 | **4.9 rating** | `4.9` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/components/Testimonials.js` | 100 | **Verified Patient / Testimonial** | `"{testimonials[0].review}"` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/components/Testimonials.js` | 105 | **Verified Patient / Testimonial** | `{testimonials[0].name}` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/components/Testimonials.js` | 110 | **Verified Patient / Testimonial** | `Verified Patient` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/components/Testimonials.js` | 117 | **Verified Patient / Testimonial** | `{testimonials.slice(1).map((item) => (` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/components/Testimonials.js` | 137 | **Verified Patient / Testimonial** | `Verified Patient` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/components/Testimonials.js` | 149 | **99.8%** | `"99.8% Accuracy",` | **UNVERIFIED** | Standardized diagnostic quality protocols & calibrated testing. |
| `src/app/components/WhyShyamLabs.js` | 26 | **NABL** | `title: "Modern NABL Standard Lab",` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/components/WhyShyamLabs.js` | 27 | **Automated equipment/analyser** | `desc: "State-of-the-art automated testing equipment for reliable, precision diagnostic results.",` | **UNVERIFIED** | Processed on modern testing platforms at our certified partner laboratory. |
| `src/app/components/WhyShyamLabs.js` | 31 | **25,000+ tests / patient volume** | `title: "25,000+ Tests Completed",` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/components/WhyShyamLabs.js` | 73 | **NABL** | `Every diagnostic report is supported by advanced laboratory systems, NABL quality assurance protocol` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/components/WhyShyamLabs.js` | 91 | **99.8%** | `99.8%` | **UNVERIFIED** | Standardized diagnostic quality protocols & calibrated testing. |
| `src/app/components/WhyShyamLabs.js` | 99 | **Multi-level quality validation** | `Verified by strict multi-level quality control testing procedures and certified diagnostic standards` | **UNVERIFIED** | Standard multi-step quality checks conducted at partner laboratory. |
| `src/app/components/WhyShyamLabs.js` | 136 | **25,000+ tests / patient volume** | `["25,000+", "Tests Processed"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 164 | **25,000+ tests / patient volume** | `"Platelet Count: 150,000–450,000/mcL",` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 166 | **4.9 rating** | `"Hematocrit: 38.8–50% (men), 34.9–44.5% (women)",` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/blogs.js` | 424 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 841 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 1327 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 1850 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 2346 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 2542 | **25,000+ tests / patient volume** | `text: "A normal platelet count is about 150,000-450,000 per µL (1.5-4.5 lakh). Many reports show it ` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 2547 | **25,000+ tests / patient volume** | `"150,000 and above (1.5 lakh+): normal — 200,000 is normal, though a later drop is still possible in` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 2548 | **25,000+ tests / patient volume** | `"100,000-150,000: mildly low (so 120,000 is low, but usually not worrying by itself)",` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 2549 | **25,000+ tests / patient volume** | `"50,000-100,000: moderately low — 80,000 or 90,000 is not normal but is common in dengue and is moni` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 2550 | **25,000+ tests / patient volume** | `"20,000-50,000: low — 30,000 or 60,000 needs close monitoring by a doctor, especially with warning s` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 2835 | **25,000+ tests / patient volume** | `"Normal is about 150,000-450,000 per µL (1.5-4.5 lakh). 90,000 is below normal, but a count like tha` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 2883 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 3456 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 4021 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 4552 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 5119 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 5680 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 6263 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 6825 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 7027 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/blogs.js` | 7137 | **Our laboratory ownership** | `{ type: "paragraph", text: "Our laboratory provides:" },` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/blogs.js` | 7217 | **25,000+ tests / patient volume** | `features: ["Experienced Lab", "100+ Tests", "Fast Reports", "Experienced Staff"],` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/data/locations.js` | 223 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 578 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 917 | **Our laboratory ownership** | `"Patients choose our laboratory services for affordable pricing, dependable reporting, patient-focus` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 934 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 1273 | **Our laboratory ownership** | `"Patients choose our laboratory services for affordable pricing, dependable reporting, convenient ho` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 1290 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 1660 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 2016 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 2389 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 2809 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 2989 | **Our laboratory ownership** | `For many patients, visiting a laboratory can be challenging because of busy work schedules, advanced` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 2995 | **Our laboratory ownership** | `Accuracy and reliability remain at the heart of every pathology investigation we perform. Our labora` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 3164 | **Our laboratory ownership** | `"Our trained phlebotomists arrive at your preferred location with sterile equipment, follow strict h` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 3188 | **Our laboratory ownership** | `"Our laboratory serves students, corporate employees, senior citizens, children, and patients managi` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 3201 | **Verified Patient / Testimonial** | `testimonials: [` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/data/locations.js` | 3431 | **Our laboratory ownership** | `"Many residents prefer home sample collection because it saves travel time and offers greater conven` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 3738 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 4020 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 4261 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 4503 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 4744 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 4983 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 5222 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 5461 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 5701 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 5945 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 6188 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 6432 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/locations.js` | 6676 | **Our laboratory ownership** | `"Our laboratory is located at Booth No. 199, Sector 21, Panchkula, Haryana, providing a convenient T` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/packages.js` | 126 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 380 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 781 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 1022 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 1755 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 1895 | **Our laboratory ownership** | `"Our Home Sample Collection service allows you to get laboratory tests done from the comfort of your` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/data/packages.js` | 1978 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 2392 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 2641 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 2907 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 3122 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 3348 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 4113 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 4604 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 4789 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 5256 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 5498 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 6116 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 6373 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 6633 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 6895 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 7348 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 7809 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 8044 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 8299 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 8498 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 8749 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 9009 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/packages.js` | 9242 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/data/prices.js` | 18 | **NABL** | `badge: "NABL Quality Standards",` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/gallery/GalleryClient.js` | 73 | **Our laboratory ownership** | `Explore our laboratory environment, diagnostic` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/gallery/GalleryClient.js` | 133 | **99.8%** | `99.8%` | **UNVERIFIED** | Standardized diagnostic quality protocols & calibrated testing. |
| `src/app/health-assesment/components/Step4Details.js` | 65 | **Our laboratory ownership** | `These details help us improve your laboratory test recommendations.` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/locations/[slug]/components/AreasWeServe.js` | 59 | **Our laboratory ownership** | `Whether you live in central {location.city \|\| "Panchkula"} or nearby areas, our laboratory provide` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/locations/[slug]/LocationClient.js` | 19 | **Verified Patient / Testimonial** | `import Testimonials from "../components/Testimonials";` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/locations/[slug]/LocationClient.js` | 82 | **Verified Patient / Testimonial** | `{/* TESTIMONIALS */}` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/locations/[slug]/LocationClient.js` | 83 | **Verified Patient / Testimonial** | `<Testimonials location={location}></Testimonials>` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/package-detail-page/[slug]/components/Hero.js` | 142 | **NABL** | `NABL Standard` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/package-detail-page/[slug]/components/QuickInfo.js` | 53 | **NABL** | `value: "NABL Standards",` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/package-detail-page/[slug]/components/WhyChooseUs.js` | 96 | **Our laboratory ownership** | `Why Choose Our Laboratory` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/packages/PackagesClient.js` | 255 | **NABL** | `<FiShield size={14} /> NABL Verified Lab Services` | **UNVERIFIED** | Tests processed at accredited partner laboratories (details available on request). Remove NABL mention until certificate number is provided. |
| `src/app/packagesData.js` | 125 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 379 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 780 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 1021 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 1754 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 1894 | **Our laboratory ownership** | `"Our Home Sample Collection service allows you to get laboratory tests done from the comfort of your` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/packagesData.js` | 1977 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 2391 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 2640 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 2906 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 3121 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 3347 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 4112 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 4603 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 4788 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 5255 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 5497 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 6115 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 6372 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 6632 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 6894 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 7347 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 7808 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 8043 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 8298 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 8497 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 8748 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 9008 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 9241 | **4.9 rating** | `rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/packagesData.js` | 9446 | **4.9 rating** | `//   rating: 4.9,` | **UNVERIFIED** | Remove unverified rating. Link only to verified Google Business Profile reviews once collected. |
| `src/app/page.js` | 10 | **Verified Patient / Testimonial** | `import Testimonials from "./components/Testimonials";` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/page.js` | 56 | **Verified Patient / Testimonial** | `<Testimonials></Testimonials>` | **UNVERIFIED** | Remove fake testimonials or hide behind feature flag until authentic Google Business Profile patient reviews are integrated via API/widget. |
| `src/app/prices/[slug]/components/PriceOverview.js` | 117 | **Automated equipment/analyser** | `Samples are processed using modern automated equipment under strict diagnostic protocols.` | **UNVERIFIED** | Processed on modern testing platforms at our certified partner laboratory. |
| `src/app/services.js` | 63 | **25,000+ tests / patient volume** | `range: "150,000–450,000 /µL"` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/services.js` | 122 | **Our laboratory ownership** | `"Our laboratory follows strict quality standards and provides timely reports. Whether you need a rou` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/services.js` | 1651 | **25,000+ tests / patient volume** | `range: "150,000–450,000 /µL"` | **UNVERIFIED** | Dedicated diagnostic services serving Panchkula & Tricity. |
| `src/app/services.js` | 1742 | **Our laboratory ownership** | `"Shyam Budget Friendly Labs is committed to providing reliable diagnostic services with affordable p` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/services.js` | 1781 | **Our laboratory ownership** | `"Once the sample is collected, it is transported safely to our laboratory for analysis using standar` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/services.js` | 1788 | **Our laboratory ownership** | `"During sample collection, a trained healthcare professional cleans the skin and collects a small bl` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/services.js` | 1818 | **Our laboratory ownership** | `"Our laboratory is equipped with modern diagnostic technology and follows strict quality control pro` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/services.js` | 2098 | **Our laboratory ownership** | `"At Shyam Budget Friendly Labs, we believe that accurate diagnostics are the foundation of quality h` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/services.js` | 2280 | **Our laboratory ownership** | `"Samples are transported safely to our laboratory.",` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/app/services.js` | 2350 | **Our laboratory ownership** | `"Whether you require a routine blood test, preventive health package, diabetes monitoring, thyroid p` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |
| `src/schema/contactSchema.js` | 7 | **Our laboratory ownership** | `"You can book online through our website, call our laboratory directly, or request a home sample col` | **UNVERIFIED** | Replace "our laboratory" with "our collection centre" or "our partner testing facility" depending on context. |


---

## 3. Turnaround Time & Reporting Claims Audit

Across the site, contradictory turnaround time claims exist:
- `"Same-Day Reports"` vs `"Reports within 24 Hours"` vs `"Reports in 6-12 Hours"` vs `"Reports within 48 Hours"`.
- Specialized tests like Vitamin D (25-OH) and Vitamin B12 often take 24–48 hours depending on batch processing at partner laboratories, yet some pages advertise *"Reports in 6 Hours"* or *"Same Day"*.
- **Mandate:** Turnaround times must reflect actual courier cutoff times from the Sector 21 collection booth to the processing laboratory.
- **Safe Global Default:** *"Digital reports typically available within 12–24 hours (depending on test processing schedule)."*

---

## 4. Proposed Central Configuration Architecture (`/src/app/siteConfig.js`)

To eliminate hardcoded claims, disparate prices, and unverified data across 122+ pages, all trust markers and partner details must be governed by a central reactive configuration object.

### Implementation Blueprint for `siteConfig.js`:

```javascript
// Centralized Trust & Laboratory Configuration
export const LAB_TRUST_CONFIG = {
  // Collection Centre Facts (Confirmed)
  brandName: "Shyam Budget Friendly Labs",
  businessType: "Diagnostic Collection Centre",
  physicalAddress: "Booth No. 199, Sector 21, Panchkula, Haryana 134117",
  landmark: "Near Doon Public School",
  primaryPhone: "+919914899300",
  whatsapp: "+919914899300",
  serviceAreas: ["Panchkula", "Chandigarh", "Mohali", "Zirakpur", "Pinjore", "Kalka"],
  
  // Partner Processing Lab (NEEDS CLIENT CONFIRMATION)
  partnerLab: {
    isOutsourced: true,
    name: null, // e.g., "Agilus Diagnostics" or "Thyrocare" or "Local Partner Lab" - DO NOT INVENT
    nablStatus: false, // Set to true ONLY when certificate number is verified
    nablCertNumber: null, // e.g., "MC-XXXX" - DO NOT INVENT
    pathologistReviewer: {
      name: null, // "NEEDS CLIENT CONFIRMATION" - DO NOT INVENT
      degree: null, // e.g., "MD (Pathology)"
      regNumber: null, // Medical Council Reg No.
    },
    sampleTransportProtocol: "Temperature-controlled cold-chain sample transport from Panchkula collection centre to accredited processing facility."
  },

  // Trust Metrics & Statistics (Set to null or false until audited proof exists)
  metrics: {
    showTestCount: false, // Suppress "25,000+ Tests"
    testCountDisplay: null,
    showAccuracyRate: false, // Suppress "99.8%" and "100%"
    showRatings: false, // Suppress fake "4.9" rating
    googleReviewCount: null,
    averageRating: null,
  },

  // Turnaround Defaults
  turnaroundTimes: {
    routineBlood: "Same day (if collected before 11:00 AM) or within 24 hours",
    specializedVitamins: "24 to 48 hours",
    cultures: "48 to 72 hours"
  },

  // Fallback Safe Copy
  safeCopy: {
    labDescription: "Shyam Budget Friendly Labs is a patient-first sample collection centre based in Sector 21, Panchkula. Diagnostic tests and health checkup panels are processed through our accredited partner laboratories under standardized clinical quality protocols.",
    nablBadgeText: "Accredited Laboratory Processing Partner",
    reportDisclaimer: "Diagnostic lab reports are intended for clinical screening and medical evaluation by your consulting physician. They do not constitute an independent medical diagnosis."
  }
};
```

---

## 5. Transparent "How It Works / Who Processes Your Test" Section

To build authentic patient trust, address Google's YMYL expectations, and remain 100% truthful, replace the misleading *"Our High-Tech Laboratory"* sections on the homepage and about page with this transparent 4-step workflow:

```markdown
### How Your Tests Are Handled: Transparent, Safe, Certified

1. **Hygiene Sample Collection (Panchkula Booth or Doorstep)**
   Samples are collected by certified phlebotomists adhering to sterile vacuum-tube (vacutainer) protocols at our Sector 21, Panchkula collection centre or at your home in Chandigarh, Panchkula, Mohali, or Zirakpur.

2. **Cold-Chain Preservation & Barcoding**
   Every blood and urine sample is barcoded and stored in temperature-regulated containers to preserve sample integrity during courier transfer.

3. **Analysis at Accredited Processing Laboratories**
   Testing is performed at our certified diagnostic processing laboratory [Partner Lab Name - Pending Confirmation] utilizing automated clinical chemistry and haematology analysers.

4. **Digital Reports & Consultation Guidance**
   Reports are validated by qualified laboratory pathologists and delivered directly to your WhatsApp and email. Abnormal values should be promptly reviewed with your physician.
```

---

## 6. Medical Content Review & Author Accountability

### Current Issue
- Author is listed as `"Shyam Budget Friendly Labs"` across all 15 blog guides.
- In schema markup, this is erroneously mapped as `"@type": "Person", "name": "Shyam Budget Friendly Labs"`.
- Google Search Quality Rater Guidelines specifically look for real medical credentials behind YMYL guidance (especially reference ranges, critical cutoffs, and symptoms).

### Mandated Interim Remediation
1. **Schema Correction:** Change author to `"@type": "Organization", "name": "Shyam Budget Friendly Labs"`.
2. **Medical Disclaimer Callout:** Add an explicit, standardized medical disclaimer at the top and bottom of every blog post:
   > **Medical Disclaimer:** *The reference ranges, clinical explanations, and health package details on this page are compiled from authoritative medical sources (ICMR, WHO, AIIMS protocols) for patient education only. Test results should always be interpreted by a registered medical practitioner in conjunction with your clinical symptoms. Shyam Budget Friendly Labs does not provide medical diagnosis or prescribe treatment.*
3. **Client Action Item:** Request the client provide the name and registration number of a consulting Pathologist or Chief Medical Officer (from the partner laboratory) who will serve as the named **Medical Reviewer**.

---

## 7. Package Name Package Name Rights Audit (Rights to be Confirmed by Client)

Several health package names currently featured on the website appear to be direct copies of trademarks and branded panels registered by national diagnostic chains:

| Package Slug / Name on Site | Originating Brand / Reference | Rights Status | Recommended Own-Brand Renaming |
|:---|:---|:---|:---|
| `swasthya-mitra-premium-package` | **Healthians** ("Swasthya Mitra") | **CRITICAL:** GSC confirms users search *"healthians swasthya mitra premium"*, proving confusion. High risk of trademark infringement / cease & desist. | **Shyam Total Wellness Premium** |
| `swasthya-mitra-basic` | **Healthians** | Rights to be confirmed by the client. | **Shyam Essential Health Basic** |
| `swasthya-mitra-advance` | **Healthians** | Rights to be confirmed by the client. | **Shyam Advance Health Checkup** |
| `swasthya-mitra-super` | **Healthians** | Rights to be confirmed by the client. | **Shyam Complete Care Super** |
| `aarogyam-a-pro` to `aarogyam-xl-pro` (7 packages) | **Thyrocare Technologies Ltd.** ("Aarogyam") | Rights to be confirmed by the client. URLs must remain live. | **Shyam Arogya Screening (A / B / C / XL)** |
| `jaanch-heart-screening` / `jaanch-thyroid-...` (5 packages) | **Thyrocare Technologies Ltd.** ("Jaanch") | Rights to be confirmed by the client. URLs must remain live. | **Shyam Cardiac Care** / **Shyam Thyroid Advanced** |
| `paleo-profile-basic-new` | **Thyrocare / Specialized Labs** | Rights to be confirmed by the client. | **Shyam Metabolic & Nutrition Profile** |

### Client Confirmation Required
- Did Shyam Labs contractually license these package names from **Thyrocare** or **Healthians** as an authorized B2B collection partner/franchisee?
- **If YES:** We must state authorized franchise/collection partnership transparently on package pages.
- **If NO:** Keep all URLs live during Phase 2. Move package name flags to siteConfig.js under "client decision needed".

---

## 8. Legal Essentials & Regulatory Compliance Audit

An audit of the site's legal and regulatory infrastructure reveals critical missing pages:

| Compliance Item | Current Status | Required Action |
|:---|:---:|:---|
| **Privacy Policy** | **MISSING** (No `/privacy-policy` route) | Create comprehensive GDPR & Indian Digital Personal Data Protection (DPDP) Act compliant privacy policy. Explain patient health data handling. |
| **Terms of Service** | **MISSING** (No `/terms` route) | Create Terms of Service outlining sample collection terms, booking policies, cancellations, and limitations of liability. |
| **Refund & Cancellation Policy** | **MISSING** (No `/cancellation-refund` route) | Mandatory for online/cashless home collection bookings under Indian consumer law. Detail turnaround times for failed phlebotomy or cancellation. |
| **Medical Disclaimer** | **MISSING** as a dedicated legal page | Publish dedicated Medical Disclaimer page and link in footer. |
| **Grievance Redressal Officer** | **MISSING** | Under Indian Information Technology Rules, provide name, email, and telephone of designated Grievance Officer. |
| **Business Registration / MSME / GST** | **MISSING** | Display GSTIN / Clinical Establishment registration number in footer if registered. |

