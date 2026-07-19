import CharacterCard from "@/components/character/CharacterCard";
import { getOfficialCharacters, getReserveCharacters } from "@/lib/content";
import { isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

const HEADINGS = {
  official: { zh: "正式家族成员", ja: "正式メンバー", en: "Official Family Members" },
  reserve: { zh: "储备角色", ja: "設定中のキャラクター", en: "Reserve Characters" },
} as const;

export default async function CharactersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const officialCharacters = getOfficialCharacters();
  const reserveCharacters = getReserveCharacters();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-8 sm:gap-16 sm:px-6 sm:py-12 lg:px-8">
      <section>
        <h1 className="mb-4 text-lg font-bold sm:mb-6 sm:text-xl">
          {HEADINGS.official[locale]}
        </h1>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {officialCharacters.map((character) => (
            <CharacterCard key={character.slug} character={character} locale={locale} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold sm:mb-6 sm:text-xl">
          {HEADINGS.reserve[locale]}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {reserveCharacters.map((character) => (
            <CharacterCard key={character.slug} character={character} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
