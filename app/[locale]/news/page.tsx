import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";

const CONTENT = {
  heading: { zh: "更新记录", ja: "お知らせ", en: "News" },
  placeholder: {
    zh: "TODO: 暂无公告，后续用于发布新故事/网站改版通知。",
    ja: "TODO: お知らせは現在ありません。今後、新しい物語やサイト改修の告知に使用します。",
    en: "TODO: No announcements yet. This will be used for future story releases and site updates.",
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
