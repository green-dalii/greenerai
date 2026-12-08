// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://greenerai.top',
  output: 'static',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', zh: 'zh-CN' },
      },
      filter: (page) => !page.includes('/og-card') && !page.includes('/404'),
      serialize(item) {
        const links = Array.isArray(item.links) ? item.links : [];
        const enUrl = links.find((l) => l.lang === 'en')?.url ?? item.url;
        item.links = [
          ...links.filter((l) => l.lang !== 'x-default'),
          { lang: 'x-default', url: enUrl },
        ];
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    assets: 'assets',
    inlineStylesheets: 'auto',
  },
});
