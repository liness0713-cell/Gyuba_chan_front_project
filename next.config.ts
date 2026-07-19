import type { NextConfig } from "next";

// 第一版：纯静态导出，部署到 S3 + CloudFront。
// 未来若需要 SSR/ISR，只需删除 `output: 'export'` 一行，
// 并把部署方式切换为 AWS Amplify Hosting，页面代码本身不需要重写。
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
