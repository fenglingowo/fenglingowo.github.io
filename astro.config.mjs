import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// 站点配置：暂时不填 site，等确定部署地址后再补
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  // 构建产物为纯静态文件
  output: 'static',
  // 关掉开发工具条，避免遮挡页面
  devToolbar: { enabled: false },
});
