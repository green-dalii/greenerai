# SPEC — Greener-Dalii 官网（greenerai）

> 状态：v4 · 2026-11-15 · 文案重写（主张：demo vs shipping；五问；信条带；去人数口径）；文案轮以本版与 `COPY-V2.md` 为唯一依据
> 依据：`DESIGN-mistral.ai.md`（视觉结构）、Studio 绿色系、obsidian-llm-wiki-website（i18n 参考）

---

## 0. 文案法（全站强制）

- **品类（全站唯一自我描述）**：AI 原生团队（AI-native team）。
  EN `An AI-native team.` ｜ ZH `一支 AI 原生团队。`
  meta / footer / 自我介绍一律用它或短变体。
- **首屏主张（H1，仅 Hero 与 ogTitle）**：
  > EN: `AI-native. / Not AI-retrofitted.`
  > ZH: `AI 原生。/ 不是给旧流程加 AI。`
  两语独立写作，不是互译。
- **定义（全站唯一）**：按 AI 能做什么来设计活，不是按以前怎么干来设计活。
- **对立面**：**AI 改造**（AI-retrofitted）——工具是新的，流程、决策、交接还是旧的；它让旧公司更快地做旧事。
- **承诺**：重做客户的活怎么流动——产出、成本、角色一起变；不是交付一个 AI 功能。
- **市场**：不限于 AI 项目。客户不需要先有一个 AI 项目；只要业务还在按旧方式跑，或 AI 只是加在上面。
- **不写框架**：知 / 品 / 行、五问、三段论只做内部思考，不做公开标题、不做页面结构。
- **不写人数**：展示层不出现「一个人 / 一人公司 / 不招人 / 没有交接 / no handoffs」。
- **语言**：标题是事实或结论，不是格言；不写行业黑话与伪口语；一句一个意思；具体名词和动词；中文母语，英文独立。
- **Scope 定律**：产品名只允许出现在 `#first-case` 的四行索引与 footer；Hero、`#retrofit`、`#native`、`#change`、`#team`、`#contact` 不出现产品名。
- **重复定律**：每个论点只完整讲一次；同一比喻全站最多一次。
- **完整文案**：`NARRATIVE-V5.md` 是唯一文案稿；`src/i18n/locales/{en,zh}.ts` 必须与它一致。

## 1. 定位

**一句话**：一支 AI 原生团队。先看 AI 现在能做什么，据此重排流程；组织、汇报、谁拍板，跟着流程改。

**为什么现在**：生成变便宜之后，大多数公司是在旧流程上加 AI——工具换了，活没变。流程、决策、交接还是旧的，所以演示是新的，公司是旧的。AI AI 原生不是一套工具，是做事的方式。

**读者**：CEO / 业务负责人。**市场不限于 AI 项目**：客户不需要先有一个 AI 项目。

**商业**：重做客户的业务流、生产力、生产关系；一次接少量项目；不表现招人。

**证据**：自己的公司是第一个案例；四件早期产物公开；没有客户转型案例，照实说。产品不是主语。

**叙事禁区**：不夸大、不自限、不写大公司八股（logo 墙、规模炫耀、VC 背书）；不锁死产品词；不说「脱胎于设计工作室」；主叙事删掉全部产品名后依然成立。

## 2. 信息架构（单页，七段 + 页脚）

叙事主线：**主张（Hero）→ 旧跑法（The retrofit）→ 定义（AI-native）→ 客户的变化（What changes）→ 第一个案例（The first case）→ 团队（The team）→ 邀请（Contact）**。

| # | 节 | 锚点 | 作用 |
|---|---|---|---|
| 1 | Hero | — | H1 + 副句 + 双 CTA + AI 改造 / AI 原生 对照面板 |
| 2 | The retrofit | `#retrofit` | 新工具装在旧流程上，还是旧流程；接力图 |
| 3 | AI-native | `#native` | 原生不是一套工具，是活怎么组织（活 / 工具 / 人） |
| 4 | What changes | `#change` | 不是给产品加 AI，是重做活怎么流动 |
| 5 | The first case | `#first-case` | 自己的公司是第一个案例；四行产物索引 |
| 6 | The team | `#team` | 一支 AI 原生团队，不是外包公司 |
| 7 | Contact | `#contact` | 你不需要先有一个 AI 项目；邮箱入口 |
| + | Footer | — | 品牌 / 项目带 / 语言 / 版权 / `For investors` |

