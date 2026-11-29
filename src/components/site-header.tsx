import Link from "next/link";
import { siteConfig } from "@/lib/site";

// 站点页头：站名与主导航。本步只搭结构，样式留待视觉设计阶段
export function SiteHeader() {
  return (
    <header>
      <Link href="/">{siteConfig.name}</Link>
      <nav aria-label="主导航">
        <ul>
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
