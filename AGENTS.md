# AGENTS.md — Greener-Dalii 官网（greenerai）

格润达理（Greener-Dalii）公司官网。**定位 = AI 工程 × 设计工作室（AI & Design House）**，设计业务主站位于 greenerdalii.top。

## 核心定位与设计原则

- **核心主张**：
  - EN: `Smart is everywhere. Grace isn’t.`
  - ZH: `聪明的机器很多，迷人的太少。`
- **主叙事主线（优雅的四重分寸 × 连续 Scrollytelling 影院架构）**：
  - **序幕 — The Fluted Glass（`OpeningStage.astro`）**：300vh 粘性滚动影院 + 全屏 GLSL 定制长虹黑曜石玻璃折射着色器（带指针 Leica 聚焦放大与胶片颗粒），以两段紧绷的电影节拍引出四重分寸（`轻 · 分寸 · 留痕 · 诚实`），再以 Alabaster 光幕平滑切入明昼。
  - **01 · 轻 / Weightlessness（`ParadeeStage.astro`）**：82.0M → 8.46 MB 建筑比例实体对比 + 全出血 Teenage Engineering / Braun 质感深黑曜石 32 弦物理弹簧声学琴与双语词块试音台。
  - **02 · 分寸 / Restraint（`RouterStage.astro`）**：居中 Keynote 节奏宣言 + Canvas 2D 光学分束棱镜道岔（4 条真实开发瞬间，轻快直行 / 旗舰深思 / HTTP 429 半空无感换轨）。
  - **03 · 留痕 / Provenance（`WikiStage.astro`）**：无圆角卡片的瑞士编辑阅读桌 + 工作室真实手记片段 + 动态 SVG 光学贝塞尔溯源丝线。
  - **04 · 诚实 / Spine（`SimStage.astro`）**：定制暗房雕刻石板地形视差摄影 + OpenTTD 零攻略真机货运盈利实绩 + 基于真实实测方差（CV = 1.12）的 5v5 抛硬币评测模拟器。
  - **终章 — The House & Finale（`StudioFinale.astro`）**：将四重分寸收束回「同一张桌前」（`greenerai.top` × `greenerdalii.top`）+ 中英独立文学级长文索引 + 静谧黑曜石收尾与一键复制邮箱。
- **字体角色**：
  - 英文 Display：`Instrument Serif`（正体 + 翡翠斜体强调）
  - 中文 Display：自托管 `Noto Serif SC`（经 `ZhFonts.astro` 仅在中文页按 unicode-range 分片加载）
  - 正文 / UI：`Inter` + 中文高优无衬线
  - 数据 / 坐标：`JetBrains Mono`（`tabular-nums`，中文标签不进等宽字体）
- **LOGO**：沿用官方 `public/logomark.svg` 与 `public/wordmark.svg`（`Brand.astro`），暗底自动反相。
- **语言与审美红线**：
  - 中英各自独立母语文学级写作，拒绝浅层指标堆砌、翻译腔、技术黑话、说教、营销味与 AI 味；
  - 拒绝圆角 SaaS 卡片堆叠、单调正态滑块复读、神经质的「验证凭据/curl 抽屉」与偷懒的 README Demo 拼凑；所有公开指标均来自 2026-12-07 核验的权威源，直接链接开源仓库与模型卡并坦诚技术边界。
- **联系方式**：`hi@greenerai.top`。

## 常用命令

- `pnpm dev`（默认端口 **4322**，启动前先检查 `lsof -iTCP:4322 -sTCP:LISTEN`）
- `pnpm typecheck`（目标 0 errors / 0 warnings）
- `pnpm build` / `pnpm preview`
