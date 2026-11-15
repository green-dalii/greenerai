# SPEC — Greener-Dalii 官网（greenerai）

> 状态：v3 · 2026-08-26 · 概念体系收敛定稿（知·品·行三连词 × 两行口号 × 展示词汇法 × 重复定律）；文案轮以本版为唯一依据
> 依据：`DESIGN-mistral.ai.md`（视觉结构）、Studio 绿色系、obsidian-llm-wiki-website（i18n 参考）

---

## 0. 展示词汇法（全站强制，文案轮第一检查项）

- **口号（两行，锁定）**：
  > Intelligence is no longer scarce. Leverage is the new company.
  > 智力不再稀缺。杠杆才是新的公司。
  原第三句 `Trust is the new currency.` 正式退役，不出现于任何展示面。口号全站仅出现两处：**Hero H1 与 ogTitle**。

- **三连词（锁定）**：**Know · Taste · Do / 知 · 品 · 行**
  递进逻辑 = **输入 → 选择 → 输出** 的完成管线：
  | 词 | 回答的问题 | 为什么稀缺 |
  |---|---|---|
  | Know · 知 | 你积累了什么 | 历史、判断、经验——买不到抄不走 |
  | Taste · 品 | 你怎么选 | 人人都能生成，选什么做才是分野；生成越廉价，取舍越值钱 |
  | Do · 行 | 你交付了什么 | 点子廉价，做完才是证明 |
  展示位（Hero 面板行、卡片 tag、How 的验证段）用短形态 `Know/Taste/Do · 知/品/行`；正文行文可自然展开为「所知、品味、所行」。

- **品类句（全站唯一自我描述，锁定）**：
  - EN: `We turn what you know into leverage.`
  - ZH: `我们把所知，变成杠杆。`
  meta.title / meta.description / OG / footer tagline 一律用它或其短变体，不得再造第二种说法。

- **禁用展示词**：Trust（作关键词/标题/徽章/状态字）、Judge / Judgement、"One person, amplified" 这类口号化措辞。一人公司可以直说，但不作生活方式卖点；理念只呈现机制（出处可查、件件有源、经得起核），不命名、不喊词。

- **重复定律**：每个论点只在 How 或文章里完整讲一次；其余章节最多一句回指，禁止整段复述。同一比喻全站最多出现一次。
- **中文独立创作（非镜像翻译）**：口号与标题的中文按母语语感重写，允许脱离英文字面——H1b 中文形态锁定为「拼的不再是人头，是杠杆。」。「公司」只允许出现在命题、组织形态与投资人语境；正文优先用团队/组织，当前全站目标 ≤10 次。

## 1. 定位

**一句话**：把个人的积累变成公司的杠杆——我们造这些杠杆，也运行在这些杠杆上。

**组织形态命题**：**一个人 + 高杠杆**。当智力不再稀缺，公司的边界不再是人数，而是流程与工具——一个人跑完整条 loop，能拥有公司级的产出、触达与信誉。（「一人公司」不作生活方式卖点；它是**生产单位**的实验。）

**生产流程（主叙事）**：研究 → 设计 → 构建 → 上线 → 验证。部门是「每一段都用人」的旧跑法；AI 压掉了交接成本，一个人可以跑完整条 loop。

**命题（全站之魂）**：两行口号（见 §0）。

**第一性原理（稀缺性翻转）**：当生成能力人人可得，稀缺的不再是能力，而是判断、上下文、信任——知、品、行 + 验证。

**客户 / 投资人**：客户优先（端到端 AI 产品）；投资人 footer 低调入口；不招聘。

**产品定位**：工具是流程每一段的设备，不是主体；四个案例（TTS / OpenTTD / Wiki / Router）只在 Work 作证据。

**叙事禁区**：
- 不夸大（不承诺"改变人类"）、不自限（不写成"几个小工具"）、不八股（客户 logo 墙 / 规模炫耀 / VC 背书）
- **不表现招人**；**不说"脱胎于设计工作室"**；**不把「一人公司」当生活方式卖点**
- **不锁死产品词**：笔记 / 路由 / Obsidian / Dify 只作注脚
- **无产品测试**：主叙事删掉全部产品名后依然完整成立；产品只出现在 Work / Open / footer
- **遵守 §0 展示词汇法**：禁用词、口号两处上限、重复定律

## 2. 信息架构（单页，五段 + 页脚）

叙事主线：部门是交接地图（Hero）→ 一个人跑整条 loop（How）→ 跑过什么（Work）→ 一个人两种手艺（About）→ 把整条流程交给我们（Work with us）。Why 不再单列，融进 Hero 与 How；Next 融进 How 的 Verify 与文章。

