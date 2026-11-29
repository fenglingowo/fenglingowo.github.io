import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeRouteSync } from "@/components/theme-route-sync";
import { siteConfig } from "@/lib/site";

// 中文标题字体：得意黑（局部自托管，避免构建时依赖外网）
const displayFont = localFont({
  src: "../fonts/smiley-sans.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

// 英文与数字：Outfit
const latinFont = localFont({
  src: [
    { path: "../fonts/outfit-300.woff2", weight: "300", style: "normal" },
    { path: "../fonts/outfit-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/outfit-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/outfit-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/outfit-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-latin",
  display: "swap",
});

// 手写签名：Caveat
const handFont = localFont({
  src: [
    { path: "../fonts/caveat-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/caveat-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-hand",
  display: "swap",
});

// 全站默认 metadata：子页面设置 title 后会自动拼上站名
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // 站点内容为中文，声明 zh-CN 便于浏览器与搜索引擎识别
    // suppressHydrationWarning：首屏脚本会先写入 data-theme
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${displayFont.variable} ${latinFont.variable} ${handFont.variable}`}
      >
        {/* 在首屏渲染前确定主题：首页夜间，其余日间 */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=location.pathname==="/"?"night":"day";document.documentElement.dataset.theme=t;}catch(e){}})();`}
        </Script>
        <ThemeRouteSync />
        <SiteHeader />
        <main className="site-main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
