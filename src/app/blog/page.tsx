import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { placeholderPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "博客",
};

// 博客列表：日间风。内容层未接入，先展示占位卡片
export default function BlogPage() {
  return (
    <div className="page-shell">
      <header>
        <p className="eyebrow">blog</p>
        <h1 className="page-title">博客</h1>
        <p className="page-desc">
          记录学习与生活里值得留下的片段。文章内容层还在路上，先看看卡片的样子。
        </p>
      </header>

      <div className="card-grid mt-12">
        {placeholderPosts.map((post) => (
          <ArticleCard key={post.slug} post={post} />
        ))}
      </div>

      <p className="placeholder-note">
        以上为占位示例文章，接入 Markdown 内容层后会自动替换。
      </p>
    </div>
  );
}
