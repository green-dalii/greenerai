# AGENTS.md — Greener-Dalii 官网（greenerai）

格润达理（Greener-Dalii）公司官网。**定位 = AI 工程 × 设计工作室（AI & Design House）**，设计业务主站位于 greenerdalii.top。

## 核心定位与设计原则

- **核心主张**：
  - EN: `Smart is everywhere. Grace isn’t.`
  - ZH: `聪明的机器很多，迷人的太少。`
- **主叙事主线（开口 · 反应 · 记忆 · 探索 × 连续 Scrollytelling 影院架构）**：
  - **顶部导航（`Nav.astro`）**：在 Hero 滚动区间内保持完全透明无填充、无底色与无模糊，滚出 Hero 后平滑切入半透明玻璃底与自适应明暗极性。
  - **序幕 — The Fluted Glass（`OpeningStage.astro`）**：300vh 粘性滚动影院 + 全屏 GLSL 定制长虹黑曜石玻璃折射着色器（带指针 Leica 聚焦放大与胶片颗粒），以两段紧绷的电影节拍引出软件的四个核心本能（`开口 · 反应 · 记忆 · 探索` / `Speak · React · Remember · Explore`），再以 Alabaster 光幕平滑切入明昼。
  - **01 · 开口 / Speak（`ParadeeStage.astro`）**：130 格实体 1 MB 体积对比矩阵（对比视频 / FP32 / iPhone ProRAW 照片 / 8.46 MB 成品）+ 实时蒸馏量化标尺 + 全出血黑曜石「端侧 vs 云端」毫秒竞速台（含「模拟地铁断网」开关与连续双语声谱）。
  - **02 · 反应 / React（`RouterStage.astro`）**：居中 Keynote 节奏宣言 + Canvas 2D 光学分束棱镜道岔（4 条真实开发场景 + 自定义输入实时分流 + 「模拟主通道 HTTP 429 限流」物理开关与半空弹射备用轨）。
  - **03 · 记忆 / Remember（`WikiStage.astro`）**：交互式力导向 Obsidian 自生长知识网络（点击投喂原始 Markdown 笔记，实时生成概念节点并发现跨文件连线，支持节点拖拽 + 右侧维基词条与原始行号溯源）。
  - **04 · 探索 / Explore（`SimStage.astro`）**：实时等轴测 OpenTTD 自主 RL 探索沙盘（零攻略勘探地形、绕开水系铺设铁轨、动画货运列车跑通盈利，支持切换 4 局真机种子与随机新地图）+ 联动实测方差（CV = 1.12）5v5 种子抽样对比器。
  - **终章 — The Studio & Finale（`StudioFinale.astro`）**：将四件开源作品收束回「同一张桌前」（`greenerai.top` × `greenerdalii.top`）+ 中英独立文学级长文索引 + 静谧黑曜石收尾与一键复制邮箱。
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
