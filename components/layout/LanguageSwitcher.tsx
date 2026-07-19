"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabels, switchLocalePath, type Locale } from "@/lib/i18n";

interface LanguageSwitcherProps {
  currentLocale: Locale;
}

// 只是把当前路径的 locale 段替换成目标语言做纯前端跳转，不涉及服务端判断（见文档2 §四）。
export default function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const pathname = usePathname() || "/";

  return (
    <div className="flex items-center gap-1 text-xs sm:gap-1.5 sm:text-sm">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={switchLocalePath(pathname, locale)}
          className={
            locale === currentLocale
              ? "rounded-full bg-[#4a3f35] px-2 py-1 text-white"
              : "rounded-full px-2 py-1 text-[#4a3f35]/60 hover:text-[#4a3f35]"
          }
        >
          {localeLabels[locale]}
        </Link>
      ))}
    </div>
  );
}
