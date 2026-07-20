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

// 句读分隔符：假名注音与汉字里对应位置保留相同的标点，可以用它们把长段落
// 切成多个 <ruby> 片段。浏览器不会在单个 <ruby> 内部换行，一整段话放进
// 一个 <ruby> 会在窄屏下把整行撑爆（详见角色详情页 furigana 溢出问题）；
// 切成多段后，浏览器可以在片段之间正常换行。
const SEGMENT_DELIMITER = /(?<=[。、！？!?」—])/;

function splitAlignedSegments(
  kanji: string,
  ruby: string
): Array<{ kanji: string; ruby: string }> | null {
  const kanjiParts = kanji.split(SEGMENT_DELIMITER).filter(Boolean);
  const rubyParts = ruby.split(SEGMENT_DELIMITER).filter(Boolean);
  if (kanjiParts.length !== rubyParts.length) return null;
  return kanjiParts.map((part, i) => ({ kanji: part, ruby: rubyParts[i] }));
}

function renderJaText(content: JaText, keyPrefix: string): ReactNode {
  if (typeof content === "string") {
    return renderMarkedString(content, keyPrefix);
  }
  const segments = splitAlignedSegments(content.kanji, content.ruby);
  if (!segments || segments.length <= 1) {
    return (
      <ruby>
        {content.kanji}
        <rt>{content.ruby}</rt>
      </ruby>
    );
  }
  return segments.map((seg, i) => (
    <ruby key={`${keyPrefix}-${i}`}>
      {seg.kanji}
      <rt>{seg.ruby}</rt>
    </ruby>
  ));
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
