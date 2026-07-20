import Image from "next/image";
import RubyText from "@/components/story/RubyText";
import RelationBadge from "./RelationBadge";
import StoryCard from "@/components/story/StoryCard";
import {
  getCharacterBySlug,
  getStoriesByCharacterSlug,
  type Character,
} from "@/lib/content";
import type { Locale } from "@/lib/i18n";

interface CharacterDetailProps {
  character: Character;
  locale: Locale;
}

const COMING_SOON_LABEL: Record<Locale, string> = {
  zh: "设定中",
  ja: "設定中",
  en: "Coming Soon",
};

const SECTION_LABELS = {
  catchphrase: { zh: "口头禅", ja: "口癖", en: "Catchphrase" },
  relations: { zh: "角色关系", ja: "キャラクター関係", en: "Relations" },
  appearsIn: { zh: "登场故事", ja: "登場した物語", en: "Appears In" },
} as const;

export default function CharacterDetail({ character, locale }: CharacterDetailProps) {
  const name =
    locale === "ja" ? (
      <RubyText content={character.name.ja} />
    ) : locale === "en" ? (
      character.name.en
    ) : (
      character.name.zh
    );

  const tagline =
    locale === "ja" ? (
      <RubyText content={character.tagline.ja} />
    ) : locale === "en" ? (
      character.tagline.en
    ) : (
      character.tagline.zh
    );

  const catchphrase =
    locale === "ja" ? (
      <RubyText content={character.catchphrase.ja} />
    ) : locale === "en" ? (
      character.catchphrase.en
    ) : (
      character.catchphrase.zh
    );

  const bioParagraphs = character.bio[locale];
  const relatedStories = getStoriesByCharacterSlug(character.slug);

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div
          className="relative aspect-[350/530] w-48 shrink-0 overflow-hidden rounded-2xl border-[0.5px] sm:w-56 md:w-64"
          style={{ backgroundColor: character.colorTheme, borderColor: character.colorTheme }}
        >
          <Image
            src={character.images.portrait}
            alt={character.slug}
            fill
            className="object-contain"
          />
        </div>
        <div className="flex min-w-0 flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          {character.status === "reserve" && (
            <span className="rounded-full bg-[#4a3f35]/10 px-3 py-1 text-xs">
              {COMING_SOON_LABEL[locale]}
            </span>
          )}
          <h1 className="text-2xl font-bold sm:text-3xl">{name}</h1>
          <p className="text-sm text-[#4a3f35]/70 sm:text-base">
            {character.species[locale]}
          </p>
          <p className="text-base font-medium sm:text-lg">{tagline}</p>
        </div>
      </div>

      <section className="flex flex-col gap-3">
        {bioParagraphs.map((paragraph, i) =>
          locale === "ja" ? (
            <RubyText
              key={i}
              as="p"
              className="text-sm leading-relaxed sm:text-base"
              content={paragraph}
            />
          ) : (
            <p key={i} className="text-sm leading-relaxed sm:text-base">
              {paragraph as string}
            </p>
          )
        )}
      </section>

      <section className="rounded-2xl bg-white/60 p-4 sm:p-6">
        <h2 className="mb-2 text-sm font-semibold text-[#4a3f35]/60 sm:text-base">
          {SECTION_LABELS.catchphrase[locale]}
        </h2>
        <p className="text-base italic sm:text-lg">&ldquo;{catchphrase}&rdquo;</p>
      </section>

      {character.relations.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#4a3f35]/60 sm:text-base">
            {SECTION_LABELS.relations[locale]}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {character.relations.map((relation) => (
              <RelationBadge
                key={relation.targetSlug}
                relation={relation}
                targetCharacter={getCharacterBySlug(relation.targetSlug)}
                locale={locale}
              />
            ))}
          </div>
        </section>
      )}

      {relatedStories.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#4a3f35]/60 sm:text-base">
            {SECTION_LABELS.appearsIn[locale]}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedStories.map((story) => (
              <StoryCard key={story.slug} story={story} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
