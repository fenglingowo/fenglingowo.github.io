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
        {/*
          ① 首屏背景图
          替换：public/member_full.png（换文件即可，也可改下面的 src）
          微调：压暗程度与裁切位置在 globals.css 的 .hero__bg-img / .hero__bg-shade
        */}
        <div className="hero__bg" aria-hidden>
          <img className="hero__bg-img" src="/member_full.png" alt="" />
          <span className="hero__bg-shade" />
        </div>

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

          {/*
            ② 首屏头像 / 立绘
            替换：public/member_full-1.png（换文件即可，也可改下面的 src）
            微调：圆形裁切位置与尺寸在 globals.css 的 .hero__orb / .hero__orb-img
          */}
          <div className="hero__orb-wrap" aria-hidden>
            <div className="hero__orb">
              <img className="hero__orb-img" src="/member_full-1.png" alt="" />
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
