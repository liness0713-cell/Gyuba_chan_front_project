import fs from "node:fs";
import path from "node:path";
import type { Locale } from "./i18n";

// 内容数据类型 + 读取 content/ 目录 JSON 的工具函数。
// 均只在构建期（Server Component / generateStaticParams）调用，
// 新增角色/故事只需要加数据文件，不需要碰这里的代码（见文档2 §一）。

/**
 * 日语文本的两种写法（见文档3 §一 / §二）：
 * - 纯字符串：可能内含 `[汉字:假名]` 行内标记语法，由 RubyText 解析
 * - { kanji, ruby }：整段只有一个读音，直接渲染成一个 <ruby> 包裹全文
 */
export type JaText = string | { kanji: string; ruby: string };

/** 无需注音的三语字段（如 species） */
export interface PlainLocalized {
  zh: string;
  ja: string;
  en: string;
}

/** 需要注音的三语字段（如 name / tagline / catchphrase） */
export interface RubyLocalized {
  zh: string;
  ja: JaText;
  en: string;
}

/** 分段落的三语字段（如 bio） */
export interface RubyLocalizedParagraphs {
  zh: string[];
  ja: JaText[];
  en: string[];
}

/**
 * 故事正文中的图文混排图片块。三语 content 数组里同一下标处放同样的
 * 图片块（图片本身不分语言，alt 可按语言各自填写），渲染时统一套用
 * globals.css 里的 `.story-inline-image`（见 app/[locale]/stories/[slug]/page.tsx）。
 */
export interface StoryImageBlock {
  type: "image";
  src: string;
  alt?: string;
}

export type StoryParagraph = string | StoryImageBlock;
export type StoryJaParagraph = JaText | StoryImageBlock;

export function isStoryImageBlock(
  paragraph: StoryParagraph | StoryJaParagraph
): paragraph is StoryImageBlock {
  return typeof paragraph === "object" && paragraph !== null && "type" in paragraph && paragraph.type === "image";
}

/** 故事正文：段落文本与图文混排图片块混合排列 */
export interface StoryContent {
  zh: StoryParagraph[];
  ja: StoryJaParagraph[];
  en: StoryParagraph[];
}

export interface CharacterRelation {
  targetSlug: string;
  label: RubyLocalized;
}

export interface CharacterImages {
  portrait: string;
  icon: string;
  gallery: string[];
}

export type CharacterStatus = "official" | "reserve";

export interface Character {
  slug: string;
  status: CharacterStatus;
  displayOrder: number;
  species: PlainLocalized;
  name: RubyLocalized;
  tagline: RubyLocalized;
  colorTheme: string;
  bio: RubyLocalizedParagraphs;
  catchphrase: RubyLocalized;
  relations: CharacterRelation[];
  images: CharacterImages;
  appearsInStories: string[];
}

export interface Story {
  slug: string;
  episodeNumber: number;
  series: RubyLocalized;
  /** 季/子系列（如科普篇下的具体主题），旧故事没有这个字段（见第6集起的新结构） */
  arc?: RubyLocalized;
  /** 本集在所在季内是第几集，与 arcTotal 搭配使用 */
  arcPart?: number;
  /** 所在季总共有几集 */
  arcTotal?: number;
  title: RubyLocalized;
  publishedDate: string;
  summary: RubyLocalized;
  coverImage: string;
  featuredCharacters: string[];
  content: StoryContent;
}

export interface SiteMeta {
  siteName: RubyLocalized;
  slogan: RubyLocalized;
  nav: Record<string, PlainLocalized>;
  footerNav: Record<string, PlainLocalized>;
  furiganaToggle: { show: PlainLocalized; hide: PlainLocalized };
}

const CONTENT_DIR = path.join(process.cwd(), "content");

function readJsonFilesInDir<T>(dirPath: string): T[] {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dirPath, file), "utf-8");
      return JSON.parse(raw) as T;
    });
}

export function getOfficialCharacters(): Character[] {
  return readJsonFilesInDir<Character>(
    path.join(CONTENT_DIR, "characters", "official")
  ).sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getReserveCharacters(): Character[] {
  return readJsonFilesInDir<Character>(
    path.join(CONTENT_DIR, "characters", "reserve")
  ).sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getAllCharacters(): Character[] {
  return [...getOfficialCharacters(), ...getReserveCharacters()];
}

export function getAllCharacterSlugs(): string[] {
  return getAllCharacters().map((c) => c.slug);
}

export function getCharacterBySlug(slug: string): Character | undefined {
  return getAllCharacters().find((c) => c.slug === slug);
}

export function getAllStories(): Story[] {
  return readJsonFilesInDir<Story>(path.join(CONTENT_DIR, "stories")).sort(
    (a, b) => a.episodeNumber - b.episodeNumber
  );
}

export function getAllStorySlugs(): string[] {
  return getAllStories().map((s) => s.slug);
}

export function getStoryBySlug(slug: string): Story | undefined {
  return getAllStories().find((s) => s.slug === slug);
}

export function getStoriesByCharacterSlug(slug: string): Story[] {
  return getAllStories().filter((s) => s.featuredCharacters.includes(slug));
}

/** 「第X集 · 共Y集」这类季内进度文案，供故事列表卡片和详情页共用 */
export function formatArcPart(locale: Locale, part: number, total: number): string {
  if (locale === "ja") return `第${part}話 · 全${total}話`;
  if (locale === "en") return `Part ${part} of ${total}`;
  return `第${part}集 · 共${total}集`;
}

export function getSiteMeta(): SiteMeta {
  const raw = fs.readFileSync(
    path.join(CONTENT_DIR, "site-meta.json"),
    "utf-8"
  );
  return JSON.parse(raw) as SiteMeta;
}

const HERO_IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];
const HERO_IMAGES_DIR = path.join(process.cwd(), "public", "images", "hero");
const HERO_FALLBACK_IMAGES = ["/images/shared/family-photo.png"];

/**
 * 首页 Hero 轮播图：读取 public/images/hero/ 目录下的图片，有几张显示几张，
 * 按文件名排序。目录为空或不存在时回退到占位家族合影。
 * 同名图片存在多种格式时（如 hero1.png 和 hero1.webp 并存），优先使用 .webp，避免重复展示。
 */
export function getHeroImages(): string[] {
  if (!fs.existsSync(HERO_IMAGES_DIR)) return HERO_FALLBACK_IMAGES;
  const byStem = new Map<string, string>();
  for (const file of fs.readdirSync(HERO_IMAGES_DIR)) {
    const ext = path.extname(file).toLowerCase();
    if (!HERO_IMAGE_EXTENSIONS.includes(ext)) continue;
    const stem = file.slice(0, -ext.length);
    const existing = byStem.get(stem);
    if (!existing || (ext === ".webp" && path.extname(existing).toLowerCase() !== ".webp")) {
      byStem.set(stem, file);
    }
  }
  const files = [...byStem.values()].sort();
  if (files.length === 0) return HERO_FALLBACK_IMAGES;
  return files.map((file) => `/images/hero/${file}`);
}
