# SPEC.md — Greener-Dalii Website Design & Architecture

## 1. Brand Positioning & Voice
- **Identity**: Greener-Dalii (格润达理) — **AI Engineering × Design Studio** under one roof.
- **Core Proposition**: `From model weights to the final pixel.` / `从模型权重，到最终像素。`
- **Tone**: Sharp, confident, effortless, intellectually magnetic. Zero lecturing, zero self-flagellation, zero corporate buzzwords, zero fake claims. Independent native writing in EN and ZH.
- **Truthfulness**: Every published figure is verified against authoritative sources (2026-12-07) and paired with an expandable verification receipt and honest engineering boundary. No headcount boasts, no fabricated client case studies.

## 2. Visual System — Obsidian × Alabaster × Signal Emerald
- **Cinema Rhythm**: Dark Obsidian Hero (`#080b09`) → Light Alabaster Gallery (`#f6f7f4` / `#ffffff`) with dark recessed Leica-grade instrument bays (`#0f1411`) → Dark Obsidian Finale & Footer (`#080b09`).
- **Adaptive Header**: `Nav.astro` probes `[data-nav-theme="dark"]` bands dynamically and smoothly switches surface, ink, active underline, and inverted official `logomark.svg` + `wordmark.svg`.
- **Typography**:
  - EN Display: `Instrument Serif` (regular + true italic emerald accent)
  - ZH Display: Self-hosted `Noto Serif SC` (500/600, unicode-range chunked via `ZhFonts.astro`, loaded strictly on ZH pages)
  - Body / UI: `Inter` + PingFang SC / Noto Sans CJK SC
  - Telemetry / Code: `JetBrains Mono` (`tabular-nums`, never applied to CJK labels)

## 3. Homepage Structure (6 Organic Acts)
1. `HeroStage.astro` (`#top`, dark) — Optical architectural field canvas + monumental H1 + verified telemetry strip
2. `ShiftMorph.astro` (`#shift`, light) — Tactile `AI-Retrofitted` ⇄ `AI-Native` workflow morph + 3 architectural pillars
3. `LiveWorkbench.astro` (`#work`, light) — 4 playable exhibits (Paradee-zh 35× CPU oscilloscope, Shift-Router probabilistic prompt sandbox, Karpathy LLM Wiki optical citation lens, OpenTTD Agent profit/boundary telemetry deck) + expandable source receipts
4. `CraftSection.astro` (`#craft`, light) — Two Wings, One Hand (`greenerai.top` × `greenerdalii.top`) + collaboration approach
5. `FieldNotes.astro` (`#writing`, light) — Dynamic Content Collections preview linking into `/blog/`
6. `DoorFinale.astro` (`#contact`, dark) — Obsidian finale + one-click copy `hi@greenerai.top` + unified dark `Footer.astro`

## 4. Verified Data Sources (Checked 2026-12-07)
| Artifact | Verified Figures | Source |
|---|---|---|
| Paradee-zh | 8.46 MB int8 ONNX · 7.885M params (from 82M) · 35–37× 1T CPU · ZH CER 8.49% / EN WER 3.31% / Mix CER 3.79% · −0.38 MOS vs teacher · Apache-2.0 | `green-dalii/paradee-zh` README & Hugging Face |
| Shift-Router | 2,156 downloads/30d (pi 893 + dsh 1,263) · 0 runtime deps · 710 KB unpacked · MIT | npm downloads & registry API |
| Karpathy LLM Wiki | 76,894 Obsidian downloads · 837★ · 100 forks · Apache-2.0 | `obsidianmd/obsidian-releases` + GitHub API (`GD4AI/obsidian-llm-wiki`) |
| OpenTTD Agent | Profitable runs: +14.13/day (151d, +2,134); Gate runs +20.66 / +36.90 / +36.91/day (2,188 / 2,459 / 2,496 delivered); Memory A/B: 4 run → 2 valid, CV 1.12, `not determinable` (~500 pairs for +20%; 5v5 power 8–20%) · MIT | `green-dalii/openttd-agent` ROADMAP & SPEC |
