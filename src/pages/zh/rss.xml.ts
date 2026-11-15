import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sortByDateDesc } from '../../lib/blog';
import { getDict } from '../../i18n';

export const prerender = true;

const escapeXml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/** ZH feed，与 /rss.xml 结构一致，只有语言与路径不同。 */
const dict = getDict('zh');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://greenerai.top');
  const posts = (await getCollection('blogZh', ({ data }) => !data.draft)).sort(sortByDateDesc);

  const items = posts
    .map((post) => {
      const url = new URL(`/zh/blog/${post.id}/`, base).toString();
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
  const feedUrl = new URL('/zh/rss.xml', base).toString();
  const blogUrl = new URL('/zh/blog/', base).toString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(dict.blog.rssTitle)}</title>
    <link>${blogUrl}</link>
    <description>${escapeXml(dict.blog.meta.description)}</description>
    <language>zh-CN</language>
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
