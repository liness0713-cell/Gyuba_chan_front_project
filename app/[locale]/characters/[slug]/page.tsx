import { notFound } from "next/navigation";
import CharacterDetail from "@/components/character/CharacterDetail";
import { getAllCharacterSlugs, getCharacterBySlug } from "@/lib/content";
import { isValidLocale } from "@/lib/i18n";

export async function generateStaticParams() {
  return getAllCharacterSlugs().map((slug) => ({ slug }));
}

export default async function CharacterDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const character = getCharacterBySlug(slug);
  if (!character) notFound();

  return <CharacterDetail character={character} locale={locale} />;
}
