import Link from "next/link";
import RubyText from "@/components/story/RubyText";
import CharacterCard from "@/components/character/CharacterCard";
import StoryCard from "@/components/story/StoryCard";
import HeroCarousel from "@/components/home/HeroCarousel";
import { getSiteMeta, getOfficialCharacters, getAllStories, getHeroImages } from "@/lib/content";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

const SECTION_LABELS = {
  intro: {
    zh: "这是一群在日复一日的加班与疲惫里，依然悄悄努力生活的伙伴。牛馬酱、候鸟酱、黑猫酱、阳向酱和雏酱，各自背负着不同的职场角色和心事，却总能在彼此身边找到一点点喘息的温柔。愿每一个像他们一样认真生活的人，都能被这份小小的温暖治愈。",
    ja: "毎日の残業と疲れの中でも、そっと丁寧に生きようとする仲間たち。牛馬チャン、候鳥チャン、黒猫チャン、陽向チャン、そして雛チャンは、それぞれ違う職場での役割と想いを抱えながら、お互いのそばで小さな安らぎを見つけている。この物語が、同じように頑張っているあなたの心を、少しでも温めますように。",
    en: "A family of characters quietly getting through the daily grind of overtime and exhaustion. Gyūba-chan, Kōchō-chan, Kuroneko-chan, Hinata-chan, and Hiyoko-chan each carry a different weight from the workplace, yet somehow keep finding small moments of comfort in one another. This is a story for anyone working just as hard, in the hope that it brings a little warmth to your day too."
  },
  viewAllCharacters: { zh: "查看全部角色 →", ja: "すべてのキャラクターを見る →", en: "View All Characters →" },
  viewAllStories: { zh: "查看全部连载 →", ja: "すべての物語を見る →", en: "View All Stories →" },
  charactersHeading: { zh: "角色速览", ja: "キャラクター", en: "Characters" },
  storiesHeading: { zh: "最新故事", ja: "最新のものがたり", en: "Latest Stories" },
} as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const siteMeta = getSiteMeta();
  const officialCharacters = getOfficialCharacters();
  const latestStories = getAllStories().slice(-3).reverse();
  const heroImages = getHeroImages();

  const slogan =
    locale === "ja" ? (
      <RubyText content={siteMeta.slogan.ja} />
    ) : locale === "en" ? (
      siteMeta.slogan.en
    ) : (
      siteMeta.slogan.zh
    );

  return (
    <div className="flex flex-col gap-16 pb-16 sm:gap-20 sm:pb-24">
      {/* Hero 区：家族合影轮播 + slogan */}
      <section className="relative flex flex-col items-center gap-4 pt-10 text-center sm:gap-6 sm:pt-14 md:pt-20">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* 图片放在 public/images/hero/ 下，放几张就轮播几张 */}
          <HeroCarousel images={heroImages} />
        </div>
        <p className="max-w-xl px-4 text-lg font-bold leading-relaxed sm:text-2xl">
          {slogan}
        </p>
      </section>

      {/* 系列简介 */}
      <section className="mx-auto max-w-2xl px-4 text-center text-sm leading-relaxed sm:text-base">
        <p>{SECTION_LABELS.intro[locale]}</p>
      </section>

      {/* 角色速览卡片区 */}
      <section className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between sm:mb-6">
          <h2 className="text-lg font-bold sm:text-xl">
            {SECTION_LABELS.charactersHeading[locale]}
          </h2>
          <Link href={`/${locale}/characters/`} className="text-xs sm:text-sm">
            {SECTION_LABELS.viewAllCharacters[locale]}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {officialCharacters.map((character) => (
            <CharacterCard key={character.slug} character={character} locale={locale} />
          ))}
        </div>
      </section>

      {/* 最新故事预览区 */}
      <section className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between sm:mb-6">
          <h2 className="text-lg font-bold sm:text-xl">
            {SECTION_LABELS.storiesHeading[locale]}
          </h2>
          <Link href={`/${locale}/stories/`} className="text-xs sm:text-sm">
            {SECTION_LABELS.viewAllStories[locale]}
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latestStories.map((story) => (
            <StoryCard key={story.slug} story={story} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
