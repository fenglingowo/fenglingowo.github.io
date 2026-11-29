// 站点级常量：站名、简介、导航统一在此维护，改一处即可全站生效
export const siteConfig = {
  // 站点中文名
  name: "风铃轻响",
  // 首页手写签名（英文）
  signature: "fenglingx",
  // 一句站点主张，用于首页与页脚
  tagline: "把日常写成文字，把热爱留在这里。",
  // 站点简介，用于 metadata
  description: "个人主页、博客与爱好展示",
  // 顶部导航，数组顺序即展示顺序
  nav: [
    { href: "/", label: "首页" },
    { href: "/blog", label: "博客" },
    { href: "/hobbies", label: "爱好" },
  ],
} as const;
