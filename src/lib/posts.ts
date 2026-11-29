// 占位文章数据：仅用于视觉阶段演示卡片与详情页，接入 Markdown 内容层后整体替换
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
    cover: "linear-gradient(135deg, #ffd9c7 0%, #f0a184 55%, #c9764f 100%)",
  },
  {
    slug: "hobbies-list",
    title: "把爱好写进网页里",
    excerpt: "摄影、音乐、阅读，这些零散的热爱值得有一个自己的位置。",
    date: "2026-11-08",
    category: "生活",
    readTime: "4 分钟",
    cover: "linear-gradient(135deg, #d7ddff 0%, #a4aef0 55%, #7d88cf 100%)",
  },
  {
    slug: "next-static-export",
    title: "Next.js 静态导出的几处细节",
    excerpt: "从 dynamicParams 到 Cache Components，静态导出时容易忽略的几个配置。",
    date: "2026-10-27",
    category: "教程",
    readTime: "8 分钟",
    cover: "linear-gradient(135deg, #ffe3ef 0%, #f3a9c6 55%, #c47d9c 100%)",
  },
];

export function findPlaceholderPost(slug: string) {
  return placeholderPosts.find((post) => post.slug === slug);
}