1. **Hero** — 口号两行 + 一句「一个人，端到端」+ 双 CTA（Start a project / See the work）+ 右侧知/品/行面板（无产品名）
2. **How（`#how`）** — 五段 loop（研究 / 设计 / 构建 / 上线 / 验证）+ 四步方法（claim → gate → build → receipt）；页面中心
3. **Work（`#proof`）** — 四个案例（TTS / OpenTTD / Wiki / Router）+ 一个轻量条目（dsh-plugin-dev-skill）+ Ledger 数字带；产品名只在这里
4. **About（`#organism`）** — 一个人、两种手艺、没有交接；双轨卡（格润达理 × 工作室）；不招聘
5. **Work with us（`#open`）** — 客户 CTA + 真实邮箱；少量项目；投资人入口只在 footer
+ **Footer** — 品牌 + 项目带 + 语言 + 版权 + `For investors` 低调入口

导航词：**How / Work / About / Blog** · **怎么做 / 作品 / 我们 / 博客**
（锚点：`#how #proof #organism #open`；`#thesis #work #road` 留隐藏别名）

### 2.1 Blog（`/blog/` 与 `/zh/blog/`，2026-11 新增）

- **独立的第二层信息架构**：列表页 + 文章页，不并入首页六幕的叙事链；首页只多一个 `Blog / 博客` 入口。
- **列表页**：报头（栏目名 / 标题 / 导语 / 条目数 / 双语 / RSS）+ 期号式条目列表 + 右栏「关于这个栏目」。条目是目录行，不是卡片。
- **文章页**：kicker（栏目 / 日期 / 期号）→ 大标题 → dek → 署名行（作者 / 日期 / 阅读时长 / 另一语言）→ 引文带 → 左侧目录（桌面）/ 可折叠目录（移动）→ 正文 → 终稿方点 → 作者栏 → 分享 → 下一篇 / RSS。
- **Markdown 排版契约**：`.prose-blog`（36rem 阅读栏宽；标题 / 列表 / 引用 / 代码 / 表格 / 图注 / 脚注全覆盖）；Shiki 主题 `github-light`。**H1 与引文带保留衬线；正文 H2/H3 与正文同用 Inter（中文 PingFang）**，不让正文与小标题出现两种声线。
- **目录**：以视口 28% 处为阅读线判定当前节；桌面 rail 与移动 details 两份同名目录**成组**同步 `data-active`，当前项用主色、左侧 2px 标与浅底强调。
- **首篇**：`lever-not-headcount`（EN / ZH 同名），2026-11-14。中文独立创作，不是逐句翻译。
- **SEO**：列表页与文章页各自 canonical / hreflang / x-default；文章页 `og:type=article` + `article:*` + `BlogPosting` / `BreadcrumbList` JSON-LD；`/rss.xml` 与 `/zh/rss.xml`。

## 3. 叙事蓝图（当前版本，2026-11-15）

### Hero
- **H1**：EN 两行锁定；ZH = 智力不再稀缺。/ 拼的不再是人头，是杠杆。
- **eyebrow**：`An AI-native company of one` / `一个人的 AI 原生公司`
- **副句**：一个人，端到端（研究 / 设计 / 构建 / 上线 / 验证），留回执；不提产品名
- **CTA**：`Start a project`（mailto）/ `See the work`（`#proof`）
- **HeroStack**：知 / 品 / 行 三行；caption `Three things a model cannot have.`；footnote `Made by the person who uses them.`

### How（`#how`）
- **标题**：`One person runs the whole loop.` /「一个人跑完整条流程。」
- **sub**：多数团队交给你一段；我们跑研究、设计、构建、上线、验证，中间不交接。
- **五段**：Research / Design / Build / Ship / Verify，每段一句；结尾 `↺ back to research` /「↺ 回到研究」
- **方法四步**：Claim → Gate → Build → Receipt；一步一句，4 列（移动端堆叠）
- 这一节是页面中心；不出现产品名

### Work（`#proof`）
- **标题**：`Selected work.` /「做过什么。」
- **sub**：Instances of the loop: a model, an agent, a knowledge tool, a router. The numbers are evidence, not the point.
- **四卡**：**Paradee-zh**（Research）、**OpenTTD agent**（Build）、**Karpathy LLM Wiki**（Knowledge）、**Shift-Router**（Routing）
- **TTS**：8.46 MB / 7.885M / 33.2× 1T / 6/6 release / 3/5 eval / 0.22 MOS gap；model card 实物；标 `In progress`，不链仓库
- **OpenTTD**：8–20% power / 70% no delivery / 0 profitable policy；MIT；harness 实物；链 GitHub
- **Wiki**：71,371 downloads / 794★ / 11 languages；receipts + translation 实物
- **Router**：2,110/month / 0 deps / 669 kB；receipts + session 实物
- **Also open**：dsh-plugin-dev-skill（轻量条目，不占卡片位）
- **Ledger**：71,371 / 2,110 / 0
- 产品名只在此节与 footer；How / About / Work with us 不出现

### About（`#organism`）
- **标题**：`One person. Two practices. One stack.` /「一个人，两种手艺，一套工具。」
- **body**：没有层级，也没有交接；一个人干一个小部门的活，剩下的交给工具；不预测五年后的公司，只跑自己这版；不招聘，下一步是工具化
- **双轨卡**：Greener-Dalii（AI-native track）/ Greener-Dalii Studio（design track）；bridge `Same person. Two practices. One way of working.`

