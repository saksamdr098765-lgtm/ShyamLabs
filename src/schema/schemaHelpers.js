import SITE_CONFIG from "@/app/siteConfig";

export const BASE_URL = SITE_CONFIG.url;
export const BUSINESS_ID = `${BASE_URL}/#business`;
export const WEBSITE_ID = `${BASE_URL}/#website`;

export function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return `${BASE_URL}${SITE_CONFIG.ogImage}`;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl.replace(/^http:\/\/(www\.)?shyambudgetfriendlylabs\.com/, BASE_URL).replace(/^https:\/\/shyambudgetfriendlylabs\.com/, BASE_URL);
  }
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${BASE_URL}${normalized}`;
}

export function toIso8601IST(dateStr, fallback = "2026-11-30T10:00:00+05:30") {
  if (!dateStr || typeof dateStr !== "string") return fallback;
  const trimmed = dateStr.trim();
  // Already ISO 8601 with timezone
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(trimmed)) {
    return trimmed;
  }
  // Parse human date like "August 12, 2026"
  const months = {
    january: "01", february: "02", march: "03", april: "04",
    may: "05", june: "06", july: "07", august: "08",
    september: "09", october: "10", november: "11", december: "12",
  };
  const m = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (m) {
    const mon = months[m[1].toLowerCase()];
    if (mon) {
      const day = String(Number(m[2])).padStart(2, "0");
      return `${m[3]}-${mon}-${day}T10:00:00+05:30`;
    }
  }
  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    const yyyy = parsed.getUTCFullYear();
    const mm = String(parsed.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(parsed.getUTCDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}T10:00:00+05:30`;
  }
  return fallback;
}

export function makeWebPageSchema({ url, name, description, type = "WebPage", image, mainEntity }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
  };
  if (image) {
    schema.primaryImageOfPage = {
      "@type": "ImageObject",
      url: toAbsoluteUrl(image),
    };
  }
  if (mainEntity) {
    schema.mainEntity = mainEntity;
  }
  return schema;
}

export function makeBreadcrumbSchema(url, items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.href === "/" ? `${BASE_URL}/` : toAbsoluteUrl(item.href),
    })),
  };
}

export function makeFaqSchema(url, items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
