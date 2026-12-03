# 个人小站

基于 Astro 的个人主页，包含文章、音乐和追番。纯静态，没有后端。

## 技术栈

- Astro 7 + TypeScript
- React 19（只用于音乐播放器这类需要交互的模块）
- Tailwind CSS 4
- Markdown 内容集合

## 开发

```bash
npm install
npm run dev      # 本地开发，默认 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 预览构建结果
```

## 改内容

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名、导航、社交链接 | `src/site.config.ts` |
| 文章 | `src/content/blog/*.md` |
| 歌单 | `src/data/playlist.ts` + `public/music/` |
| 歌词 | `public/music/lyrics/*.lrc`（标准 LRC 格式） |
| 追番列表 | `src/pages/hobbies.astro` 里的 `anime` 数组 |
| 首页文案、头像、头图 | `src/pages/index.astro`、`src/components/Hero.astro` |
| 关于页 | `src/pages/about.astro` |

图片放在 `public/` 下，用 `/文件名` 引用。

## 目录

```
src/
├─ components/      导航、页脚、首屏、音乐播放器
├─ content/blog/    Markdown 文章
├─ data/            歌单等数据
├─ layouts/         页面骨架
├─ pages/           路由
├─ scripts/         滚动、导航、头图取色等交互
└─ styles/          全局样式与主题变量
```

## 部署

构建产物是纯静态文件，可以直接放到 GitHub Pages / Vercel / 任意静态托管。
部署地址确定后，记得在 `astro.config.mjs` 里补上 `site` 字段。
