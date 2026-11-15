# 文案重写 · 审核稿 v2

> 对象：greenerai.top 首页（EN / ZH）＋全站一致性微文案
> 状态：**已批准，已落到 `feat/site-reframe`**（2026-11-15）。
> 日期：2026-11-15
> 说明：中文以 `src/i18n/locales/zh.ts` 为准；本文档记录定稿与决策。

---

## 0. 一句话结论

现在的文案，是把我们讨论公司结构时的会议纪要，直接贴到了首页上。

它回答的是「我们怎么运作」，访客问的是「你能不能把我的东西做完」。

---

## 1. 对抗性审核

### 1.1 八个具体病灶

| # | 原文 | 问题 |
|---|---|---|
| 1 | `One person runs the whole loop.` | 组织形态当标题。访客不关心我们几个人，关心他的东西能不能做完。 |
| 2 | `Most teams hand you a slice. We run research, design, build, ship, and verify — with no handoffs between them.` | 「hand you a slice」是在贬低同行，不是在承诺访客；「no handoffs」是我们的内部成本，不是他的收益。 |
| 3 | `What is actually possible? A model that has to fit on a device; an agent that has to act in a live system.` | 自问自答，答的是两个名词短语。没有动词，没有代价，没有画面。 |
| 4 | `Taste is not a tool.` | 伪金句。读者无法验证，也无法据此做任何决定。 |
| 5 | `Make the smallest end-to-end slice that can be tested. If it cannot run, it is not a demo.` | 「end-to-end slice」是咨询黑话；后半句自我矛盾——它本来就是 demo。 |
| 6 | `Can a stranger check it? Gates, receipts, and the failures we left in.` | gates / receipts 是我们内部造的词，访客第一次见，无法解码。 |
| 7 | `Instances of the loop: a model, an agent, a knowledge tool, a router. The numbers are evidence, not the point.` | 先让读者别在意数字，再拿数字当证据。自我拆台。 |
| 8 | `One person. No handoffs.` | 一句没有宾语的口号。 |

中文侧同样：

- 「一个人跑完整条流程。」——同上。
- 「品味不是工具。」——同上。
- 「把整条流程交给我们。」——翻译腔 + 空。
- 「数字是证据，不是重点。」——同上。

### 1.2 三个根因

**A. 把会议纪要当文案。**
loop、handoff、instrument、gate、receipt、slice——全是我们讨论时的内部词，没有一个是访客的语言。网站替我们复述了思考过程，却没有替访客做决定。

**B. 用流程代替主张。**
main 的 thesis 有论证链：稀缺转移 → 护城河 → 取舍 → 收尾。四段有递进。
新稿把论证换成了五段流程说明。**流程不是观点。** 一个工作室可以没有方法论，但不能没有判断。

**C. 没有回答访客的四个问题。**
你懂我的问题吗 / 你能做完吗 / 我凭什么信 / 我接下来跟谁说话。
整站都在回答「我们怎么运作」，四个问题一个都没正面回答。

### 1.3 为什么 main 的旧稿反而更好

旧稿有对手、有代价、有递进：

> AI is doing to thinking what steam did to muscle power.
> The decisions you got wrong and paid for.
> Anyone can start; almost nobody finishes.

新稿把这些换成了「What is actually possible?」「Taste is not a tool.」——更短，但更空。
**短不是问题，空才是。**

---

## 2. 第一性原理

### 2.1 访客站在门口，只问四件事

1. **你懂我的问题吗？**——他要看到自己的处境被准确描述，而不是我们的组织理论。
2. **你能做完吗？**——不是「能开始」，是「能收尾」。
3. **我凭什么信？**——不是口号，是可查的东西。
4. **我接下来跟谁说话？**——一个人，还是一张转接单。

### 2.2 网站要做的四件事

