# AGENTS.md — Greener-Dalii 官网（greenerai）

格润达理（Greener-Dalii）公司官网。**内容主轴 = AI**，不是设计业务站（设计/工作室在 greenerdalii.top）。

## 定位与叙事（不可偏离）

- **品类（全站唯一自我描述）**：EN `We design and build AI products.` ｜ ZH `我们设计并做出 AI 产品。`——meta / footer / 自我介绍一律用它或短变体。
- **首屏主张（H1，仅 Hero 与 ogTitle）**：EN `The demo is easy now. / Shipping is the work.` ｜ ZH `Demo 谁都会做。 / 难的是落地。`
  - 两语各自成立，**不是互译**：ZH 不写「做完」，EN 不写「make it real」。同一个意思，两种母语说法。
  - 旧口号 `Intelligence is no longer scarce. Leverage is the new company.` **已退位**，不得回到 Hero / OG / 首页任何位置。
- **主张的内核**：生成变便宜之后，稀缺的不是「做出来」，是「做完、做小、做到能查」。网站的任务不是解释方法论，是证明我们能收尾。
- **读者与商业**：**客户优先**（端到端 AI 产品：模型、agent、界面、部署）；投资人是一个低调入口（footer `For investors`），不是首页 CTA；**不表现招人，也不谈人数**。
- **不写人数**：全站展示层不出现「一个人 / 一人公司 / 不招人 / 没有交接 / no handoffs」这类表述。规模不是卖点，交付才是。需要谈组织形态时，只在投资人页与文章里，用「小单位 / 紧凑的工作室」这类结构性语言，且一笔带过。
- **生产流程（内部模型，不是展示结构）**：`研究 → 设计 → 构建 → 上线 → 验证`。展示层把它翻译成五个问题，按顺序回答：
  1. 到底能做到什么？（约束）
  2. 什么该留下？（取舍）
  3. 先做哪一版能跑？（最小可运行）
  4. 它住在哪儿？（部署）
  5. 陌生人怎么知道？（可查）
  这五问就是 How 的全部；不再画流程图、不再列方法四栏。
- **约束即手艺（全站主轴）**：TTS 压到 8.46 MB、Router 零依赖、Wiki 答案带出处、OpenTTD 七成跑局无交付也照写——四个作品说的是同一件事：把东西做小、做实、做到能查。信条带只出现一次：`Make it smaller until it’s true.` /「做小，直到它成立。」
- **可信的来源**：不命名 Trust / Judge，只呈现机制：数字点开是出处，失败留在记录里。展示层禁用 `leverage / loop / handoff / instrument / gate / receipt / slice / stack` 这些内部词（回执 UI 的标签除外）。
- **双轨结构**：两个牌子、两条平行轨道——AI 产品（本站）与**格润达理工作室**（greenerdalii.top）。不是「脱胎于」、不是副业；设计工作室是「什么该留、什么该删」的日常训练场。双向链接。
- **About 的口径**：`A studio, not an agency.` /「工作室，不是外包公司。」——跟你定范围的人就是动手做的人，也是出事时回消息的人；项目一次只接几个。**这是责任制，不是人数宣传。**
- **产品定位**：工具是证据，不是主体；产品会换，主张不变。四个案例只在 Work 里出现。
- **叙事禁区**：不夸大、不自限、不写大公司八股（logo 墙、规模炫耀、VC 背书）；不锁死产品词；不说「脱胎于设计工作室」；主叙事删掉全部产品名后依然成立。
- **重复定律**：一个论点只完整讲一次；同一比喻全站最多一次。五问只属于 How，信条只属于 Creed，`A studio, not an agency` 只属于 About。
- **Scope 定律**：本站是公司官网，不是产品官网。
  - Hero / How / About / Contact 的第一主语是「我们 / 你」，不得是产品。
  - 产品名只允许出现在 `#proof`（Work）、`#open`（Contact）与 footer 项目带。
  - 工具不是论点：四个案例是证据；加/减项目不改 IA。
  - 锚点：`#how`（含 `#thesis`）、`#proof`（含 `#work`）、`#organism`、`#open`；旧 `#thesis #road` 保留隐藏别名。
- **联系方式**：hi@greenerai.top。

## 技术栈与命令

