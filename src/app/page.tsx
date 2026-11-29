import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { HobbyCard } from "@/components/hobby-card";
import { SectionTitle } from "@/components/section-title";
import { placeholderHobbies } from "@/lib/hobbies";
import { placeholderPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

// 首页：整页夜间风。首屏 Hero + 最新文章 + 爱好 + 站点信息
export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden />

        <div className="hero__inner">
          <div className="hero__text">
            <p className="hero__eyebrow">fenglingx · personal site</p>
            <h1 className="hero__title">
              风铃<span className="hero__title-accent">轻响</span>
            </h1>
            <p className="hero__sub">
              {siteConfig.tagline}
              <br />
              记录博客、爱好和一些没想清楚的话。
            </p>
            <div className="hero__actions">
              <Link href="/blog" className="btn btn--neon">
                开始逛逛
                <span aria-hidden>→</span>
              </Link>
              <Link href="/hobbies" className="btn btn--ghost">
                看看爱好
              </Link>
            </div>
            <p className="hero__sign" aria-label="站点签名：fenglingx">
              fenglingx
            </p>
          </div>

          {/* 头像位：暂无图片，用光球 + 线性铃铛占位 */}
          <div className="hero__orb-wrap" aria-hidden>
            <div className="hero__orb">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3.2a6.2 6.2 0 0 0-6.2 6.2v4.1L4 17.2h16l-1.8-3.7V9.4A6.2 6.2 0 0 0 12 3.2Z" />
                <path d="M9.9 19.4a2.2 2.2 0 0 0 4.2 0" />
                <path d="M12 6.6v3.2" opacity="0.5" />
              </svg>
            </div>
            <span className="orb-chip orb-chip--a">slow living</span>
            <span className="orb-chip orb-chip--b">keep writing</span>
          </div>
        </div>

        <a href="#latest" className="hero__scroll" aria-label="向下浏览">
          ↓
        </a>
      </section>

      <section id="latest" className="home-section">
        <div className="home-section__inner">
          <SectionTitle
            title="最新文章"
            latin="latest posts"
            more={{ href: "/blog", label: "查看全部" }}
          />
          <div className="card-grid">
            {placeholderPosts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-section--soft">
        <div className="home-section__inner">
          <SectionTitle
            title="爱好收藏"
            latin="hobbies"
            more={{ href: "/hobbies", label: "全部爱好" }}
          />
          <div className="card-grid">
            {placeholderHobbies.map((hobby) => (
              <HobbyCard key={hobby.title} hobby={hobby} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section__inner">
          <SectionTitle title="这个小站" latin="about this site" />
          <div className="stats">
            <div className="stat-item">
              <p className="stat-value">{placeholderPosts.length}</p>
              <p className="stat-label">篇文章</p>
            </div>
            <div className="stat-item">
              <p className="stat-value">{placeholderHobbies.length}</p>
              <p className="stat-label">个爱好</p>
            </div>
            <div className="stat-item">
              <p className="stat-value">2026</p>
              <p className="stat-label">开始记录</p>
            </div>
          </div>
          <p className="placeholder-note">
            以上为占位示例数据，接入内容层后自动统计。
          </p>
        </div>
      </section>
    </>
  );
}