1. 用一个他认得的处境开场（demo 与上线之间）。
2. 证明我们处理过「收尾」这件事（四个案例的约束与代价）。
3. 把「可查」做成界面动作，而不是形容词（数字点开是出处）。
4. 把门开小：一句话、一个邮箱、一个明确的下一步。

### 2.3 一条能立住的主轴：约束即手艺

生成变便宜之后，稀缺的不是「做出来」，是「决定什么不做、什么必须证明、什么必须留下」。

四个作品其实在说同一件事：

- TTS：把 8200 万参数压到 8.46 MB，才装得进产品。
- Router：0 依赖、669 kB，才塞得进别人的运行时。
- Wiki：答案必须带出处，才敢让人天天用。
- OpenTTD：七成跑局没有交付，也照写。

**不是「我们会用 AI」，是「我们会把东西做小、做实、做到能查」。**
这就是主轴。它不需要出现「杠杆」「闭环」「一人公司」这些词。

### 2.4 新结构

```
Hero        主张：demo 容易，收尾才是活
How         五个问题，按顺序回答（把 loop 翻译成访客的问题）
Creed       一条信条带：做小，直到它成立
Work        四件东西，和它们的代价
About       工作室，不是外包公司
Contact     说说你要做什么
```

删掉：独立 thesis 章节、五段流程说明、method 四栏、全部「一个人 / 一人公司 / 不交接」表述。

**叙事推进**：主张 → 方法 → 信条 → 证据 → 人 → 邀请。
每一节只推进一步，不重复上一节。

---

## 3. 参照：超一流公司怎么写

| 公司 | 原句 | 提取的规则 |
|---|---|---|
| Apple | `Designed for life at home.` | 五个词，一个利益，零功能。一屏一个主张，一条 CTA。 |
| Stripe | `Financial infrastructure for the internet.` / 中文站 `金融基础设施，成就无界增长。` | 第一句定义品类，第二句给范围与结果。动词开头，不堆形容词。 |
| Anthropic | `Our most capable models for daunting technical work, setting a new bar in coding, finance, and the sciences.` | 用具体领域代替「强大」；克制，不用最高级堆砌。 |
| Linear | `The system for product development.` | 一句话说清「你是什么」，然后用产品实物证明，不解释方法论。 |

### 3.1 六条可执行的写法

1. **标题给结论，不给标签。**「Shipping is the work.」是结论；「How we work」是标签。
2. **第二句给范围或证据，不给愿景。**
3. **具体名词 + 动词。** 一句里抽象名词最多一个。
4. **一句一个意思。** 能删的形容词全删。
5. **承认代价，比宣称强大更可信。** 每个案例至少说一个「没做到」。
6. **视觉上一屏一个主张 + 一个实物 + 一条动作。** 不用图解释结构，让结构自己显形。

---

## 4. 新文案

### 4.1 Meta

**EN**
- title: `Greener-Dalii — AI product studio`
- description: `We design and build AI products: the model, the agent, the interface, the deploy. Small enough to run, honest enough to check.`
- ogTitle: `The demo is easy now. Shipping is the work.`
- ogDescription: `An AI product studio. Four projects, every number traced to its source.`

**ZH**
- title: `Greener-Dalii 格润达理 — AI 产品工作室`
- description: `我们设计并构建 AI 产品：模型、agent、界面、部署。做得小，跑得动，经得起查。`
- ogTitle: `Demo 谁都会做。难的是把它做完。`
- ogDescription: `一家 AI 产品工作室。四件作品，每个数字都连着出处。`

---

### 4.2 Hero

**EN**
- eyebrow: `AI product studio`
- h1a: `The demo is easy now.`
- h1b: `Shipping is the work.`
- sub: `The gap is where projects die. We build the product that comes out the other side — model, agent, interface, deploy — and we show what it took, including what didn't work.`
- ctaPrimary: `Tell us what you're building` → `mailto:hi@greenerai.top`
- ctaSecondary: `See the work` → `#proof`
- stackCaption: `Three things you can't prompt.`
- footnote: `We use everything we ship.`

