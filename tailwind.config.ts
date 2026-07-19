import type { Config } from "tailwindcss";

// Tailwind v4 主要通过 app/globals.css 里的 `@theme` 内联配置。
// 这个文件保留作为未来自定义断点 / 扩展主题的入口（见文档2 §7.1），
// 通过 globals.css 顶部的 `@config` 指令接入。
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFF9F0",
          100: "#FFF3DD",
          200: "#F6DCB2",
        },
      },
    },
  },
};

export default config;
