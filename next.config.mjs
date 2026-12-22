/** @type {import('next').NextConfig} */
const nextConfig = {
  // Dynamic Next.js runtime required for server-only /api/leads. Static export cannot protect ERP credentials.
  reactStrictMode: true,
  images: {
    unoptimized: true,
    formats: ["image/webp"],
  },
};

export default nextConfig;
