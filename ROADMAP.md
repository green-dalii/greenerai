# ROADMAP — 美学改造（Awwwards / FWA / CSSDA / Webby 标准）

> 立项日期：2026-08-28
> 基线得分（自评，Awwwards 权重）：**≈6.0 / 10** — Honorable Mention 边缘，SOTD 无望
> 目标得分：**8.0+ / 10** — Site of the Day 候选

> **2026-11-16 更新**：本文件是 2026-08/09 的美学改造记录。文中「口号锁定」「Thesis 四支柱」「小团队高杠杆」等表述属于当时版本，不再是当前站点文案。当前叙事以 `NARRATIVE-V5.md`、`SPEC.md` §0–§3、`AGENTS.md` 为准：H1 为 `AI-native. / Not AI-retrofitted.` ｜「AI 原生。/ 不是给旧流程加 AI。」；结构为 Hero → The retrofit → AI-native → What changes → The first case → The team → Contact；读者是 CEO / 业务负责人，市场不限于 AI 项目。

---

## 0. 立项依据（第一性分析）

站点的任务不是卖产品，而是让陌生人相信「这几个人能在公司级规模上运转」。
品牌的唯一机制是**可验证性**。

由此推出三条强制约束：

| 推论 | 对设计的强制要求 |
|---|---|
| ① 卖的是机制而非承诺 | 设计必须**演示机制**，而非叙述机制 |
| ② 主张小团队高杠杆 | 设计必须**有密度与精确度**，不是排场 |
| ③ 中文是母语重铸 | 设计必须**有 CJK 排版意志**，不是英文版式套中文 |

基线站点违反了全部三条。**核心问题是存在偏差，而非审美偏好。**

---

## 1. 评分基线（自评）

| 维度 | 权重 | 基线 | 目标 | 关键缺口 |
|---|---|---|---|---|
| Design | 40% | 6.0 | 8.5 | 全站只有两种正文字号、一级标题只有一种尺寸；无编辑排版要素 |
| Usability | 30% | 6.3 | 8.5 | 浮动白胶囊遮挡正文；页脚版权不可见；对比度违规 |
| Creativity | 20% | 4.5 | 8.0 | 点阵 canvas 是陈词；无不可复制的想法 |
| Content | 10% | 8.0 | 8.5 | 文案本身强，仅需结构对位 |
| **加权** | | **6.0** | **8.0+** | |

---

## 2. 核心创意：**「回执」（The Receipt）**

**品牌唯一的真实声称是「一切可查」。那就让人查。**

全站每个数字、每条硬声称，都暗藏一张可撕开的回执：发丝线剖开的窄条、mono 排版，内容为
`SOURCE / ENDPOINT / KEY / FETCHED / VERIFY`，其中 VERIFY 是可复制的 curl 命令。

**克制前提**：只在 **4 个数字 + 4 条硬声称**上开放，共 8 处。

**它为什么拿分**
- Creativity：这不是装饰，是把品牌机制变成交互。模板抄不走 —— 背后需要真实数据管道
- 提供评委「他们怎么做到的」瞬间 —— 滚动淡入永远给不了
- 顺手修掉真实工程隐患：当前数字是硬编码常量，会漂移且无法自证

**配套第二层：把脚手架露出来**
删掉点阵 canvas，Hero 露出可见的版式骨架 —— 12 栏发丝线、裁切标记、悬挂标点。
它宣告「结构，可见」，与「声称，可查」是同一句话的两种说法。
比粒子场更编辑、更独有、更便宜（纯 CSS，无 canvas，无 rAF）。

---

## 3. 阶段计划

### P0 · 工艺修复（8 项）

