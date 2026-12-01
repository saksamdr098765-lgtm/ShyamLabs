# Baseline Performance Audit (Before Batch 7 Optimizations)

**Date:** December 1, 2026  
**Measurement Method:** Static bundle, built HTML, and asset audit on `.next/` and `public/` (Lighthouse / PageSpeed CLI is not installed in this offline environment).

---

## 1. Global Bundle & Asset Baseline

| Metric | Measured Baseline | Notes |
|:---|:---|:---|
| **Total JS Chunks (`.next/static/chunks`)** | 32 files, **1,508.5 KB** total | Largest single chunk: `221.3 KB`, `221.0 KB`, `156.9 KB`, `146.8 KB` |
| **CSS (`.next/static`)** | 2 files (**128.5 KB** + **3.6 KB** = **132.1 KB**) | Tailwind CSS + Next font CSS |
| **Font Files (`.next/static`)** | 11 files (**143.3 KB** total) | `Geist` + `Geist_Mono` without explicit `display: "swap"` / tightened weight subsets; `globals.css` overrode `body { font-family: Arial, Helvetica, sans-serif; }` |
| **Total `public/` Assets** | 128 files (**36.39 MB**) | Heavily dominated by uncompressed PNG/JPG assets |

### Top 10 Heaviest Assets in `public/` (All Uncompressed Originals)

| Rank | File Path | Baseline Size |
|---:|:---|---:|
| 1 | `public/logo.png` | **2,479.7 KB** (~2.48 MB) |
| 2 | `public/locations/zirakpur.png` | **2,011.2 KB** (~2.01 MB) |
| 3 | `public/locations/mohali.png` | **1,900.6 KB** (~1.90 MB) |
| 4 | `public/blogs/vitamin-b12-test.png` | **1,886.1 KB** (~1.89 MB) |
| 5 | `public/services/vitamin-b12-test.png` | **1,886.1 KB** (~1.89 MB) |
| 6 | `public/packages/full-body-package.png` | **1,851.0 KB** (~1.85 MB) |
| 7 | `public/services/kft-test.png` | **1,775.9 KB** (~1.78 MB) |
| 8 | `public/blogs/dengue-test.png` | **1,723.5 KB** (~1.72 MB) |
| 9 | `public/packages/full-body-package.jpg` | **815.7 KB** |
| 10 | `public/services/cbc-test.jpg` | **799.8 KB** |

*(Additional heavy assets: `public/packages/lipid-profile.jpg` 690.0 KB, `public/web-app-manifest-512x512.png` 357.0 KB, `public/gallery/shop.jpg` 272.1 KB, `public/tests/widal.webp` 244.0 KB, `public/logo.webp` 237.2 KB.)*

---

## 2. Target Pages Baseline (Static HTML + Referenced JS Payload)

| Route | Built HTML Size | Referenced Client JS Files | Referenced JS Total | `<img>` Count | Notes |
|:---|---:|---:|---:|---:|:---|
| `/` (`index.html`) | 194.2 KB | 14 | **847.7 KB** | 6 | Ships `framer-motion` across Hero + 7 landing sections; `Hero.js` uses `priority` on `/logo.png` (2.48 MB source) alongside `Logo.js` (`priority` on `/logo.webp` 237 KB) |
| `/tests` (`tests.html`) | 442.9 KB | 12 | **692.0 KB** | 2 | Client filter grid (`TestsClient.js`) |
| `/tests/cbc-test` (`tests/cbc-test.html`) | 212.1 KB | 11 | **667.9 KB** | 3 | LCP image has `priority` + `sizes` |
| `/packages` (`packages.html`) | 493.1 KB | 16 | **1,189.9 KB** | 37 | All 36 `PackageCard` thumbnails load `framer-motion` |
| `/blogs/complete-blood-count-cbc-test` | 324.5 KB | 12 | **690.0 KB** | 7 | `BlogHero.js` loads `SITE_CONFIG.logo` (`/logo.png`) at 52x52 |
| `/locations/panchkula` | 423.0 KB | 14 | **1,025.9 KB** | 8 | Includes heavy client sections (`LocationClient` + interactive components) |

---

## 3. Core Issues Identified Before Optimization

1. **Oversized Logos & Uncompressed PNG/JPGs:** `public/logo.png` (2.48 MB) and `public/logo.webp` (237 KB) are used sitewide in Navbar (`48px`), Footer (`64px`), Blog author avatar (`52px`), and Hero (`280px`), plus 9 other `0.7–2.0 MB` images in `public/`.
2. **`priority` Image Overload:** Multiple images per page carry `priority` (Navbar `Logo.js` + Page Hero + `PackageCard` featured cards when rendered below fold), competing with the single true LCP element.
3. **Below-the-Fold / Gallery `<Image>` Gaps:** `src/app/gallery/GalleryClient.js` and `src/app/package-detail-page/[slug]/components/PackageImage.js` use `<Image fill />` without `sizes`; below-the-fold images rely on default `loading="lazy"` or omit `sizes`.
4. **Heavy `framer-motion` Client JS:** Homepage statically imports 9 `"use client"` sections using `framer-motion` (`Hero`, `WeekendOffers`, `PopularPackages`, `TestCategories`, `WhyShyamLabs`, `DiagnosticTechnology`, `Testimonials`, `CTA`, `PackageCard`), forcing large client JS hydration on first paint. `WhyShyamLabs`, `DiagnosticTechnology`, `Testimonials` have zero interactivity and can be converted to Server Components.
5. **Third-Party Scripts & Embeds:**
   - Google Analytics 4 (`G-GD0EY5KGY1`) + Google Ads (`AW-18240277765`) loaded globally via `next/script` `strategy="afterInteractive"` in `src/app/layout.js`.
   - Google Maps `<iframe>` rendered on every page via Footer (`src/app/components/footer/Location.js`) and `/contact` (`src/app/contact/components/Map.js`). While both use `loading="lazy"`, Footer's eager component still renders a third-party `<iframe>` DOM node in every footer unless deferred/click-to-load or kept lazy below the fold.
6. **Cache Headers (`next.config.mjs`):** No custom `headers()` configured for immutable static images/assets or `no-cache` validation on `sitemap*.xml` and `robots.txt`.
