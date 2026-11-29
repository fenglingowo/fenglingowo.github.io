import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageDecor } from "@/components/page-decor";
import { findPlaceholderPost, placeholderPosts } from "@/lib/posts";

// 静态导出只生成 generateStaticParams 列出的路径，其余 slug 直接 404
export const dynamicParams = false;

// 占位文章：接入内容层后改为真实文章列表
export function generateStaticParams() {
  return placeholderPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = findPlaceholderPost(slug);

  return { title: post?.title ?? "文章" };
}

// 博客详情：日间 Yaron 风。正文为占位排版，用于确认行宽、行高与目录卡
export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = findPlaceholderPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="page-shell">
      <PageDecor />

      <article>
        <header className="post-head">
          <span className="page-kicker">{post.category}</span>
          <h1 className="post-title">{post.title}</h1>
          <div className="post-meta">
            <time dateTime={post.date}>{post.date}</time>
            <span aria-hidden>·</span>
            <span>{post.readTime}</span>
          </div>
        </header>

        <div className="post-cover note-paper" aria-hidden>
          <span className="note-tape" />
          <span className="note-label">ARTICLE NOTE</span>
          <span className="note-date">{post.date.replaceAll("-", ".")}</span>
          <svg className="note-star" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.6l1.9 6.4 6.5 1.9-6.5 1.9-1.9 6.4-1.9-6.4L3.6 10.9l6.5-1.9L12 2.6Z" />
          </svg>
        </div>

        <div className="post-layout">
          <div className="prose">
            <p>
              这是一篇占位文章，用来检查详情页的排版：标题层级、正文行宽、行高、封面比例和目录卡的位置。
              接入 Markdown 内容层后，这里会换成真实正文。
            </p>

            <h2 id="why">为什么想写这篇文章</h2>
            <p>
              很多时候想法是零散的，写下来才会慢慢成形。这个站点就是把这些零散的东西收在一个地方。
            </p>
            <p>
              正文的宽度控制在 720 像素左右，一行大约 30 到 40 个汉字，读起来不容易串行。
            </p>

            <blockquote>
              「把日常写成文字，把热爱留在这里。」——这也是这个站点想做的事。
            </blockquote>

            <h2 id="how">具体做了什么</h2>
            <p>
              先确定整体骨架与组件规格，再逐步替换成真实的文章和图片。当前阶段所有图片位都是渐变占位，
              之后换成实拍或插画即可，不需要改动布局。
            </p>

            <h2 id="next">接下来</h2>
            <p>
              补上 Markdown 内容层、文章列表分页，以及真实的爱好记录。等有图片素材之后，
              再把封面和头像换成实拍图。
            </p>
          </div>

          <aside className="toc-card" aria-label="文章目录">
            <p className="toc-card__title">目录</p>
            <ol>
              <li>
                <a href="#why">为什么想写这篇文章</a>
              </li>
              <li>
                <a href="#how">具体做了什么</a>
              </li>
              <li>
                <a href="#next">接下来</a>
              </li>
            </ol>
          </aside>
        </div>
      </article>

      <p className="placeholder-note">
        本文为占位示例内容，接入 Markdown 后由真实文章替换。
      </p>
    </div>
  );
}
