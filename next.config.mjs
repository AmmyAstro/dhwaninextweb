/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ['json.astrologyapi.com'],
  },
  experimental: {
   turbo: {},
  },
};

export default nextConfig;
