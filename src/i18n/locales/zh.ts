import type { Dict } from './types';

/** 所有回执的核对日期 —— 每次改数字必须同步改这里 */
const VERIFIED = '2026-11-15';
const STATS_STREAM =
  'https://cdn.jsdelivr.net/gh/obsidianmd/obsidian-releases@master/community-plugin-stats.json';
const GH_WIKI = 'https://api.github.com/repos/GD4AI/obsidian-llm-wiki';

export const zh: Dict = {
  meta: {
    title: '格润达理 — 我们把所知，变成杠杆',
    description:
      '一个人，把 AI 产品从研究、设计、构建、上线一直做到验证，每一步都留回执。',
    ogTitle: '智力不再稀缺。拼的不再是人头，是杠杆。',
    ogDescription: '一个人，自己造的工具，网站上每个数字都写着出处。',
  },

  notFound: {
    title: '404 — 页面不存在 · 格润达理',
    eyebrow: '404 · 页面不存在',
    heading: '这个页面不存在。',
    body: '链接失效了，或者页面挪走了。真正存在的只有下面几个：',
    home: '中文首页',
    note: '如果你觉得这是误伤 — hi@greenerai.top',
  },

  brand: {
    homeHref: '/zh/',
  },

  langSwitch: {
    label: '语言',
  },

  nav: {
    how: '怎么做',
    work: '作品',
    organism: '我们',
    blog: '博客',
    github: 'GitHub',
    githubHref: 'https://github.com/green-dalii',
    menuLabel: '菜单',
  },

  hero: {
    eyebrow: '一个人的 AI 原生公司',
    h1a: '智力不再稀缺。',
    h1b: '拼的不再是人头，是杠杆。',
    sub: '一个人，把 AI 产品从研究、设计、构建、上线一直做到验证——每一步都留回执。',
    ctaPrimary: '谈一个项目',
    ctaPrimaryHref: 'mailto:hi@greenerai.top',
    ctaSecondary: '看看做过什么',
    ctaSecondaryHref: '#proof',
    stackCaption: '模型拿不走的三样东西',
    footnote: '做的人和使用的人，是同一个人。',
  },

  evidence: {
    translation: {
      beforeLabel: '你原来有的',
      beforePath: 'notes/machine-learning.md',
      beforeNote: '一个文件，没有结构。',
      afterLabel: '它长出来的样子',
      afterPath: 'wiki/concepts/supervised-learning.md',
      rows: [
        { k: '别名', v: 'supervised learning · SL' },
        { k: '链接', v: '[[unsupervised-learning]] [[training-data]]' },
        { k: '出处', v: '跟着正文走' },
        { k: '索引', v: 'wiki/index.md → Concepts' },
      ],
      caption: '照项目 README 原样抄的对比。',
    },
    session: {
      label: '一次会话',
      lines: [
        { text: 'deepseek-v4.1-flash → fix the failing test', tag: '常规' },
        { text: 'claude-fable-5 ←「design the auth flow」', tag: '升级' },
        { text: 'deepseek-v4.1-flash 429 → glm-5.3-flash', tag: '换道' },
      ],
      caption: '摘自项目 README，一字未改。',
    },
    model: {
      label: '一个模型',
      rows: [
        { k: '教师', v: '8200 万参数' },
        { k: '学生', v: '788.5 万参数 · 8.46 MB int8' },
        { k: '交付', v: '6/6 检查' },
        { k: '评测', v: '3/5 · 两条失败留在记录里' },
        { k: '差距', v: '0.22 MOS，中文 vs 教师' },
      ],
      caption: '摘自内部模型卡。还没开源。',
    },
    harness: {
      label: '一个 loop',
      rows: [
        { k: '模型', v: '一个慢语言模型' },
        { k: '工具', v: '事实 · 机制 · 协议' },
        { k: '游戏', v: '一个不暂停的模拟' },
        { k: '规则', v: '策略归模型' },
        { k: '跑局', v: '每次跑局都留存档' },
      ],
      caption: '摘自项目 README。',
    },
    ledger: {
      claim: '三个数字，点开就是出处。',
      items: [
        { value: '71,371', label: '安装量' },
        { value: '2,110', label: 'npm 月下载' },
        { value: '0', label: '运行时依赖' },
      ],
      note: '每个数字都开着自己的回执',
      href: '#proof',
    },
  },

  stack: {
    rows: [
      { idx: '01', name: '知', gloss: '真正经历过的' },
      { idx: '02', name: '品', gloss: '不肯将就的' },
      { idx: '03', name: '行', gloss: '最后做完的' },
    ],
  },

  thesis: {
    eyebrow: '信念',
    heading: '什么变了，什么没变。',
    items: [
      {
        index: 'I',
        title: '智力不再稀缺。',
        body: 'AI 之于思考，就像蒸汽机之于体力：供给一多，价格就塌。靠思考撑起来的优势，不再是优势。',
      },
      {
        index: 'II',
        title: '知，是护城河。',
        body: '做错的判断，交过学费的教训，磨了很多年的手感。买不来，抄不走，模型再强也不会让它贬值。',
      },
      {
        index: 'III',
        title: '品，是取舍。',
        body: '人人都会生成的时候，决定作品的就变成了另一个问题：什么值得留下。这个问题空谈不出来，只能一版一版地推翻。我们在一家设计工作室里天天练——一张纸，一版废稿，一毫米的偏差。',
      },
      {
        index: 'IV',
        title: '行，是证明。',
        body: '谁都能开始，收尾很难。粗活给工具，拍板给人。陌生人能验证的，只有收尾那一下。',
      },
      {
        index: '',
        title: '杠杆一上，小就是强。',
        body: '知、品、行，各有一件工具托着。所谓杠杆就是这个意思：不是人多，而是从「你知道」到「你做出来」的路更短。',
        synthesis: true,
      },
    ],
  },

  how: {
    eyebrow: '怎么做',
    heading: '一个人跑完整条流程。',
    sub: '多数团队交给你一段。我们跑研究、设计、构建、上线、验证——中间不交接。',
    stages: [
      {
        name: '研究',
        body: '到底什么可能？一个必须塞进设备的模型；一个必须在真实系统里行动的 agent。',
      },
      {
        name: '设计',
        body: '什么值得存在？一张纸，一版废稿，一个理由。品味不是工具。',
      },
      {
        name: '构建',
        body: '先做最小的一段端到端，能测才算。跑不起来的 demo 不算。',
      },
      {
        name: '上线',
        body: '放到用户所在的地方：一个网站、一个二进制、一个插件。部署也是设计。',
      },
      {
        name: '验证',
        body: '陌生人查得动吗？门、回执，还有我们没删的失败。',
      },
    ],
    methodLabel: '方法',
    methodSteps: [
      { name: '声称', body: '先把「什么算成」写下来。' },
      { name: '门', body: '动手之前，先定一个允许失败的数。' },
      { name: '构建', body: '先做能产出这个数的最小端到端一片。' },
      { name: '回执', body: '把结果公开，包括失败。' },
    ],
    loopNote: '↺ 回到研究',
  },

  practice: {
    eyebrow: '作品',
    heading: '做过什么。',
    sub: '这条流程跑出来的几个例子：一个模型、一个 agent、一件知识工具、一个路由。数字是证据，不是重点。',
    evidenceLabel: '凭据',
    receiptUi: {
      open: '查看回执',
      close: '收起回执',
      source: '来源',
      endpoint: '地址',
      key: '字段',
      fetched: '核对',
      verify: '核验',
    },
    cards: [
      {
        tag: '研究',
        title: 'Paradee-zh',
        subtag: '端侧 TTS · 进行中',
        flow: '8200 万教师 → 788.5 万学生 → 8.46 MB int8',
        body: '一个中英双语的语音模型，小到能装进产品里。中文、英文，以及一句话里混着说，都能读。交付检查 6/6 过；更大范围那轮 3/5，两条失败留在记录里。中文自然度比教师低 0.22 MOS。还没开源。',
        stats: [
          { value: '8.46', label: 'MB，int8' },
          { value: '33.2×', label: '实时，单核 CPU' },
          { value: '6/6', label: '交付检查' },
        ],
        cta: '读这篇',
        href: '/zh/blog/lever-not-headcount/',
      },
      {
        tag: '构建',
        title: 'OpenTTD agent',
        subtag: 'LLM agent harness · 研究',
        flow: '事实和工具 → 一个实时模拟',
        body: '一个慢模型在持续运行的模拟里行动。harness 给它事实、机制和协议；策略归模型自己。实验预注册，统计功效照写（8–20%），500 秒的跑局里大约七成什么都没运出去。目前还没有盈利策略。MIT。',
        stats: [
          { value: '8–20%', label: '统计功效，早先 A/B' },
          { value: '70%', label: '500 秒跑局无交付' },
        ],
        claims: [
          {
            text: 'MIT',
            receipt: {
              source: 'GitHub REST API',
              endpoint: 'https://github.com/green-dalii/openttd-agent',
              key: 'license.spdx_id',
              fetched: VERIFIED,
              verify: 'curl -s https://api.github.com/repos/green-dalii/openttd-agent | jq -r .license.spdx_id',
            },
          },
        ],
        cta: 'GitHub 源码',
        href: 'https://github.com/green-dalii/openttd-agent',
      },
      {
        tag: '知识',
        title: 'Karpathy LLM Wiki',
        subtag: 'Obsidian 插件',
        flow: '你的笔记 → 串成一张网 → 有问必答，句句带出处',
        body: '一个 Obsidian 插件。装好之后，直接问自己的笔记——每个答案都标着它出自哪一段，而且整个过程都在你自己的库里跑。',
        stats: [
          {
            value: '71,371',
            label: '下载',
            countTo: 71371,
            receipt: {
              source: 'Obsidian 社区插件统计',
              endpoint: STATS_STREAM,
              key: 'karpathywiki.downloads',
              fetched: VERIFIED,
              verify: `curl -s ${STATS_STREAM} | jq -r .karpathywiki.downloads`,
            },
          },
          {
            value: '794',
            label: '星标',
            countTo: 794,
            receipt: {
              source: 'GitHub REST API',
              endpoint: 'https://github.com/GD4AI/obsidian-llm-wiki',
              key: 'stargazers_count',
              fetched: VERIFIED,
              verify: `curl -s ${GH_WIKI} | jq -r .stargazers_count`,
            },
          },
          {
            value: '11',
            label: '界面语言',
            countTo: 11,
            receipt: {
              source: '仓库多语言目录',
              endpoint: 'https://github.com/GD4AI/obsidian-llm-wiki/tree/main/src/texts',
              key: 'src/texts/*.ts',
              fetched: VERIFIED,
              verify: `curl -s ${GH_WIKI}/contents/src/texts | jq length`,
            },
          },
        ],
        claims: [
          {
            text: 'Apache-2.0',
            receipt: {
              source: 'GitHub 许可识别',
              endpoint: 'https://github.com/GD4AI/obsidian-llm-wiki',
              key: 'license.spdx_id',
              fetched: VERIFIED,
              verify: `curl -s ${GH_WIKI} | jq -r .license.spdx_id`,
            },
          },
        ],
        cta: '源码在 GitHub',
        href: 'https://github.com/GD4AI/obsidian-llm-wiki',
      },
      {
        tag: '路由',
        title: 'Shift-Router',
        subtag: '适配 Pi 与 DeepSeek Harness',
        flow: '默认走便宜的 → 要紧处才叫贵的',
        body: '一条消息只能挑一个模型，而默认挑的那个往往挑错了。Shift-Router 在发出去之前先读一遍：常规的留在便宜模型上，真要紧的才交给强的。半路服务商不答了，它换一个模型，活接着干。',
        stats: [
          {
            value: '2,110',
            label: 'npm 月下载',
            countTo: 2110,
            receipt: {
              source: 'npm 下载 API — 两个实现合计',
              endpoint: 'https://api.npmjs.org/downloads/point/last-month/pi-shift-router',
              key: 'downloads (pi) + downloads (dsh)',
              fetched: VERIFIED,
              verify:
                'for p in pi-shift-router dsh-shift-router; do curl -s https://api.npmjs.org/downloads/point/last-month/$p; done',
            },
          },
        ],
        claims: [
          {
            text: '零运行时依赖',
            receipt: {
              source: 'npm registry 清单',
              endpoint: 'https://www.npmjs.com/package/pi-shift-router',
              key: 'dependencies',
              fetched: VERIFIED,
              verify: 'npm view pi-shift-router dependencies',
            },
          },
          {
            text: '669 kB（解包）',
            receipt: {
              source: 'npm registry dist',
              endpoint: 'https://www.npmjs.com/package/pi-shift-router',
              key: 'dist.unpackedSize',
              fetched: VERIFIED,
              verify: 'npm view pi-shift-router dist.unpackedSize',
            },
          },
          {
            text: 'MIT',
            receipt: {
              source: 'npm registry 清单',
              endpoint: 'https://www.npmjs.com/package/pi-shift-router',
              key: 'license',
              fetched: VERIFIED,
              verify: 'npm view pi-shift-router license',
            },
          },
        ],
        cta: '项目主页',
        href: 'https://shiftrouter.greenerai.top',
      },
    ],
    more: {
      label: '另外',
      title: 'dsh-plugin-dev-skill',
      body:
        '给 coding agent 的一份说明书。装上之后，它知道怎么给 DeepSeek Harness 写插件——工具、适配器、服务、事件、打包——不用每次从头讲一遍。下一件工具，能造得快一点。',
      cta: 'GitHub 源码',
      href: 'https://github.com/green-dalii/dsh-plugin-dev-skill',
    },
  },

  organism: {
    eyebrow: '谁在做',
    heading: '一个人，两种手艺，一套工具。',
    body: [
      '没有层级，也没有交接。一个人干一个小部门的活，剩下的交给工具。',
      '五年后公司长什么样，我们不下判断。我们只是先把我们这版跑起来。',
      '我们不招人。下一步是把方法做成工具，不是加人。',
    ],
    tracks: [
      { name: '格润达理', role: 'AI 原生这条线' },
      { name: '格润达理工作室', role: '设计这条线' },
    ],
    bridge: '同一个人，两种手艺，一套做法。',
  },

  road: {
    eyebrow: '下一步',
    heading: '接下来要证明什么。',
    sub: '你发一份东西给别人。他点开任何一句，就能看见这句出自哪份材料、后来谁改过。这就是我们接下来要做的——把这一页对数字做的事，用到作品本身。它还不存在。做出来之后，你会发现它和这些数字一样，查得动。',
    practices: ['默认就公开', '没有出处就不发', '先拿自己的活试'],
    coda: '我们起步不久。有多不久，你看得出来。',
  },

  blog: {
    meta: {
      title: '博客 · 格润达理',
      description: '关于杠杆、判断，以及一个人怎么把一条流程跑完的文章。',
    },
    eyebrow: '博客',
    heading: '把杠杆写清楚。',
    intro: '写这条流程怎么跑：研究、设计、构建、上线、验证，以及哪里没跑通。',
    aboutLabel: '关于这个栏目',
    aboutBody:
      '没有固定档期。有东西可看才写：一个扛住了的工具，一个后来推翻的判断，一段什么都没做成的日子。没东西的时候，这里就空着。',
    startHere: '先看首页',
    rss: 'RSS 订阅',
    rssTitle: '格润达理 · 博客',
    entry: '篇',
    entries: '篇',
    bilingual: '中英双语',
    readTime: '{n} 分钟',
    published: '发布于',
    onThisPage: '本页',
    anchorLabel: '本节的链接',
    backToWriting: '全部文章',
    alsoIn: '另有',
    otherLanguage: 'English',
    share: '分享',
    copyLink: '复制链接',
    copied: '已复制',
    shareOnX: 'X',
    shareOnLinkedIn: '领英',
    shareByEmail: '邮件',
    filedUnder: '归档于',
    authorRole: 'AI 原生这条线',
    authorNote: '一个人。工作室和这条线，都是我。',
    next: '接着读',
    nextNote: '下一篇写好了会出现在这里。RSS 是安静的订阅方式。',
    empty: '还没发。',
    backHome: '回首页',
    issue: '第 {n} 篇',
  },

  open: {
    eyebrow: '谈一个项目',
    heading: '把整条流程交给我们。',
    body:
      '如果你在做 AI 产品，想一个人从研究、设计、构建、上线一直做到验证——写信给我们。一次只接少量项目。先说清楚「什么算做完」。',
    secondary: { label: '先看看做过什么', href: '#proof' },
    email: { label: '写信', href: 'mailto:hi@greenerai.top' },
    note: '一个人，不交接。',
  },

  footer: {
    tagline: '我们把所知，变成杠杆。',
    connectLabel: '连接',
    langsLabel: '语言',
    writing: '博客',
    github: 'GitHub',
    studio: '设计工作室',
    email: 'hi@greenerai.top',
    investors: '给投资人',
    projects: {
      label: '项目',
      items: [
        { name: 'Karpathy LLM Wiki', href: 'https://llmwiki.greenerai.top' },
        { name: 'Shift-Router', href: 'https://shiftrouter.greenerai.top' },
        { name: 'OpenTTD Agent', href: 'https://github.com/green-dalii/openttd-agent' },
        { name: 'DSH Plugin Dev Skill', href: 'https://github.com/green-dalii/dsh-plugin-dev-skill' },
        { name: 'Diflowy', href: 'https://diflowy.greenerai.top' },
        { name: 'd2l-note', href: 'https://github.com/green-dalii/d2l-note' },
      ],
    },
    rights: '© 2026 格润达理',
    verifiedOn: `数字核对于 ${VERIFIED}`,
  },
};
