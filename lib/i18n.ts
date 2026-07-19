// locale 相关工具函数：合法性校验、路径生成等。
// 不依赖 next-intl 等重型 i18n 库的服务端能力，保持静态导出兼容（见文档2 §四）。

export const locales = ["zh", "ja", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh";

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * 把任意路径（可能已带 locale 前缀，也可能不带）转换成指向目标 locale 的路径。
 * 例："/ja/characters/gyuuba", "zh" -> "/zh/characters/gyuuba"
 *     "/", "en" -> "/en/"
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length > 0 && isValidLocale(segments[0])) {
    segments[0] = targetLocale;
  } else {
    segments.unshift(targetLocale);
  }

  return `/${segments.join("/")}/`;
}

export const localeLabels: Record<Locale, string> = {
  zh: "中文",
  ja: "日本語",
  en: "English",
};
