import Link from "next/link";
import type { CSSProperties } from "react";
import type { PlaceholderPost } from "@/lib/posts";

// 文章卡：封面在夜间为彩色渐变；日间改为 Yaron 式手账面板（方格纸 + 胶带 + 贴纸）
export function ArticleCard({ post }: { post: PlaceholderPost }) {
  return (
    <article className="article-card">
      <Link href={`/blog/${post.slug}`} className="article-card__link">
        <div
          className="article-cover"
          style={{ "--cover": post.cover } as CSSProperties}
        >
          <span className="article-cover__badge">{post.category}</span>

          {/* 以下装饰只在日间显示，夜间靠 CSS 隐藏 */}
          <span className="article-cover__tape" aria-hidden />
          <span className="article-cover__label" aria-hidden>
            NOTE
          </span>
          <svg
            className="article-cover__heart"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 20.4S4.6 15.8 4.6 10.6A4.1 4.1 0 0 1 12 7.9a4.1 4.1 0 0 1 7.4 2.7c0 5.2-7.4 9.8-7.4 9.8Z" />
          </svg>
          <svg
            className="article-cover__star"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 2.6l1.9 6.4 6.5 1.9-6.5 1.9-1.9 6.4-1.9-6.4L3.6 10.9l6.5-1.9L12 2.6Z" />
          </svg>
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
