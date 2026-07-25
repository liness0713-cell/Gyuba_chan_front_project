import StoryTimeline from "@/components/story/StoryTimeline";
import { getAllStories } from "@/lib/content";
import { isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

const HEADING = { zh: "故事连载", ja: "ものがたり", en: "Stories" } as const;

export default async function StoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const stories = getAllStories().slice().reverse();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-lg font-bold sm:text-xl">{HEADING[locale]}</h1>
      <StoryTimeline stories={stories} locale={locale} />
    </div>
  );
}
