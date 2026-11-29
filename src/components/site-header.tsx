"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";

// 导航图标：仅日间页面显示，夜间首页保持纯文字
const navIcons: Record<string, ReactNode> = {
  "/": (
    <svg className="nav__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 10.5 12 4l8 6.5V20h-4.5v-5h-7v5H4Z" />
    </svg>
  ),
  "/blog": (
    <svg className="nav__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 4.5h9L18.5 9v10.5H5Z" />
      <path d="M14 4.5V9h4.5" />
      <path d="M8.5 13h6M8.5 16h4" />
    </svg>
  ),
  "/hobbies": (
    <svg className="nav__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 19.5S5 15.4 5 10.7A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.7c0 4.7-7 8.8-7 8.8Z" />
    </svg>
  ),
};

// 站点页头：品牌与胶囊导航。夜间首页为深色，其余页面为 Yaron 风的浅色
export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand" aria-label={`${siteConfig.name} 首页`}>
          <span className="brand__avatar" aria-hidden>
            铃
          </span>
          <span className="brand__name">{siteConfig.name}</span>
        </Link>

        <nav className="nav" aria-label="主导航">
          {siteConfig.nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className="nav__link"
                aria-current={active ? "page" : undefined}
              >
                {navIcons[item.href]}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