导航：`AI-native / Work / About / Blog` ｜ `AI 原生 / 作品 / 我们 / 博客`
锚点：`#retrofit #native #change #first-case #team #contact`；旧 `#how #thesis #proof #work #organism #open #road` 全部留 1px 隐藏别名。

### 2.1 Blog（`/blog/` 与 `/zh/blog/`）

- 独立的第二层信息架构：列表页 + 文章页，不并入首页叙事链；首页只多一个 `Blog / 博客` 入口。
- 列表页：报头（栏目名 / 标题 / 导语 / 条目数 / 双语 / RSS）+ 期号式条目列表 + 右栏「关于这个栏目」。
- 文章页：kicker → 大标题 → dek → 署名行 → 引文带 → 左目录 / 移动目录 → 正文 → 终稿方点 → 作者栏 → 分享 → 下一篇 / RSS。
- 排版契约：`.prose-blog`（36rem 阅读栏宽）；H1 与引文带衬线；正文 H2/H3 与正文同为 Inter。
- 首篇 `lever-not-headcount` 是旧叙事的文章；新文章按 NARRATIVE-V5 的语言规则写，不把旧文当模板。

## 3. 叙事蓝图

> 完整中英文案见 `NARRATIVE-V5.md` §5；这里只锁结构与关键句。

### Hero
- eyebrow：`AI-native team` ｜「AI 原生团队」
- H1：`AI-native. / Not AI-retrofitted.` ｜「AI 原生。/ 不是给旧流程加 AI。」
- sub：`Most companies add AI to the way they already work. The tools change. The work doesn't. We start from what AI can do now, rebuild the workflow around it, and change who decides and who checks to match.`
- CTA：`Bring us the workflow`（mailto）/ `See the first case`（`#first-case`）
- 右侧 HeroContrast：两列三行（工具 / 交接 / 公司形态），caption `The difference is not the model. It is the work.`

### The retrofit（`#retrofit`）
- 标题：`A new tool on an old workflow is still an old workflow.` ｜「新工具装在旧流程上，还是旧流程。」
- 两段正文：大多数 AI 项目从工具开始；交接、审批、转述都还在；演示是新的，跑法还是旧的。
- RelayDiagram：旧跑法 6 步 5 个交接；AI 原生 5 步 0 个交接。
- 收束：`That is AI-retrofitted. It makes an old company faster at being old.` ｜「这就是 AI 改造。它让一家旧公司更快地做旧事。」

### AI-native（`#native`）
- 标题：`AI-native is not a set of tools. It is how the work is organized.` ｜「AI 原生不是一套工具，是做事的方式。」
- 三行：Work（流程按模型能做什么设计）/ Tools（工具自己造）/ People（决定的人就是做事的人）。
- 收束：`The model is replaceable. The work is not.` ｜「模型可以换。做法不能。」

### What changes（`#change`）
- 标题：`We rebuild how the work moves.` ｜「我们重做你的流程。」
- 正文：看活怎么流动（等 / 转述 / 失真），按 AI 现在能做的事重做；产出、成本、角色一起变。
- 收束：`Most AI projects stop at the demo. The flow is the part they skip.`

### The first case（`#first-case`）
- 标题：`We are our own first case.` ｜「我们自己的第一个案例，是我们自己。」
- 正文：起步不久；没有客户转型案例；自己的公司是第一个案例；四件公开产物。
- 四行索引：Wiki 71,371 / Paradee 8.46 MB / Router 2,110 月下载 / OpenTTD 70% 无交付；每行一句话 + 回执。
- 收束：`The failures are part of the case.` ｜「失败也是案例的一部分。」