- pnpm + Astro（static output）+ TailwindCSS v4（`@tailwindcss/vite`，CSS-first tokens）
- 内容：Markdown 走 Astro Content Collections（`src/content.config.ts`，`blogEn` / `blogZh` 两个集合）
- 字体：Instrument Serif（display）/ Inter（UI）/ JetBrains Mono（code），`@fontsource` 自托管（latin 子集）
- 动效：GSAP + IntersectionObserver（不再使用 ScrollTrigger），契约在 `src/scripts/motion.ts`（data-reveal / data-reveal-delay / data-count / data-count-to / data-count-suffix / data-hero-line / data-hero-stack；尊重 prefers-reduced-motion）
- i18n：Astro 内置 i18n，`defaultLocale: 'en'`（无前缀 `/`）+ `zh`（`/zh/`）；字典在 `src/i18n/locales/{en,zh}.ts`
- 命令：`pnpm dev` / `pnpm build` / `pnpm preview` / `pnpm typecheck` / `pnpm astro`

## 品牌与文案红线

- **LOGO**：必须沿用 greenerdalii.studio 官方 `logomark.svg`（本仓库 `public/logomark.svg` 同源；Brand.astro 内联渲染）。禁止自行生成品牌标。
- **两语各自母语化**：中文不是英文的逐句翻译，英文也不是中文的逐句翻译。两版共享论证与结构，不共享句子。
  - 反例：EN `shipping` 不能直译成「做完」；ZH H1 是「难的是落地」。EN 也不写 `make it real` 这种从中文倒推的英文。
  - 判定标准：把一句中文读出来，像不像一个中国人会这么说；把一句英文读出来，像不像一个英语母语者会这么写。
- **标题给结论，不给标签**：`Shipping is the work.` 是结论，`How we work` 是标签（只配做 eyebrow）。
- **一句一个意思**：抽象名词一句最多一个；能删的形容词全删；不用三段式排比堆气势。
- **不写反问**：五问之外，展示层不出现自问自答。
- **认代价**：每个 Work 案例至少写一个「没做到」；没有负结果的案例不许上 Work。
- **导航词**：用自然人话（How/Work/About/Blog · 怎么做/作品/我们/博客），禁止生僻名词堆叠。锚点 id 保持 `#how #proof #organism #open` 稳定（旧 `#thesis #road` 留隐藏别名）。
- Hero 右侧视觉为轻量状态面板（HeroStack.astro，**知/品/行**三行 + 一句话注解，**无仪表、无徽章、无 legend**，**产品名不进 Hero**），不得替换为单个产品的终端/截图，也不得用重色/密集图形。

## 设计系统（详见 SPEC.md）

- 视觉结构参考 `DESIGN-mistral.ai.md`（编辑感衬线大标题 + 亮色底 + 8px 按钮/12px 卡片 + 底部签名渐变带），**主色改为 Studio 绿色系**（#0a6c4b 深绿 CTA / #34d399 mint / #f0faf5 薄荷面）
- 圆形度：按钮 8px、卡片 12px，**不用胶囊按钮**；衬线/sans 对比即品牌声线

## 数据源（Work 区数字必须来自权威源）

| 数字 | 权威源 |
|---|---|
| Karpathy LLM Wiki 下载 71,371 / 794★ | `obsidianmd/obsidian-releases` community-plugin-stats.json + GitHub API（2026-11-15） |
| Shift-Router 月下载 2,110（pi 882 + dsh 1,228） | npm `api.npmjs.org/downloads/point/last-month/{pi,dsh}-shift-router`（2026-10-16→11-14） |
| pi-shift-router 0 依赖 / 669 kB unpacked | npm registry `dependencies` / `dist.unpackedSize` |
| Paradee-zh 8.46 MB / 33.2× 1T / 6/6 / 3/5 / 0.22 MOS | `paradee-zh` README + ROADMAP + `baseline/v1.0_manifest.json`（内部，未开源） |
| OpenTTD agent 8–20% 功效 / 70% 无交付 / 0 盈利策略 | `openttd-agent` README + SPEC（公开仓库，MIT） |

数字为构建时常量（写入字典），改动需核对上表源，并同步 `src/i18n/locales/*.ts` 的 `VERIFIED`。
核对日期：2026-11-15。

## 目录约定

```
src/
  content.config.ts           Content Collections（blogEn / blogZh）
  content/blog/{en,zh}/       文章 Markdown；同名文件 = 同一篇的两语版本
  i18n/locales/{en,zh}.ts     全站文案字典（唯一文案来源，组件内不写死文案）
  layouts/Base.astro          根布局（font、meta、nav/footer）
  layouts/BlogIndexLayout.astro / BlogPostLayout.astro
  lib/blog.ts                 阅读时长、日期、路径、排序（页面 / RSS 共用）
  components/                 Hero / How / Creed / Proof / Organism / Open / Nav / Footer
                              ProofCard / ModelCard / HarnessFlow / Ledger / LanguageSwitch
  components/blog/            PostRow / TableOfContents / ShareLinks / AuthorCard
  pages/index.astro           EN 首页（无前缀）
  pages/zh/index.astro        ZH 首页（/zh/）
  pages/blog/index.astro      EN 文章列表
  pages/blog/[slug].astro     EN 文章页
  pages/zh/blog/index.astro   ZH 文章列表
  pages/zh/blog/[slug].astro  ZH 文章页
  pages/investors.astro       EN 投资人短笺（footer 低调入口）
  pages/zh/investors.astro    ZH 投资人短笺
  pages/rss.xml.ts            英文 RSS；/zh/rss.xml.ts 中文 RSS
  styles/global.css           Tailwind 4 @theme tokens + .prose-blog
```

