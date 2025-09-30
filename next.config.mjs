/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ['json.astrologyapi.com'],
  },
  experimental: {
    turbo: false, // disable Turbopack
  },
};

export default nextConfig;
