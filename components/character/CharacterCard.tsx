import Link from "next/link";
import Image from "next/image";
import RubyText from "@/components/story/RubyText";
import type { Character } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

interface CharacterCardProps {
  character: Character;
  locale: Locale;
}

const COMING_SOON_LABEL: Record<Locale, string> = {
  zh: "设定中",
  ja: "設定中",
  en: "Coming Soon",
};

export default function CharacterCard({ character, locale }: CharacterCardProps) {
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

  return (
    <Link
      href={`/${locale}/characters/${character.slug}/`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#4a3f35]/10 shadow-sm transition hover:shadow-md"
      style={{ backgroundColor: character.colorTheme }}
    >
      <div
        className="relative aspect-[350/530] w-full border-[0.5px] bg-white/40"
        style={{ borderColor: character.colorTheme }}
      >
        <Image
          src={character.images.portrait}
          alt={character.slug}
          fill
          className="object-contain"
        />
        {character.status === "reserve" && (
          <span className="absolute right-2 top-2 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-[#4a3f35] sm:text-xs">
            {COMING_SOON_LABEL[locale]}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1 p-3 sm:p-4">
        <h3 className="text-sm font-bold sm:text-base">{name}</h3>
        <p className="text-xs text-[#4a3f35]/70 sm:text-sm">{tagline}</p>
      </div>
    </Link>
  );
}
