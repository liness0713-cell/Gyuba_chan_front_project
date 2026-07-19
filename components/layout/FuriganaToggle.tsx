"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { PlainLocalized } from "@/lib/content";

interface FuriganaToggleProps {
  locale: Locale;
  labels: { show: PlainLocalized; hide: PlainLocalized };
}

// 仅日语模式显示；点击切换 <body class="no-furigana">，配合 globals.css 里的
// `body.no-furigana rt { display: none }` 规则控制假名显隐（见文档2 §五）。
export default function FuriganaToggle({ locale, labels }: FuriganaToggleProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("no-furigana", !visible);
    return () => {
      document.body.classList.remove("no-furigana");
    };
  }, [visible]);

  if (locale !== "ja") return null;

  const label = visible ? labels.hide.ja : labels.show.ja;

  return (
    <button
      type="button"
      onClick={() => setVisible((v) => !v)}
      className="rounded-full border border-current/40 px-3 py-1 text-xs sm:text-sm"
      aria-pressed={visible}
    >
      {label}
    </button>
  );
}
