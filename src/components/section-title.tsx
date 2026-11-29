import Link from "next/link";

type SectionTitleProps = {
  title: string;
  latin: string;
  more?: { href: string; label: string };
};

// 区块标题：中文主标题 + 英文小字，右侧可选“查看全部”
export function SectionTitle({ title, latin, more }: SectionTitleProps) {
  return (
    <div className="section-head">
      <div>
        <p className="section-head__latin">{latin}</p>
        <h2 className="section-head__title">{title}</h2>
      </div>
      {more ? (
        <Link href={more.href} className="section-head__more">
          {more.label}
          <span aria-hidden>→</span>
        </Link>
      ) : null}
    </div>
  );
}
