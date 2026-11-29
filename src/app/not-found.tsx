import Link from "next/link";

// 全站 404：沿用日间样式
export default function NotFound() {
  return (
    <div className="page-shell">
      <div className="notfound">
        <div>
          <p className="eyebrow">404 · not found</p>
          <p className="notfound__code">404</p>
          <h1 className="page-title">页面走丢了</h1>
          <p className="page-desc mx-auto">
            你访问的页面不存在，或者已经被移动。
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/" className="btn btn--primary">
              回到首页
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