**ZH**
- eyebrow: `AI 产品工作室`
- h1a: `Demo 谁都会做。`
- h1b: `难的是落地。`
- sub: `项目常常死在演示和上线之间。我们把这段路走完：模型、agent、界面、部署，一路做到底；做完之后，把过程摊开，包括没做成的部分。`
- ctaPrimary: `说说你要做什么`
- ctaSecondary: `先看作品`
- stackCaption: `三样提示词给不了的东西。`
- footnote: `做的东西自己天天在用；没做成的，也留在记录里。`

---

### 4.3 How

**EN**
- eyebrow: `How we work`
- heading: `Five questions. Any one can kill the project.`
- stages:
  1. `What's actually possible?` — `Not what demos well — what runs on the device, fast enough, cheap enough to keep. We find that edge first. Every later decision gets priced against it.`
  2. `What should exist?` — `Most of the work is deciding what to leave out. What you get is one page: what's in, what's out, and why.`
  3. `What's the smallest version that runs?` — `A working piece you can put in front of a user. Not a deck, not a mock.`
  4. `Where does it live?` — `A plugin in a vault. A voice on a phone. An agent in a game that never pauses. Where it lands is part of the design.`
  5. `How would a stranger know?` — `A number, a source, a command they can run. If we can't show it, we don't say it.`
- loopNote: `Then the first question again. The edge moves.`
- coda: `Before we build, we write down the result that would change our mind. Then we publish it — pass or fail.`

**ZH**
- eyebrow: `做法`
- heading: `五个问题，顺序不乱。`
- stages:
  1. `到底能做到什么？` — `不是演示好看，是能在设备上跑、延迟够低、成本扛得住。先把这条边界找出来。后面的每个决定，都拿它来算账。`
  2. `什么该留下？` — `大部分活是决定删掉什么。最后落在一张纸上：留下什么，删掉什么，为什么。`
  3. `先做哪一版能跑？` — `一块能跑起来的东西，能放到用户面前。不是一份方案，也不是一张图。`
  4. `它住在哪儿？` — `别人的笔记库里、一台手机上、一局不会暂停的游戏里。落在哪儿，也是设计。`
  5. `陌生人怎么知道？` — `一个数、一个出处、一条能跑的命令。拿不出来，就不说。`
- loopNote: `然后回到第一个问题。边界会动。`
- coda: `动手之前，先写下哪个结果会让我们改口。做完公开，成了是，没成也是。`

---

### 4.4 信条带（新增，放在 How 与 Work 之间）

**EN**
- big: `Make it smaller until it's true.`
- small: `Less to run. Less to break. Less to take on faith.`

**ZH**
- big: `做小，直到它成立。`
- small: `少一点要跑的，少一点会坏的，少一点只能相信的部分。`

视觉：整幅留白，衬线大字，一条细线，无按钮。这是全站唯一一句「诗」，不许再加第二句。

---

### 4.5 Work

**EN**
- eyebrow: `Work`
- heading: `Four things we built. Each had one number it could not beat.`
- sub: `Each one had a constraint it couldn't get around. Every number opens the receipt behind it.`

1. `On-device` / `Paradee-zh` / `Bilingual voice model · in progress`
   flow: `82M teacher → 7.9M student → 8.46 MB`
   body: `A voice for a product that had no room for one. We compressed an 82M-parameter teacher down to 7.9M parameters — 8.46 MB — and it reads Chinese, English, and the two mixed in a sentence. Release checks pass 6/6. The wider evaluation is 3/5, and both failures are on the record. Not open yet.`
2. `Knowledge` / `Karpathy LLM Wiki` / `Obsidian plugin`
   flow: `Notes → connected pages → answers with sources`
   body: `A plugin that turns a vault of notes into answers you can trace. 71,371 people have installed it. Every answer points back to the note it came from, and nothing leaves the vault.`
