# 个人网站

个人主页 + 简单博客 + 爱好展示，中文站点。

当前阶段为**工程骨架**：只包含页面结构、路由与占位内容，尚未做视觉设计。

## 技术栈

- Next.js 16（App Router）
- React 19
- TypeScript
- Tailwind CSS 4（已配置，本阶段未使用具体样式）
- ESLint

## 环境要求

- Node.js 20.9 及以上（本地已验证 Node 24）

## 本地运行

```bash
npm install
npm run dev
```

打开 <http://localhost:3000> 查看。

## 构建与本地预览

```bash
npm run build
npm run start
```

## 代码检查

```bash
npm run lint
```

## 目录结构

```
src/
├─ app/
│  ├─ layout.tsx          # 根布局：语言、metadata、页头页脚
│  ├─ page.tsx            # 首页（个人主页占位）
│  ├─ globals.css         # 全局样式入口，目前只有 Tailwind 引入
│  ├─ not-found.tsx       # 全站 404
│  ├─ blog/
│  │  ├─ page.tsx         # 博客列表占位
│  │  └─ [slug]/page.tsx  # 博客详情占位
│  └─ hobbies/page.tsx    # 爱好展示占位
├─ components/
│  ├─ site-header.tsx     # 页头与主导航
│  └─ site-footer.tsx     # 页脚
└─ lib/
   └─ site.ts             # 站点常量（站名、简介、导航）
```

## 站点配置

站名、简介和导航集中在 `src/lib/site.ts`。当前站名 `个人网站` 为占位，确定正式名称后改这一处即可。

## 路由

| 路径 | 说明 |
| --- | --- |
| `/` | 首页 |
| `/blog` | 博客列表 |
| `/blog/[slug]` | 博客详情 |
| `/hobbies` | 爱好展示 |

## 部署（尚未确定，本阶段未配置）

云服务器已就绪但还没有域名，后续两种方式二选一：

1. **静态导出**：`next.config.ts` 中加入 `output: 'export'`，构建产物为 `out/`，由 Nginx 直接托管，服务器无需 Node 常驻。
2. **Node 常驻**：服务器上执行 `npm run build` 后用 `npm run start`（配合 pm2 或 systemd 守护）。

无域名时可直接用服务器 IP 访问。

## 后续计划

- 视觉设计（将参考给定示例）
- 博客内容层（Markdown 文章）
- 爱好页内容
- 部署到云服务器、绑定域名
