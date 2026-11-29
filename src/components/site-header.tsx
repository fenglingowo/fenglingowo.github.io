"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

// 站点页头：品牌与胶囊导航。主题随页面切换会自动改色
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
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
