import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n";

// 根路径 "/" 本身不带语言前缀，静态导出时重定向到默认语言首页。
export default function RootPage() {
  redirect(`/${defaultLocale}/`);
}