| # | 缺陷 | 实测证据 | 修法 |
|---|---|---|---|
| 1 | 页脚版权行永不可见 | 滚动全页后仍 `opacity:0; visibility:hidden` | 移除该行 reveal 依赖 + 全局 failsafe |
| 2 | 快速滚动内容丢失 | 快滚后 **31/41** 元素不可见 | 3s failsafe + `ScrollTrigger.batch` |
| 3 | 全页截图 / 打印 90% 空白 | 5766px 高只有首屏有内容 | `beforeprint` 强制全可见 + failsafe |
| 4 | 导航白胶囊遮挡标题 | 680px 不透明胶囊覆盖 `01 Intelligence…` | 改全宽发丝线栏 + 滚动进度线 |
| 5 | 两卡底边参差 / 统计基线错位 | 左卡 y≈160，右卡 y≈127 | 改纵向全宽条目 + 内部 12 栏栅格 |
| 6 | 对比度违规 | `--color-muted: #a1a1aa` = **2.56:1** | → `#6b7280`（4.83:1 ✓） |
| 7 | OG 图 451 KB | 拖累 LCP 与分享卡 | 压缩至 ~100 KB |
| 8 | Thesis 编号语义错配 | 01–05 暗示五个并列，实为四支柱+收束 | I–IV + 收束符号 `∴` |

### P1 · 系统重构

- **排版阶梯**：`96 / 64 / 44 / 28 / 19 / 16 / 13 / 11`（比值 ≈1.5，每级一种职能）
  - Thesis 五条论断升到 44px —— 全站最有力量的文字，不该和「See for yourself」同字号
  - 悬挂标点、光学边距、8px 基线网格
- **色彩 16 → 7 token**
  `ink #14161a` / `paper #fff` / `paper-tint #f7faf8` / `rule #e6e8e6` / `primary #0a6c4b` / `accent #34d399`（全站 ≤3 次）/ `muted #6b7280`
- **删除 `.gradient-signature` 五段绿彩虹**（移植自 Mistral 的 sunset stripe —— 借用别家签名在创意维度是负分）
  → 换成自有签名：一条 primary 实心发丝线 + 12% 长 mint 短划
- **节间距非均匀**：`192 / 128 / 96 / 160`，制造呼吸而非均质填充
- **2 次全出血破格**：Thesis 首条论断、Open 结句
- **Practice 改纵向全宽规格条目**（内部 12 栏：标签列 / 内容列 / 证据列）

### P2 · 签名时刻

- **Receipt 组件**：`<button aria-expanded>` + `grid-template-rows 0fr→1fr` 过渡，键盘可达，无 JS 依赖降级
  - 8 处：4 数字（34,055 / 451 / 1,235 / 11 languages）+ 4 声称（0 deps / ~409 kB / Apache-2.0 / MIT）
- **Hero 骨架**：删点阵 canvas（-200 行 JS），改 12 栏发丝线 + 裁切标记 + 单一纸面底色
- **双轨收束动效**：Thesis 四支柱下滑时收束为 Organism 双轨锁合 —— 用动效表达「四条信念合成一个组织形态」

### P3 · 中文排版专项

- **Noto Serif SC 子集**（全站中文字符有限，子集后约 60–120 KB）→ 中文终于有确定的字体意志，跨平台一致
- 中文正文行高 1.8、标题 1.35，字距 `0.01em`
- 标点挤压：行首全角标点负缩进
- 中西文混排自动间隙
- **竖排瞬间**：ZH 版 Hero 把 知 · 品 · 行 做成竖列（与英文版横排形成对位而非复制）

### P4 · 打磨

- 构建期真实取数（fetch npm / GitHub / obsidian stats，替换硬编码常量）+ 回执 FETCHED 时间戳
- 动效曲线统一、滚动锁、微交互收敛
- 复评 + 截图对比归档

---

## 4. 约束（不可违背）

- 口号锁定：`Intelligence is no longer scarce. Leverage is the new company.` / `智力不再稀缺。拼的不再是人头，是杠杆。`（全站仅 Hero H1 与 ogTitle 两处）
- 展示词法：**知 · 品 · 行**；禁用 Trust / Judge / Judgement / OPC
- 公司 ≤2 次（ZH 页）
- 工作室用本名 **格润达理工作室 / Greener-Dalii Studio**，域名只作 href
- 展示层禁术语法：宿主 / 档位 / 限流 / 子代理 / 判定
- Hero 右侧保持 HeroStack（知/品/行 三行 + 注解 + 杠杆线，无徽章、无 legend、无产品名、无密集重色图形）
- 产品名不进主叙事，只在 Practice / Open
- 通约束：按钮 8px、卡片 12px、无胶囊；token 走 `@theme`；字典为唯一文案来源，中英同步