3. `Routing` / `Shift-Router` / `Runs on Pi and DeepSeek Harness`
   flow: `Cheap by default → strong when it counts`
   body: `One message, one model — and the default is usually wrong. Shift-Router reads each turn before it's sent: routine work stays on the cheap model, the strong model only sees what needs it. If a provider stops answering mid-task, the next attempt goes elsewhere and the work continues.`
4. `Agent` / `OpenTTD agent` / `LLM agent harness · research`
   flow: `Facts and tools → a live simulation`
   body: `A slow model in a game that never pauses. The harness hands it facts and tools; the strategy is the model's own. About 70% of 500-second runs deliver nothing, and that number sits next to the rest. No profitable policy yet. MIT.`

skill footnote:
- label: `Also open`
- title: `dsh-plugin-dev-skill`
- body: `A skill that teaches coding agents to extend DeepSeek Harness. We built it because we needed to do the same job twice.`

**ZH**
- eyebrow: `作品`
- heading: `四件事，各有一个数。`
- sub: `每一件都卡在一个数上。点开数字，就是出处。`

1. `端侧` / `Paradee-zh` / `中英双语语音模型 · 进行中`
   flow: `8200 万教师 → 788.5 万学生 → 8.46 MB`
   body: `产品里没有地方放一把声音，我们把它压到放得下。8200 万参数的教师模型，压成 788.5 万参数的学生模型，装进 8.46 MB，中文、英文、一句话里混着说都能读。交付检查 6/6 过；更大范围那轮 3/5，两条失败都留在记录里。还没开源。`
2. `知识` / `Karpathy LLM Wiki` / `Obsidian 插件`
   flow: `笔记 → 串成一张网 → 有问必答，句句带出处`
   body: `一个把笔记库变成可查答案的插件。71,371 人装过它。每个答案都标着出自哪一段，而且整个过程不出你的库。`
3. `路由` / `Shift-Router` / `适配 Pi 与 DeepSeek Harness`
   flow: `默认走便宜的 → 要紧处才叫贵的`
   body: `一条消息只能挑一个模型，而默认挑的那个往往是错的。Shift-Router 在发出去之前先读一遍：常规的留在便宜模型上，真要紧的才交给强的。半路服务商不答了，就换一个，活接着干。`
4. `Agent` / `OpenTTD agent` / `LLM agent harness · 研究`
   flow: `事实和工具 → 一个实时模拟`
   body: `一个慢模型，在一局不会暂停的游戏里行动。harness 给它事实和工具；策略是它自己的。500 秒的跑局里，大约七成什么都没运出去——这个数就摆在旁边。目前还没有盈利策略。MIT。`

skill footnote:
- label: `也开着`
- title: `dsh-plugin-dev-skill`
- body: `一个教 coding agent 扩展 DeepSeek Harness 的技能。做它，是因为同一件事我们做了第二遍。`

---

### 4.6 About

**EN**
- eyebrow: `Who you're working with`
- heading: `A studio, not an agency.`
- body:
  1. `The person who scopes your project builds it, and answers when it breaks.`
  2. `Two practices. This one builds AI products. The other is a design studio — where we do what a model can't: decide what to leave out.`
- tracks: `Greener-Dalii` / `AI products`；`Greener-Dalii Studio` / `Design`
- bridge: `Two practices. One standard.`

**ZH**
- eyebrow: `你在跟谁做`
- heading: `工作室，不是外包公司。`
- body:
  1. `跟你定范围的人，就是动手做的人，也是出事时回消息的人。`
  2. `两条线。这条做 AI 产品；另一条是设计工作室——模型做不了的那部分：什么该留、什么该删，在那里练。`
- tracks: `格润达理` / `AI 产品`；`格润达理工作室` / `设计`
- bridge: `两条线，一个标准。`

---

### 4.7 Contact

