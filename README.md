# Greener-Dalii · greenerai.top

> From model weights to the final pixel.
> 从模型权重，到最终像素。

Greener-Dalii (格润达理) is an AI-native engineering and design studio team. We re-architect workflows and products around what AI can actually do today — combining model-level engineering rigor with studio-grade interface craft (`greenerdalii.top`).

- **Live site**: https://greenerai.top/
- **中文站**: https://greenerai.top/zh/
- **Design Studio**: https://greenerdalii.top
- **Contact**: hi@greenerai.top

## Development

```bash
pnpm install
pnpm dev        # local dev at http://localhost:4322
pnpm build      # static build → ./dist
pnpm preview    # preview the built site
pnpm typecheck  # astro check (target 0 errors / 0 warnings)
```

## Architecture & Stack

- **Astro 6** (static output) + **TailwindCSS v4** (`@tailwindcss/vite`)
- **Typography**: Self-hosted `Instrument Serif` (EN display) + `Noto Serif SC` (ZH display, unicode-range chunked & loaded only on ZH routes) + `Inter` + `JetBrains Mono`
- **Design System**: Cinema polarity (`Obsidian #080b09` ↔ `Alabaster #f6f7f4` + `Forest #0a6c4b` / `Signal Emerald #2ee59d`)
- **Interactive Workbench**:
  - `HeroStage.astro` — Interactive optical architectural field canvas derived from `logomark.svg`
  - `ShiftMorph.astro` — Live `AI-Retrofitted` ⇄ `AI-Native` workflow morph comparison
  - `LiveWorkbench.astro` — Playable instruments for Paradee-zh, Shift-Router, Karpathy LLM Wiki, and OpenTTD Agent, each with expandable verifiable source receipts
  - `CraftSection.astro` — AI Systems Engineering × Design Studio
  - `FieldNotes.astro` — Live Content Collections bridge to `/blog/`
  - `DoorFinale.astro` — Obsidian closing stage + one-click copy email
- **i18n**: Native bilingual EN (`/`) + ZH (`/zh/`) via `src/i18n/locales/{en,zh,types}.ts`
- **Blog**: Astro Content Collections (`src/content/blog/{en,zh}/`) + RSS feeds (`/rss.xml`, `/zh/rss.xml`)
