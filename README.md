# 个人小站

一个纯静态的个人主页：首页 + 关于 + 博客 + 爱好（音乐播放器 / 追番）。
中文内容，浅色暖调（粉 / 白 / 红 / 黄），没有后端、没有数据库、没有评论和统计。

---

## 一、技术栈

| 用途 | 选型 | 版本 |
| --- | --- | --- |
| 框架 | Astro（静态输出） | 7.4.x |
| 语言 | TypeScript | 5.9.x |
| 交互模块 | React（只在需要交互的地方挂载） | 19.3.x |
| 样式 | Tailwind CSS 4（通过 `@tailwindcss/vite`） | 4.3.x |
| 字体 | 霞鹜文楷（`lxgw-wenkai-webfont`，本地打包） | 1.7.0 |
| 内容 | Markdown 内容集合 + 本地音频 | — |

> React 只用于音乐模块（`src/components/music/MusicHub.tsx`），其余页面是 Astro 组件 + 少量原生脚本，默认不加载框架运行时。

## 二、环境要求

- **Node.js ≥ 22.23.4**（Astro 7 的硬性要求；本项目在 Node 24.21.0 上开发）
- **npm ≥ 9.6.5**（随 Node 一起装）
- Git（可选，但建议）
- 系统：Windows / macOS / Linux 均可

检查版本：

```bash
node -v
npm -v
```

> 如果 Node 版本过低，`npm install` 会报 engine 不匹配或 Astro 启动失败，先用 nvm / fnm / 官网安装包装一个新版本。

---

## 三、在新设备上继续开发

### 情况 A：代码已经推到 GitHub（推荐）

```bash
git clone <仓库地址> personal-site
cd personal-site
npm install
npm run dev
```

### 情况 B：还没有远程仓库，直接从旧电脑拷

目前本地仓库**还没有配置 remote**，所以新设备要么先在本机推到 GitHub，要么直接拷目录。

拷贝时**必须排除**下面这些（都可以重新生成，且体积很大）：

```
node_modules/
dist/
.astro/
preview/
```

Windows 下可以用：

```powershell
robocopy "D:\旧路径\个人网站" "E:\新路径\个人网站" /E /XD node_modules dist .astro preview .git
```

> 想保留提交历史就连 `.git` 一起拷（去掉上面命令里的 `.git`）；不想要历史就按原样排除。

### 安装依赖

```bash
npm install
# 想严格按 package-lock.json 安装（推荐，版本完全一致）
npm ci
```

国内网络慢的话，先切镜像源（本项目开发时用的就是 npmmirror）：

```bash
npm config set registry https://registry.npmmirror.com
```

### 启动

```bash
npm run dev
```

默认地址 **http://localhost:4321**，改端口用 `npm run dev -- --port 4000`。

### 新设备验证清单

装好后按顺序点一遍，确认环境没问题：

- [ ] 首页头图正常显示，标题文字是深色（说明头图取色脚本跑通了）
- [ ] 导航「文章」能进列表，点一篇能进详情
- [ ] 「爱好」页点播放键能播放，歌单封面能展开、点曲目会切到对应歌单
- [ ] 音量滑块和静音键正常，刷新后音量保持
- [ ] 播放后切到其他页面，音乐不中断，右下角出现迷你控制条
- [ ] 「关于」页图片和文字都正常
- [ ] `npm run build` 成功，生成 7 个页面

---

## 四、常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地开发，热更新，端口 4321 |
| `npm run build` | 构建到 `dist/`（纯静态文件） |
| `npm run preview` | 本地预览构建产物 |
| `npm run check` | Astro 类型检查（需要先装 `@astrojs/check`） |

---

## 五、目录结构

