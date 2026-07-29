import Link from "next/link";
import Image from "next/image";
import RubyText from "@/components/story/RubyText";
import { formatArcPart, type Story } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

interface StoryCardProps {
  story: Story;
  locale: Locale;
}

export default function StoryCard({ story, locale }: StoryCardProps) {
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

  const summary =
    locale === "ja" ? (
      <RubyText content={story.summary.ja} />
    ) : locale === "en" ? (
      story.summary.en
    ) : (
      story.summary.zh
    );

  return (
    <Link
      href={`/${locale}/stories/${story.slug}/`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#4a3f35]/10 bg-white/60 shadow-sm transition hover:shadow-md sm:flex-row"
    >
      <div className="relative aspect-[16/9] w-full shrink-0 bg-[#f6dcb2]/40 sm:aspect-square sm:w-40">
        <Image src={story.coverImage} alt="" fill className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:p-4">
        <span className="text-xs text-[#4a3f35]/60">
          {series}
          {story.arcPart && story.arcTotal && (
            <>
              {" "}
              · {arc && <>{arc} · </>}
              {formatArcPart(locale, story.arcPart, story.arcTotal)}
            </>
          )}
        </span>
        <span className="text-xs text-[#4a3f35]/60">{story.publishedDate}</span>
        <h3 className="text-sm font-bold sm:text-base">{title}</h3>
        <p className="text-xs text-[#4a3f35]/70 sm:text-sm">{summary}</p>
      </div>
    </Link>
  );
}