### The team（`#team`）
- 标题：`An AI-native team. Not an agency.` ｜「一支 AI 原生团队，不是外包公司。」
- 正文：不是外包；定范围的人就是做的人；两条线（AI 产品 + 设计工作室）；一次接几个。
- bridge：`Two practices. One standard.` ｜「两条线，一个标准。」

### Contact（`#contact`）
- 标题：`You don't need an AI project.` ｜「你不需要先有一个 AI 项目。」
- 正文：旧跑法 / AI 只是加在上面；把卡住的流程带来；说清等 / 转述 / 失真；我们告诉你能不能重做、要花什么代价。
- 邮箱：hi@greenerai.top

## 4. 设计系统

> 2026-11-16：首页 IA 改为 Hero / The retrofit / AI-native / What changes / The first case / The team / Contact；How / Creed / Proof 四卡 / Ledger 删除，下文相关版式细节仅作历史参考。

### 色彩 tokens（8 个，每个都有唯一职能）

```css
--color-ink:         #14161a;  /* 标题 + 正文 — 17.6:1 */
--color-muted:       #6b7280;  /* 次级文字 / 图注 — 4.83:1 (AA) */
--color-paper:       #ffffff;
--color-paper-tint:  #f7faf8;  /* 薄荷面：Hero / #retrofit / Contact */
--color-rule:        #e6e8e6;  /* 发丝分隔线 */
--color-rule-strong: #cfd2cf;  /* 需要被看见的规则线（列表顶边） */
--color-primary:     #0a6c4b;  /* 6.44:1 */
--color-accent:      #34d399;  /* 纯装饰 — 全站 ≤3 处 */
```

增减任何 token 前必须先说明它替掉了谁。旧的 16 色体系（mint 六个层级、slate/steel/muted 三个灰）已废止。
`--color-muted` 旧值 `#a1a1aa` 对比度 2.56:1，不合格，不得回退。

### 字体

- Display（拉丁）：**Instrument Serif**（400，含真斜体）
- UI / CJK 显示：**Inter** + CJK 无衬线回落
- Code：**JetBrains Mono**
- 全部自托管（`@fontsource`，latin 子集）。

**中文显示字体策略（逐字形对位，零字体下载）**

`html[lang^='zh']` 下的 `.t-hero / .t-statement / .t-h2 / .t-entry / .t-stat / .t-numeral`
把 CJK 回落链改为 **PingFang SC → Hiragino Sans GB → 微软雅黑 → Noto Sans CJK SC → Source Han Sans SC**。
于是：拉丁（含罗马数字、统计数字、产品名）仍是 Instrument Serif，中文走当代黑体 —— 浏览器按字形自动分流。

- 为什么不用 CJK 衬线子集：npm 上 Noto Serif SC 只有 unicode-range 分片（每字重约 200 片），拿到完整字体文件并自建子集需要联网取字体源，成本与风险不成比例。
- 为什么不用系统宋体：`Songti SC` 只在 Apple 平台存在，Windows 会掉到 SimSun，字面失控。
- 为什么成立：「拉丁衬线 × 中文黑体」是当代中文编辑设计里成立的双语对位，让中文版有自己的声线，而不是英文版式的译文。

字距注意：`html[lang]` 的实际值是 `zh-CN`，所有中文规则必须用前缀选择器 `html[lang^="zh"]`。

### 排版阶梯

| 类 | 字号 | 用途 |
|---|---|---|
| `.t-hero` | 30/34/36/48/60（ZH 54） | Hero H1，受栏宽硬约束逐断点标定 |
| `.t-statement` | 28 → 44 | **论点陈述（本节主角）** |
| `.t-h2` | 26 → 34 | 节标题 |
| `.t-entry` | 20 → 28 | 条目名 / 卡题 |
| `.t-lead` | 19 | 导语 |
| `.t-body` | 16（ZH lh 1.85） | 正文 |
| `.t-note` | 13 | 注脚 / 链接 |
| `.t-numeral` | 48 → 88 | 幽灵编号（I–IV，装饰，`aria-hidden`） |
| `.t-figure` | 26 → 32 | **可核的数字**（Inter + tabular-nums） |
| `.t-stat` | 28 → 36 | 叙述性数字（只用于句子内部） |

