# Accessibility & Mobile Usability Fixes (Batch 7B)

**Date:** December 1, 2026  
**Scope:** Language attribute, heading hierarchy, form labels, accessible button/link names, color contrast (`>= 4.5:1`), touch target sizes (`>= 44x44px`), floating button clearance on small screens, and focus styles.

---

## Summary of Implemented Fixes

1. **HTML Language Attribute (`src/app/layout.js`)**
   - Changed `<html lang="en">` to `<html lang="en-IN">` to reflect Indian English / Panchkula medical & locale context cleanly for screen readers and search engines.

2. **Heading Hierarchy & Single `<h1>` Per Page**
   - **`src/app/components/navbar/Logo.js`:** Replaced the `<h2 className="...">` inside the global header navbar (which previously appeared in the DOM *before* every page's `<h1>`) with semantic `<span>` elements, restoring strict `h1 -> h2 -> h3` heading order across all 112+ pages.
   - **`src/app/health-assesment/components/Step5Results.js`:** Changed the Step 5 results heading from `<h1>` to `<h2>` so `/health-assesment` maintains a single `<h1>` (`Step1`–`Step5` flow under `Hero` `<h1>`).

3. **Keyboard Focus Visibility (`src/app/globals.css`, `FixedButtons.js`, `Logo.js`)**
   - Added global `:focus-visible { outline: 2px solid #0A4F8A; outline-offset: 2px; }` in `globals.css`.
   - Removed `focus:outline-none` on `FixedButtons.js` and replaced it with visible `focus-visible:ring-4` rings.

4. **Accessible Names & Form Labels**
   - **`src/app/contact/components/Form.js`:** Added `<label className="sr-only">` linked via `htmlFor`/`id` for all 5 form inputs (`name`, `phone`, `email`, `package`, `message`), and changed `placeholder:text-slate-500` for consistent contrast.
   - **`src/app/tests/TestsClient.js`:** Added `aria-label="Search diagnostic tests by name or parameter"` to the search field, `aria-label="Clear search query"` to the clear icon button, and per-test `aria-label="Quick book <Test Name> on WhatsApp"` on icon-only WhatsApp buttons.
   - **`src/app/components/PackageCard.js`:** Added `aria-label="Quick book <Package Name> via WhatsApp"` on icon-only quick WhatsApp buttons.
   - **`src/app/components/navbar/MobileMenu.js`:** Added `aria-expanded={open}` and `aria-hidden="true"` on menu icons.
   - **`src/app/components/FixedButtons.js`:** Replaced the inaccurate `"Call lab doctor"` label with `"Call Shyam Labs"`, marked decorative `<svg>` icons `aria-hidden="true"`, and added `role="region"` on the floating quick-contact landmark.
   - **`src/app/components/Hero.js`, `CTA.js`, `TestCategories.js`:** Replaced clickable `<button onClick={() => router.push(...)}>` navigations with native `<Link href="...">` elements for keyboard/screen-reader link semantics and crawlability.
   - **`src/app/components/footer/MainFooter.js`:** Converted plain-text phone number and email into accessible clickable `tel:` and `mailto:` links with `aria-hidden="true"` on decorative icons.

5. **Button & Label Color Contrast (WCAG AA)**
   - `#78BE43` (lime green) over `#FFFFFF` or behind white `#FFFFFF` text yields ~2.29:1 contrast, failing WCAG AA (4.5:1). Updated primary green buttons and green text badges across core templates (`FixedButtons.js`, `Hero.js`, `CTA.js`, `TestCategories.js`, `WeekendOffers.js`, `PopularPackages.js`, `PackageCard.js`, `WhyShyamLabs.js`, `DaignosticTechnology.js`, `Testimonials.js`, `TestsClient.js`, `PackagesClient.js`, `Logo.js`, `Footer/Location.js`, `BlogSideBar.js`, `HealthPackagesCTA.js`, `AboutClient.js`) to `#15803d` (`bg-[#15803d]` / `text-[#15803d]`, contrast **4.75:1+** with `#FFFFFF`).

6. **Touch Targets (`>= 44x44px`) & Floating Button Clearance**
   - Upgraded icon-only and compact buttons across `TestsClient.js` (`h-11 w-11`, `min-h-[44px]`), `PackageCard.js` (`h-11 w-11`, `min-h-[44px]`), `PackagesClient.js` (`min-h-[44px]`), `MobileMenu.js` (`h-11 w-11`), `Logo.js` (`min-h-[44px]`), `Hero.js`, `CTA.js`, `TestCategories.js`, and `Footer/Location.js`.
   - Added `pb-20 sm:pb-0` to `<body>` in `src/app/layout.js` so the fixed bottom-right WhatsApp/Call floating buttons never obscure footer links or copyright text on small mobile screens.
