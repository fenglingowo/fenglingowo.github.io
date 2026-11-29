# 风铃轻响

个人主页 + 简单博客 + 爱好展示，中文站点。

当前状态：**第一版视觉已完成**，页面结构与样式可看；文章、爱好均为占位内容，图片位使用渐变色块代替。

## 技术栈

- Next.js 16（App Router）
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint
- 静态导出（`output: "export"`），产物为 `out/`

## 环境要求

- Node.js 20.9 及以上（本地已验证 Node 24）

## 本地运行

```bash
npm install
npm run dev
```

打开 <http://localhost:3000> 查看。

## 构建

```bash
npm run build
```

构建完成后，静态文件输出到 `out/` 目录。

## 代码检查

```bash
npm run lint
```

## 视觉与主题

- **首页整页夜间风**：深蓝夜空、巨型标题、手写签名、荧光黄绿单点强调。
- **其余页面日间风（Yaron 参考）**：奶油粉底色、樱粉点缀、带图标的毛玻璃胶囊导航、画框式大圆角卡片、手绘波浪线与贴纸装饰。
- 主题通过 `<html data-theme="night|day">` 切换：首屏内联脚本按路径设置，客户端跳转时由 `ThemeRouteSync` 同步；目录结构不变。
- 设计变量（颜色、描边、圆角、阴影）集中在 `src/app/globals.css` 顶部的 `:root` 与 `[data-theme="night"]`。
- 字体自托管在 `src/fonts/`：得意黑（中文标题）、Outfit（英文与数字）、Caveat（签名），均为开源可商用字体，通过 `next/font/local` 接入。
- 暂无真实图片：头像、夜景背景用 CSS 渐变占位；日间封面（文章卡、详情页、爱好页）统一用方格纸面板 + 胶带贴纸占位。后续替换图片无需改布局。

## 目录结构

```
src/
├─ app/
│  ├─ layout.tsx          # 根布局：字体、metadata、主题初始化、页头页脚
│  ├─ page.tsx            # 首页（夜间 Hero + 最新文章 + 爱好 + 站点信息）
│  ├─ globals.css         # 主题变量与组件样式
│  ├─ icon.svg            # 站点图标
│  ├─ not-found.tsx       # 全站 404
│  ├─ blog/
│  │  ├─ page.tsx         # 博客列表
│  │  └─ [slug]/page.tsx  # 博客详情（目录卡 + 占位正文）
│  └─ hobbies/page.tsx    # 爱好展示
├─ components/
│  ├─ site-header.tsx     # 胶囊导航（客户端，根据路径高亮）
│  ├─ site-footer.tsx     # 页脚
│  ├─ theme-route-sync.tsx# 客户端跳转时同步主题
│  ├─ article-card.tsx    # 文章卡
│  ├─ hobby-card.tsx      # 爱好卡
│  ├─ section-title.tsx   # 区块标题
│  ├─ page-decor.tsx      # 日间页面的贴纸装饰
│  └─ doodle.tsx          # 手绘波浪线
├─ fonts/                 # 自托管字体
└─ lib/
   ├─ site.ts             # 站点常量（站名、签名、导航）
   ├─ posts.ts            # 占位文章数据
   └─ hobbies.ts          # 占位爱好数据
```

## 站点配置

站名、签名、简介和导航集中在 `src/lib/site.ts`。

## 路由

| 路径 | 说明 |
| --- | --- |
| `/` | 首页（夜间） |
| `/blog` | 博客列表 |
| `/blog/[slug]` | 博客详情；当前生成三篇占位文章，其余 slug 返回 404（`dynamicParams = false`） |
| `/hobbies` | 爱好展示 |

## 部署（静态导出 + Nginx）

`npm run build` 生成 `out/`，上传到服务器由 Nginx 托管，服务器无需 Node 常驻。

Nginx 配置示例（路径按实际修改）：

```nginx
server {
    listen 80;
    server_name _;

    root /var/www/windbell;
    index index.html;

    location / {
        # 依次匹配原文件、同名 .html、目录下 index.html
        try_files $uri $uri.html $uri/ =404;
    }

    error_page 404 /404.html;
    location = /404.html {
        internal;
    }
}
```

说明：`/blog/build-my-site` 对应 `out/blog/build-my-site.html`，靠 `$uri.html` 规则命中。目前没有域名，可直接用服务器 IP 访问。

## Windows 构建的补充处理

Next.js 16.4.6 在 Windows 上做静态导出时，会把预取的 RSC 文件写成嵌套目录（如 `out/blog/__next.blog/__PAGE__.txt`），而浏览器请求的是 `out/blog/__next.blog.__PAGE__.txt`，导致预取请求 404。

`scripts/flatten-rsc.mjs` 会在 `next build` 之后把这些目录整理成正确的文件名，并已挂到 `npm run build` 里。上游 issue：<https://github.com/vercel/next.js/issues/85374>；若之后升级的 Next.js 已修复，脚本会找不到目录并直接空跑。

## 后续计划

- 替换占位图片：头像、文章封面、夜间背景图
- 博客内容层（Markdown 文章、列表分页、真实目录）
- 爱好页真实内容
- 上传服务器、绑定域名（可选）
