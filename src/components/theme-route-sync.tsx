"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// 客户端导航时同步主题：只有首页是夜间，其余页面为日间
// 首屏由 layout 里的内联脚本提前设置，避免闪烁
export function ThemeRouteSync() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.theme = pathname === "/" ? "night" : "day";
  }, [pathname]);

  return null;
}
