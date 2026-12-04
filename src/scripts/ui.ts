// 全站交互脚本：滚动入场、导航状态、头图自动配色、首屏视差、迷你播放条

import { tracks } from "../data/playlist";

const root = document.documentElement;

/** 元素进入视口时上浮淡入 */
function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  items.forEach((el) => observer.observe(el));
}

/** 只绑定一次 window 级别的滚动监听 */
function onScrollOnce(handler: () => void): void {
  if (window.__scrollHandlers?.has(handler)) return;
  window.__scrollHandlers ??= new Set();
  window.__scrollHandlers.add(handler);
  window.addEventListener("scroll", handler, { passive: true });
  window.addEventListener("resize", handler, { passive: true });
  handler();
}

/** 导航栏在滚动后变成磨砂条 */
function initNav(): void {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  if (!nav) return;

  onScrollOnce(() => {
    nav.classList.toggle("is-scrolled", window.scrollY > 32);
  });
}

/**
 * 采样头图亮度，自动决定首屏文字用深色还是浅色。
 * 以后换封面图也能自动适配，不需要手改样式。
 */
async function initHeroInk(): Promise<void> {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  const img = hero?.querySelector<HTMLImageElement>("[data-hero-media]");

  if (!hero || !img) {
    root.removeAttribute("data-hero-ink");
    return;
  }

  try {
    await img.decode();
  } catch {
    // 图片加载失败时保持默认深色文字
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 48;
  canvas.height = 27;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

  let sum = 0;
  let count = 0;
  for (let i = 0; i < data.length; i += 4) {
    // 人眼感知的亮度公式
    const luminance =
      (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    sum += luminance;
    count += 1;
  }

  const average = count ? sum / count : 0.7;
  root.dataset.heroInk = average > 0.6 ? "dark" : "light";
}

/** 首屏随滚动轻微上移淡出，形成进入内容区的转场 */
function initHeroScroll(): void {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;

  onScrollOnce(() => {
    const height = window.innerHeight || 1;
    const progress = Math.min(window.scrollY / height, 1);
    hero.style.setProperty("--hero-progress", progress.toFixed(3));
  });
}

/** 文章列表的标签筛选 */
function initTagFilter(): void {
  const bar = document.querySelector<HTMLElement>("[data-tag-filter]");
  const list = document.querySelector<HTMLElement>("[data-post-list]");
  if (!bar || !list) return;

  const buttons = bar.querySelectorAll<HTMLButtonElement>("button[data-tag]");
  const items = list.querySelectorAll<HTMLElement>("[data-tags]");
  const empty = document.querySelector<HTMLElement>("[data-empty]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const tag = button.dataset.tag ?? "all";
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));

      let visible = 0;
      items.forEach((item) => {
        const tags = (item.dataset.tags ?? "").split(",");
        const show = tag === "all" || tags.includes(tag);
        item.hidden = !show;
        if (show) visible += 1;
      });

      if (empty) empty.hidden = visible > 0;
    });
  });
}

/** 根据全局音频的当前地址找到对应曲目 */
function findTrack(audio: HTMLAudioElement) {
  if (!audio.src) return null;
  const currentPath = new URL(audio.src).pathname;
  return (
    tracks.find(
      (item) =>
        item.src &&
        new URL(item.src, window.location.href).pathname === currentPath,
    ) ?? null
  );
}

/**
 * 迷你播放条：音频元素被 transition:persist 保留，切页后监听不重复绑定；
 * 每次页面加载只替换同步函数，让控制条对应新页面的 DOM。
 */
function initMiniPlayer(): void {
  const audio = document.querySelector<HTMLAudioElement>("[data-global-audio]");
  const mini = document.querySelector<HTMLElement>("[data-mini-player]");
  if (!audio || !mini) return;

  const toggle = mini.querySelector<HTMLButtonElement>("[data-mini-toggle]");
  const title = mini.querySelector<HTMLElement>("[data-mini-title]");
  const artist = mini.querySelector<HTMLElement>("[data-mini-artist]");
  // 「爱好」页有完整播放器，不需要迷你条
  const hasFullPlayer = Boolean(document.querySelector("[data-full-player]"));

  const sync = () => {
    const track = findTrack(audio);
    mini.hidden = !track || hasFullPlayer;
    if (!track) return;

    if (title) title.textContent = track.title;
    if (artist) artist.textContent = track.artist;
    toggle?.classList.toggle("is-playing", !audio.paused);
    toggle?.setAttribute("aria-label", audio.paused ? "播放" : "暂停");
  };

  if (!audio.dataset.miniBound) {
    audio.dataset.miniBound = "true";
    const notify = () => window.__syncMiniPlayer?.();
    audio.addEventListener("play", notify);
    audio.addEventListener("pause", notify);
    audio.addEventListener("loadedmetadata", notify);
  }

  window.__syncMiniPlayer = sync;

  toggle?.addEventListener("click", () => {
    if (audio.paused) {
      void audio.play().catch(() => {
        // 自动播放被浏览器拦截时保持静默
      });
    } else {
      audio.pause();
    }
  });

  sync();
}

function boot(): void {
  initReveal();
  initNav();
  initHeroScroll();
  initTagFilter();
  initMiniPlayer();
  void initHeroInk();
}

// ClientRouter 每次切换页面后都会触发，首次加载也会触发
document.addEventListener("astro:page-load", boot);
