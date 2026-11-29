import { siteConfig } from "@/lib/site";

// 站点页脚：版权信息占位。
// 这里不取 new Date()：Cache Components 下预渲染时不允许使用当前时间等不稳定值
export function SiteFooter() {
  return (
    <footer>
      <p>© {siteConfig.name}</p>
    </footer>
  );
}
