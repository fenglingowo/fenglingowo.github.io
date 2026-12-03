// 占位文章数据：仅用于视觉阶段演示卡片与详情页，接入 Markdown 内容层后整体替换
// ③ 首页文章卡封面：三张暂时共用 public/member_full-2.png，改用图片只需替换该文件或改下面的 cover
export type PlaceholderPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  cover: string;
};

export const placeholderPosts: PlaceholderPost[] = [
  {
    slug: "build-my-site",
    title: "从零搭一个自己的网站",
    excerpt: "记录这次从工程骨架到视觉设计的完整过程，以及中途踩过的坑。",
    date: "2026-11-20",
    category: "随笔",
    readTime: "6 分钟",
    cover: 'url("/member_full-2.png") center / cover no-repeat',
  },
  {
    slug: "hobbies-list",
    title: "把爱好写进网页里",
    excerpt: "摄影、音乐、阅读，这些零散的热爱值得有一个自己的位置。",
    date: "2026-11-08",
    category: "生活",
    readTime: "4 分钟",
    cover: 'url("/member_full-2.png") center / cover no-repeat',
  },
  {
    slug: "next-static-export",
    title: "Next.js 静态导出的几处细节",
    excerpt: "从 dynamicParams 到 Cache Components，静态导出时容易忽略的几个配置。",
    date: "2026-10-27",
    category: "教程",
    readTime: "8 分钟",
    cover: 'url("/member_full-2.png") center / cover no-repeat',
  },
];

export function findPlaceholderPost(slug: string) {
  return placeholderPosts.find((post) => post.slug === slug);
}