---

## 5. 验收标准

每个阶段完成即跑：

1. `shazam_verify` — PASS
2. `pnpm build` — Complete
3. `pnpm astro check` — 0 errors / 0 warnings / 0 hints
4. 禁词 grep（`trust|judge|judgement`）over `dist/`
5. 口号出现次数 = 2；ZH `公司` 计数 ≤2
6. Playwright 截图对比：1440 / 1024 / 768 / 390 四档
7. reveal 完整性探针：滚动全页后不可见元素 = 0
8. 对比度探针：所有正文色 ≥4.5:1

---

## 6. 进度

- [x] **P0 · 工艺修复（8 项）** — 全部完成，探针验证：reveal 隐藏 0/37、对比度 0 失败、横向溢出 0
- [x] **P1 · 系统重构** — 排版阶梯（层级倒置：论点陈述 > 节标题）、8 token 色彩、删五段彩虹带、非均匀节距、2 次出血破格
- [x] **P2 · 签名时刻** — 回执组件（8 处，键盘可达）、Hero 骨架替代点阵 canvas（-215 行 JS）、Practice 改凭据条目
- [x] **P3 · 中文排版专项** — CJK 显示改「逐字形对位」（拉丁 Instrument Serif × 中文 PingFang/雅黑，零字体下载，理由见 SPEC §4）；行高 1.85 / 标点挤压 / eyebrow 与 mono-label 回落；`html[lang^="zh"]` 前缀修正
- [x] **P4 · 打磨 + 复评** — og:image 重做（旧图仍带已退役 "Trust is the new currency."）→ 由设计系统渲染 `/og-card`、按语言分流；robots/sitemap 排除；SPEC 全面重写

### 执行中发现的事实性错误（已修）

站点在发布**过期数字**，这正是「回执」要防的事：

| 项 | 站点旧值 | 核实值（2026-11-03） | 源 |
|---|---|---|---|
| Karpathy LLM Wiki 下载 | 34,055 | **67,153** | obsidian community-plugin-stats.json |
| Karpathy LLM Wiki ★ | 451 | **768** | GitHub API |
| 仓库地址 | `green-dalii/obsidian-llm-wiki` | **`GD4AI/obsidian-llm-wiki`**（已迁移，旧链 301） | GitHub API |
| Shift-Router 月下载 | 1,235 | **2,293**（pi 685 + dsh 1,608） | npm downloads API |
| 安装体积 | ~409 kB（packagephobia 口径，无法核验） | **636 kB unpacked** | npm registry `dist.unpackedSize` |

另修：
- `<html lang>` 实为 `zh-CN`，所有 `html[lang='zh']` 的 CJK 规则此前**全部失效**（已改前缀匹配 `[lang^="zh"]`）。
- **og:image 仍写着已退役的 "Trust is the new currency."** —— 分享卡是全站被看到次数最多的图片。现由 `/og-card`、`/zh/og-card` 用同一套 token/字体/口号渲染，按语言分流，且都有出处。

---

# 第二轮：P5「让证据可见」（分量审计）

## 7. 为什么要有第二轮

P0–P4 全部完成，探针全绿。但那是**工艺**验收。按 Awwwards 四维 + Apple / Anthropic / Linear 官网标准重审，页面仍是 **6.4 / 10**。

差的地方不在技巧，在**分量**。四条根因：

1. **没有证据的视觉** —— `grep -rn "<img\|<canvas" src/components/` 只命中 logo。一个说「我们造工具」的站，全站 6159px 没出现过任何一件工具。而整站主张就是可查验——视觉的空，直接拆掉了文案的主张。
2. **文案在自我解释** —— 每段都在解释自己为什么对，而不是让事实自己站住。
3. **用留白替代设计** —— Thesis 1556px 装 ~950px 内容；Practice 左栏 218px 空转；Organism 底部 150px 纯空。
4. **最好的想法被藏起来** —— 回执没有发现路径，12×12px 无标签小方块，等于没做。

