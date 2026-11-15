import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sortByDateDesc } from '../lib/blog';
import { getDict } from '../i18n';

export const prerender = true;

const escapeXml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/**
 * EN feed. 不依赖 @astrojs/rss：站点只有两三种字段，手写 XML 比多一个依赖更容易审。
 * 描述用 dek（不是正文）—— feed 是「知道有新文章」的入口，正文留在站上读。
 */
const dict = getDict('en');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://greenerai.top');
  const posts = (await getCollection('blogEn', ({ data }) => !data.draft)).sort(sortByDateDesc);

  const items = posts
    .map((post) => {
      const url = new URL(`/blog/${post.id}/`, base).toString();
      const tags = post.data.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${post.data.publishedAt.toUTCString()}</pubDate>
      <description>${escapeXml(post.data.dek)}</description>
${tags}
    </item>`;
    })
    .join('\n');

  const lastBuild = posts[0]?.data.publishedAt.toUTCString() ?? new Date().toUTCString();
  const feedUrl = new URL('/rss.xml', base).toString();
  const blogUrl = new URL('/blog/', base).toString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(dict.blog.rssTitle)}</title>
    <link>${blogUrl}</link>
    <description>${escapeXml(dict.blog.meta.description)}</description>
    <language>en</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
