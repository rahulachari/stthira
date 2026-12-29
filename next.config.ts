import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    qualities: [75, 85, 90, 95],
  },
  async redirects() {
    return [
      {
        source: "/developments/rovera",
        destination: "/",
        permanent: true,
      },
      {
        source: "/developments/rovera/projects",
        destination: "/projects",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
