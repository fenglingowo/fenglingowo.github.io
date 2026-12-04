import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// 站点配置：部署到 GitHub Pages 用户主页
export default defineConfig({
  site: 'https://fenglingowo.github.io',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  // 构建产物为纯静态文件
  output: 'static',
  // 关掉开发工具条，避免遮挡页面
  devToolbar: { enabled: false },
});
