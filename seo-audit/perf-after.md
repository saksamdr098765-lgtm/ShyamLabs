# Post-Optimization Performance Report (Batch 7A)

**Date:** December 1, 2026  
**Measurement Method:** Static bundle, built `.next/` route payloads, and `public/` asset measurements after all Batch 7 changes (Lighthouse / PageSpeed CLI is not installed in this offline environment).

---

## 1. Before vs After Global Metrics

| Metric | Before (Batch 6.1) | After (Batch 7) | Change |
|:---|---:|---:|---:|
| **`public/logo.png`** | 2,479.7 KB | **6.7 KB** | **-99.7%** (-2,473.0 KB) |
| **`public/logo.webp`** | 237.2 KB | **21.7 KB** | **-90.9%** (-215.5 KB) |
| **Total `public/` Assets (128 files)** | 36.39 MB | **21.35 MB** | **-41.3%** (-15.04 MB) |
| **Font Files (`.next/static`)** | 11 files (143.3 KB) | **5 files (74.3 KB)** | **-48.2%** (-69.0 KB) |
| **Total Client JS Chunks** | 32 files (1,508.5 KB) | **27 files (1,370.2 KB)** | **-9.2%** (-138.3 KB) |

### Heavy `public/` Image Compressions Completed (`sharp`)

| File Path | Before | After | Reduction |
|:---|---:|---:|---:|
| `public/logo.png` | 2,479.7 KB | 6.7 KB | -99.7% |
| `public/logo.webp` | 237.2 KB | 21.7 KB | -90.9% |
| `public/locations/zirakpur.png` | 2,011.2 KB | 381.7 KB | -81.0% |
| `public/locations/mohali.png` | 1,900.6 KB | 387.0 KB | -79.6% |
| `public/blogs/vitamin-b12-test.png` | 1,886.1 KB | 379.3 KB | -79.9% |
| `public/services/vitamin-b12-test.png` | 1,886.1 KB | 379.3 KB | -79.9% |
| `public/packages/full-body-package.png` | 1,851.0 KB | 337.5 KB | -81.8% |
| `public/services/kft-test.png` | 1,775.9 KB | 359.5 KB | -79.8% |
| `public/blogs/dengue-test.png` | 1,723.5 KB | 340.2 KB | -80.3% |
| `public/packages/full-body-package.jpg` | 815.7 KB | 273.5 KB | -66.5% |
| `public/services/cbc-test.jpg` | 799.8 KB | 18.8 KB | -97.6% |
| `public/packages/lipid-profile.jpg` | 690.0 KB | 221.1 KB | -68.0% |
| `public/web-app-manifest-512x512.png` | 357.0 KB | 78.4 KB | -78.0% |
| `public/gallery/shop.jpg` | 272.1 KB | 208.0 KB | -23.6% |
| `public/gallery/inside3.jpg` | 227.3 KB | 112.7 KB | -50.4% |

---

## 2. Target Pages Before vs After (`HTML` & Referenced JS Chunks)

| Route | Scripts Before (JS KB) | Scripts After (JS KB) | JS Saved | Key Structural Wins |
|:---|---:|---:|---:|:---|
| `/` (`index.html`) | 14 (847.7 KB) | **11 (709.0 KB)** | **-138.7 KB (-16.4%)** | Removed `framer-motion` from `Hero`, `WeekendOffers`, `PopularPackages`, `TestCategories`, `WhyShyamLabs`, `DiagnosticTechnology`, `Testimonials`, `CTA`; converted 3 static sections to Server Components; dynamically imported below-fold interactive sections; single `priority` LCP `/logo.webp` (21.7 KB) |
| `/tests` (`tests.html`) | 12 (692.0 KB) | **11 (690.8 KB)** | -1.2 KB | Click-to-load Footer map facade; optimized navbar logo |
| `/tests/cbc-test` | 11 (667.9 KB) | **10 (666.2 KB)** | -1.7 KB | Single LCP `priority` hero image + lazy footer |
| `/packages` (`packages.html`) | 16 (1,189.9 KB) | **14 (1,070.5 KB)** | **-119.4 KB (-10.0%)** | Removed `framer-motion` from `PackageCard` and `TestCardNoImage`; removed `priority` from below-fold card thumbnails (`loading="lazy"`) |
| `/blogs/complete-blood-count-cbc-test` | 12 (690.0 KB) | **11 (688.3 KB)** | -1.7 KB | Optimized author avatar logo (`6.7 KB`) |
| `/locations/panchkula` | 14 (1,025.9 KB) | **12 (906.6 KB)** | **-119.3 KB (-11.6%)** | Removed `PackageCard` `framer-motion` chunk dependency; lazy footer map facade |

---

## 3. Fonts, Third-Party Scripts, CLS & Caching Summary

1. **Fonts (`src/app/layout.js`, `src/app/globals.css`):**
   - Removed unused `Geist_Mono` Google font completely (`11` font files / `143.3 KB` -> `5` font files / `74.3 KB`).
   - Added explicit `display: "swap"` on `Geist` and wired `body { font-family: var(--font-geist-sans), Arial, Helvetica, sans-serif; }` cleanly with white background default.
2. **Third-Party Scripts & Maps:**
   - Kept global GA4 (`G-GD0EY5KGY1`) + Google Ads (`AW-18240277765`) deferred via `next/script` `strategy="afterInteractive"`.
   - Replaced the global footer Google Maps `<iframe>` (`src/app/components/footer/Location.js`) with a fixed-height (`h-[350px]`) click-to-load facade (`Load Interactive Google Map`), preventing third-party Google Maps scripts and tiles from loading automatically on non-contact pages. `/contact` map keeps `loading="lazy"` inside fixed `min-h-[500px]`.
3. **CLS Protections:**
   - Reserved fixed `h-[350px]` footer map box, explicit `sizes` and `fill` container heights on `GalleryClient.js` and `PackageImage.js`, `sizes="48px"` / `width={64} height={64}` on logos, and `pb-20 sm:pb-0` on `<body>` so floating WhatsApp/Call action buttons do not overlap footer content on small screens.
4. **Caching Headers (`next.config.mjs`):**
   - Configured `Cache-Control: public, max-age=0, must-revalidate` for `/sitemap.xml`, `/sitemap-0.xml`, and `/robots.txt` so Search Console never receives stale crawl files.
   - Configured `Cache-Control: public, max-age=604800, stale-while-revalidate=86400` for image and `.woff2` static assets in `public/`.
