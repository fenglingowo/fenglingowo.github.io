const formatter = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** 统一格式：2026/11/20 */
export function formatDate(date: Date): string {
  return formatter.format(date);
}
