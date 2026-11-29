import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 模板默认项：组件级缓存与部分预取，后续如需改动在此调整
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
};

export default nextConfig;
