import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "爱好",
};

// 爱好展示：本步只占位，后续加入分类与具体内容
export default function HobbiesPage() {
  return (
    <>
      <h1>爱好</h1>
      <p>这里会展示我的爱好。</p>
      <p>暂无内容。</p>
    </>
  );
}
