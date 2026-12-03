/// <reference types="astro/client" />

declare global {
  interface Window {
    // 记录已绑定的滚动监听，避免页面切换后重复添加
    __scrollHandlers?: Set<() => void>;
  }
}

export {};
