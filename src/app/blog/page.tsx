import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "博客",
};

// 博客列表：本步只有空状态，文章内容后续接入内容层
export default function BlogPage() {
  return (
    <>
      <h1>博客</h1>
      <p>这里会展示全部文章。</p>
      <p>暂无文章：内容层尚未接入。</p>
    </>
  );
}
