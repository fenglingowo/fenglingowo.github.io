// 构建后处理：修复 Windows 上静态导出把 RSC 预取文件写成嵌套目录的问题
// 例：out/blog/__next.blog/__PAGE__.txt -> out/blog/__next.blog.__PAGE__.txt
// 上游 issue：https://github.com/vercel/next.js/issues/85374
// 若使用的 Next.js 版本已修复，此脚本找不到目录，直接空跑。
import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");

if (!fs.existsSync(outDir)) {
  console.log("未找到 out/，跳过预取文件整理");
  process.exit(0);
}

const jobs = [];

// 递归查找名字以 __next 开头的目录，并收集其下所有文件
function collect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);

    if (entry.name.startsWith("__next")) {
      const files = [];
      (function walkAll(current) {
        for (const item of fs.readdirSync(current, { withFileTypes: true })) {
          const itemPath = path.join(current, item.name);
          if (item.isDirectory()) walkAll(itemPath);
          else files.push(itemPath);
        }
      })(full);
      jobs.push({ dir: full, files });
    } else {
      collect(full);
    }
  }
}

collect(outDir);

for (const { dir, files } of jobs) {
  for (const file of files) {
    const relativeParts = path.relative(dir, file).split(path.sep);
    const targetName = path.basename(dir) + "." + relativeParts.join(".");
    const target = path.join(path.dirname(dir), targetName);
    fs.renameSync(file, target);
  }
  fs.rmSync(dir, { recursive: true, force: true });
}

console.log(`已整理 ${jobs.length} 个预取目录`);
