module.exports = {
  siteUrl: "https://www.shyambudgetfriendlylabs.com",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,
  exclude: [
    "/apple-icon.png",
    "/manifest.json",
    "/prices/*",
    "/locations/*-in-chandigarh",
    "/services/thyroid-test-panchkula",
    "/services/vitamin-d-test-panchkula",
    "/services/lipid-profile-test-panchkula",
    "/services/liver-function-test-panchkula",
    "/services/kidney-function-test-panchkula",
    "/services/vitamin-b12-test-panchkula",
    "/services/malaria-test-panchkula",
    "/services/urine-routine-examination",
    "/package-detail-page/fasting-blood-sugar",
    "/package-detail-page/random-blood-sugar",
    "/package-detail-page/lipid-profile-test",
    "/package-detail-page/home-sample-collection",
    "/package-detail-page/vitamin-d3-vitamin-b12-screening",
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
