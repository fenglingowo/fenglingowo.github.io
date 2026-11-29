import type { Metadata } from "next";
import { Squiggle } from "@/components/doodle";
import { ArticleCard } from "@/components/article-card";
import { PageDecor } from "@/components/page-decor";
import { placeholderPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "博客",
};

// 博客列表：日间 Yaron 风。内容层未接入，先展示占位卡片
export default function BlogPage() {
  return (
    <div className="page-shell">
      <PageDecor />

      <header>
        <span className="page-kicker">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 20l3.6-.9L19 7.7a2.1 2.1 0 0 0-3-3L4.6 16.1Z" />
            <path d="M14.5 6.2l3.3 3.3" />
          </svg>
          记录与随笔
        </span>
        <h1 className="page-title mt-4">
          博客<span className="title-dot">.</span>
        </h1>
        <Squiggle />
        <p className="page-desc">
          记录学习与生活里值得留下的片段。文章内容层还在路上，先看看卡片的样子。
        </p>
        <div className="page-tags">
          <span className="chip">慢慢写</span>
          <span className="chip">生活碎片</span>
          <span className="chip">学习笔记</span>
        </div>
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
