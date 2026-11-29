import Link from "next/link";

// 全站 404：访问的地址没有匹配到任何路由时展示
export default function NotFound() {
  return (
    <>
      <h1>页面不存在</h1>
      <p>你访问的页面可能已被移动或删除。</p>
      <Link href="/">返回首页</Link>
    </>
  );
}
