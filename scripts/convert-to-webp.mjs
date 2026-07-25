#!/usr/bin/env node
// 把指定目录下的原图 (png/jpg/jpeg) 就地生成同名 .webp 版本，原图保留不动。
// 用法: npm run images:webp -- public/images/stories/episode-05
//      不传目录时默认转换 public/images 全部内容

import { readdirSync, statSync } from "node:fs";
import { join, extname, basename, resolve } from "node:path";
import sharp from "sharp";

const SOURCE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg"]);
const WEBP_QUALITY = 82;

const targetArg = process.argv[2] ?? "public/images";
const TARGET_DIR = resolve(process.cwd(), targetArg);

function collectImageFiles(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectImageFiles(fullPath));
    } else if (SOURCE_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

async function convert(filePath) {
  const webpPath = filePath.replace(/\.(png|jpe?g)$/i, ".webp");
  const before = statSync(filePath).size;
  await sharp(filePath).webp({ quality: WEBP_QUALITY }).toFile(webpPath);
  const after = statSync(webpPath).size;
  return { file: basename(filePath), before, after };
}

async function main() {
  const files = collectImageFiles(TARGET_DIR);
  if (files.length === 0) {
    console.log(`没有找到需要转换的图片：${TARGET_DIR}`);
    return;
  }

  let totalBefore = 0;
  let totalAfter = 0;
  for (const file of files) {
    const { file: name, before, after } = await convert(file);
    totalBefore += before;
    totalAfter += after;
    const savedPct = (((before - after) / before) * 100).toFixed(0);
    console.log(
      `${name} -> webp  ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB (-${savedPct}%)`
    );
  }

  console.log(
    `\n共转换 ${files.length} 张图片，总体积 ${(totalBefore / 1024 / 1024).toFixed(1)}MB -> ${(totalAfter / 1024 / 1024).toFixed(1)}MB`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
