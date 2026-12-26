/** @type {import('next').NextConfig} */
const isStaticExport = process.env.NEXT_EXPORT === '1';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig = {
  reactStrictMode: false,
  poweredByHeader: false,
  compress: true,
  /* NEXT_EXPORT=1 npm run build → `out/` static export
     (npm run build alone keeps the standard server mode) */
  output: isStaticExport ? 'export' : undefined,
  async headers() {
    if (isStaticExport) return [];
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
