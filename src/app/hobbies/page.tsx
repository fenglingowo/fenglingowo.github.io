import type { Metadata } from "next";
import { Squiggle } from "@/components/doodle";
import { HobbyCard } from "@/components/hobby-card";
import { PageDecor } from "@/components/page-decor";
import { placeholderHobbies } from "@/lib/hobbies";

export const metadata: Metadata = {
  title: "爱好",
};

// 爱好展示：日间 Yaron 风。当前为占位内容
export default function HobbiesPage() {
  return (
    <div className="page-shell">
      <PageDecor />

      <header>
        <span className="page-kicker">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 19.5S5 15.4 5 10.7A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.7c0 4.7-7 8.8-7 8.8Z" />
          </svg>
          工作之外的小事
        </span>
        <h1 className="page-title mt-4">
          爱好<span className="title-dot">.</span>
        </h1>
        <Squiggle />
        <p className="page-desc">
          工作之外，把时间花在这些事情上。照片和具体记录会在之后慢慢补上。
        </p>
        <div className="page-tags">
          <span className="chip">慢慢收集</span>
          <span className="chip">生活感</span>
          <span className="chip">不务正业</span>
        </div>
      </header>

      <div className="card-grid mt-12">
        {placeholderHobbies.map((hobby) => (
          <HobbyCard key={hobby.title} hobby={hobby} />
        ))}
      </div>

      <p className="placeholder-note">
        以上为占位示例内容，后续替换为真实的爱好记录。
      </p>
    </div>
  );
}
