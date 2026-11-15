import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Blog content — Astro Content Layer.
 *
 * 两个集合而不是一个集合 + `lang` 字段：
 * 路由本身已经按语言分成 `/blog/` 与 `/zh/blog/`，集合跟着路由分，
 * 类型里就不会出现「en 的文章混进 zh 列表」这种只能靠运行时过滤兜住的情况。
 * 文件名即 slug，两种语言同名 = 同一篇文章的两个版本（翻译回退也据此配对）。
 */
const blogSchema = z.object({
  title: z.string(),
  /** 导语：列表页与文章头部共用，也是 RSS / meta description 的默认值 */
  dek: z.string(),
  /** 栏目（Essay / Field note / ...），展示为 kicker */
  category: z.string(),
  tags: z.array(z.string()).default([]),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  /** 正文之外单独展示的一句，作为文章头部的「版画」——没有配图时的视觉锚点 */
  pullquote: z.string().optional(),
  author: z.string().default('Greener-Dalii'),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  /** 覆盖默认 SEO 标题/描述（默认用 title / dek） */
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  /** 覆盖默认分享卡（默认用站点按语言分流的 OG 图） */
  ogImage: z.string().optional(),
});

export const collections = {
  blogEn: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog/en' }),
    schema: blogSchema,
  }),
  blogZh: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog/zh' }),
    schema: blogSchema,
  }),
};
