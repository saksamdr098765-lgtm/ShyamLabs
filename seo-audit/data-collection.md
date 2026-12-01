# Data Collection, Forms, Cookies & Analytics Audit

**Date:** December 1, 2026  
**Scope:** Full static inspection of `src/` for forms, inputs, tracking wrappers, third-party analytics, cookies, and browser storage (`localStorage` / `sessionStorage`).

---

## 1. Forms & Interactive Inputs

### A. Contact / Booking Enquiry Form (`src/app/contact/components/Form.js`)
- **Fields collected from user:**
  - `name` (Full Name, required)
  - `phone` (Phone Number, required)
  - `email` (Email Address, optional)
  - `package` (Package / Test Name, optional)
  - `message` (Requirements/Notes, optional)
- **Where the data goes:**
  - **No backend server, database, or API endpoint is used.**
  - On `handleSubmit`, the client-side React handler formats a WhatsApp message containing those fields and opens `https://wa.me/+919914899300?text=...` in a new browser tab (`window.open`), then clears local React state (`setFormData`).
  - Data transmission occurs directly between the user's browser/WhatsApp app and WhatsApp (`wa.me`).

### B. Health Assessment Tool (`src/app/health-assesment/HealthAssesmentClient.js` + `Step1`–`Step5`)
- **Inputs selected by user:**
  - `concern` (health concern category)
  - `bodyArea` (symptom area)
  - `symptoms` (array of symptom selections)
  - `age`, `gender`, `duration`, `conditions` (step 4 lifestyle/medical screening inputs)
- **Where the data goes:**
  - Stored **exclusively in ephemeral client-side React component state (`useState`)**.
  - Processed locally in the browser by `recommendationEngine.js` to display suggested packages/tests on Step 5 (`Step5Results.js`).
  - **Not submitted** to any backend server, database, cookie, `localStorage`, or third-party API. If the user clicks **WhatsApp** on Step 5, a generic test/package inquiry message is pre-filled for WhatsApp.

---

## 2. Direct Messaging & Call Links

- **WhatsApp Links / Buttons** (`FloatingButtons` in `src/app/components/FixedButtons.js`, `TrackedWhatsappLink.js`, card CTAs in `Hero.js`, `TestsClient.js`, `PackagesClient.js`, `PackageCard.js`, `CTA.js`, etc.):
  - Open `https://wa.me/+919914899300?text=...` containing the test/package name or general booking message.
- **Phone Links** (`tel:+919914899300` via `<a href="tel:...">` and `TrackedPhoneLink.js`):
  - Handled natively by the user's device dialer.

---

## 3. Analytics, Tracking & Third-Party Requests

| Component / File | What Exists | Details |
|:---|:---|:---|
| `src/app/layout.js` (lines 60–74) | **Google Analytics 4 & Google Ads (`gtag.js`)** | Loads `https://www.googletagmanager.com/gtag/js?id=G-GD0EY5KGY1` (`strategy="afterInteractive"`) and configures both **`G-GD0EY5KGY1`** (GA4) and **`AW-18240277765`** (Google Ads conversion tracking). Sets standard Google Analytics/Ads first- and third-party cookies (`_ga`, `_ga_*`, `_gcl_au`). |
| `src/app/utils/Analytics.js` | **Event helper (`trackEvent`)** | Calls `window.gtag?.("event", eventName, params)` on clicks such as `whatsApp_click` / `whatsapp_click`, `phone_click`, and `site_click` (passing `page_location` = current URL). |
| `src/app/components/TrackingLink.js` | **Client navigation wrapper** | Note: Reads props but simply renders Next.js `<Link>`; passes tracking label if hooked later. |
| `src/app/components/footer/Location.js` & `src/app/contact/components/Map.js` | **Google Maps Embed (`<iframe>`)** | Embeds `https://www.google.com/maps/embed?...` for Booth 199, Sector 21, Panchkula. Google Maps embeds may set/read standard Google preferences/session cookies when loaded. |
| **Pixels / Cookies / Storage** | **None else found** | Static search across `src/` found **no Facebook/Meta Pixel**, no Hotjar/Clarity, no `document.cookie` writes, no `localStorage`, and no `sessionStorage` usage by application code. |

---

## 4. Recommendation on Cookie Banner / Consent

- Because the site loads **Google Analytics 4 (`G-GD0EY5KGY1`)**, **Google Ads (`AW-18240277765`)**, and an embedded **Google Maps `<iframe>`**, which set analytics/advertising cookies (`_ga`, `_gcl_au`, etc.):
  - Under Indian DPDP Act (2023) principles and international/ad platform best practices (especially for Google Ads `AW-*` remarketing/conversion tags), **adding a lightweight cookie notice / consent banner (or Google Consent Mode v2 prompt)** is recommended if running Google Ads campaigns or serving visitors subject to consent rules.
  - Per instructions, **no cookie banner has been added silently** — `/privacy-policy` accurately discloses the use of Google Analytics 4, Google Ads tags, Google Maps embeds, and browser-based WhatsApp redirection.