**EN**
- eyebrow: `Work with us`
- heading: `Tell us what you're building.`
- body: `A sentence about the product, the constraint you're stuck on, and what done looks like. We'll tell you whether we can help, and how we'd start.`
- secondary: `See the work first` → `#proof`
- email: `hi@greenerai.top`
- note: `A few projects at a time.`

**ZH**
- eyebrow: `谈项目`
- heading: `说说你要做什么。`
- body: `一句话讲清产品、卡在哪儿、什么算做完。我们回信告诉你能不能接、从哪儿开始。`
- secondary: `先看作品`
- email: `hi@greenerai.top`
- note: `一次只接几个项目。`

---

### 4.8 一致性微文案

**Blog**
- EN heading: `Notes from the work.`
- EN intro: `What we learned building the last thing — including the parts that didn't work.`
- EN aboutBody: `No schedule. A post goes up when there's something to show: a tool that held, a call we reversed, a stretch where nothing worked.`
- EN authorNote: `The studio and this journal are the same hands.`
- ZH heading: `做事时写的字。`
- ZH intro: `做上一件事时学到的，包括没做成的部分。`
- ZH aboutBody: `不定时。有东西可看才写：一件撑住了的工具，一个被我们推翻的判断，一段什么都没做成的日子。`
- ZH authorNote: `工作室和这些字，是同一双手写的。`

**Footer tagline**
- EN: `We design and build AI products.`
- ZH: `我们设计并做出 AI 产品。`

**Nav** 不变：`How / Work / About / Blog`；`怎么做 / 作品 / 我们 / 博客`。

---

## 5. 删掉了什么

- 全部 `one person / 一个人 / 一人公司 / 不招人 / no handoffs`。
- 作为正文词的 `leverage / loop / handoff / instrument / gate / receipt / slice / stack`。
- 伪金句：`Taste is not a tool.`、`The numbers are evidence, not the point.`、`One person. No handoffs.`
- 独立 thesis 章节、五段流程说明、method 四栏。
- 口号在 H1 的位置（待你确认，见下）。

保留：`#thesis #road #work` 隐藏锚点，避免外链断。

---

## 6. 已定的三件事（2026-11-15）

### ① 口号：退位

- 旧口号不再占 H1 / ogTitle / 首页任何位置。
- 新 H1：`The demo is easy now. / Shipping is the work.` ｜「Demo 谁都会做。 / 难的是落地。」
- 两语各自成立，不是互译：ZH 不写「做完」，EN 不写 `make it real`。

### ② 投资人页与首篇博客：选 A

- 投资人页改写成「紧凑工作室 + 可验证」的结构判断，不喊人数。
- 首篇博客保留论证（部门 = 交接地图；整条流程不再需要一个部门），删掉表演性的「我一个人」句子。
- 表演句清单：`I am the one person in the loop`、`一个人，没有部门，没有替补`、`这就是我`、`同一个人` 等身份陈述。

### ③ Work 顺序：Paradee → Wiki → Router → OpenTTD

先给最难的技术，再给最多人用的产品，再给基础设施，最后给诚实的负结果。实物顺序同步为 `model / translation / session / harness`。

---

## 7. 实施记录

1. `types.ts` / `en.ts` / `zh.ts`：新增 `creed`，How 改为五问 + coda，删 method 四栏；Work 卡重排。
2. 组件：How 重写；新增 `Creed.astro`；`Proof` 实物顺序改为 `model / translation / session / harness`；首页插入 Creed。
3. meta / OG / footer / blog 微文案 / 投资人页 / 首篇博客同步；清掉全部展示层人数口径。
4. `AGENTS / SPEC / ROADMAP / README / llms.txt / llms-full.txt` 同步到新基线。
5. 视觉复核（390 / 768 / 1440）、`pnpm build`、`pnpm typecheck`、`check-scope.sh`、链接与 reveal 探针。

**不合并 main，不 push。** 改完仍在这条分支上看效果。
