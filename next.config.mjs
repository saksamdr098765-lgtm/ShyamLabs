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

      // 3. Consolidate duplicate /services/ pages into canonical /tests/ pages
      { source: '/services/thyroid-test-panchkula', destination: '/tests/thyroid-profile-test', permanent: true },
      { source: '/services/vitamin-d-test-panchkula', destination: '/tests/vitamin-d-test', permanent: true },
      { source: '/services/lipid-profile-test-panchkula', destination: '/tests/lipid-profile', permanent: true },
      { source: '/services/liver-function-test-panchkula', destination: '/tests/liver-function-test', permanent: true },
      { source: '/services/kidney-function-test-panchkula', destination: '/tests/kidney-function-test', permanent: true },
      { source: '/services/vitamin-b12-test-panchkula', destination: '/tests/vitamin-b12-test', permanent: true },
      { source: '/services/malaria-test-panchkula', destination: '/tests/mp-antigen-test', permanent: true },
      { source: '/services/urine-routine-examination', destination: '/tests/urine-examination', permanent: true },

      // 4. Consolidate duplicate single-test packages into canonical /tests/ pages & service
      { source: '/package-detail-page/fasting-blood-sugar', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/package-detail-page/random-blood-sugar', destination: '/tests/blood-sugar-test', permanent: true },
      { source: '/package-detail-page/lipid-profile-test', destination: '/tests/lipid-profile', permanent: true },
      { source: '/package-detail-page/vitamin-d3-vitamin-b12-screening', destination: '/package-detail-page/vitamin-d-b12-combo', permanent: true },
      { source: '/package-detail-page/home-sample-collection', destination: '/services/home-sample-collection', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/sitemap-0.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/:path*.(webp|png|jpg|jpeg|avif|svg|ico|woff2)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
