import Link from "next/link";
import RubyText from "@/components/story/RubyText";
import type { Locale } from "@/lib/i18n";
import type { SiteMeta } from "@/lib/content";

interface FooterProps {
  locale: Locale;
  siteMeta: SiteMeta;
}

const FOOTER_ITEMS: Array<{ key: keyof SiteMeta["footerNav"]; path: string }> = [
  { key: "blog", path: "https://blog.gyuba-chan.com/" },
  { key: "creator", path: "about/creator/" },
  { key: "news", path: "news/" },
  { key: "contact", path: "contact/" },
  { key: "privacy", path: "privacy/" },
  { key: "terms", path: "terms/" },
];

const isExternalLink = (path: string) => /^https?:\/\//.test(path);

export default function Footer({ locale, siteMeta }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-[#4a3f35]/10 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <nav className="flex flex-wrap gap-x-4 gap-y-2">
          {FOOTER_ITEMS.map((item) =>
            isExternalLink(item.path) ? (
              <a
                key={item.key}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70"
              >
                {siteMeta.footerNav[item.key][locale]}
              </a>
            ) : (
              <Link
                key={item.key}
                href={`/${locale}/${item.path}`}
                className="hover:opacity-70"
              >
                {siteMeta.footerNav[item.key][locale]}
              </Link>
            )
          )}
        </nav>
        <p className="text-xs text-[#4a3f35]/60 sm:text-sm">
          &copy; {new Date().getFullYear()}{" "}
          {locale === "ja" ? (
            <RubyText content={siteMeta.siteName.ja} />
          ) : locale === "en" ? (
            siteMeta.siteName.en
          ) : (
            siteMeta.siteName.zh
          )}
        </p>
      </div>
    </footer>
  );
}
