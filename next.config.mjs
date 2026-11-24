/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // 1. Broken package links fix (routes /packages/<slug> to /package-detail-page/<slug>)
      {
        source: '/packages/:slug',
        destination: '/package-detail-page/:slug',
        permanent: true,
      },

      // 2. Health assessment spelling alias
      {
        source: '/health-assessment',
        destination: '/health-assesment',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
