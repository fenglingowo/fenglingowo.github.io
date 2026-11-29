import Link from "next/link";
import type { CSSProperties } from "react";
import type { PlaceholderPost } from "@/lib/posts";

// 文章卡：16:9 渐变封面占位 + 标题/摘要/日期。后续换成真实封面图时只改变量
export function ArticleCard({ post }: { post: PlaceholderPost }) {
  return (
    <article className="article-card">
      <Link href={`/blog/${post.slug}`} className="article-card__link">
        <div
          className="article-cover"
          style={{ "--cover": post.cover } as CSSProperties}
        >
          <span className="article-cover__badge">{post.category}</span>
        </div>
        <div className="article-body">
          <h3 className="article-title">{post.title}</h3>
          <p className="article-excerpt">{post.excerpt}</p>
          <div className="article-meta">
            <time dateTime={post.date}>{post.date}</time>
            <span aria-hidden>·</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
