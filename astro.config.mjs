// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// NOTE: site 域名占位（greenerai.top 为产品子域根，部署域名确定后更新）
export default defineConfig({
  site: 'https://greenerai.top',
  output: 'static',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', zh: 'zh-CN' },
      },
      // /og-card 是分享卡的渲染源（供截图用）、/404 本身是 noindex —— 都不进 sitemap
      filter: (page) => !page.includes('/og-card') && !page.includes('/404'),
      // @astrojs/sitemap 的 i18n 只按 locales 生成 alternate，不含 x-default。
      // 页面 head 已声明 x-default，sitemap 必须与页面一致；且 x-default 要指向
      // 该页自己的英文版，而不是永远指向首页（博客页会因此丢掉正确的默认语言）。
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
    // 代码块跟随站点亮色纸面，不用默认暗色主题
    shikiConfig: { theme: 'github-light' },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: false, // EN: /, ZH: /zh/
    },
  },
  build: {
    assets: 'assets',
    /* 全站只有 2 个页面、CSS 共 48KB（brotli 后 ~9KB）。
       两个 render-blocking 样式表各要一个 RTT，比内联进 HTML 更贵。 */
    inlineStylesheets: 'always',
  },
});