```
.
├─ public/                     # 静态资源，原样拷贝到站点根目录
│  ├─ *.png                   # 头图、人物图（目前未压缩，见「已知问题」）
│  ├─ favicon.svg
│  └─ music/
│     └─ *.mp3 / *.m4a        # 歌曲音频（按需加载）
├─ src/
│  ├─ components/
│  │  ├─ Nav.astro            # 顶部导航（滚动后变磨砂条）
│  │  ├─ Footer.astro
│  │  ├─ Hero.astro           # 首屏：头图、大标题、签名、入场动画
│  │  └─ music/
│  │     ├─ MusicHub.tsx      # 音乐模块状态与布局
│  │     ├─ CompactPlayer.tsx # 小播放器（切歌 / 进度 / 音量）
│  │     ├─ PlaylistList.tsx  # 可展开歌单
│  │     ├─ FavoritesCard.tsx # 喜欢的曲风 / 音乐人
│  │     └─ music.css
│  ├─ content/
│  │  └─ blog/*.md            # 文章，文件名就是 URL
│  ├─ content.config.ts       # 文章字段定义（frontmatter schema）
│  ├─ data/playlist.ts        # 曲目、歌单、喜好数据
│  ├─ layouts/BaseLayout.astro# HTML 骨架、ClientRouter、全局音频、迷你播放条
│  ├─ pages/
│  │  ├─ index.astro          # 首页
│  │  ├─ about.astro          # 关于
│  │  ├─ hobbies.astro        # 爱好（音乐 + 追番）
│  │  └─ blog/
│  │     ├─ index.astro       # 文章列表 + 标签筛选
│  │     └─ [slug].astro      # 文章详情 + 上下篇
│  ├─ scripts/ui.ts           # 滚动入场、导航状态、头图取色、标签筛选、迷你播放条
│  ├─ styles/global.css       # 主题变量、正文排版、通用类
│  ├─ site.config.ts          # 站点名 / 导航 / 社交链接
│  └─ utils/date.ts
├─ astro.config.mjs
├─ package.json
└─ tsconfig.json
```

---

## 六、内容维护

### 1. 站点信息（名字、导航、社交链接）

改 `src/site.config.ts`：

```ts
export const site = {
  name: "祈星",                  // 站点名，导航、页脚、首页都用它
  title: "祈星的小站",            // <title>
  description: "...",            // meta description
  socials: [...],                // 页脚与「关于」页的联系方式
  nav: [...],                    // 顶部导航
};
```

### 2. 新增一篇文章

在 `src/content/blog/` 下新建 `.md` 文件，文件名就是 URL（建议英文或拼音，例如 `my-first-post.md` → `/blog/my-first-post`）：

```md
---
title: 文章标题
description: 一句话摘要，会显示在列表和详情页顶部
date: 2026-12-01
tags: [随笔, 前端]
draft: false
---

正文用 Markdown 写。
```

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 标题 |
| `description` | 是 | 摘要 |
| `date` | 是 | 支持 `2026-12-01` 或完整时间 |
| `tags` | 否 | 字符串数组，列表页会自动生成筛选按钮 |
| `draft` | 否 | `true` 时不出现在任何列表里 |

正文排版样式在 `src/styles/global.css` 的 `.prose` 里。

### 3. 新增一首歌

1. 把音频放进 `public/music/`，例如 `public/music/song-02.mp3`
2. 在 `src/data/playlist.ts` 的 `tracks` 数组里加一项：

```ts
{
  id: "song-02",
  title: "歌名",
  artist: "歌手",
  src: "/music/song-02.mp3",     // 留 null 就是占位曲目，点了不会播放
}
```

曲目不再单独配封面，播放器会直接使用当前歌单的 `cover`；换封面只改 `playlists` 里的 `cover`。

3. 把这首歌的 `id` 加进 `playlists` 里对应歌单的 `pick(...)` 参数，例如：

```ts
tracks: pick("xiaoxuesheng", "song-02"),
```

播放器没有歌词功能。点歌单封面展开曲目，点曲目会把播放队列切到该歌单；上一首/下一首只在该歌单内循环，并自动跳过没有音源的占位曲目。

#### 3.1 新增 / 修改歌单

改 `playlists` 数组里的一项：

