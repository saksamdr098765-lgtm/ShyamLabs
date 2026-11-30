/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // 1. Broken package links fix (routes /packages/<slug> to /package-detail-page/<slug>)
      // Restrict slug to exclude file extensions so static assets in public/packages/* (e.g. .webp, .png, .jpg) are served directly
      {
        source: '/packages/:slug([a-zA-Z0-9_-]+)',
        destination: '/package-detail-page/:slug',
        permanent: true,
      },

      // 2. Health assessment spelling alias
      {
        source: '/health-assessment',
        destination: '/health-assesment',
        permanent: true,
      },

      // 3. Consolidate thin /prices/ pages into canonical /tests/ pages
      { source: '/prices/blood-test-price-panchkula', destination: '/tests', permanent: true },
      { source: '/prices/cbc-test-price-chandigarh', destination: '/tests/cbc-test', permanent: true },
      { source: '/prices/thyroid-test-price-chandigarh', destination: '/tests/thyroid-profile-test', permanent: true },
      { source: '/prices/lipid-profile-test-price-chandigarh', destination: '/tests/lipid-profile', permanent: true },
      { source: '/prices/liver-function-test-price-chandigarh', destination: '/tests/liver-function-test', permanent: true },
      { source: '/prices/vitamin-d-test-price-chandigarh', destination: '/tests/vitamin-d-test', permanent: true },
      { source: '/prices/dengue-test-price-chandigarh', destination: '/tests/dengue-test', permanent: true },
      { source: '/prices/typhoid-test-price-chandigarh', destination: '/tests/widal-test', permanent: true },
      { source: '/prices/hba1c-test-price-chandigarh', destination: '/tests/hba1c-test', permanent: true },
      { source: '/prices/vitamin-b12-test-price-chandigarh', destination: '/tests/vitamin-b12-test', permanent: true },
      { source: '/prices/kidney-function-test-price-chandigarh', destination: '/tests/kidney-function-test', permanent: true },
      { source: '/prices/malaria-test-price-chandigarh', destination: '/tests/mp-antigen-test', permanent: true },
      { source: '/prices/blood-sugar-test-price-chandigarh', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/prices/urine-test-price-chandigarh', destination: '/tests/urine-examination', permanent: true },

      // 4. Consolidate programmatic doorway /locations/* pages into canonical /tests/ pages
      { source: '/locations/cbc-test-in-chandigarh', destination: '/tests/cbc-test', permanent: true },
      { source: '/locations/thyroid-test-in-chandigarh', destination: '/tests/thyroid-profile-test', permanent: true },
      { source: '/locations/lipid-profile-test-in-chandigarh', destination: '/tests/lipid-profile', permanent: true },
      { source: '/locations/liver-function-test-in-chandigarh', destination: '/tests/liver-function-test', permanent: true },
      { source: '/locations/vitamin-d-test-in-chandigarh', destination: '/tests/vitamin-d-test', permanent: true },
      { source: '/locations/dengue-test-in-chandigarh', destination: '/tests/dengue-test', permanent: true },
      { source: '/locations/typhoid-test-in-chandigarh', destination: '/tests/widal-test', permanent: true },
      { source: '/locations/hba1c-test-in-chandigarh', destination: '/tests/hba1c-test', permanent: true },
      { source: '/locations/vitamin-b12-test-in-chandigarh', destination: '/tests/vitamin-b12-test', permanent: true },
      { source: '/locations/kidney-function-test-in-chandigarh', destination: '/tests/kidney-function-test', permanent: true },
      { source: '/locations/malaria-test-in-chandigarh', destination: '/tests/mp-antigen-test', permanent: true },
      { source: '/locations/blood-sugar-test-in-chandigarh', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/locations/urine-test-in-chandigarh', destination: '/tests/urine-examination', permanent: true },

      // 5. Zero-impression unconfirmed location -> Panchkula hub
      { source: '/locations/new-chandigarh-mullanpur', destination: '/locations/panchkula', permanent: true },

      // 6. Consolidate duplicate /services/ pages into canonical /tests/ pages
      { source: '/services/thyroid-test-panchkula', destination: '/tests/thyroid-profile-test', permanent: true },
      { source: '/services/vitamin-d-test-panchkula', destination: '/tests/vitamin-d-test', permanent: true },
      { source: '/services/lipid-profile-test-panchkula', destination: '/tests/lipid-profile', permanent: true },
      { source: '/services/liver-function-test-panchkula', destination: '/tests/liver-function-test', permanent: true },
      { source: '/services/kidney-function-test-panchkula', destination: '/tests/kidney-function-test', permanent: true },
      { source: '/services/vitamin-b12-test-panchkula', destination: '/tests/vitamin-b12-test', permanent: true },
      { source: '/services/malaria-test-panchkula', destination: '/tests/mp-antigen-test', permanent: true },
      { source: '/services/urine-routine-examination', destination: '/tests/urine-examination', permanent: true },

      // 7. Consolidate duplicate single-test packages into canonical /tests/ pages & service
      { source: '/package-detail-page/fasting-blood-sugar', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/package-detail-page/random-blood-sugar', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/package-detail-page/lipid-profile-test', destination: '/tests/lipid-profile', permanent: true },
      { source: '/package-detail-page/vitamin-d3-vitamin-b12-screening', destination: '/package-detail-page/vitamin-d-b12-combo', permanent: true },
      { source: '/package-detail-page/home-sample-collection', destination: '/services/home-sample-collection', permanent: true },
    ];
  },
};

export default nextConfig;
