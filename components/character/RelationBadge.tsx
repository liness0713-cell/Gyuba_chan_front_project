import Link from "next/link";
import Image from "next/image";
import RubyText from "@/components/story/RubyText";
import type { Character, CharacterRelation } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

interface RelationBadgeProps {
  relation: CharacterRelation;
  targetCharacter?: Character;
  locale: Locale;
}

export default function RelationBadge({
  relation,
  targetCharacter,
  locale,
}: RelationBadgeProps) {
  const label =
    locale === "ja" ? (
      <RubyText content={relation.label.ja} />
    ) : locale === "en" ? (
      relation.label.en
    ) : (
      relation.label.zh
    );

  const targetName = targetCharacter
    ? locale === "ja"
      ? <RubyText content={targetCharacter.name.ja} />
      : locale === "en"
        ? targetCharacter.name.en
        : targetCharacter.name.zh
    : relation.targetSlug;

  const inner = (
    <div className="flex items-center gap-3 rounded-xl border border-[#4a3f35]/10 bg-white/60 p-3 sm:p-4">
      {targetCharacter && (
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white sm:h-12 sm:w-12">
          <Image
            src={targetCharacter.images.icon}
            alt=""
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-col">
        <span className="text-sm font-semibold sm:text-base">{targetName}</span>
        <span className="text-xs text-[#4a3f35]/70 sm:text-sm">{label}</span>
      </div>
    </div>
  );

  if (!targetCharacter) return inner;

  return (
    <Link href={`/${locale}/characters/${relation.targetSlug}/`}>{inner}</Link>
  );
}
