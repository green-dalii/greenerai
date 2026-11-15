# SPEC — Greener-Dalii 官网（greenerai）

> 状态：v4 · 2026-11-15 · 文案重写（主张：demo vs shipping；五问；信条带；去人数口径）；文案轮以本版与 `COPY-V2.md` 为唯一依据
> 依据：`DESIGN-mistral.ai.md`（视觉结构）、Studio 绿色系、obsidian-llm-wiki-website（i18n 参考）

---

## 0. 文案法（全站强制，文案轮第一检查项）

- **品类句（全站唯一自我描述）**：EN `We design and build AI products.` ｜ ZH `我们设计并做出 AI 产品。`
  meta.title / meta.description / OG / footer tagline 一律用它或短变体，不得再造第二种说法。
- **首屏主张（H1，仅 Hero 与 ogTitle）**：
  > EN: The demo is easy now. / Shipping is the work.
  > ZH: Demo 谁都会做。 / 难的是落地。
  - **不是互译**：ZH 不写「做完」，EN 不写 `make it real`。两语共享论证与结构，不共享句子。
  - 旧口号 `Intelligence is no longer scarce. Leverage is the new company.` **已退位**，不回到 Hero / OG / 首页任何位置。
- **主张内核**：生成变便宜之后，稀缺的不是「做出来」，是「做完、做小、做到能查」。网站的任务是证明能收尾，不是解释方法论。
- **五问（How 的全部）**：到底能做到什么 → 什么该留下 → 先做哪一版能跑 → 它住在哪儿 → 陌生人怎么知道。五问按顺序回答，不画流程图、不列方法四栏。
- **约束即手艺（全站主轴）**：TTS 压到 8.46 MB、Router 零依赖、Wiki 答案带出处、OpenTTD 七成跑局无交付也照写。信条带只出现一次：`Make it smaller until it’s true.` /「做小，直到它成立。」
- **展示禁用词**：`leverage / loop / handoff / instrument / gate / receipt / slice / stack`；`Trust / Judge / Judgement` 永不出现。回执 UI 的标签（`Show receipt` / `查看回执`）除外。
- **不写人数**：展示层不出现「一个人 / 一人公司 / 不招人 / 没有交接 / no handoffs」。责任制可以写（谁定范围、谁动手、谁回消息），人数不写。
- **两语各自母语化**：中文不是英文的逐句翻译，英文也不是中文的逐句翻译。判定标准：中文读出来像一个中国人会说的话；英文读出来像一个英语母语者会写的句子。反例见 AGENTS「品牌与文案红线」。
- **标题给结论，不给标签**：`Shipping is the work.` 是结论，`How we work` 只配做 eyebrow。
- **一句一个意思**：抽象名词一句最多一个；能删的形容词全删；不用三段式排比堆气势。
- **认代价**：每个 Work 案例至少写一个「没做到」；没有负结果的案例不许上 Work。
- **重复定律**：每个论点只完整讲一次；同一比喻全站最多一次。五问只属于 How，信条只属于 Creed，`A studio, not an agency` 只属于 About。

## 1. 定位

**一句话**：一家做 AI 产品的工作室——模型、agent、界面、部署，一路做到能上线。

**主张**：demo 已经不稀缺，收尾才是。我们把东西做小、做实、做到能查。

**读者**：客户优先——正在做 AI 产品、卡在「演示完了，然后呢」的人。投资人是一个 footer 低调入口，不是首页 CTA。

**商业**：端到端 AI 产品；一次接少量项目；不表现招人。

**组织形态**：只在投资人页与文章里谈，用「紧凑的工作室 / 小单位」这类结构性语言，且一笔带过；首页、About、Contact 不谈人数。

**产品定位**：工具是证据，不是主体；四个案例（TTS / OpenTTD / Wiki / Router）只在 Work 里出现。

**叙事禁区**：不夸大、不自限、不写大公司八股（logo 墙、规模炫耀、VC 背书）；不锁死产品词；不说「脱胎于设计工作室」；主叙事删掉全部产品名后依然成立。

## 2. 信息架构（单页，六段 + 页脚）

叙事主线：**主张（Hero）→ 方法（How 五问）→ 信条（Creed）→ 证据（Work）→ 人（About）→ 邀请（Contact）**。每一节只推进一步，不重复上一节。

