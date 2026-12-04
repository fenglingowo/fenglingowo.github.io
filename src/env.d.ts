/// <reference types="astro/client" />

declare global {
  interface Window {
    // 记录已绑定的滚动监听，避免页面切换后重复添加
    __scrollHandlers?: Set<() => void>;
    // 当前页面的迷你播放条同步函数，音频事件只绑定一次
    __syncMiniPlayer?: () => void;
  }
}

export {};
