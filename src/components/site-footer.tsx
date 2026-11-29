import { siteConfig } from "@/lib/site";

// 站点页脚：版权与一句主张
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>© {siteConfig.name}</p>
        <p>{siteConfig.tagline}</p>
      </div>
    </footer>
  );
}
