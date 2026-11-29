# 风铃轻响

个人主页 + 简单博客 + 爱好展示，中文站点。

当前阶段为**工程骨架**：只包含页面结构、路由与占位内容，尚未做视觉设计。

## 技术栈

- Next.js 16（App Router）
- React 19
- TypeScript
- Tailwind CSS 4（已配置，本阶段未使用具体样式）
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

站名、简介和导航集中在 `src/lib/site.ts`。

## 路由

| 路径 | 说明 |
| --- | --- |
| `/` | 首页 |
| `/blog` | 博客列表 |
| `/blog/hello-world` | 博客详情占位（`dynamicParams = false`，其余 slug 返回 404） |
| `/hobbies` | 爱好展示 |

## 部署（静态导出 + Nginx）

已选定静态导出：`npm run build` 生成 `out/`，上传到服务器由 Nginx 托管，服务器无需 Node 常驻。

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

说明：`/blog/hello-world` 对应 `out/blog/hello-world.html`，靠 `$uri.html` 规则命中。目前没有域名，可直接用服务器 IP 访问。

## 后续计划

- 视觉设计（将参考给定示例）
- 博客内容层（Markdown 文章）
- 爱好页内容
- 上传服务器、绑定域名（可选）
