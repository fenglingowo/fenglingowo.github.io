// 站点级常量：站名、简介、导航统一在此维护，改一处即可全站生效
export const siteConfig = {
  // 占位站名，确定正式中文名后替换此处
  name: "个人网站",
  // 站点简介，同时用于浏览器标签与搜索引擎描述
  description: "个人主页、博客与爱好展示",
  // 顶部导航，数组顺序即展示顺序
  nav: [
    { href: "/", label: "首页" },
    { href: "/blog", label: "博客" },
    { href: "/hobbies", label: "爱好" },
  ],
} as const;
