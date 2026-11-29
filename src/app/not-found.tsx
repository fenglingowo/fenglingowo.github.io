import Link from "next/link";
import { PageDecor } from "@/components/page-decor";

// 全站 404：日间 Yaron 风的贴纸卡片
export default function NotFound() {
  return (
    <div className="page-shell">
      <PageDecor />

      <div className="notfound">
        <div className="notfound__card">
          <span className="page-kicker">404 · 迷路了</span>
          <p className="notfound__code">404</p>
          <h1 className="page-title">页面走丢了</h1>
          <p className="page-desc mx-auto">
            你访问的页面不存在，或者已经被移动。先回首页看看吧。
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
