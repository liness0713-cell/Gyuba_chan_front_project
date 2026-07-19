import type { ReactNode, ElementType } from "react";
import type { JaText } from "@/lib/content";

// 解析 `[汉字:假名]` 行内标记语法，渲染为 <ruby><rt> 结构（见文档2 §五、文档3 §二）。
const RUBY_PATTERN = /\[([^\]:]+):([^\]]+)\]/g;

function renderMarkedString(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  RUBY_PATTERN.lastIndex = 0;
  while ((match = RUBY_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <ruby key={`${keyPrefix}-${i++}`}>
        {match[1]}
        <rt>{match[2]}</rt>
      </ruby>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function renderJaText(content: JaText, keyPrefix: string): ReactNode {
  if (typeof content === "string") {
    return renderMarkedString(content, keyPrefix);
  }
  return (
    <ruby>
      {content.kanji}
      <rt>{content.ruby}</rt>
    </ruby>
  );
}

interface RubyTextProps {
  content: JaText;
  as?: ElementType;
  className?: string;
}

/**
 * 渲染带假名注音的日语文本。支持两种输入：
 * - 纯字符串（内含 `[汉字:假名]` 标记，如故事正文）
 * - { kanji, ruby } 对象（整段一个读音，如角色名/口头禅）
 *
 * 假名的显示/隐藏由 FuriganaToggle 切换 <body class="no-furigana"> 控制，
 * 这里不需要关心显隐逻辑。
 */
export default function RubyText({
  content,
  as: Tag = "span",
  className,
}: RubyTextProps) {
  return <Tag className={className}>{renderJaText(content, "rt")}</Tag>;
}
