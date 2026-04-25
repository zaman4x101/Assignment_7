/** @type {import('next').NextConfig} */
const nextConfig = {
  // This is the important part - it ignores ESLint errors during build
  eslint: {
    ignoreDuringBuilds: true,
  },
  // This ignores warnings about img tags
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig