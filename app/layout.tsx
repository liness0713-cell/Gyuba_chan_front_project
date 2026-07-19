import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "牛馬チャンと仲間たち",
  description: "Gyuba-chan and Friends — 原创IP角色展示网站",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 注意：<html lang> 无法在这里根据 [locale] 动态设置（根 layout 拿不到子路由 params），
  // 默认给 zh，实际语言由 Header 组件在挂载后通过 document.documentElement.lang 纠正。
  return (
    <html
      lang="zh"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream-50 text-[#4a3f35]">
        {children}
      </body>
    </html>
  );
}
