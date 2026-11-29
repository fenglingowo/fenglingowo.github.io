import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "文章",
};

// 静态导出只生成 generateStaticParams 列出的路径，其余 slug 直接 404
export const dynamicParams = false;

// 占位 slug：Cache Components 要求此处至少返回一项，接入内容层后替换为真实文章列表
export function generateStaticParams() {
  return [{ slug: "hello-world" }];
}

// 博客详情占位：仅回显 URL 中的 slug，正文待内容层实现
export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;

  return (
    <>
      <h1>文章详情</h1>
      <p>当前文章标识：{slug}</p>
      <p>正文内容尚未接入。</p>
    </>
  );
}
