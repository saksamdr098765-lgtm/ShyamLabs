const fs = require("fs");
const path = require("path");

const BUILT_DIR = path.join(__dirname, "..", ".next", "server", "app");
const ORIGIN = "https://www.shyambudgetfriendlylabs.com";

const FORBIDDEN_KEYS = new Set([
  "aggregateRating",
  "review",
  "ratingValue",
  "hasCredential",
  "accreditedBy",
  "medicalSpecialty",
  "award",
  "priceRange",
  "reviewedBy",
  "lastReviewed",
  "medicalReviewer",
  "potentialAction", // SearchAction check
]);

const FORBIDDEN_TYPES = new Set([
  "DiagnosticLab",
  "MedicalLaboratory",
  "MedicalClinic",
  "MedicalOrganization",
  "Person",
  "SearchAction",
]);

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(html) {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function extractVisibleBreadcrumbs(html) {
  const m = html.match(/<nav[^>]*aria-label="Breadcrumb"[^>]*>([\s\S]*?)<\/nav>/i);
  if (!m) return null;
  const items = [...m[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((li) => stripTags(li[1]))
    .filter(Boolean);
  return items;
}

const files = walkHtml(BUILT_DIR).filter((f) => {
  const rel = path.relative(BUILT_DIR, f).replace(/\\/g, "/");
  return rel !== "_not-found.html" && rel !== "_global-error.html";
});

let errors = 0;
let totalNodes = 0;
const textDiffWarnings = [];

for (const file of files) {
  const rel = path.relative(BUILT_DIR, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const visibleText = stripTags(html);

  const scriptMatches = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
  ];

  if (scriptMatches.length === 0) {
    console.error(`[ERROR] ${rel}: No JSON-LD script blocks emitted`);
    errors++;
    continue;
  }

  const nodes = [];
  for (const sm of scriptMatches) {
    try {
      const parsed = JSON.parse(sm[1]);
      if (Array.isArray(parsed)) nodes.push(...parsed);
      else nodes.push(parsed);
    } catch (e) {
      console.error(`[ERROR] ${rel}: Invalid JSON-LD syntax: ${e.message}`);
      errors++;
    }
  }

  totalNodes += nodes.length;

  // 1. Check @id uniqueness & resolution
  const definedIds = new Set();
  const referencedIds = [];

  for (const n of nodes) {
    if (n["@id"]) {
      if (definedIds.has(n["@id"])) {
        console.error(`[ERROR] ${rel}: Duplicate @id ${n["@id"]}`);
        errors++;
      }
      definedIds.add(n["@id"]);
    }
  }

  function inspectObj(obj, curPath = "") {
    if (!obj || typeof obj !== "object") return;
    if (Array.isArray(obj)) {
      obj.forEach((v, idx) => inspectObj(v, `${curPath}[${idx}]`));
      return;
    }

    for (const [k, v] of Object.entries(obj)) {
      if (FORBIDDEN_KEYS.has(k)) {
        console.error(`[ERROR] ${rel}: Forbidden key "${k}" at ${curPath}`);
        errors++;
      }
      if (k === "@type") {
        const types = Array.isArray(v) ? v : [v];
        for (const t of types) {
          if (FORBIDDEN_TYPES.has(t)) {
            console.error(`[ERROR] ${rel}: Forbidden @type "${t}" at ${curPath}`);
            errors++;
          }
        }
      }
      if (k === "@id" && curPath !== "" && Object.keys(obj).length <= 2) {
        // Pure reference object like { "@id": "..." } or { "@type": "Organization", "@id": "..." }
        if (!curPath.endsWith("mainEntityOfPage") && !v.endsWith("#webpage") || definedIds.has(v)) {
          referencedIds.push({ id: v, path: curPath });
        }
      }
      if (typeof v === "string") {
        if (/NABL/i.test(v)) {
          console.error(`[ERROR] ${rel}: Forbidden "NABL" text in schema at ${curPath}.${k}`);
          errors++;
        }
        if (["url", "item", "logo"].includes(k) || (k === "image" && !Array.isArray(obj[k]))) {
          if (v.startsWith("/") || v.includes("://shyambudgetfriendlylabs.com")) {
            console.error(`[ERROR] ${rel}: Non-absolute or non-www URL "${v}" at ${curPath}.${k}`);
            errors++;
          }
        }
        if (k === "sameAs") {
          if (!v.startsWith("https://")) {
            console.error(`[ERROR] ${rel}: Invalid sameAs URL "${v}"`);
            errors++;
          }
        }
      }
      if (typeof v === "object") {
        inspectObj(v, curPath ? `${curPath}.${k}` : k);
      }
    }
  }

  nodes.forEach((n, idx) => inspectObj(n, `node[${idx}]`));

  for (const ref of referencedIds) {
    if (!definedIds.has(ref.id)) {
      console.error(`[ERROR] ${rel}: Unresolved @id reference "${ref.id}" at ${ref.path}`);
      errors++;
    }
  }

  // 2. Check BlogPosting ISO 8601 +05:30 dates
  for (const n of nodes) {
    if (n["@type"] === "BlogPosting") {
      for (const dk of ["datePublished", "dateModified"]) {
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+05:30$/.test(n[dk] || "")) {
          console.error(`[ERROR] ${rel}: BlogPosting ${dk} not ISO 8601 +05:30: "${n[dk]}"`);
          errors++;
        }
      }
    }

    // 3. Check Offer price matches visible page price
    if ((n["@type"] === "MedicalTest" || n["@type"] === "Service") && n.offers?.price) {
      const p = String(n.offers.price);
      if (!visibleText.includes(`₹${p}`) && !visibleText.includes(p)) {
        console.error(`[ERROR] ${rel}: Schema price "${p}" not found in visible text`);
        errors++;
      }
    }

    // 4. Check FAQPage Q&As are visible in text
    if (n["@type"] === "FAQPage" && Array.isArray(n.mainEntity)) {
      for (const q of n.mainEntity) {
        if (!visibleText.includes(q.name)) {
          textDiffWarnings.push(`${rel}: FAQ question missing from visible text: "${q.name}"`);
          errors++;
        }
      }
    }

    // 5. Check BreadcrumbList matches visible Breadcrumb on non-home pages
    if (n["@type"] === "BreadcrumbList" && rel !== "index.html") {
      const vis = extractVisibleBreadcrumbs(html);
      const schNames = (n.itemListElement || []).map((el) => el.name);
      if (!vis) {
        textDiffWarnings.push(`${rel}: BreadcrumbList present in schema (${schNames.join(" > ")}) but NO visible <nav aria-label="Breadcrumb"> found`);
        errors++;
      } else if (JSON.stringify(vis) !== JSON.stringify(schNames)) {
        textDiffWarnings.push(`${rel}: Breadcrumb mismatch — visible [${vis.join(" > ")}] vs schema [${schNames.join(" > ")}]`);
      }
    }
  }

  // 6. Check non-indexable test pages do NOT emit MedicalTest
  if (rel.startsWith("tests/") && rel !== "tests.html") {
    const isNoindex = /content="noindex,\s*follow"/i.test(html);
    const hasMedicalTest = nodes.some((n) => n["@type"] === "MedicalTest");
    if (isNoindex && hasMedicalTest) {
      console.error(`[ERROR] ${rel}: Non-indexable test page must not emit MedicalTest schema`);
      errors++;
    }
  }

  // 7. Check areaServed only includes confirmedServiceAreas ("Panchkula")
  for (const n of nodes) {
    if (n.areaServed) {
      const areas = Array.isArray(n.areaServed) ? n.areaServed : [n.areaServed];
      for (const a of areas) {
        const areaName = typeof a === "string" ? a : a?.name;
        if (areaName && areaName.toLowerCase() !== "panchkula") {
          console.error(`[ERROR] ${rel}: Unconfirmed areaServed "${areaName}" in schema`);
          errors++;
        }
      }
    }
  }
}

console.log(`Validated ${files.length} built HTML pages (${totalNodes} JSON-LD blocks).`);
if (textDiffWarnings.length) {
  console.log("\nSchema vs Visible Text Warnings/Mismatches:");
  textDiffWarnings.forEach((w) => console.log("  - " + w));
} else {
  console.log("Schema vs Visible Text: 0 mismatches found.");
}

if (errors > 0) {
  console.error(`\nFAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log("\nALL SCHEMA CHECKS PASSED WITH 0 ERRORS.");