**字体跟随功能**：可核的数字不用装饰字体。
Instrument Serif 的 `1` 是一根纯竖线，`11`（语言数）会被读成 `II`（罗马数字二），
与章节序号同形；`71,371` / `794` / `11` 右边缘也对不齐。
所以凡是「需要被精确阅读的数字」一律 `.t-figure`；衬线只留给词。

**层级倒置（编辑排版的关键动作）**：Hero 的 H1 最大；各节标题用衬线，正文 Inter；HeroContrast 与 RelayDiagram 是两处视觉锚点，靠对比与流程本身说话，不靠装饰字号。
`#first-case` 的四行索引用 mono 数字，与名称同一基线；数字不参与衬线字号。

### 圆角 / 间距 / 层级

- 圆角：按钮 **8px**、卡片 **12px**。**禁胶囊按钮**。
- 正文对比：正文用 `text-ink/85`；`muted` 只用于图注、标签、次级说明 —— 不要用它排整段正文。
- 行宽：**用 rem 不用 `ch`**（`ch` 在中文里不等价于字宽，会造成孤字）。正文 `max-w-[33rem]`，节引言 `max-w-[26–34rem]`。
- 节间距**非均匀**（刻意，不是遗漏）：Hero → `#retrofit`（pt-24）→ `#native`（pt-28）→ `#change`（pt-28）→ `#first-case`（pt-28）→ `#team`（pt-24）→ `#contact`（pt-24 pb-32）。
- 容器：1280px max-w，gutter 24/32px。
- 层级：平为主。卡片无投影，靠 `--color-rule` 发丝线与面块分色。

### 编辑装置（结构可见，不是装饰堆叠）

- **版式骨架** `.scaffold-cols`：12 栏发丝线（primary 7% 透明），仅 Hero，`md` 以下隐藏（窄屏会退化成密梳）。
- **裁切标记** `.crop-marks`：四角 L 形印前套准记号，仅 Hero。
- **签名线** `.signature-rule`：Footer 顶边一条 **2px 主色横贯线**，无前导高亮段。
  签名由「粗细」承担：全站只有这一条 2px 横贯线，其余都是 1px 发丝。
  ⚠️ 已删除的两个版本：① 移植自 Mistral 的五段绿渐变（借用别家签名，创意维度负分）；
  ② primary 2px + 12% mint 前导段 —— **一道主色轨加一段高亮前导 = 进度条的形状**，
  而 header 里真的有一条进度条，同一母题用两次读者只会读到更熟的那个。
- **Footer 落在 12 栏上**：品牌 col 1–4，Connect col 7、Projects col 9、Language col 11。
  Hero 把栏线画出来了，footer 就不许自己另起一套列宽。
- **Open 的写信入口就是地址本身**（`.mail-cta`，衬线 32px + 虚线下划）。不再用实心按钮 + 底下再印一遍 mono 地址 —— 同一个动作说两遍。
- **回执** `.receipt-*`：见 §5。触发提示必须**写字**（`· SHOW RECEIPT` / `· 查看回执`），
  内联声称用 `＋`/`−` 记号，`aria-label` 承载可读名称。静默的小方角已被证否。
- **ProofIndex**：`#first-case` 的四行索引，每行「名称 / 数字 / 一句话 / 回执 →」；它是证据，不是作品集。
- **Translation / SessionLog**：全站唯一的「实物」。见 §5「零编造」。
- 出血破格：只有签名线与 Work with us 的 tint 区满宽；正文一律留在栏内，不用 `100vw` 出血。

### 签名组件

- **Receipt（回执）** —— 全站 8 处：4 个统计数字 + 4 条硬声称。
  `SOURCE / ENDPOINT / FIELD / VERIFIED` + 可复制的核验命令。
- **HeroContrast** —— 两列三行（工具 / 交接 / 公司形态），无产品名、无徽章、无装饰图；首屏唯一的对照视觉。
- **RelayDiagram** —— 旧跑法 6 步 5 交接 vs AI 原生 5 步 0 交接；只画流程，不画产品。
- gradient-stripe / pill-badge / code-mockup：**已废止**。

