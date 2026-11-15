# Greener-Dalii · greenerai.top

> The demo is easy now. Shipping is the work.
> Demo 谁都会做。难的是落地。

Greener-Dalii (格润达理) is an AI product studio. We design and build AI products — model, agent, interface, deploy — and show what it took, including what didn't work. Two practices: this AI product track and a design studio. Most tools are open source; every publishable number is traced to its source.

- **Live site**: https://greenerai.top/
- **中文站**: https://greenerai.top/zh/
- **Design studio (parallel track)**: https://greenerdalii.top
- **Tooling (open)**: [dsh-plugin-dev-skill](https://github.com/green-dalii/dsh-plugin-dev-skill) — an MIT agent skill for building DeepSeek Harness plugins.

## Development

```bash
pnpm install
pnpm dev        # local dev at http://localhost:4322
pnpm build      # static build → ./dist
pnpm preview    # preview the built site
pnpm typecheck  # astro check: type-check + a11y/lint, target 0/0/0
pnpm build && sh scripts/check-scope.sh  # scope law check
```

> The dev server runs on **4322** (4321 is usually taken by greenerdalii.studio). Before starting, check whether a server is already listening: `lsof -iTCP:4322 -sTCP:LISTEN` and reuse it.

## Stack

- [Astro 6](https://astro.build) — static output
- [TailwindCSS v4](https://tailwindcss.com) — `@tailwindcss/vite`, CSS-first `@theme` tokens
- Built-in i18n — `defaultLocale: 'en'` (no prefix) + `zh` (`/zh/`)
- Content Collections — Markdown blog (`blogEn` / `blogZh`, `glob` loader, zod schema)
- Dictionaries: `src/i18n/locales/{en,zh}.ts` (types in `types.ts`, helper in `i18n/index.ts`)
- Fonts (self-hosted via `@fontsource`): Instrument Serif (display) / Inter (UI) / JetBrains Mono (code)
- Motion: GSAP + IntersectionObserver, contract in `src/scripts/motion.ts` (respects `prefers-reduced-motion`)

## Contracts

- [`SPEC.md`](./SPEC.md) — full content narrative, color tokens, component specs, copy rules.
- [`COPY-V2.md`](./COPY-V2.md) — the approved copy deck for the 2026-11 rewrite (EN/ZH, voice rules, section-by-section).
- [`AGENTS.md`](./AGENTS.md) — collaboration conventions, banned-word list, brand and copy red lines.
- [`DESIGN-mistral.ai.md`](./DESIGN-mistral.ai.md) — visual structure reference (Mistral editorial layout adapted to the Greener-Dalii green system).

## Source of truth for numbers (Proof section)

| Number | Authoritative source |
|---|---|
| Karpathy LLM Wiki — 71,371 downloads | `obsidianmd/obsidian-releases` `community-plugin-stats.json` (`karpathywiki.downloads`) |
| Karpathy LLM Wiki — 794 ★ | GitHub API |
| Shift-Router — 2,110 downloads/month (pi 882 + dsh 1,228) | `api.npmjs.org/downloads/point/last-month/{pi,dsh}-shift-router` |
| Shift-Router — 0 deps / 669 kB unpacked | npm registry `dependencies` / `dist.unpackedSize` |
| Paradee-zh — 8.46 MB / 33.2× 1T / 6/6 | `paradee-zh` README + ROADMAP + baseline manifest (internal) |
| OpenTTD agent — 8–20% power / 70% no delivery | `openttd-agent` README + SPEC |

Numbers are build-time constants in the dictionaries. Change them only after re-checking the source above. Last verified: 2026-11-15.

## Layout

```
src/
  content.config.ts                Content Collections (blogEn / blogZh)
  content/blog/{en,zh}/            Markdown posts; same filename = same post
  i18n/locales/{en,zh,types}.ts    Copy dictionaries + type contract
  i18n/index.ts                    getDict helper
  layouts/Base.astro               Root layout (head / Nav / Footer / slot)
  layouts/BlogIndexLayout.astro    Blog masthead + entry list
  layouts/BlogPostLayout.astro     Post header / TOC / prose / author / share
  lib/blog.ts                      Reading time, dates, paths, sorting
  components/                      Hero / How / Creed / Proof / Organism / Open
                                   ProofCard / ModelCard / HarnessFlow / Ledger
                                   Nav / Footer / Brand / LanguageSwitch
  components/blog/                 PostRow / TableOfContents / ShareLinks / AuthorCard
  pages/index.astro                EN homepage (/)
  pages/zh/index.astro             ZH homepage (/zh/)
  pages/investors.astro            EN quiet investor letter (/investors/)
  pages/zh/investors.astro         ZH quiet investor letter (/zh/investors/)
  pages/blog/{index,[slug]}.astro  EN blog (/blog/)
  pages/zh/blog/{index,[slug]}.astro  ZH blog (/zh/blog/)
  pages/rss.xml.ts                 EN RSS; zh/rss.xml.ts for ZH
  scripts/motion.ts                GSAP entrance + IntersectionObserver
  styles/global.css                Tailwind 4 @theme tokens + .prose-blog
public/
  llms.txt                         LLMs summary (llmstxt.org spec)
  llms-full.txt                    LLMs long-form reference
  favicon.svg, logomark.svg, wordmark.svg
  og-image.jpg, og-image-zh.jpg, apple-touch-icon.png
  robots.txt                       Crawler policy (GPTBot/ClaudeBot/... allowed)
```

## SEO / GEO

- `@astrojs/sitemap` produces `sitemap-index.xml` with `hreflang` alternates; `x-default` points to each page's own EN version.
- JSON-LD: `Organization` + `WebSite` + `BlogPosting` / `BreadcrumbList` on posts; two `SoftwareApplication` entities on the homepage only.
- `<link rel="canonical">` + `hreflang="en" / "zh-CN" / "x-default"`; article pages add `og:type=article` + `article:*`.
- RSS 2.0 feeds at `/rss.xml` and `/zh/rss.xml`.
- `robots.txt` explicitly allow-lists the major AI crawlers.
- `llms.txt` and `llms-full.txt` follow [llmstxt.org](https://llmstxt.org) format and list the blog section.

## Deployment

`astro.config.mjs` sets `site: 'https://greenerai.top'` (canonical origin). Update the site URL before deploying to a different domain.