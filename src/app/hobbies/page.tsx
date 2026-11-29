import type { Metadata } from "next";
import { HobbyCard } from "@/components/hobby-card";
import { placeholderHobbies } from "@/lib/hobbies";

export const metadata: Metadata = {
  title: "爱好",
};

// 爱好展示：日间风。当前为占位内容
export default function HobbiesPage() {
  return (
    <div className="page-shell">
      <header>
        <p className="eyebrow">hobbies</p>
        <h1 className="page-title">爱好</h1>
        <p className="page-desc">
          工作之外，把时间花在这些事情上。照片和具体记录会在之后慢慢补上。
        </p>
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