## 5. 技术架构

- Astro static + Tailwind v4（`@tailwindcss/vite`）+ sitemap（i18n，filter 排除 `/og-card`）
- **动效**：GSAP（不再使用 ScrollTrigger）+ IntersectionObserver，见 `src/scripts/motion.ts`
  - 契约：`data-reveal` / `data-reveal-delay` / `data-count` / `data-count-to` / `data-count-suffix` / `data-hero-line` / `data-hero-line-delay` / `data-hero-stack` / `data-receipt-trigger`
  - **隐藏态门控是 `html.motion-ready`（脚本成功初始化后才加），不是 `.js`** —— 脚本失败时内容保持可见，不会整页空白
  - 3s 兜底扫描 + `beforeprint`/`@media print` 强制全可见
  - 尊重 `prefers-reduced-motion`
- **Hero 背景**：CSS 版式骨架（12 栏 + 裁切标记）。点阵 canvas 已删除（-215 行 JS，零 rAF、零 GPU 常驻）。
  **HeroContrast 的指针倾斜保留**：幅度 2.4°/1.8°，`gsap.quickTo` 双属性跟随，不抬升、不投影，仅 hover + 细指针启用，reduced-motion 下不执行。
  行级悬停同时压暗其它行、提亮当前行，让「对照」这件事可以被逐行读。
- **签名缓动**：GSAP 侧 `expo.out`（`motion.ts` 的 `EASE` 常量），CSS 侧 `--ease-signature:
  cubic-bezier(.16,.84,.24,1)`。两处同一条手感，改一起改。
- **导航当前节高亮**：复用 IntersectionObserver（`rootMargin: -45% 0 -50%`），零滚动监听；
  当前节转 ink + 2px primary 底线，与语言切换的当前态同一种记号。
- **零编造**：`Translation.astro` 与 `SessionLog.astro` 的内容**全部**来自
  `GD4AI/obsidian-llm-wiki` 与 `pi-shift-router` 的 README 原文，PR 里给出原文链接。
  在主张「可查验」的站上，编造一个看起来像产品的 UI 是最重的自伤 —— 这条优先于任何视觉考虑。
- **Receipt 交互**：`<button aria-expanded aria-controls>` + `grid-template-rows: 0fr → 1fr` 过渡，单一事件委托，键盘可达，无需测量高度。
- Hero 右侧：HeroContrast.astro（AI 改造 / AI 原生 两列三行）
- i18n：`defaultLocale:'en'` 无前缀；`zh` → `/zh/`；字典 `src/i18n/locales/{en,zh}.ts`（typed）
- **Blog**：Content Collections（`blogEn` / `blogZh`，`glob` loader，zod schema）；`src/lib/blog.ts` 统一阅读时长 / 日期 / 路径 / 排序；页面 `pages/blog/{index,[slug]}.astro` 与 `pages/zh/blog/...`；RSS 为手写 XML endpoint（零新增依赖）。
- **Base 布局**：`alternates` / `langHrefs` / `ogType` / `article` / `jsonLd` / `rssHref` 六个插槽，让 blog 页拿到正确的 canonical、语言配对、文章 OG 与结构化数据；首页输出保持不变。
- **Blog 字体**：中文标题同样走 `PingFang SC …` 回退链（`.blog-title` / `.post-title` / `.post-row-title` / `.prose-blog h2/h3` / 引文带），不落到系统宋体。
- 路由：`/`、`/zh/`、`/blog/`、`/blog/[slug]/`、`/zh/blog/`、`/zh/blog/[slug]/`、`/rss.xml`、`/zh/rss.xml`，另有 `/og-card/` 与 `/zh/og-card/`（分享卡渲染源，noindex + robots 拒绝 + 不进 sitemap）
- 组件：Nav、Brand、Hero、HeroContrast、RelayDiagram、SectionShell、ProofIndex、Receipt、OgCard、Footer、LanguageSwitch、PostRow、TableOfContents、ShareLinks、AuthorCard、BlogIndexLayout、BlogPostLayout；ModelCard / HarnessFlow / Translation / SessionLog 保留但不进首页。
- LOGO：沿用官方 logomark（`public/logomark.svg` 同源，`fill="currentColor"`）——禁止自行生成品牌标

