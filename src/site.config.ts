// 站点信息集中配置：改名、换链接只改这里
export const site = {
  name: "祈星",
  title: "祈星的小站",
  description: "个人主页、文章，还有音乐与喜欢的动漫。",
  // 页脚与关于页共用
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "Bilibili", href: "https://www.bilibili.com/" },
    { label: "网易云音乐", href: "https://music.163.com/" },
    { label: "邮箱", href: "mailto:hello@example.com" },
  ],
  nav: [
    { label: "首页", href: "/" },
    { label: "文章", href: "/blog" },
    { label: "爱好", href: "/hobbies" },
    { label: "关于", href: "/about" },
  ],
} as const;
