import type { NextConfig } from "next";

// Old WordPress pages now live as sections of the single page.
const legacy: Record<string, string> = {
  maitreya: "maitreya",
  "meet-me": "maitreya",
  retreats: "retreats",
  "one-day-retreat": "retreats",
  "private-retreat": "retreats",
  "retreats-with-maitreya": "retreats",
  meditation: "meditation",
  intuition: "meditation",
  detachment: "meditation",
  "self-love": "meditation",
  activation: "meditation",
  "one-to-one-sessions": "sessions",
  "invite-maitreya": "sessions",
  training: "sessions",
  contact: "contact",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Images are pre-sized WebP (scripts/optimize-images.mjs), so serve them as-is
  // instead of using the Vercel Image Optimization quota.
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      ...Object.entries(legacy).map(([from, to]) => ({
        source: `/${from}`,
        destination: `/#${to}`,
        permanent: true,
      })),
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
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