| # | 节 | 锚点 | 作用 |
|---|---|---|---|
| 1 | Hero | — | 一句主张 + 一句解释 + 双 CTA + 知/品/行面板 |
| 2 | How | `#how` | 五个问题，按顺序回答；结尾一条方法 |
| 3 | Creed | — | 全站唯一一次整幅留白：做小，直到它成立 |
| 4 | Work | `#proof` | 四件东西，和它们的代价；产品名只在这里 |
| 5 | About | `#organism` | 工作室，不是外包公司；两条线 |
| 6 | Contact | `#open` | 说说你要做什么；邮箱即入口 |
| + | Footer | — | 品牌 / 项目带 / 语言 / 版权 / `For investors` |

导航词：**How / Work / About / Blog** · **怎么做 / 作品 / 我们 / 博客**
（锚点：`#how #proof #organism #open`；`#thesis #work #road` 留隐藏别名）

### 2.1 Blog（`/blog/` 与 `/zh/blog/`）

- **独立的第二层信息架构**：列表页 + 文章页，不并入首页叙事链；首页只多一个 `Blog / 博客` 入口。
- **列表页**：报头（栏目名 / 标题 / 导语 / 条目数 / 双语 / RSS）+ 期号式条目列表 + 右栏「关于这个栏目」。条目是目录行，不是卡片。
- **文章页**：kicker（栏目 / 日期 / 期号）→ 大标题 → dek → 署名行（作者 / 日期 / 阅读时长 / 另一语言）→ 引文带 → 左侧目录（桌面）/ 可折叠目录（移动）→ 正文 → 终稿方点 → 作者栏 → 分享 → 下一篇 / RSS。
- **Markdown 排版契约**：`.prose-blog`（36rem 阅读栏宽；标题 / 列表 / 引用 / 代码 / 表格 / 图注 / 脚注全覆盖）；Shiki 主题 `github-light`。**H1 与引文带保留衬线；正文 H2/H3 与正文同用 Inter（中文 PingFang）**。
- **目录**：以视口 28% 处为阅读线判定当前节；桌面 rail 与移动 details 两份同名目录**成组**同步 `data-active`。
- **首篇**：`lever-not-headcount`（EN / ZH 同名），2026-11-14；2026-11-15 重写为「部门是交接地图 / 整条流程不再需要一个部门」的基准稿。
- **SEO**：列表页与文章页各自 canonical / hreflang / x-default；文章页 `og:type=article` + `article:*` + `BlogPosting` / `BreadcrumbList` JSON-LD；`/rss.xml` 与 `/zh/rss.xml`。

## 3. 叙事蓝图（2026-11-15）

### Hero
- **eyebrow**：`AI product studio` /「AI 产品工作室」
- **H1**：`The demo is easy now. / Shipping is the work.` ｜「Demo 谁都会做。/ 难的是落地。」
- **sub**：`The gap is where projects die. We build the product that comes out the other side — model, agent, interface, deploy — and we show what it took, including what didn’t work.`
  ｜「项目常常死在演示和上线之间。我们把这段路走完：模型、agent、界面、部署，一路做到底；做完之后，把过程摊开，包括没做成的部分。」
- **CTA**：`Tell us what you’re building`（mailto）/ `See the work`（`#proof`）
- **HeroStack**：知 / 品 / 行 三行；caption `Three things you can’t prompt.`；footnote `We use everything we ship.`
- 产品名不进 Hero。

### How（`#how`）
- **标题**：`Five questions. Any one can kill the project.` ｜「五个问题，任何一个都能让项目停下来。」
- **五问**：
  1. `What’s actually possible?` ｜「到底能做到什么？」——不是演示好看，是能在设备上跑、延迟够低、成本扛得住。
  2. `What should exist?` ｜「什么该留下？」——大部分活是决定删掉什么；最后落在一张纸上：留下什么，删掉什么，为什么。
  3. `What’s the smallest version that runs?` ｜「先做哪一版能跑？」——一块能跑起来的东西，能放到用户面前。不是一份方案，也不是一张图。
  4. `Where does it live?` ｜「它住在哪儿？」——笔记库 / 手机 / 不暂停的游戏；落在哪儿也是设计。
  5. `How would a stranger know?` ｜「陌生人怎么知道？」——一个数、一个出处、一条能跑的命令。
