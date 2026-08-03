import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";

const CONTENT = {
  heading: { zh: "更新记录", ja: "お知らせ", en: "News" },
  placeholder: {
    zh: "目前还没有新公告，牛马酱一家正在筹备下一集，敬请期待。<br/>作为牛马，作者正在忙于工作，更新可能会变慢。",
    ja: "現在お知らせはありません。牛馬チャン一家は次のエピソードを準備中です。お楽しみに。<br/>社畜として働いているため、作者は仕事で忙しく、更新が遅くなる可能性があります。",
    en: "No announcements yet. Gyuba-chan's family is busy preparing the next episode — stay tuned.<br/>As a corporate slave, the author is busy with work, so updates may become less frequent.",
  },
} as const;

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-8 sm:gap-6 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-lg font-bold sm:text-xl">{CONTENT.heading[locale]}</h1>
      <p className="text-sm leading-relaxed text-[#4a3f35]/70 sm:text-base">
        {CONTENT.placeholder[locale]}
      </p>
    </div>
  );
}
