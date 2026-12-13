/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  /* NEXT_EXPORT=1 npm run build → `out/` static export
     (npm run build alone keeps the standard server mode) */
  output: process.env.NEXT_EXPORT === '1' ? 'export' : undefined,
};

export default nextConfig;
