import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";

const CONTENT = {
  heading: { zh: "利用规约", ja: "利用規約", en: "Terms of Use" },
  placeholder: {
    zh: "本网站及「牛马酱和他的朋友们」相关角色、插画、故事文本，版权均归创作者所有，未经许可不得用于商业用途。欢迎个人分享、转发本站内容，并注明出处;如需转载全文或用于其他商业场景，请通过联系方式与我们沟通。",
    ja: "当サイト、および「牛馬チャンと仲間たち」に関連するキャラクター、イラスト、物語本文の著作権は、すべて制作者に帰属します。許可なく商業目的で使用することはできません。個人での共有・シェアは出典を明記の上、自由に行っていただいて構いません。全文転載や商業利用をご希望の場合は、お問い合わせよりご連絡ください。",
    en: "All characters, illustrations, and story text on this site — including everything related to \"Gyuba-chan and Friends\" — are copyright of the creator. Commercial use without permission is not allowed. Personal sharing or reposting is welcome as long as the source is credited. For full reprints or any commercial use, please get in touch via the contact page.",
  },
} as const;

export default async function TermsPage({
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
