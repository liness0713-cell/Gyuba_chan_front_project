"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import RubyText from "@/components/story/RubyText";
import LanguageSwitcher from "./LanguageSwitcher";
import FuriganaToggle from "./FuriganaToggle";
import type { Locale } from "@/lib/i18n";
import type { SiteMeta } from "@/lib/content";

interface HeaderProps {
  locale: Locale;
  siteMeta: SiteMeta;
}

const NAV_ITEMS: Array<{ key: keyof SiteMeta["nav"]; path: string }> = [
  { key: "home", path: "" },
  { key: "characters", path: "characters/" },
  { key: "stories", path: "stories/" },
  { key: "about", path: "about/" },
];

export default function Header({ locale, siteMeta }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [furiganaVisible, setFuriganaVisible] = useState(false);

  useEffect(() => {
    // 根 layout 无法根据 [locale] 动态设置 <html lang>，这里挂载后纠正。
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.body.classList.toggle("no-furigana", !furiganaVisible);
  }, [furiganaVisible]);

  return (
    <header className="sticky top-0 z-20 border-b border-[#4a3f35]/10 bg-[#fff9f0]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href={`/${locale}/`} className="text-base font-bold sm:text-lg">
          {locale === "ja" ? (
            <RubyText content={siteMeta.siteName.ja} />
          ) : locale === "en" ? (
            siteMeta.siteName.en
          ) : (
            siteMeta.siteName.zh
          )}
        </Link>

        {/* 桌面导航：md 及以上横向展开完整导航 */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={`/${locale}/${item.path}`}
              className="text-sm hover:opacity-70"
            >
              {siteMeta.nav[item.key][locale]}
            </Link>
          ))}
          <LanguageSwitcher currentLocale={locale} />
          <FuriganaToggle
            locale={locale}
            labels={siteMeta.furiganaToggle}
            visible={furiganaVisible}
            onToggle={() => setFuriganaVisible((v) => !v)}
          />
        </nav>

        {/* 移动端：< md 收起为汉堡菜单 */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1 md:hidden"
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-3 border-t border-[#4a3f35]/10 px-4 py-4 md:hidden">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={`/${locale}/${item.path}`}
              className="text-sm"
              onClick={() => setMenuOpen(false)}
            >
              {siteMeta.nav[item.key][locale]}
            </Link>
          ))}
          <div className="flex items-center justify-between pt-2">
            <LanguageSwitcher currentLocale={locale} />
            <FuriganaToggle
              locale={locale}
              labels={siteMeta.furiganaToggle}
              visible={furiganaVisible}
              onToggle={() => setFuriganaVisible((v) => !v)}
            />
          </div>
        </nav>
      )}
    </header>
  );
}
