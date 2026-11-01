import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      { source: "/about", destination: "/" },
      { source: "/courses", destination: "/" },
      { source: "/curriculum", destination: "/" },
      { source: "/gallery", destination: "/" },
      { source: "/faq", destination: "/" },
      { source: "/contact", destination: "/" },
    ];
  },
};

export default nextConfig;
