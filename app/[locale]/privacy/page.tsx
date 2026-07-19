import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";

const CONTENT = {
  heading: { zh: "隐私政策", ja: "プライバシーポリシー", en: "Privacy Policy" },
  placeholder: {
    zh: "本网站目前为纯静态展示页面，暂不收集任何用户个人信息，也未使用表单、评论或数据分析工具。未来如引入相关功能，将在此处更新详细的隐私政策说明。",
    ja: "当サイトは現在、静的なコンテンツ表示のみのページであり、ユーザーの個人情報は一切収集しておらず、フォーム・コメント機能・アクセス解析ツールも使用していません。今後これらの機能を導入する際は、本ページにて詳細なプライバシーポリシーを更新いたします。",
    en: "This site is currently a static content page only. We do not collect any personal information, and no forms, comments, or analytics tools are in use. Should these features be introduced in the future, a detailed privacy policy will be posted here.",
  },
} as const;

export default async function PrivacyPage({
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
