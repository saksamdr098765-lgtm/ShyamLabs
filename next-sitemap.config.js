const fs = require("fs");
const path = require("path");

function getNonIndexableTestPaths() {
  const testsPath = path.join(__dirname, "src", "app", "data", "tests.js");
  const content = fs.readFileSync(testsPath, "utf8");
  const blocks = content.split(/slug:\s*"/).slice(1);
  const excluded = [];
  for (const block of blocks) {
    const slug = block.split('"')[0];
    const header = block.slice(0, 200);
    if (/indexable:\s*false/.test(header)) {
      excluded.push(`/tests/${slug}`);
    }
  }
  return excluded;
}

function getNonIndexablePricePaths() {
  const pricesPath = path.join(__dirname, "src", "app", "data", "prices.js");
  const content = fs.readFileSync(pricesPath, "utf8");
  const slugs = [...content.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  return slugs.map((slug) => `/prices/${slug}`);
}

function getNonIndexableProgrammaticLocationPaths() {
  const locPath = path.join(__dirname, "src", "app", "data", "locations.js");
  const content = fs.readFileSync(locPath, "utf8");
  const slugs = [...content.matchAll(/"?slug"?:\s*"([^"]+-in-chandigarh)"/g)].map((m) => m[1]);
  return slugs.map((slug) => `/locations/${slug}`);
}

function getUnconfirmedLegalPaths() {
  const cfgPath = path.join(__dirname, "src", "app", "siteConfig.js");
  const content = fs.readFileSync(cfgPath, "utf8");
  if (/legalPagesConfirmed:\s*true/.test(content)) {
    return [];
  }
  return ["/terms", "/refund-cancellation"];
}

module.exports = {
  siteUrl: "https://www.shyambudgetfriendlylabs.com",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,
  exclude: [
    "/apple-icon.png",
    "/manifest.json",
    ...getNonIndexableTestPaths(),
    ...getNonIndexablePricePaths(),
    ...getNonIndexableProgrammaticLocationPaths(),
    ...getUnconfirmedLegalPaths(),
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
};
