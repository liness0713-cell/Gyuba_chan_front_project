import StoryCard from "./StoryCard";
import type { Story } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

interface StoryTimelineProps {
  stories: Story[];
  locale: Locale;
}

export default function StoryTimeline({ stories, locale }: StoryTimelineProps) {
  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {stories.map((story) => (
        <StoryCard key={story.slug} story={story} locale={locale} />
      ))}
    </div>
  );
}
