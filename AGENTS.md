# AGENTS.md — Greener-Dalii 官网（greenerai）

格润达理（Greener-Dalii）公司官网。**内容主轴 = AI**，不是设计业务站（设计/工作室在 greenerdalii.top）。

## 定位与叙事（不可偏离）

- **品类**：AI 原生团队（AI-native team）。不是 AI 产品工作室，不是外包公司，不是「用 AI 的工作室」。
- **首屏主张（H1，仅 Hero 与 ogTitle）**：
  > EN: `AI-native. / Not AI-retrofitted.`
  > ZH: `AI 原生。/ 不是给旧流程加 AI。`
  - 两语独立写作，不是互译。EN 不写 `AI-native, not AI-added` 这类中文倒推句；ZH 不写「AI 原生改造」这类翻译腔。
- **定义（全站唯一）**：按 AI 能做什么来设计活，不是按以前怎么干来设计活。
- **对立面**：**AI 改造**（AI-retrofitted）——工具是新的，流程、决策、交接还是旧的。它让旧公司更快地做旧事。
- **承诺**：重做客户的活怎么流动——产出、成本、角色一起变；不是交付一个 AI 功能，也不是给旧流程加一个模型。
- **读者**：CEO / 业务负责人。**市场不限于 AI 项目**：客户不需要先有一个 AI 项目；只要业务还在按旧方式跑，或 AI 只是加在上面。
- **证据**：自己的公司是第一个案例；四件早期产物公开；没有客户转型案例，照实说。产品是这套跑法长出来的东西，不是业务，不是叙事主语。
- **不写人数**：展示层不出现「一个人 / 一人公司 / 不招人 / 没有交接 / no handoffs」。规模不是卖点。
- **不写框架**：知 / 品 / 行、五问、三段论只做内部思考，不做公开标题、不做页面结构。
- **语言**：标题是事实或结论，不是格言；不写行业黑话与伪口语；具体名词和动词；中文母语，英文独立。
- **重复定律**：每个论点只完整讲一次；同一比喻全站最多一次。
- **Scope 定律**：
  - Hero、`#retrofit`、`#native`、`#change`、`#team`、`#contact` 不出现产品名。
  - 产品名只允许出现在 `#first-case` 的四行索引与 footer 项目带。
  - 工具是证据，不是主语；加/减项目不改 IA。
  - 锚点：`#retrofit #native #change #first-case #team #contact`；旧 `#how #thesis #proof #work #organism #open #road` 全部留 1px 隐藏别名，避免外链断。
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
- **两语各自母语化**：中文不是英文的逐句翻译，英文也不是中文的逐句翻译。两版共享论证与结构，不共享句子。判定标准：中文读出来像一个中国人会说的话；英文读出来像一个英语母语者会写的句子。
- **标题是事实或结论，不是格言**：`A new tool on an old workflow is still an old workflow.` 是结论；`The retrofit` 只配做 eyebrow。
- **一句一个意思**：抽象名词一句最多一个；能删的形容词全删；不用三段式排比堆气势。
- **不写行业黑话**：落地、闭环、抓手、赋能、杠杆、对齐、颗粒度。
- **不写伪口语**：做完才算数、拿不出来就不说、把过程摊开、做小直到它成立、难的是删掉什么。
- **不写反问**；「不是 X，而是 Y」全篇最多一次。
- **不写框架词做标题**：知 / 品 / 行、五问、三段论。
- **数字必须有出处**：没有出处的判断，写成判断，不写成数字。
- **导航词**：`AI-native / Work / About / Blog` ｜ `AI 原生 / 作品 / 我们 / 博客`。锚点 id 保持 `#retrofit #native #change #first-case #team #contact`；旧锚点留隐藏别名。
- Hero 右侧为 **AI 改造 / AI 原生 对照面板**（`HeroContrast.astro`，两列三行：工具、交接、公司形态；**无产品名、无徽章、无装饰图**），不得替换为产品截图或重色图形。
- `#retrofit` 的接力图（`RelayDiagram.astro`）只画流程与交接，不画产品。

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
  components/                 Hero / HeroContrast / RelayDiagram / SectionShell / ProofIndex
                              Nav / Footer / Brand / LanguageSwitch
                              ModelCard / HarnessFlow / Translation / SessionLog（暂不进首页）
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
- **Scope 定律在文章里的落法**：正文主语是「我们」；产品名只在证据段出现，作为证据，不作为论点本身。文章不复述 H1，不出现 Trust/Judge 展示词；不把人数当卖点。
- **首篇**：`lever-not-headcount`（EN *A company is a lever, not a headcount.* / ZH《把人头换成杠杆》），2026-11-14；2026-11-15 重写为「部门是交接地图 / 整条流程不再需要一个部门」的基准稿。它是旧叙事的文章，不是首页的文案模板；新文章按 NARRATIVE-V5 的语言规则写。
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
