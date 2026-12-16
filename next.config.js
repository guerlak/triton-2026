/** @type {import('next').NextConfig} */
const nextConfig = {
  // Image optimization
  images: {
    unoptimized: false,
    qualities: [70, 75, 80, 90],
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },

  // Strict React mode for development
  reactStrictMode: true,

  // Compress files
  compress: true,

  // Production source maps
  productionBrowserSourceMaps: false,

  // Optimize barrel file imports (lucide-react, framer-motion)
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

module.exports = nextConfig;
