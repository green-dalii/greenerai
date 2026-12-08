# AGENTS.md — Greener-Dalii 官网（greenerai）

格润达理（Greener-Dalii）公司官网。**定位 = AI 工程 × 设计工作室（AI-native systems & studio craft）**，设计业务主站位于 greenerdalii.top。

## 核心定位与设计原则

- **核心主张**：
  - EN: `From model weights to the final pixel.`
  - ZH: `从模型权重，到最终像素。`
- **视觉节奏（影院级明暗对比）**：Obsidian 深黑曜石暗场开篇（`#080b09`）→ Alabaster 高定美术纸亮场交互实验室（`#f6f7f4` / `#ffffff`，内嵌深色精密仪器屏 `#0f1411`）→ Obsidian 深邃收尾与统一暗色页脚。
- **字体角色**：
  - 英文 Display：`Instrument Serif`（正体 + 翡翠斜体强调）
  - 中文 Display：自托管 `Noto Serif SC`（经 `ZhFonts.astro` 仅在中文页按 unicode-range 分片加载）
  - 正文 / UI：`Inter` + 中文高优无衬线
  - 数据 / 坐标：`JetBrains Mono`（`tabular-nums`，中文标签不进等宽字体）
- **LOGO**：必须沿用官方 `public/logomark.svg` 与 `public/wordmark.svg`（`Brand.astro`），暗底自动反相。
- **语言与审美红线**：
  - 中英各自独立母语写作，拒绝翻译腔；
  - 拒绝说教、自虐、抑郁账本腔，拒绝行业黑话（赋能、闭环、抓手、落地、颗粒度等）；
  - 不写人数炫耀、不编造客户案例或数据；所有公开指标均来自 2026-12-07 核验的权威源，并保留可展开的核验凭据与坦诚技术边界。
- **联系方式**：`hi@greenerai.top`。

## 页面与组件结构

```
src/
  styles/global.css              Tailwind v4 @theme 令牌 + 全站排版与博客阅读契约
  i18n/locales/{en,zh,types}.ts  唯一文案字典（中英同步）
  layouts/                       Base / BlogIndexLayout / BlogPostLayout
  components/
    Brand / Nav / Footer / LanguageSwitch / OgCard / ZhFonts
    home/
      HeroStage.astro            Act 1：暗场交互光学网 + 主标题 + 核验遥测条
      ShiftMorph.astro           Act 2：贴片改造 ⇄ AI 原生重构 物理交互形变演示
      LiveWorkbench.astro        Act 3：4 件开源作品交互仪器 + 核验凭据抽屉
      CraftSection.astro         Act 4：AI 工程 × 设计工作室 双翼合流与合作方式
      FieldNotes.astro           Act 5：动态桥接 /blog/ 文章
      DoorFinale.astro           Act 6：暗场收尾 + 一键复制邮箱
  scripts/motion.ts              GSAP + IntersectionObserver 动效与导航高亮（无 JS 兜底）
```

## 常用命令

- `pnpm dev`（默认端口 **4322**，启动前先检查 `lsof -iTCP:4322 -sTCP:LISTEN`）
- `pnpm typecheck`（目标 0 errors / 0 warnings）
- `pnpm build` / `pnpm preview`
