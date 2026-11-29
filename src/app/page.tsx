import Link from "next/link";
import { siteConfig } from "@/lib/site";

// 首页：个人主页占位，后续替换为自我介绍等内容
export default function HomePage() {
  return (
    <>
      <h1>{siteConfig.name}</h1>
      <p>这里是个人主页占位内容，后续会替换为自我介绍。</p>
      <p>
        可以先看看 <Link href="/blog">博客</Link> 或{" "}
        <Link href="/hobbies">爱好</Link>。
      </p>
    </>
  );
}
