"use client";

import type { Locale } from "@/lib/i18n";
import type { PlainLocalized } from "@/lib/content";

interface FuriganaToggleProps {
  locale: Locale;
  labels: { show: PlainLocalized; hide: PlainLocalized };
  visible: boolean;
  onToggle: () => void;
}

// 仅日语模式显示；点击切换 <body class="no-furigana">，配合 globals.css 里的
// `body.no-furigana rt { display: none }` 规则控制假名显隐（见文档2 §五）。
// 显隐状态由父组件 Header 统一持有（见 Header.tsx），避免桌面导航和手机汉堡菜单
// 里的两份实例各自维护状态、互相覆盖 body class 的问题。
export default function FuriganaToggle({
  locale,
  labels,
  visible,
  onToggle,
}: FuriganaToggleProps) {
  if (locale !== "ja") return null;

  const label = visible ? labels.hide.ja : labels.show.ja;

  return (
    <button
      type="button"
      onClick={onToggle}
      className="rounded-full border border-current/40 px-3 py-1 text-xs sm:text-sm"
      aria-pressed={visible}
    >
      {label}
    </button>
  );
}