**最严重的单条**：`road.sub` 承诺「下一层要做回执」，而同一页上方 400px，8 张回执正开着。

## 8. 复评基线（P4 结束时）

| 维度 | 分 | 判据 |
|---|---|---|
| Design | 6.5 | 字体真功夫；全站 1 个视觉元素 |
| Usability | 6.5 | 回执无发现路径 |
| Creativity | 7.5 | 回执原创但被藏起 |
| Content | 5.5 | 英文文案：反问、成语、自相矛盾、零温度 |

## 9. 阶段计划（正交拆分，Issue #1 总纲）

| Issue | 阶段 | 拥有的符号 | 目标 |
|---|---|---|---|
| [#2](https://github.com/green-dalii/greenerai/issues/2) | **A · 视觉证据层** | 新增 `Translation/OgCard/SessionLog/Ledger`；`evidence.*` 新命名空间 | 全站唯一实物 + 数字带 + 回执可发现 |
| [#3](https://github.com/green-dalii/greenerai/issues/3) | **B · 版式节奏** | `Thesis/Organism/Open/HeroStack` markup+CSS、`.t-figure` | Thesis 1556→≤1000px、收束项句点、数字字体规则 |
| [#4](https://github.com/green-dalii/greenerai/issues/4) | **C · 文案重写** | `en.ts`/`zh.ts` 既有 key 的值 | 除四类病，中英同步 |
| [#5](https://github.com/green-dalii/greenerai/issues/5) | **D · 交互动效** | `Nav/LanguageSwitch/motion.ts` | 节高亮、语言降权、签名曲线、两拍进场 |

依赖顺序 **B → C → A → D**：C 依赖 B 定下的信息量，A 依赖 C 定下的语气。

## 10. 正交性原则

同一文件可出现于多个 issue，但**触碰的符号不相交**：key 名、类名、组件边界三者维度上互不重叠。
唯一例外（须显式声明）：`global.css` 由 B（排版类）与 D（动画类）共同修改，按类名前缀分区——B 只写 `.t-*` / 版式，D 只写动画与曲线。

## 11. 不可违反的执行原则

- **零编造。** 所有产品实物必须溯源到项目自己的 README / 仓库，并在 PR 里给原文链接。在一个主张「可查验」的站上编造一个看起来像产品的 UI，是最重的自伤。
- **不加第二个装饰。** 超一流 = 克制 + 一件真东西，不是动效堆叠。
- 沿用全部既有硬约束（口号两处、禁 Trust/Judge、公司 ≤2、产品不进 Hero、无胶囊按钮、`html[lang^="zh"]`）。

## 12. 进度

- [x] 审计与方案（Issue #1）
- [x] 正交拆分落 Issue #2–#5
- [x] **B** 版式节奏（`196407a`）
- [x] **C** 文案重写（`b29bde7`）
- [x] **A** 视觉证据层
- [x] **D** 交互动效
- [ ] 复评 + PR

## 13. 执行记录与偏差

| 计划 | 实际 |
|---|---|
| Thesis 1556 → ≤1000px | 1556 → 1397px（**支柱部分 ~1015px**，收束带另计 300px）。收束项离开 `<ol>` 后体积抵消了一部分行距压缩，但语义正确更重要 |
| A1 「Karpathy LLM Wiki 真实问答界面」 | **改为「笔记 → wiki 页」的前后对照**。原因：README 里没有可引用的问答转录，画一个像 Obsidian 的窗口壳就是编造。改为渲染 README 明文文档化的转化（aliases / `[[links]]` / 出处 / index 登记），每一项都能对上原文 |
| A2 「真实路由日志」 | 照做，用 README `How it works` 代码块原文，去 emoji，文字一字未改 |
| A3 回执可发现性 | stat 写整句（`· SHOW RECEIPT`），内联声称只留 `＋`/`−`。**因为一张卡有 3–4 处内联声称，各写一遍整句会变成噪音** |
| D4 「两拍进场：线先画」 | **未做**。发丝线是 `::before` 伪元素，GSAP 无法直接驱动；为它加真实元素属于 B 的标记改动，收益不抵风险。改为：签名缓动 + reveal 时长 0.8→0.9s 收尾拉长 |
| 额外 | 删掉 HeroStack 的 3D 指针按压（~90 行）——悬停倾斜是 2021 年的把戏，与编辑克制相抵 |
| 额外 | 把 claims 从卡片左栏移到右栏「凭据」列 —— 所有凭据归一处，同时消掉左栏底部的空转 |

**声明的所有权例外**（`global.css` 之外）：
- `src/scripts/motion.ts` —— B5 删除杠杆线编排（6 行），其余归 D
- `src/components/Road.astro` —— 标记改动归 C（对勾 → 序号是文案判断带出来的）

## 14. 待产品方补齐的事实

文案 Rule 5 要求「每个论断后面接一个具体的东西」。有三处做不到，因为事实本身没给：

1. **团队人数** —— `organism.heading` 仍是 `A handful of people.` /「人不多，事不小。」
   整站核心论点是「人少 × 杠杆」，却把最关键的数字藏了。**这是本轮唯一没修掉的自伤。**
   事实到位后可直接替换：
   - EN：`N people. Company-scale reach.`
   - ZH：`N 个人。<一句同样具体的下句>`
2. **成立年份** —— 目前页面无年份，缺一个时间锚。
3. Shift-Router 口径已取合计 2,293（pi 685 + dsh 1,608），拆分写在回执里。

---

## 15. 第二轮审阅（PR #6 之后）

用同一套高标准重跑，量出来的与看出来的各一半。

### 量到的

| 项 | 结果 |
|---|---|
| 对比度（全站文本，按 WCAG AA） | **0 违规** |
| 孤字（段末只剩一个词） | **0** |
| reveal 真隐藏 / 横向溢出 | 0 / 0（四档 × 双语） |
| **Practice 凭据列空转** | **334px / 359px**（内容只用了 365 / 253px）—— 上一轮只修了一半 |

空转是这一轮的主修：把出口从卡片左栏移进右栏（`mt-auto` 推底），
右栏从「上半截有货、下半截空房」变成一条**贯通的凭据边栏**：数字在上、声称与出口在下、中段留白。现在是 0 / 0。

### 看到的

| 缺陷 | 判据 | 修法 |
|---|---|---|
| 签名线读作「加载进度条」 | 主色轨 + 12% 高亮前导 = 进度条形状，而 header 真有进度条 | 改为纯 2px 主色横贯线，签名交给粗细 |
| Footer 三列位置随机 | 品牌块后 350px 空转，三列挤在 350px 里且列宽不均 | 落到 12 栏网格（col 7 / 9 / 11），与 Hero 的可见栏线同一套 |
| Open 区同一个动作说两遍 | 实心绿按钮 + 底下再印一遍 mono 地址 | 地址本身成为 CTA：衬线 32px + 虚线下划 |
| Thesis 序号像灰点 | 16px serif 既不像版面元素也不像文字 | 提到 20px，序号列 3.5rem → 2.25rem，标题左移 20px |
| `Built in the open` | 全站第 5 次「open」，且是空泛收尾 | 换成 `Numbers verified 2026-11-03` —— 由 `VERIFIED` 常量生成，是回执索引不是口号 |

### 一次判断错误（已纠正）

**Hero 卡片指针按压被我删了**，理由写的是「悬停倾斜是 2021 年的把戏」。
那是拿时装判断冒充设计判断：它没有伤害任何东西，而且是整页唯一有触感的地方，
而这一轮的整个目标恰恰是「有人味」。已恢复并重做（`gsap.quickTo`，25 行 vs 原来 90 行），
悬停回报改由边框加深承担（卡片仍无投影）。

**教训写在这里，因为它可复用**：克制不等于删掉一切有手感的东西。
删之前要问的是「它伤害了什么」，而不是「它像哪一年」。

---

## 16. 第三轮：独立对抗性审核（三个 Subagent）

自写自评不算审。三个互不通气的 reviewer 分别从中文文案总监 / 英文文案总监 / 挑剔的首次访客三个视角审，**三份独立判决都是 BLOCK，且独立收敛到同一个根因**。

### 三份都指到的（已修）

| 缺陷 | 性质 |
|---|---|
| **首屏从头到尾没有一个具体名词** | 真错。H1 是断言、sub 是价值承诺、「我们为三样东西造工具」把宾语省掉了。真正可懂的答案要到第三屏才出现 |
| **「每个数字都可查」说了 10–12 遍** | 真错。上一轮只清了自夸，没清这个，违反项目自己的重复定律 |
| **`installs a month` 标在 npm 下载数上** | **事实错误**。npm 统计下载不统计安装；在一个卖「可核验」的站上这是最不该有的错 |
| **`nothing leaves your machine`** | 站不住的绝对断言，且是全站唯一没有回执的声称（插件要调 LLM 接口） |
| **`Two parallel lines`（平行线永不相交）** | 比喻自我否证 |
| **coda「没有一样东西是做完的」与论点 IV「做完才是证明」** | 正面互殴 |
| **「练手的地方」把工作室降格成副业** | 违反双轨平行的红线 |
| **ZH `meta.title` 用了口号** | 违反「口号仅 H1 + ogTitle」 |
| **两个死字符串**（`evidence.translation.label`、`receiptUi.verify`） | 真 bug；后者导致 shell 命令上方没有标签 |
| **`AGENTS.md` 数字表已过期** | 真。核对基准本身是错的，已同步 |

### 驳回的四条（附理由）

| 建议 | 驳回理由 |
|---|---|
| 改 `h1b`「人头」 | AGENTS 锁定口号，不可动 |
| 改 Thesis I 标题（与 H1 逐字重复） | AGENTS 明定「Thesis I 标题即口号第一行，为论点主场」——重复是设计，不是疏漏 |
| 「护城河」是商业黑话 | 中文里这是常用词，不是黑话 |
| 删「一毫米的差别」 | 那是整段唯一有画面的细节 |

### 这轮改了什么（结构不动，只动信息层）

1. **首屏补上宾语**：eyebrow→`Two tools, both open source`；sub 直接说两个工具各做什么（不点产品名，守住「产品名不进 Hero」）
2. **回执说 12 次 → 2 次**：delete hero footnote 的重复、ledger claim、road sub 前三句、open note 的后半句
3. **数字标签对齐来源**：`67,153 installs` / `2,293 npm downloads a month` / `0 runtime dependencies`
4. **删掉唯一不可验的绝对断言**：`nothing leaves your machine` → `the whole thing runs inside your vault`
5. **修自我否证与自相矛盾**：`Two parallel lines` → `One way of working`；coda → `We are early. You can see exactly how early.`
6. **Road 从口号改成人能看见的画面**：标题 `What we have to prove next.`；正文用第二人称场景起句
7. **中英主张对齐 6 处**（收束项、Road 标题、三条原则、stackCaption、subtag、ogDescription）
8. **中文逐句改搭配**：乘上杠杆→杠杆一上；才干得动→才干得动（歧义）；用掉模型→挑一个模型；掐断→不答了；连成一片→串成一张网；加星→看源码；对着笔记提问→直接问自己的笔记；三个数字不靠一张嘴→点开就是出处

### 教训

前两轮我在改**语气**，审核员指出的是**信息结构**：这个站在「信念层」成立，在「我为谁做什么」层断裂。
好听不能替代说清。下一轮如果有，先问「访客读完第一屏能不能说出我们造什么」，再问句子漂不漂亮。

---

## 17. Scope 纠正：官网不是产品官网

### 事件

审阅者（用户）指出：Hero 写成「一个把你的笔记变成带出处的答案，另一个把贵的模型只留给真正要紧的活」——
这**把官网的 scope 缩到了两个 SKU**。

### 这是上一轮修复的二次伤害，值得记下来

三个 reviewer 说「首屏没有具体名词」，我在**错误的层级**上补了具体性：
他们要的是「这地方是什么」，我给的是「这家公司卖哪两个产品」。

产品是**展品**，不是**主题**。用展品填空的代价：

1. 公司被降格为「两个工具的官网」；
2. Road 那一节（第三条线还在研究）变成了撒谎——既然只有两个工具，谈什么下一步；
3. H1 的野心（`Leverage is the new company`）失去落点，因为两个插件配不上一个公司形态的主张。

### 第一性原理下这家公司是什么

不是「做笔记插件和模型路由的」。是 **一家制造杠杆、并且第一个使用者是自己的公司**。

产品是复数、开放、会继续出；能收敛成两句话的只有：

- **我们造杠杆**（instruments，不是 SKU）
- **我们自己先跑在上面**（dogfood，这是唯一无法被抄袭的证明方式）

### 修法

| 位置 | 错误层级 | 正确层级 |
|---|---|---|
| eyebrow | `Two tools, both open source` | `An AI-native company` |
| sub | 两个工具各做什么（产品是主语） | 公司造杠杆 + 自己是第一个用户；产品降为「the first two」 |
| CTA | `See both tools` | `See what we've built`（2 个或 20 个都成立） |
| meta.description | 两个开源工具… | 一家 AI 原生公司，造…并且跑在上面 |
| Practice sub | `Two products` | `the first two things we shipped` |
| Open body | 「把这两个工具用到我们没想到的地方」 | 「朝同一个方向做点东西」 |

### 立为不变量

见 `AGENTS.md` → **Scope 定律**。附可执行的 grep 检查（产品名只允许出现在 `#proof` / `#open`）。

### 教训

「具体」不等于「降级」。补具体性时先问：**这个名词是公司那一层，还是展品那一层？**
在展品层补具体，会把主张层架空。

---

## 18. Hero 视觉重构：「先划格子，再放字」

### 诊断（实测，不是感觉）

| 指标 | 改前 | 问题 |
|---|---|---|
| H1 字号 | 60px，宽 693px | 宣言只占 12 栏容器（1194px）的 **58%**，两行共 139px 高——**它不是画面主体** |
| Hero 总高 | 677px / 视口 900 | 内容到 565 就结束，下方 112px 空转 |
| H1 底 314 / 面板顶 233 | 无任何基线关系 | 左右两块是「并排」，不是「构图」 |
| 骨架线 | 7% 绿 | 几乎看不见——既要立规矩就要么承诺要么删掉 |
| 右栏面板 | 440×189 静态卡 | 只有 3D 倾斜这一种反馈，且倾斜本身不表达任何东西 |

根因：**宣言的尺度配不上宣言的重量。**

### 方案：一张排版样张（specimen sheet）

**1. 尺度由实测字宽反推，不是拍脑袋**
测出 EN 每 1px 字号宽 10.17×、ZH 第二行 11.85×；容器 1216px → 理论上限 EN 119px / ZH 102px。
取 EN `clamp(2rem, 7vw, 6.75rem)`（108px）、ZH `clamp(1.75rem, 6.2vw, 5.75rem)`（92px）。
实测：EN 两行 980/996px（占 81%），ZH 619/1021px（占 84%）。**两行结构在任何断点都不折行。**

**2. 构图从「两栏并排」改为「宣言独占 + 注脚行」**
H1 横贯整个版心；其下一条发丝「版心线」，线下再分 12 栏：左 7 栏散文与动作，右 4 栏（col-start-9）面板作对角配重。

**3. 一个动作，不是四个**
入场只讲一件事：**这张样张先被划好格，字才落上去。**
11 根栏线逐根 `scaleY 0→1`（stagger 20ms，580ms）→ 版心线 `scaleX 0→1` → 裁切标记落版 → 面板三行线 `scaleX 0→1`（stagger 80ms）；H1 同时在遮罩内 `translateY 125%→0` 上滑。
全部 CSS `@keyframes` + 一个 GSAP 补间，零 canvas、零 rAF 常驻。

**4. 交互只给线加回应**
指针落在面板某行：该行底色 3% 主色、注释色 muted→ink。保留原有指针按压（`gsap.quickTo`，7°/5°），因为它已被用户明确要求保留。

### 过程中修掉的四个真 bug

1. **`.motion-ready` 被 Astro 作用域污染** → 组件 `<style>` 里写 `.motion-ready .foo` 编译成
   `.motion-ready[data-astro-cid-x] .foo[data-astro-cid-x]`，而 `.motion-ready` 在 `<html>` 上、没有 cid，
   **整条规则静默失效**。三处入场动画里有两处是死的。修：`:global(.motion-ready)`。
2. **西文降部被遮罩切掉 13px**（line-height 1.04 但 Instrument Serif 字身 1.17em）。
   修：遮罩 `padding-bottom:.14em` + 等量负 margin（行距不变），并把 GSAP 起始位移从 110% 提到 **125%** 防止残影。
3. **中文逗号在 89px 下留 45px 的洞**。修：标点挤压（行内标点 `margin-right:-.44em`）。
   期间踩到两个坑：JSX 缩进会渲染成 inline-block 内的实宽空格（改用 `set:html` 拼接）；
   `set:html` 节点没有 cid，选择器必须整条 `:global`。
4. **dev server 的 gsap 依赖 504（Outdated Optimize Dep）**，导致整页动效失效。
   生产构建不受影响，但**需要宿主重启 dev server**（沙箱无 kill 权限）。

### 验证（生产构建 + preview，非 dev）

- 三组动画全部实测运行：`rule-draw-y`、`hero-meta-rule`、`stack-rule`
- H1 `translateY 131px → 0`，栅格 `scaleY 0 → 0.87 → 0.95 → 0.98 → 1`
- `prefers-reduced-motion: reduce`：`motion-ready` 不加，动画 none，内容全部 opacity 1 —— 兜底正确
- 指针按压 `matrix3d` 生效；行悬停 gloss `#6b7280 → #14161a`
- reveal 真隐藏 **0/42** × 390/768/1440 × EN/ZH；无横向溢出；回执 8


---

## 8. 2026-11-15 文案重写（当前基线）

### 为什么重写

三版文案的共同病：把内部会议语言贴到首页（loop / handoff / instrument / gate / receipt），用组织形态代替用户利益，用流程说明代替主张。读者要判断的是「你能不能把我的东西做完」，不是「你怎么运作」。

### 新基线

- **主张**：`The demo is easy now. / Shipping is the work.` ｜「Demo 谁都会做。/ 难的是落地。」
- **结构**：Hero → How（五问）→ Creed → Work → About → Contact。
- **主轴**：约束即手艺；做小，直到它成立。
- **口径**：不写人数；不写「一个人 / 不招人 / 不交接」。
- **两语**：各自母语化，不互译。

### 验收

`pnpm build` / `pnpm typecheck` 0/0/0 / `check-scope.sh` / 390–1440 无溢出 / reveal 全覆盖 / 站内链接 0 错。


---

## 9. 2026-11-16 叙事 v5（AI 原生）

### 为什么再改

v3 解决了语言，没解决叙事：五个模块之间没有论证，Hero 面板没有落点，作品是画廊。
v4 试图用知/品/行分产品，是硬套，作废。
v5 回到第一性原理：AI 原生不是「用 AI 的工作室」，而是另一种组织方式——按 AI 能做什么来设计活，不是按以前怎么干来设计活。对立面是 AI 改造：工具换了，流程、决策、交接还是旧的。

### 当前基线

- **H1**：`AI-native. / Not AI-retrofitted.` ｜「AI 原生。/ 不是给旧流程加 AI。」
- **结构**：Hero → The retrofit → AI-native → What changes → The first case → The team → Contact。
- **读者**：CEO / 业务负责人；**市场不限于 AI 项目**。
- **证据**：自己的公司是第一个案例；四件早期产物公开；没有客户转型案例，照实说。
- **产品**：只在 `#first-case` 的四行索引与 footer；不是叙事主语。
- **语言**：不写行业黑话、伪口语、格言、框架词；标题是事实或结论。

### 验收

`pnpm build` / `typecheck` 0/0/0 / `check-scope.sh` / 390–1440 无溢出 / reveal 0 / 链接 0 错 / OG 中英各一张。