## 6. 数据来源（构建时常量 + 回执）

每个数字都带一张回执（源地址 + 字段 + 核对日期 + 核验命令）。**改数字必须同时改回执**。

| 数字 | 值（核对 2026-11-15） | 源 |
|---|---|---|
| Karpathy LLM Wiki 下载 | **71,371** | `obsidianmd/obsidian-releases` 的 `community-plugin-stats.json`（`karpathywiki.downloads`） |
| Karpathy LLM Wiki ★ | **794** | GitHub API `GD4AI/obsidian-llm-wiki` |
| Karpathy LLM Wiki 语言数 | **11** | 仓库 `src/texts/*.ts` |
| Shift-Router 月下载 | **2,110**（pi 882 + dsh 1,228） | npm `downloads/point/last-month/{pi,dsh}-shift-router`（2026-10-16→11-14） |
| Shift-Router 依赖 / 体积 / 许可 | 零依赖 / **669 kB** unpacked / MIT | npm registry `dependencies` / `dist.unpackedSize` / `license` |
| Paradee-zh | 8.46 MB int8 / 7.885M / 33.2× 1T / 6/6 / 3/5 / 0.22 MOS | `paradee-zh` README + ROADMAP + baseline manifest（内部，未开源） |
| OpenTTD agent | 8–20% 功效 / 70% 无交付 / 0 盈利策略 / MIT | `openttd-agent` README + SPEC（公开仓库） |

- **Karpathy LLM Wiki 仓库已从 `green-dalii` 迁至 `GD4AI`**（旧链 301，勿再用旧地址）；官方站 llmwiki.greenerai.top
- `~409 kB`（packagephobia 口径）**无法核验，已废弃**；改用在 npm registry 可直接查的 669 kB unpacked
- 组织链接 `https://github.com/green-dalii` 仍有效（user 账号）

## 7. 验收清单

- [ ] `pnpm build` 通过；`pnpm typecheck` = 0 errors / 0 warnings / 0 hints
- [ ] `sh scripts/check-scope.sh` PASS（产品名只在 `#first-case` 与 footer）
- [ ] **文案法全检**：无 Trust/Judge；无行业黑话/伪口语；无「知/品/行/五问」公开标题；H1 仅 Hero + ogTitle
- [ ] **不写人数**：无「一个人 / 一人公司 / 不招人 / 没有交接 / no handoffs」
- [ ] **两语母语化**：ZH 逐句朗读无翻译腔；EN 无非母语倒推句
- [ ] **结构**：Hero → #retrofit → #native → #change → #first-case → #team → #contact；旧锚点有隐藏别名
- [ ] **HeroContrast**：两列三行，无产品名、无徽章；首屏 5 秒能读出 AI 改造 vs AI 原生
- [ ] **RelayDiagram**：旧跑法 5 个交接、AI 原生 0 个交接；移动端不横向溢出
- [ ] `#first-case` 四行索引：名称 / 数字 / 一句话 / 回执；数字与 SPEC §6 一致
- [ ] **reveal 完整性探针**：滚动全页后 `[data-reveal]` 不可见数 = 0
- [ ] **横向溢出探针**：390 / 768 / 1024 / 1440 均无横向滚动
- [ ] 每页一个 H1；标题层级不跳级
- [ ] 站内链接 0 断链；RSS / sitemap / canonical / hreflang 正常
- [ ] OG 1200×630，中英各一张，与新 H1 一致
- [ ] 无写死色值（一律走 `@theme` token）；无胶囊按钮
- [ ] 中文规则全部用 `html[lang^="zh"]`
- [ ] **Blog 路由**：`/blog/`、`/zh/blog/`、文章页、RSS 均 200；canonical / hreflang / `og:type=article` 正确
- [ ] **Blog 内容**：中英同名文件配对；中文不是逐句翻译；不复述 H1；无 Trust/Judge
