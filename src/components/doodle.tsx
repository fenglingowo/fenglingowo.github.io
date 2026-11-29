// 手绘感波浪线，用在日间页面标题下方
export function Squiggle() {
  return (
    <svg className="squiggle" viewBox="0 0 132 12" fill="none" aria-hidden>
      <path
        d="M2 7c10-6 20-6 30 0s20 6 30 0 20-6 30 0 20 6 30 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