- **loopNote**：`Then the first question again. The edge moves.` ｜「然后回到第一个问题。边界会动。」
- **coda**：`Before we build, we write down the result that would change our mind. Then we publish it — pass or fail.` ｜「动手之前，先写下哪个结果会让我们改口。做完公开，成了是，没成也是。」
- 这一节不出现产品名；方法只此一处。

### Creed（新增，How 与 Work 之间）
- **big**：`Make it smaller until it’s true.` ｜「做小，直到它成立。」
- **small**：`Less to run. Less to break. Less to take on faith.` ｜「少一点要跑的，少一点会坏的，少一点只能相信的部分。」
- 全站唯一一次整幅留白；无按钮、无图、无第二句解释。

### Work（`#proof`）
- **标题**：`Four things we built. Each had one number it could not beat.` ｜「四件事，各有一个数。」
- **sub**：`Each one had a constraint it couldn’t get around. Every number opens the receipt behind it.` ｜「每一件都卡在一个数上。点开数字，就是出处。」
- **四卡顺序**：**Paradee-zh → Karpathy LLM Wiki → Shift-Router → OpenTTD agent**
  - 对应实物：model / translation / session / harness（位置敏感，勿换）
- **Paradee-zh**：8.46 MB / 7.9M / 33.2× 1T / 6/6 release / 3/5 eval / 0.22 MOS gap；标 `In progress`，不链仓库；CTAS `Read the note` 链博客短记。
- **Wiki**：71,371 downloads / 794★ / 11 languages；receipts + translation 实物。
- **Router**：2,110/month / 0 deps / 669 kB；receipts + session 实物。
- **OpenTTD**：8–20% power / 70% no delivery / 0 profitable policy；MIT；harness 实物；链 GitHub。
- **Also open**：dsh-plugin-dev-skill（轻量条目，不占卡片位）。
- **Ledger**：71,371 / 2,110 / 0；每个数字点回回执。
- 产品名只在此节与 footer。

### About（`#organism`）
- **标题**：`A studio, not an agency.` ｜「工作室，不是外包公司。」
- **body**：
  1. `The person who scopes your project builds it, and answers when it breaks.` ｜「跟你定范围的人，就是动手做的人，也是出事时回消息的人。」
  2. `Two practices. This one builds AI products. The other is a design studio — where we do what a model can’t: decide what to leave out.` ｜「两条线。这条做 AI 产品；另一条是设计工作室——模型做不了的那部分：什么该留、什么该删，在那里练。」
- **双轨卡**：Greener-Dalii（AI products）/ Greener-Dalii Studio（Design）；bridge `Two practices. One standard.` ｜「两条线，一个标准。」
- 不写人数。

### Contact（`#open`）
- **标题**：`Tell us what you’re building.` ｜「说说你要做什么。」
- **body**：`A sentence about the product, the constraint you’re stuck on, and what done looks like. We’ll tell you whether we can help, and how we’d start.` ｜「一句话讲清产品、卡在哪儿、什么算做完。我们回信告诉你能不能接、从哪儿开始。」
- **secondary**：`See the work first`（`#proof`）；**email CTA**：hi@greenerai.top
- **note**：`A few projects at a time.` ｜「一次只接几个项目。」

### Footer
- tagline = 品类句；projects = Wiki / Router / OpenTTD / DSH Skill / Diflowy / d2l-note；`For investors` 低调文本链；数字核对日 2026-11-15。

## 4. 设计系统

> 2026-11-15：首页 IA 改为 Hero / How / Creed / Work / About / Contact；Thesis / Road 组件已删除，下文相关版式细节仅作历史参考。

### 色彩 tokens（8 个，每个都有唯一职能）

