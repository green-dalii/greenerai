import type { CollectionEntry } from 'astro:content';

/**
 * Blog 的共享逻辑 —— 页面、RSS、结构化数据都用同一份，避免三处各算各的。
 * 这里不写任何文案：所有展示文字仍来自 `src/i18n/locales/*.ts`。
 */

export type BlogLocale = 'en' | 'zh';
export type BlogEntry = CollectionEntry<'blogEn'> | CollectionEntry<'blogZh'>;

export const BLOG_COLLECTION = {
  en: 'blogEn',
  zh: 'blogZh',
} as const satisfies Record<BlogLocale, 'blogEn' | 'blogZh'>;

/** 文章路径（静态路由，保留尾斜杠，与全站 canonical 一致） */
export function postPath(locale: BlogLocale, slug: string): string {
  return locale === 'zh' ? `/zh/blog/${slug}/` : `/blog/${slug}/`;
}

export function blogIndexPath(locale: BlogLocale): string {
  return locale === 'zh' ? '/zh/blog/' : '/blog/';
}

/** 最新在前。日期相同则按 slug 兜底，保证构建结果稳定。 */
export function sortByDateDesc<T extends { data: { publishedAt: Date }; id: string }>(
  a: T,
  b: T,
): number {
  const delta = b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf();
  return delta !== 0 ? delta : a.id.localeCompare(b.id);
}

/**
 * 阅读时长：中英分别按字/词计，代码块与链接目标不计入。
 * 中文 320 字/分钟、英文 230 词/分钟，向上取整，最少 1 分钟。
 * 这是工程估算，不是精确测量；显示为整数，不做「快读/慢读」之类的渲染。
 */
export function estimateReadingTime(body: string | undefined, locale: BlogLocale): number {
  if (!body) return 1;

  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ');

  if (locale === 'zh') {
    const cjk = (text.match(/[\u3400-\u9fff]/g) ?? []).length;
    const words = (
      text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []
    ).length;
    return Math.max(1, Math.round(cjk / 320 + words / 230));
  }

  const words = (text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []).length;
  return Math.max(1, Math.ceil(words / 230));
}

/** 词数 / 字数（结构化数据用；中文按字数，英文按词数） */
export function countWords(body: string | undefined, locale: BlogLocale): number {
  if (!body) return 0;
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ');

  if (locale === 'zh') {
    return (text.match(/[\u3400-\u9fff]/g) ?? []).length;
  }
  return (text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []).length;
}

/**
 * 日期显示：EN 用 `14 Nov 2026`（编辑式短月），ZH 用 `2026 年 11 月 14 日`。
 * 统一按 UTC 格式化 —— frontmatter 只写日期，构建机时区不应改变展示。
 */
export function formatDate(date: Date, locale: BlogLocale): string {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-GB', {
    year: 'numeric',
    month: locale === 'zh' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** ISO 8601（datePublished / dateModified / `<time datetime>`） */
export function isoDate(date: Date): string {
  return date.toISOString();
}
