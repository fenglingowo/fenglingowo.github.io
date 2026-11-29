import type { CSSProperties } from "react";
import type { Hobby } from "@/lib/hobbies";

// 爱好卡片：封面位用渐变 + 线性图标占位
export function HobbyCard({ hobby }: { hobby: Hobby }) {
  return (
    <article className="hobby-card">
      <div
        className="hobby-cover note-paper"
        style={{ "--cover": hobby.cover } as CSSProperties}
        aria-hidden
      >
        <span className="note-tape" />
        <HobbyIcon name={hobby.icon} />
      </div>
      <div className="hobby-body">
        <h3 className="hobby-title">{hobby.title}</h3>
        <p className="hobby-desc">{hobby.desc}</p>
      </div>
    </article>
  );
}

function HobbyIcon({ name }: { name: Hobby["icon"] }) {
  if (name === "camera") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8.5h3l1.4-2h8.2l1.4 2h3v10h-17z" />
        <circle cx="12" cy="13.2" r="3.2" />
      </svg>
    );
  }

  if (name === "music") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14v-1.8a8 8 0 0 1 16 0V14" />
        <rect x="2.8" y="13.5" width="4.4" height="7" rx="2.2" />
        <rect x="16.8" y="13.5" width="4.4" height="7" rx="2.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h5.2a2.8 2.8 0 0 1 2.8 2.8V19a2.4 2.4 0 0 0-2.4-2.4H4z" />
      <path d="M20 5h-5.2A2.8 2.8 0 0 0 12 7.8V19a2.4 2.4 0 0 1 2.4-2.4H20z" />
    </svg>
  );
}