```ts
{
  id: "loop",
  name: "循环播放",
  description: "最近反复听的那几首。",
  cover: "/member_full4.png",  // 任意 public 下的图片
  tracks: pick("yorushika-music", "mygo-shi-chaoban"),
}
```

同一个曲目可以出现在多个歌单里；歌单的 `id` 不要重复。

#### 3.2 改喜欢的曲风 / 音乐人

改 `src/data/playlist.ts` 底部的 `favorites`：

```ts
export const favorites = {
  genres: ["城市流行", "日系摇滚"],
  artists: ["米津玄师", "宇多田光"],
};
```

> 播放器只显示两张歌单封面：jpop/anisong 用 `/image_1796401746092.png`，摇滚用 `/snap_full2.png`。换封面改 `playlists` 里的 `cover` 即可；曲风和音乐人直接改上面的 `favorites`。

#### 3.3 改默认音量

改 `src/data/playlist.ts` 顶部的 `defaultVolume`（范围 0–1）：

```ts
export const defaultVolume = 0.12;
```

播放器右下角有喇叭键（静音/恢复）和音量滑块。用户拖动后的音量存在浏览器 `localStorage` 的 `music-volume` 里，所以改 `defaultVolume` 只影响第一次访问（或清过站点数据）的访客。

### 4. 新增一部追番

打开 `src/pages/hobbies.astro`，改顶部的 `anime` 数组：

```ts
{ title: "番名", year: "2026", status: "在看", rating: 9.2, cover: "/xxx.png", note: "一句话短评" }
```

`status` 目前支持 `在看 / 已看完 / 搁置 / 想看`（不同状态颜色不同，在页面 `<style>` 里）。
`rating` 填 `0` 就不显示评分角标。

### 5. 换头图 / 换人物图

- 头图：`src/components/Hero.astro` 里的 `<img src="/snap_full2.png">`，替换文件或改路径即可。
- 首页简介、关于页、追番封面：直接改对应页面里的图片路径。
- 图片统一放在 `public/` 下，页面里用 `/文件名` 引用。

**头图文字颜色是自动的**：`src/scripts/ui.ts` 会采样图片平均亮度，亮于 0.6 用深色字，否则用浅色字（对应 CSS 里的 `html[data-hero-ink]`）。想手动固定，删掉 `initHeroInk` 调用即可。

### 6. 改主题色 / 圆角 / 阴影

全部集中在 `src/styles/global.css` 顶部的 `@theme` 块：

```css
--color-paper: #fff9f4;   /* 页面底色 */
--color-ink: #2b1d22;     /* 主文字 */
--color-rose: #e35d6a;    /* 强调色 */
--color-amber: #f4b544;   /* 次强调色 */
--radius-card: 22px;
```

Tailwind 4 会根据这些变量生成 `bg-paper`、`text-ink` 这类工具类。

---

## 七、交互与动效说明（改之前先看）

- **页面转场**：`BaseLayout.astro` 里用了 Astro 的 `ClientRouter`，路由切换是淡入淡出；所有页面初始化逻辑都挂在 `astro:page-load` 事件上（`src/scripts/ui.ts`）。
- **音乐模块**：`MusicHub.tsx` 管理小播放器（含音量/静音）、可展开歌单和喜好区；点歌单封面展开曲目，点曲目会把播放队列切到该歌单。
- **音乐持续播放**：`BaseLayout.astro` 里的 `<audio data-global-audio transition:persist>` 是全站唯一的音频元素，`transition:persist` 让 ClientRouter 切页时保留它；`MusicHub.tsx` 负责模块状态与界面，离开页面不会暂停。非「爱好」页右下角会出现迷你控制条（`ui.ts` 的 `initMiniPlayer`）。
- **首屏入场**：`Hero.astro` 里用纯 CSS 关键帧依次淡入（kicker → 标题 → 文案 → 按钮 → 签名）。
- **滚动入场**：给元素加 `data-reveal` 即可，`ui.ts` 用 IntersectionObserver 加 `.is-visible`。
- **滚动视差**：首屏随滚动上移淡出，靠 `--hero-progress` 变量，在 `ui.ts` 的 `initHeroScroll` 里算。
- **暗色模式**：目前没做（只有浅色主题）。