### Work with us（`#open`）
- **标题**：`Bring the whole loop.` /「把整条流程交给我们。」
- **body**：端到端 AI 产品（模型 / agent / 界面 / 验证）；一次少量项目；先说清楚什么算做完
- **secondary**：`See the work first`（`#proof`）；**email CTA**：hi@greenerai.top
- **note**：`One person. No handoffs.` /「一个人，不交接。」

### Footer
- tagline = 品类句；projects = Wiki / Router / OpenTTD / DSH Skill / Diflowy / d2l-note；`For investors` 低调文本链；数字核对日 2026-11-15

## 4. 设计系统

> 2026-11-15：首页 IA 改为 Hero / How / Work / About / Work with us；Thesis / Road 组件已删除，下文相关版式细节仅作历史参考。

### 色彩 tokens（8 个，每个都有唯一职能）

```css
--color-ink:         #14161a;  /* 标题 + 正文 — 17.6:1 */
--color-muted:       #6b7280;  /* 次级文字 / 图注 — 4.83:1 (AA) */
--color-paper:       #ffffff;
--color-paper-tint:  #f7faf8;  /* 薄荷面：Hero / Organism / Open */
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

**层级倒置（编辑排版的关键动作）**：论点陈述刻意**大于**节标题。
五条信念是本节的真正主角，不该和「See for yourself」同字号。
How 的 01–05、Work 的 01–04 用 mono 数字，与标题同一基线；数字不参与衬线字号。

### 圆角 / 间距 / 层级

- 圆角：按钮 **8px**、卡片 **12px**。**禁胶囊按钮**。
- 正文对比：正文用 `text-ink/85`；`muted` 只用于图注、标签、次级说明 —— 不要用它排整段正文。
- 行宽：**用 rem 不用 `ch`**（`ch` 在中文里不等价于字宽，会造成孤字）。正文 `max-w-[33rem]`，节引言 `max-w-[26–34rem]`。
- 节间距**非均匀**（刻意，不是遗漏）：How `pt-24 pb-20 md:pt-28 md:pb-24` → Work `pt-14 md:pt-16` → About `pt-24 pb-24 md:pt-28 md:pb-32` → Work with us `pt-24 pb-24 md:pt-28 md:pb-32`。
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
- **HeroStack** —— 知/品/行 三行 + 一句话注解 + 杠杆线；无徽章、无 legend、无产品名。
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
- Hero 右侧：HeroStack.astro（知/品/行 三行 + 注解 + 杠杆线）
- i18n：`defaultLocale:'en'` 无前缀；`zh` → `/zh/`；字典 `src/i18n/locales/{en,zh}.ts`（typed）
- **Blog**：Content Collections（`blogEn` / `blogZh`，`glob` loader，zod schema）；`src/lib/blog.ts` 统一阅读时长 / 日期 / 路径 / 排序；页面 `pages/blog/{index,[slug]}.astro` 与 `pages/zh/blog/...`；RSS 为手写 XML endpoint（零新增依赖）。
- **Base 布局**：`alternates` / `langHrefs` / `ogType` / `article` / `jsonLd` / `rssHref` 六个插槽，让 blog 页拿到正确的 canonical、语言配对、文章 OG 与结构化数据；首页输出保持不变。
- **Blog 字体**：中文标题同样走 `PingFang SC …` 回退链（`.blog-title` / `.post-title` / `.post-row-title` / `.prose-blog h2/h3` / 引文带），不落到系统宋体。
- 路由：`/`、`/zh/`、`/blog/`、`/blog/[slug]/`、`/zh/blog/`、`/zh/blog/[slug]/`、`/rss.xml`、`/zh/rss.xml`，另有 `/og-card/` 与 `/zh/og-card/`（分享卡渲染源，noindex + robots 拒绝 + 不进 sitemap）
- 组件：Nav、Brand、Hero、HeroStack、How、Proof、ProofCard、ModelCard、HarnessFlow、Receipt、OgCard、Organism、Open、Footer、LanguageSwitch、PostRow、TableOfContents、ShareLinks、AuthorCard、BlogIndexLayout、BlogPostLayout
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
- [ ] **展示词汇法全检（§0）**：无 Trust/Judge 展示词；口号作为独立口号仅 H1 + ogTitle 两处（Hero H1 即口号第一行，为品牌主场，不计入）；品类句在 meta/footer 一致；一人公司直说，但不作生活方式卖点
- [ ] **重复定律抽查**：任一论点全文完整展开仅一次；无比喻复用
- [ ] 中英双字典术语一致（知/品/行 ↔ Know/Taste/Do）；zh 逐句朗读无翻译腔
- [ ] How 结构 = 5 段 loop + 4 步方法；Work = 4 卡 + 1 个轻量条目
- [ ] HeroStack：三行 + 注解，无徽章、无 legend、无杠杆仪表；产品名不进 Hero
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
- [ ] **Blog 内容**：中英同名文件配对；中文不是逐句翻译；产品名只出现在 Work 证据节（TTS / OpenTTD / Wiki / Router）；不复述口号、无 Trust/Judge 展示词
