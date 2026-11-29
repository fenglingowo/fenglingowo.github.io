import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 部署方式：静态导出，构建产物在 out/ 目录，由 Nginx 直接托管
  output: "export",
  // 说明：Cache Components / Partial Prefetching 依赖 Node 运行时，静态导出下关闭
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
