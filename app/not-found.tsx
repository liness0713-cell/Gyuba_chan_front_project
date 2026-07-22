import Link from "next/link";
import Image from "next/image";
import notFoundImage from "@/public/images/404.webp";

// 顶层全局 404：捕获不带合法 locale 前缀（或完全不存在）的路径。
// 各语言下的详细页面 404（如未知角色 slug）由 notFound() 触发，也会落到这里，
// 因此这里用三语并列展示，不假设访客的语言。
export default function GlobalNotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:py-32">
      <Image src={notFoundImage} alt="" />
      <p className="text-5xl font-bold text-cream-200 sm:text-6xl">404</p>
      <div className="space-y-1 text-base sm:text-lg">
        <p>页面未找到，请返回首页。</p>
        <p>ページが見つかりませんでした。ホームに戻ってください。</p>
        <p>Page not found. Please return to the homepage.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
        <Link
          href="/zh/"
          className="rounded-full bg-[#4a3f35] px-6 py-2 text-sm text-white sm:text-base"
        >
          中文首页
        </Link>
        <Link
          href="/ja/"
          className="rounded-full bg-[#4a3f35] px-6 py-2 text-sm text-white sm:text-base"
        >
          日本語ホーム
        </Link>
        <Link
          href="/en/"
          className="rounded-full bg-[#4a3f35] px-6 py-2 text-sm text-white sm:text-base"
        >
          English Home
        </Link>
      </div>
    </div>
  );
}
