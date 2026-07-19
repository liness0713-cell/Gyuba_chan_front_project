import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getSiteMeta, type RubyLocalized } from "@/lib/content";
import { locales, isValidLocale, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function plainTitle(locale: Locale, field: RubyLocalized): string {
  if (locale === "en") return field.en;
  if (locale === "zh") return field.zh;
  return typeof field.ja === "string" ? field.ja : field.ja.kanji;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const siteMeta = getSiteMeta();
  return {
    title: plainTitle(locale, siteMeta.siteName),
    description: plainTitle(locale, siteMeta.slogan),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }
  const siteMeta = getSiteMeta();

  return (
    <>
      <Header locale={locale} siteMeta={siteMeta} />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer locale={locale} siteMeta={siteMeta} />
    </>
  );
}