---

## 八、构建与部署

```bash
npm run build   # 产物在 dist/，纯静态
```

### 线上地址

- 站点：<https://fenglingowo.github.io/>
- 仓库：<https://github.com/fenglingowo/fenglingowo.github.io>
- 部署：GitHub Actions（`.github/workflows/deploy.yml`），push 到 `main` 自动构建并发布

### GitHub Pages（已配置）

这是用户主页仓库（仓库名 `<用户名>.github.io`），`astro.config.mjs` 里只填了 `site`，不需要 `base`，所以页面里的 `/xxx.png` 绝对路径都能直接用。

首次或重建仓库时：

1. 仓库 Settings → Pages → Source 选 **GitHub Actions**（也可以用 `gh api` 开启）；
2. push 到 `main`，等 Actions 里的 `Deploy to GitHub Pages` 跑完；
3. 访问 <https://fenglingowo.github.io/>。

`public/.nojekyll` 已随构建一起发布，避免 Pages 走 Jekyll 处理。

> 如果以后改成普通项目仓库（仓库名不是 `<用户名>.github.io`），需要给 `astro.config.mjs` 加 `base: '/<仓库名>'`，并把 `public/` 下所有 `/xxx.png`、`/music/...` 引用改成带 `base` 的路径（或用 `import.meta.env.BASE_URL` 拼）。

### Vercel / Cloudflare Pages

- 构建命令：`npm run build`
- 输出目录：`dist`
- 不需要额外环境变量

---

## 九、已知问题与待办

### 待办

- [ ] 站点名「祈星」、简介、社交链接都是占位，等你替换
- [ ] 三篇文章是示例内容
- [x] 10 首歌已接入音源，按 jpop/anisong 和摇滚分成两个歌单
- [ ] 歌单封面仍复用站点插画，可换成专辑/歌单封面
- [ ] 六部追番是示例数据
- [ ] 图片未压缩（头图 3.9MB，全站约 35MB），移动端首屏偏慢
- [x] 播放器已支持全站持续播放，切页不中断（非爱好页显示迷你控制条）
- [x] GitHub 仓库已推送，GitHub Pages 自动部署

### 已明确不做

评论、访问统计、友链、留言板、时光轴、归档页。

### 常见问题

**Q：`npm run dev` 报 `EBUSY` / `ENOENT ... index.astro`？**
编辑器保存时会生成临时目录，Vite 监听器偶尔会扫到。刷新页面或重启 `npm run dev` 即可，不影响构建。

**Q：播放器点了没声音？**
先确认 `public/music/` 里文件名和 `playlist.ts` 的 `src` 完全一致（大小写敏感）。浏览器还要求用户点击后才能播放，直接刷新页面不会自动响。

**Q：字体加载很慢？**
霞鹜文楷按 unicode-range 切成很多 woff2，首次访问会逐步加载，属正常现象。要更快可以自己子集化字体（`subset-font`）。

**Q：`npm install` 有 `sharp` 的 install-scripts 警告？**
sharp 的可选二进制依赖，目前没用到 Astro 图片优化，可以忽略；以后要用图片优化再执行 `npm install-scripts approve sharp`。

**Q：git 提交时一堆 `LF will be replaced by CRLF` 警告？**
Windows 换行符提示，无害。想去掉可以设 `git config core.autocrlf true`。

---

## 十、Git 约定

- 分支：`main`
- 提交信息用中文，按 `类型: 说明` 格式，例如：
  - `feat: 增加文章详情页目录`
  - `fix: 修复移动端导航溢出`
  - `docs: 补充部署说明`
  - `chore: 更新依赖`
- `node_modules/`、`dist/`、`.astro/`、`preview/`、`提示词.txt` 已在 `.gitignore` 里