## Blog 栏目（2026-11 新增）

- **路由**：`/blog/`、`/blog/[slug]/`、`/zh/blog/`、`/zh/blog/[slug]/`，另有 `/rss.xml`、`/zh/rss.xml`。
- **内容契约**：文章只放 `src/content/blog/{en,zh}/`，不写进字典；界面文案只放字典 `blog` 命名空间。
- **同篇配对**：两种语言用**同一个文件名**（slug）。缺译文时语言切换回退到对应语言的栏目页，不回首页。
- **双语独立创作**：中文不是英文的逐句翻译；结构、标题、节奏各自成立（同 SPEC §0）。
- **Scope 定律在文章里的落法**：正文主语是「我们」；产品名只出现在 Work 证据节（TTS、OpenTTD、Wiki、Router），作为证据，不作为论点本身。文章不复述口号，不出现 Trust/Judge 展示词；不把人数当卖点——可以谈组织形态，但不写「我一个人」这种表演句。
- **首篇**：`lever-not-headcount`（EN *A company is a lever, not a headcount.* / ZH《把人头换成杠杆》），2026-11-14；2026-11-15 重写为「部门是交接地图 / 整条流程不再需要一个部门」的基准稿，已去掉表演性的一人口径。
- **新增一篇的检查单**：两个语言同名文件 → `pnpm build` → `pnpm typecheck`（0/0/0）→ `pnpm build && sh scripts/check-scope.sh` → 检查 RSS / sitemap / hreflang / OG。
- **Markdown 排版**：`.prose-blog`（`src/styles/global.css`）是唯一契约；代码块 Shiki 用 `github-light`，不要另起一套正文样式。文章 H1/引文带用衬线，正文 H2/H3 与正文同为 Inter（中文 PingFang）。
- **目录高亮**：以视口 28% 阅读线判定当前节；桌面 rail 与移动 details 两份目录必须成组同步 `data-active`（不能只点亮其中一份）。

## 开发服务器管理（重要）

- **启动前先探测**：`lsof -iTCP:4322 -sTCP:LISTEN` 或 `curl -s -o /dev/null -w "%{http_code}" http://localhost:4322/`；已有实例则直接复用，**禁止重复启动**多个 dev server。
- 统一端口：**4322**（4321 通常被 greenerdalii.studio 占用）。
- **kill 权限**：当前沙箱允许 `kill`（早期版本不允许，已放开）。但**先探测再动手**：
  `lsof -tiTCP:4322 -sTCP:LISTEN` 拿到 pid 再 `kill`，不要 `pkill -f`，避免误伤别的 astro 项目。
- **`timeout` 在 macOS 上不存在**（也没有 `gtimeout`）。需要限时进程时用
  `perl -e 'alarm N; exec @ARGV' cmd`，**但注意**：`exec` 会替换掉 perl 进程、闹钟随之消失，
  等于没有限时。限时只对「不 exec」的写法有效，所以一次性验证进程结束后要**手动复查并清理**：
  `for p in 4400 4401; do lsof -tiTCP:$p -sTCP:LISTEN | xargs -r kill; done`
- **Vite 依赖预构建缓存会损坏**：改动 `package.json` / vite 配置后，旧 dev server 会对
  `gsap.js` 之类的依赖返回 `504 (Outdated Optimize Dep)`，**整页 JS 静默失效**（页面不报错，
  只是动效全部退化成静态兜底）。症状：浏览器里 `document.documentElement.classList` 不含 `motion-ready`。
  处置：kill 掉 dev server 重启，日志里出现 `[vite] Re-optimizing dependencies` 即恢复。
- 不要用 nohup/& 堆叠常驻服务器，避免产生孤儿进程。

## 协作约定

- 新增文案先改字典，再改组件；中英两本同步
- 样式 token 一律走 `@theme` 变量，不写死色值
- 改动后跑 `pnpm build` 验证；多文件改动前先 `shazam_impact`
