import Link from "next/link";
import { notFound } from "next/navigation";
import RubyText from "@/components/story/RubyText";
import CharacterCard from "@/components/character/CharacterCard";
import {
  getAllStories,
  getAllStorySlugs,
  getStoryBySlug,
  getCharacterBySlug,
  isStoryImageBlock,
  formatArcPart,
} from "@/lib/content";
import { isValidLocale } from "@/lib/i18n";

export async function generateStaticParams() {
  return getAllStorySlugs().map((slug) => ({ slug }));
}

const NAV_LABELS = {
  prev: { zh: "← 上一篇", ja: "← 前の話", en: "← Previous" },
  next: { zh: "下一篇 →", ja: "次の話 →", en: "Next →" },
  featuredCharacters: {
    zh: "登场角色",
    ja: "登場キャラクター",
    en: "Featured Characters",
  },
} as const;

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const allStories = getAllStories();
  const currentIndex = allStories.findIndex((s) => s.slug === slug);
  const prevStory = currentIndex > 0 ? allStories[currentIndex - 1] : undefined;
  const nextStory =
    currentIndex < allStories.length - 1 ? allStories[currentIndex + 1] : undefined;

  const series =
    locale === "ja" ? (
      <RubyText content={story.series.ja} />
    ) : locale === "en" ? (
      story.series.en
    ) : (
      story.series.zh
    );

  const arc =
    story.arc &&
    (locale === "ja" ? (
      <RubyText content={story.arc.ja} />
    ) : locale === "en" ? (
      story.arc.en
    ) : (
      story.arc.zh
    ));

  const title =
    locale === "ja" ? (
      <RubyText content={story.title.ja} />
    ) : locale === "en" ? (
      story.title.en
    ) : (
      story.title.zh
    );

  const contentParagraphs = story.content[locale];

  const featuredCharacters = story.featuredCharacters
    .map((s) => getCharacterBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <article className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="flex flex-col gap-1 text-center sm:text-left">
        <span className="text-xs text-[#4a3f35]/60 sm:text-sm">
          {series} #{String(story.episodeNumber).padStart(2, "0")}
        </span>
        {story.arcPart && story.arcTotal && (
          <span className="text-xs text-[#4a3f35]/50 sm:text-sm">
            {arc && <>{arc} · </>}
            {formatArcPart(locale, story.arcPart, story.arcTotal)}
          </span>
        )}
        <h1 className="text-xl font-bold sm:text-2xl">{title}</h1>
        <span className="text-xs text-[#4a3f35]/60">{story.publishedDate}</span>
      </header>

      <section className="flex flex-col gap-4">
        {contentParagraphs.map((paragraph, i) => {
          if (isStoryImageBlock(paragraph)) {
            return (
              <img
                key={i}
                src={paragraph.src}
                alt={paragraph.alt ?? ""}
                className="story-inline-image"
              />
            );
          }
          return locale === "ja" ? (
            <RubyText
              key={i}
              as="p"
              className="text-sm leading-loose sm:text-base"
              content={paragraph}
            />
          ) : (
            <p key={i} className="text-sm leading-loose sm:text-base">
              {paragraph as string}
            </p>
          );
        })}
      </section>

      {featuredCharacters.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#4a3f35]/60 sm:text-base">
            {NAV_LABELS.featuredCharacters[locale]}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {featuredCharacters.map((c) => (
              <CharacterCard key={c.slug} character={c} locale={locale} />
            ))}
          </div>
        </section>
      )}

      <nav className="flex items-center justify-between border-t border-[#4a3f35]/10 pt-6 text-sm">
        {prevStory ? (
          <Link href={`/${locale}/stories/${prevStory.slug}/`}>
            {NAV_LABELS.prev[locale]}
          </Link>
        ) : (
          <span />
        )}
        {nextStory ? (
          <Link href={`/${locale}/stories/${nextStory.slug}/`}>
            {NAV_LABELS.next[locale]}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
