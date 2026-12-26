import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Lift pages moved from /lifts/... to top-level URLs to match the sitemap.
  redirects() {
    return [
      { source: "/lifts/residential", destination: "/residential-lifts", permanent: true },
      { source: "/lifts/residential/villa-lifts", destination: "/villa-lifts", permanent: true },
      { source: "/lifts/residential/apartment-lifts", destination: "/apartment-lifts", permanent: true },
      { source: "/lifts/home-lifts", destination: "/home-lifts", permanent: true },
      { source: "/lifts/villa-lifts", destination: "/villa-lifts", permanent: true },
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
