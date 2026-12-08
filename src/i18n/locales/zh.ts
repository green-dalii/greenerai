import type { Dict } from './types';

const VERIFIED = '2026-12-07';

export const zh: Dict = {
  meta: {
    title: '格润达理 · Greener-Dalii — AI 工程 × 设计工作室',
    description:
      '从模型权重到最终像素。格润达理是一支融合底层 AI 工程与顶级设计审美的团队，重造真正能跑在现实里的 AI 原生系统与工作流。',
    ogTitle: '从模型权重，到最终像素。',
    ogDescription:
      'AI 工程深度 × 设计工作室品味。开源端侧语音模型、零依赖路由、本地知识库与 AI 原生工作流重构。',
  },

  notFound: {
    title: '404 — 页面不存在 · 格润达理',
    eyebrow: '404 · 坐标之外',
    heading: '这个页面不存在。',
    body: '链接可能已经搬走，或者从未存在过。我们公开发布的一切，都可以从下面找到：',
    home: '回到首页',
    note: '需要直接联系我们 — hi@greenerai.top',
  },

  brand: { homeHref: '/zh/' },
  langSwitch: { label: '语言切换' },

  nav: {
    shift: '范式',
    lab: '实验室',
    craft: '双翼',
    blog: '笔记',
    github: 'GitHub',
    githubHref: 'https://github.com/green-dalii',
    menuLabel: '菜单',
  },

  home: {
    hero: {
      eyebrow: '格润达理 · AI 工程 × 设计工作室',
      line1: '从模型权重，',
      line2Prefix: '到',
      line2Accent: '最终像素。',
      sub: '我们不往旧流程里硬塞聊天框。格润达理同时握着底层 AI 工程与设计工作室的手艺——按 AI 当下的真实能力，把系统架构与产品体验从头重造。',
      ctaPrimary: '进入交互实验室',
      ctaSecondary: '直接聊聊',
      telemetryLabel: '开源实绩 · 核验于 2026-12-07',
      stats: [
        { value: '76,894', label: 'Obsidian 知识插件下载' },
        { value: '8.46 MB', label: '端侧中英双语语音模型' },
        { value: '0 依赖', label: '任务级 Agent 模型路由' },
      ],
      scrollHint: '向下探索',
    },

    shift: {
      eyebrow: '01 / 范式切换',
      heading: '在旧流程上硬贴 AI，只是让内耗跑得更快。',
      sub: '拨动开关，直观对比「在旧步骤上打补丁」与「围绕 AI 重造工作流」的结构差异。',
      modeRetro: '贴片改造',
      modeNative: 'AI 原生重构',
      retroCaption: '某一个环节加上了 Copilot，但信息依旧在五道人工交接之间层层失真、反复等待。',
      nativeCaption: '冗余交接消失，意图、模型执行、产品界面与实时校验收束为同一条高速闭环。',
      retroNodes: ['需求文档', '调研', '设计稿', '开发', '提测审批', '上线'],
      retroGate: '交接等待',
      retroSticker: '+ AI 补丁',
      nativeNodes: ['核心意图', '上下文与模型', '真实界面', '实时校验'],
      nativeLoopLabel: '高密度连续闭环 · 零人工接力损耗',
      metrics: {
        handoffsLabel: '人工交接断点',
        contextLabel: '上下文完整度',
        cadenceLabel: '迭代节拍',
        retro: {
          handoffs: '5 道接力',
          context: '层层转述失真',
          cadence: '按周推进',
        },
        native: {
          handoffs: '0 道接力',
          context: '原生驻留系统',
          cadence: '按小时验证',
        },
      },
      pillars: [
        {
          index: '01',
          title: '先重排流程，再谈工具',
          body: '先看清业务在哪儿卡顿、上下文在哪儿丢失，再按 AI 如今真正擅长的事重写路径，而不是照搬十年前的部门分工。',
        },
        {
          index: '02',
          title: '为真实约束造专用仪器',
          body: '通用软件里写着别人的假设。面对你的数据、延迟预算和例外规则，我们直接打造合手的模型、路由与评测工具。',
        },
        {
          index: '03',
          title: '思考与交付之间零时差',
          body: '没有客户经理层层传话。和你一起定架构的人，就是调模型、写代码、磨像素的那一双手。',
        },
      ],
    },

    lab: {
      eyebrow: '02 / 开放实验室',
      heading: '不讲空话。亲手试试我们造出来的东西。',
      sub: '四件完全开源的自研系统——每一件都可交互体验、数据均可公开查验，同时也坦然标出它的真实工程边界。',
      verifyToggle: '核验出处',
      verifyClose: '收起凭据',
      copyCmd: '复制核验命令',
      copiedCmd: '已复制',
      sourceLabel: '权威源',
      verifiedLabel: '核验日期',
      boundaryLabel: '坦诚的技术边界',

      paradee: {
        tag: '端侧语音合成 · APACHE-2.0',
        name: 'Paradee-zh',
        summary:
          '将 8200 万参数教师模型蒸馏为 788.5 万参数学生模型，量化成仅 8.46 MB 的单文件 int8 ONNX。单核 CPU 跑出 35–37 倍实时速度，中英混读一口气说完，无需服务器就能直接跑在浏览器里。',
        boundary:
          '中文自然度比 82M 教师低 0.38 MOS（UTMOS22 仪器测得），目前尚未做人工盲听测试——这项取舍已完整写在公开模型卡里。',
        demoCta: '打开浏览器真机试听',
        githubCta: 'GitHub',
        hfCta: 'Hugging Face',
        synthBtn: '体验 35× 单核合成',
        synthRunning: '合成中…',
        computeLabel: '单核计算耗时',
        audioLabel: '产出语音时长',
        ratioLabel: '实时倍率',
        sizeLabel: '模型总体积',
        samples: [
          {
            id: 'mix',
            label: '中英混读',
            text: '这个 PR 我下午再 review 一下',
            tokens: [
              { text: '这个', lang: 'zh' },
              { text: 'PR', lang: 'en' },
              { text: '我下午再', lang: 'zh' },
              { text: 'review', lang: 'en' },
              { text: '一下', lang: 'zh' },
            ],
            metric: '混读 CER 3.79%（教师 5.75%）· 共享 178 词表',
            computeMs: 138,
            audioSec: 5.0,
          },
          {
            id: 'en',
            label: '纯英文',
            text: 'A voice small enough to live inside the product.',
            tokens: [
              { text: 'A voice', lang: 'en' },
              { text: 'small enough', lang: 'en' },
              { text: 'to live', lang: 'en' },
              { text: 'inside the product.', lang: 'en' },
            ],
            metric: '英文 WER 3.31%（教师 3.45%）',
            computeMs: 142,
            audioSec: 5.1,
          },
          {
            id: 'zh',
            label: '纯中文',
            text: '单核 CPU 三十五倍实时合成。',
            tokens: [
              { text: '单核', lang: 'zh' },
              { text: 'CPU', lang: 'en' },
              { text: '三十五倍', lang: 'zh' },
              { text: '实时合成。', lang: 'zh' },
            ],
            metric: '中文 CER 8.49%（教师 8.84%）',
            computeMs: 132,
            audioSec: 4.8,
          },
        ],
        receipt: {
          source: 'green-dalii/paradee-zh · release/README.md 与 Hugging Face 模型卡',
          endpoint: 'https://github.com/green-dalii/paradee-zh',
          verified: VERIFIED,
          verifyCmd:
            'curl -s https://raw.githubusercontent.com/green-dalii/paradee-zh/main/README.md | head -n 40',
        },
      },

      router: {
        tag: '模型分流路由 · MIT · 0 运行时依赖',
        name: 'Shift-Router',
        summary:
          '面向编程 Agent（Pi 与 DeepSeek Harness）的任务级概率路由器。每一轮对话由轻量判别器实时算出「便宜模型是否够用」的概率，简单活走快通道，硬骨头秒切旗舰模型，遇到限流同轮无感切主。',
        boundary: '只如实给出路由置信度，不替下游模型担保最终回答一定无误。',
        siteCta: '项目主页',
        npmCta: 'npm 仓库',
        promptLabel: '点击测试不同开发指令',
        probLabel: '轻量模型胜任概率 P(fast)',
        routeLabel: '当前点亮信号轨',
        fastTier: '极速轻模型',
        strongTier: '旗舰强模型',
        failoverTier: '同轮无感容灾',
        scenarios: [
          {
            id: 'typo',
            chip: '改文档拼写',
            prompt: '修复 README.md 里的死链，并把变量名 `cfg` 统一改成 `config`',
            prob: 0.94,
            route: 'fast',
            detail: '高置信度常规修改 → 留在极速低成本通道',
            latency: '14ms 判别',
          },
          {
            id: 'deadlock',
            chip: '排查异步死锁',
            prompt: '定位多 Worker 线程池关闭与重试队列之间的偶发死锁竞态',
            prob: 0.11,
            route: 'strong',
            detail: '低于阈值 → 瞬间升档至旗舰推理模型',
            latency: '16ms 判别',
          },
          {
            id: 'ratelimit',
            chip: '突发 429 限流',
            prompt: '多文件重构中途主供应商返回 HTTP 429 限流错误',
            prob: 0.24,
            route: 'failover',
            detail: '触发熔断 → 同轮无感切换备用通道，不丢上下文',
            latency: '0 轮中断',
          },
        ],
        stats: [
          { value: '2,156', label: '近 30 天 npm 下载' },
          { value: '0', label: '运行时外部依赖' },
          { value: '710 KB', label: '解包体积' },
        ],
        receipt: {
          source: 'npm downloads API（pi 893 + dsh 1,263，2026-11-07 → 12-06）',
          endpoint: 'https://api.npmjs.org/downloads/point/last-month/pi-shift-router',
          verified: VERIFIED,
          verifyCmd:
            'curl -s https://api.npmjs.org/downloads/point/last-month/pi-shift-router && echo "" && curl -s https://api.npmjs.org/downloads/point/last-month/dsh-shift-router',
        },
      },

      wiki: {
        tag: '本地知识引擎 · APACHE-2.0',
        name: 'Karpathy LLM Wiki',
        summary:
          '把你的 Obsidian Markdown 笔记库变成一座会回答问题的活知识库。生成的每一句结论，都直接锚定到你本地原文的精确行号。',
        boundary: '只负责精准引用原文，不越权替你判断原始笔记本身写得对不对。',
        siteCta: '项目主页',
        githubCta: 'GitHub',
        answerLabel: 'AI 综合回答',
        vaultLabel: '本地笔记 · architecture.md',
        hint: '悬停或点击任意一句，追踪它的原文出处',
        claims: [
          {
            id: 'c1',
            text: '将 788.5 万参数蒸馏学生量化至 int8，模型体积压进 9 MB 以内。',
            ref: 'L14',
            line: '14',
          },
          {
            id: 'c2',
            text: '中英文共享一套 178 槽位词表，混读无需切分引擎。',
            ref: 'L29',
            line: '29',
          },
          {
            id: 'c3',
            text: '同一输入输出字节完全一致，可直接按文件哈希做回归测试。',
            ref: 'L42',
            line: '42',
          },
        ],
        vaultLines: [
          { num: '13', text: '## 蒸馏与体积' },
          { num: '14', text: '- 学生模型 7.885M 参数 → int8 ONNX 仅 8.46 MB。', claimId: 'c1' },
          { num: '28', text: '## 双语共享词表' },
          { num: '29', text: '- 178 槽位统一音素表，原生支持句内中英混读。', claimId: 'c2' },
          { num: '41', text: '## 确定性校验' },
          { num: '42', text: '- 相同文本输入 → 字节级完全一致的音频输出。', claimId: 'c3' },
        ],
        stats: [
          { value: '76,894', label: 'Obsidian 插件下载' },
          { value: '837 ★', label: 'GitHub Star · 100 Fork' },
        ],
        receipt: {
          source: 'obsidianmd/obsidian-releases community-plugin-stats.json + GitHub API',
          endpoint: 'https://github.com/GD4AI/obsidian-llm-wiki',
          verified: VERIFIED,
          verifyCmd:
            'curl -s https://raw.githubusercontent.com/obsidianmd/obsidian-releases/master/community-plugin-stats.json | python3 -c "import sys,json; print(json.load(sys.stdin)[\'karpathywiki\'][\'downloads\'])"',
        },
      },

      openttd: {
        tag: '自治模拟与严谨评测 · MIT',
        name: 'OpenTTD Agent',
        summary:
          '让语言模型在实时交通经营模拟里自主建线运营的评测底座。底座只提供事实和工具，不写死任何策略；每一局都留下可打开复盘的真实存档。',
        boundary:
          '盈利货运线已真机跑通；但「跨局记忆是否有效」目前坦然标为「无法定论（not determinable）」——绝不把小样本噪音包装成突破。',
        githubCta: '查看开源仓库',
        tabProfit: '真机盈利实绩',
        tabBoundary: '严谨的统计边界',
        profitCaption: '零预置策略下，自主货运线在真机模拟中跑出的日均营业利润：',
        runs: [
          { label: 'Issue #113 · 151 日', profit: '+14.13 / 日', delivered: '总利润 +2,134', pct: 38 },
          { label: '晋升闸对局 A', profit: '+20.66 / 日', delivered: '交付 2,188 单位', pct: 56 },
          { label: '晋升闸对局 B', profit: '+36.90 / 日', delivered: '交付 2,459 单位', pct: 99 },
          { label: '晋升闸对局 C', profit: '+36.91 / 日', delivered: '交付 2,496 单位', pct: 100 },
        ],
        boundaryTitle: '为什么我们公开写下「无法定论」，而不是挑好看的数据报喜。',
        boundaryBody:
          '在检验「跨局记忆是否有用」的同地图配对 A/B 实验中，跑了 4 对、有效 2 对（日均差 +8.11 与 +8.59）。由于配对变异系数 CV 达 1.12，想可靠检出 +20% 增益需要约 500 对（约 12.5 亿 token），而常见 5v5 对比的统计功效只有 8–20%。先算清评测边界，才不会拿噪音骗自己。',
        boundaryStats: [
          { value: '4 → 2', label: '已跑 / 有效配对' },
          { value: '1.12', label: '实测配对 CV' },
          { value: '≈500 对', label: '检出 +20% 所需样本' },
          { value: '8–20%', label: '旧 5v5 设计功效' },
        ],
        receipt: {
          source: 'green-dalii/openttd-agent · ROADMAP.md 与 SPEC.md §10.126',
          endpoint: 'https://github.com/green-dalii/openttd-agent',
          verified: VERIFIED,
          verifyCmd: 'curl -s https://api.github.com/repos/green-dalii/openttd-agent | head -n 20',
        },
      },
    },

    craft: {
      eyebrow: '03 / 双翼同源',
      heading: '底层 AI 工程与顶级设计审美，本就不该分属两拨人。',
      sub: '很多 AI 团队做得出算法，却交不出像样的产品质感；很多设计工作室擅长视觉，却碰不了模型权重与 Agent 底座。我们把这两件事放进了同一双手里。',
      wingAi: {
        label: '工程线 · 01',
        title: 'AI 系统工程',
        domain: 'greenerai.top',
        body: '从端侧模型蒸馏、概率分流路由，到 Agent 执行底座与严谨评测——只造在真实流量和严苛约束下站得住的系统。',
        items: [
          '业务流程诊断与 AI 原生系统重构',
          '端侧 / 轻量模型压缩与推理管线优化',
          'Agent 编排、模型路由与防自欺评测体系',
        ],
      },
      wingDesign: {
        label: '审美线 · 02',
        title: '格润达理设计工作室',
        domain: 'greenerdalii.top',
        domainHref: 'https://greenerdalii.top',
        body: '编辑级排版、细腻交互物理手感与高度统一的品牌系统——让硬核技术不再冰冷晦涩，而是直击人心的好作品。',
        items: [
          '高质感产品界面与微交互体验设计',
          '品牌视觉体系、字形排版与双语官网定制',
          '早期可把玩的真实原型，拒绝空洞 PPT 提案',
        ],
      },
      howTitle: '我们如何与团队合作',
      howPoints: [
        {
          title: '不需要先立好一个「AI 项目」',
          body: '只要你有一段核心业务或产品体验，感觉比 AI 时代应有的速度笨重得多——把它带来，我们会直接告诉你值不值得重造。',
        },
        {
          title: '直接和动手的人对话',
          body: '没有销售话术，也没有客户经理转述。和你聊清边界的人，就是亲手写代码、调模型、抠像素的人。',
        },
        {
          title: '少而精的合作节奏',
          body: '我们不做走量外包，同一时间只接少数真正有意思、有高标准要求的硬骨头项目。',
        },
      ],
    },

    notes: {
      eyebrow: '04 / 实验笔记',
      heading: '来自工作台的记录。',
      allCta: '查看全部笔记',
    },

    door: {
      eyebrow: '05 / 开始对话',
      line1: '把值得重做的流程，',
      line2Accent: '带到我们面前。',
      sub: '聊聊你在做什么、卡在哪里、理想中的好结果是什么样。给你回信的，就是真正会动手做这件事的人。',
      email: 'hi@greenerai.top',
      copyBtn: '复制邮箱',
      copiedBtn: '已复制到剪贴板',
      writeBtn: '发送邮件',
      footnote: '同一时间只接少量项目 · 无中间传话层。',
    },
  },

  blog: {
    meta: {
      title: '笔记 · 格润达理',
      description: '格润达理的工程与设计笔记——模型压缩、AI 原生工作流，以及值得留下的失败记录。',
    },
    eyebrow: '实验笔记',
    heading: '来自工作台的记录。',
    intro: '造上一件系统时学到的真东西，也包括没走通的那几条路。',
    aboutLabel: '关于这个栏目',
    aboutBody: '不赶排期，不写水文。有撑得住的工程实绩或设计复盘，才发一篇。',
    startHere: '回到首页',
    rss: 'RSS 订阅',
    rssTitle: '格润达理 · 实验笔记',
    entry: '篇',
    entries: '篇',
    bilingual: '中英双语独立写作',
    readTime: '{n} 分钟阅读',
    published: '发布于',
    onThisPage: '本页目录',
    anchorLabel: '本节链接',
    backToWriting: '全部笔记',
    alsoIn: '另见',
    otherLanguage: 'English',
    share: '分享',
    copyLink: '复制链接',
    copied: '已复制',
    shareOnX: 'X',
    shareOnLinkedIn: '领英',
    shareByEmail: '邮件',
    filedUnder: '归档标签',
    authorRole: 'AI 工程 × 设计工作室',
    authorNote: '由亲手造出这些系统的同一批人执笔。',
    next: '接着读',
    nextNote: '下一篇写完会出现在这里，欢迎通过 RSS 安静订阅。',
    empty: '暂无文章。',
    backHome: '回到首页',
    issue: '第 {n} 篇',
  },

  investors: {
    title: '给投资人 · 格润达理',
    description: '格润达理以 AI 原生工程与设计一体化的模式运转，先在自己的开源系统上验证跑法。',
    eyebrow: '给投资人',
    heading: '运转方式本身，就是我们的押注。',
    lead: '格润达理把 AI 系统工程与工作室级设计审美收进同一支高密度团队——验证当交接层彻底消失、工程与审美出自同一双手时，产出密度能到达什么高度。',
    p1: '我们先把这套跑法用在自己的公开实绩上：76,894 次下载的 Obsidian 本地知识库插件、压缩至 8.46 MB 并开源权重的双语端侧语音模型（Apache-2.0）、近 30 天 2,156 次下载的零依赖编程 Agent 路由器，以及真机跑出盈利货运线且公开统计边界的 OpenTTD Agent。',
    p2: '目前我们不虚构尚未发生的客户转型案例。下一个里程碑是帮客户把核心业务流从头到尾 AI 原生重造——靠消除传统组织里的交接内耗，改变交付质量、速度与单位经济模型。',
    statusLabel: '融资状态',
    statusBody: '我们目前不融资。如果这也是你的判断方向，欢迎直接写信至',
  },

  footer: {
    tagline: '从模型权重到最终像素。AI 工程 × 设计工作室。',
    exploreLabel: '导航',
    projectsLabel: '开源作品',
    langsLabel: '语言',
    writing: '实验笔记',
    github: 'GitHub',
    studio: '设计工作室',
    email: 'hi@greenerai.top',
    investors: '给投资人',
    projects: [
      { name: 'Paradee-zh', href: 'https://green-dalii.github.io/paradee-zh/' },
      { name: 'Shift-Router', href: 'https://shiftrouter.greenerai.top' },
      { name: 'Karpathy LLM Wiki', href: 'https://llmwiki.greenerai.top' },
      { name: 'OpenTTD Agent', href: 'https://github.com/green-dalii/openttd-agent' },
    ],
    rights: '© 2026 格润达理 Greener-Dalii',
    verifiedOn: `数据核验于 ${VERIFIED}`,
  },
};
