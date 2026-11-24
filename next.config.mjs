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
    ];
  },
};

export default nextConfig;
