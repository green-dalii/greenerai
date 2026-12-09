# AGENTS.md — Greener-Dalii 官网（greenerai）

格润达理（Greener-Dalii）公司官网。**定位 = AI 工程 × 设计工作室（AI-native systems & studio craft）**，设计业务主站位于 greenerdalii.top。

## 核心定位与设计原则

- **核心主张**：
  - EN: `From model weights to the final pixel.`
  - ZH: `从模型权重，到最终像素。`
- **影院级 Scrollytelling 架构（5 乐章连续叙事）**：
  - **Movement I — The Aperture（`OpeningStage.astro`）**：360vh 粘性滚动影院 + 实时 Three.js 自定义 Fresnel 着色器 3D 光学流形，随滚动拆解/合流并绽放 Alabaster 光圈转场。
  - **Movement II — The Compression（`ParadeeStage.astro`）**：随滚动从 82M 塌缩至 8.46 MB 的声学镜头雕塑 + 深色 Leica 声学试听台（中英共享 178 词表与 138ms vs 5.0s 单核极速对比）。
  - **Movement III — The Signal & The Vault（`ToolsSpread.astro`）**：Shift-Router 可拖动置信度阈值 `τ` 概率曲线台 + Karpathy LLM Wiki 动态 SVG 光学贝塞尔溯源丝线。
  - **Movement IV — The Darkroom（`SimulationStage.astro`）**：定制暗房地形视差摄影 + OpenTTD 自主盈利实绩 + 可拖动样本量的统计功效交互沙盘（CV = 1.12，从 5v5 到 ~500 对直观体验信号分离）。
  - **Movement V — One House, Two Hands & Finale（`StudioAndFinale.astro`）**：Obsidian × Alabaster 光学接缝双联画（`greenerai.top` × `greenerdalii.top`）+ 深度文章索引 + 深黑曜石收尾与一键复制邮箱。
- **字体角色**：
  - 英文 Display：`Instrument Serif`（正体 + 翡翠斜体强调）
  - 中文 Display：自托管 `Noto Serif SC`（经 `ZhFonts.astro` 仅在中文页按 unicode-range 分片加载）
  - 正文 / UI：`Inter` + 中文高优无衬线
  - 数据 / 坐标：`JetBrains Mono`（`tabular-nums`，中文标签不进等宽字体）
- **LOGO**：沿用官方 `public/logomark.svg` 与 `public/wordmark.svg`（`Brand.astro`），暗底自动反相。
- **语言与审美红线**：
  - 中英各自独立母语写作，拒绝翻译腔、说教、营销味与行业黑话；
  - 拒绝神经质的「验证凭据/curl 抽屉」与偷懒的 README Demo 拼凑；所有公开指标均来自 2026-12-07 核验的权威源，直接链接开源仓库与模型卡并坦诚技术边界。
- **联系方式**：`hi@greenerai.top`。

## 常用命令

- `pnpm dev`（默认端口 **4322**，启动前先检查 `lsof -iTCP:4322 -sTCP:LISTEN`）
- `pnpm typecheck`（目标 0 errors / 0 warnings）
- `pnpm build` / `pnpm preview`