```css
--color-ink:         #14161a;  /* 标题 + 正文 — 17.6:1 */
--color-muted:       #6b7280;  /* 次级文字 / 图注 — 4.83:1 (AA) */
--color-paper:       #ffffff;
--color-paper-tint:  #f7faf8;  /* 薄荷面：Hero / Creed / Open */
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
与 How 序号同形；`71,371` / `794` / `11` 右边缘也对不齐。
所以凡是「需要被精确阅读的数字」一律 `.t-figure`；衬线只留给词。

**层级倒置（编辑排版的关键动作）**：Creed 的大字刻意**大于**节标题；How 的 coda 与 Work 的标题同属「论点级」，用衬线。
How 的 01–05、Work 的 01–04 用 mono 数字，与标题同一基线；数字不参与衬线字号。

### 圆角 / 间距 / 层级

- 圆角：按钮 **8px**、卡片 **12px**。**禁胶囊按钮**。
- 正文对比：正文用 `text-ink/85`；`muted` 只用于图注、标签、次级说明 —— 不要用它排整段正文。
- 行宽：**用 rem 不用 `ch`**（`ch` 在中文里不等价于字宽，会造成孤字）。正文 `max-w-[33rem]`，节引言 `max-w-[26–34rem]`。
- 节间距**非均匀**（刻意，不是遗漏）：How `pt-24 pb-20 md:pt-28 md:pb-24` → Creed `py-24 md:py-36` → Work `pt-24 md:pt-28` → About `pt-24 pb-24 md:pt-28 md:pb-32` → Work with us `pt-24 pb-24 md:pt-28 md:pb-32`。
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
- **Ledger**：全页唯一一道满宽数字带（第三处破格），三个带凭据的数字，每个点回自己那张回执。
- **Translation / SessionLog**：全站唯一的「实物」。见 §5「零编造」。
- 出血破格：只有签名线与 Work with us 的 tint 区满宽；正文一律留在栏内，不用 `100vw` 出血。

### 签名组件

- **Receipt（回执）** —— 全站 8 处：4 个统计数字 + 4 条硬声称。
  `SOURCE / ENDPOINT / FIELD / VERIFIED` + 可复制的核验命令。
- **HeroStack** —— 知/品/行 三行 + 一句话注解；无仪表、无徽章、无 legend、无产品名。
- **Creed** —— 薄荷底整幅留白，一句衬线大字 + 一行 mono 注脚；全站唯一「诗」。
- gradient-stripe / pill-badge / code-mockup：**已废止**。

## 5. 技术架构

- Astro static + Tailwind v4（`@tailwindcss/vite`）+ sitemap（i18n，filter 排除 `/og-card`）
- **动效**：GSAP（不再使用 ScrollTrigger）+ IntersectionObserver，见 `src/scripts/motion.ts`
  - 契约：`data-reveal` / `data-reveal-delay` / `data-count` / `data-count-to` / `data-count-suffix` / `data-hero-line` / `data-hero-line-delay` / `data-hero-stack` / `data-receipt-trigger`
  - **隐藏态门控是 `html.motion-ready`（脚本成功初始化后才加），不是 `.js`** —— 脚本失败时内容保持可见，不会整页空白
  - 3s 兜底扫描 + `beforeprint`/`@media print` 强制全可见
  - 尊重 `prefers-reduced-motion`
- **Hero 背景**：CSS 版式骨架（12 栏 + 裁切标记）。点阵 canvas 已删除（-215 行 JS，零 rAF、零 GPU 常驻）。
  **HeroStack 的指针按压保留**（曾以「悬停倾斜是 2021 年的把戏」为由删过一次，那是拿时装判断冒充设计判断）：
  幅度 7°/5°、抬升 4px，`gsap.quickTo` 三属性跟随，仅 hover + 细指针启用，reduced-motion 下不执行。
  悬停的视觉回报由边框加深承担（卡片无投影，全站唯一的卡不该有阴影）。
- **签名缓动**：GSAP 侧 `expo.out`（`motion.ts` 的 `EASE` 常量），CSS 侧 `--ease-signature:
  cubic-bezier(.16,.84,.24,1)`。两处同一条手感，改一起改。
- **导航当前节高亮**：复用 IntersectionObserver（`rootMargin: -45% 0 -50%`），零滚动监听；
  当前节转 ink + 2px primary 底线，与语言切换的当前态同一种记号。
- **零编造**：`Translation.astro` 与 `SessionLog.astro` 的内容**全部**来自
  `GD4AI/obsidian-llm-wiki` 与 `pi-shift-router` 的 README 原文，PR 里给出原文链接。
  在主张「可查验」的站上，编造一个看起来像产品的 UI 是最重的自伤 —— 这条优先于任何视觉考虑。
- **Receipt 交互**：`<button aria-expanded aria-controls>` + `grid-template-rows: 0fr → 1fr` 过渡，单一事件委托，键盘可达，无需测量高度。
- Hero 右侧：HeroStack.astro（知/品/行 三行 + 注解）
- i18n：`defaultLocale:'en'` 无前缀；`zh` → `/zh/`；字典 `src/i18n/locales/{en,zh}.ts`（typed）
- **Blog**：Content Collections（`blogEn` / `blogZh`，`glob` loader，zod schema）；`src/lib/blog.ts` 统一阅读时长 / 日期 / 路径 / 排序；页面 `pages/blog/{index,[slug]}.astro` 与 `pages/zh/blog/...`；RSS 为手写 XML endpoint（零新增依赖）。
- **Base 布局**：`alternates` / `langHrefs` / `ogType` / `article` / `jsonLd` / `rssHref` 六个插槽，让 blog 页拿到正确的 canonical、语言配对、文章 OG 与结构化数据；首页输出保持不变。
- **Blog 字体**：中文标题同样走 `PingFang SC …` 回退链（`.blog-title` / `.post-title` / `.post-row-title` / `.prose-blog h2/h3` / 引文带），不落到系统宋体。
- 路由：`/`、`/zh/`、`/blog/`、`/blog/[slug]/`、`/zh/blog/`、`/zh/blog/[slug]/`、`/rss.xml`、`/zh/rss.xml`，另有 `/og-card/` 与 `/zh/og-card/`（分享卡渲染源，noindex + robots 拒绝 + 不进 sitemap）
- 组件：Nav、Brand、Hero、HeroStack、How、Creed、Proof、ProofCard、ModelCard、HarnessFlow、Receipt、OgCard、Organism、Open、Footer、LanguageSwitch、PostRow、TableOfContents、ShareLinks、AuthorCard、BlogIndexLayout、BlogPostLayout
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
- [ ] **文案法全检（§0）**：无 Trust/Judge；无展示禁用词；H1 仅在 Hero + ogTitle；品类句在 meta/footer 一致
- [ ] **不写人数**：首页 / About / Contact / Work / Blog 微文案中无「一个人 / 一人公司 / 不招人 / no handoffs」
- [ ] **两语母语化**：ZH 逐句朗读无翻译腔；EN 无中文倒推句；两版不互为逐句翻译
- [ ] **重复定律抽查**：五问只在 How；信条只在 Creed；`A studio, not an agency` 只在 About
- [ ] **How 结构** = 5 问 + coda；**Work** = 4 卡（Paradee → Wiki → Router → OpenTTD）+ 1 个轻量条目
- [ ] **Creed** 只出现一次，无按钮、无图、无第二句解释
- [ ] HeroStack：三行 + 注解，无徽章、无 legend、无仪表；产品名不进 Hero
- [ ] **实物可溯源**：Translation / SessionLog 的每一行都能在项目 README 里对上原文
- [ ] **回执可发现**：每个回执都有可见的文字或记号提示，`aria-label` 可读
- [ ] **数字字体**：可核数字走 `.t-figure`（Inter tabular），衬线不出现在凭据位
- [ ] Hero 无 canvas；版式骨架在 `md` 以下隐藏
- [ ] 回执 8 处齐全，`SOURCE/ENDPOINT/FIELD/VERIFIED` 非空，核验命令可复制
- [ ] **reveal 完整性探针**：滚动全页后 `[data-reveal]` 不可见数 = 0
- [ ] **对比度探针**：无低于 AA 的正文/标签文本
- [ ] **横向溢出探针**：390 / 768 / 1024 / 1440 均无横向滚动
- [ ] 无写死色值（一律走 `@theme` token）；无胶囊按钮
- [ ] 中文规则全部用 `html[lang^="zh"]`
- [ ] og:image 按语言分流且 `/og-card` 不进 sitemap、robots 拒绝
- [ ] **Blog 路由**：`/blog/`、`/zh/blog/`、两篇文章页、两个 RSS 均 200；文章页 canonical / hreflang / `og:type=article` 正确
- [ ] **Blog 结构化数据**：文章页 JSON-LD = Organization / WebSite / BlogPosting / BreadcrumbList（不混入产品实体）
- [ ] **Blog 排版**：`.prose-blog` 阅读栏宽 36rem；中文标题走 PingFang（不是宋体）；TOC 锚点可用；390 / 768 / 1024 / 1440 无横向溢出
- [ ] **Blog 内容**：中英同名文件配对；中文不是逐句翻译；产品名只出现在 Work 证据节；不复述口号、无 Trust/Judge、无表演性一人口径
