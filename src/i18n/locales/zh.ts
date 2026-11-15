import type { Dict } from './types';

/** 所有回执的核对日期 —— 每次改数字必须同步改这里 */
const VERIFIED = '2026-11-15';
const STATS_STREAM =
  'https://cdn.jsdelivr.net/gh/obsidianmd/obsidian-releases@master/community-plugin-stats.json';
const GH_WIKI = 'https://api.github.com/repos/GD4AI/obsidian-llm-wiki';

export const zh: Dict = {
  meta: {
    title: '格润达理 — AI 产品工作室',
    description:
      '我们设计并做出 AI 产品：模型、agent、界面、部署。做得小，跑得动，经得起查。',
    ogTitle: 'Demo 谁都会做。难的是落地。',
    ogDescription: '一家 AI 产品工作室。四件作品，每个数字都连着出处。',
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
    eyebrow: 'AI 产品工作室',
    h1a: 'Demo 谁都会做。',
    h1b: '难的是落地。',
    sub: '项目常常死在演示和上线之间。我们把这段路走完：模型、agent、界面、部署，一路做到底；做完之后，把过程摊开，包括没做成的部分。',
    ctaPrimary: '说说你要做什么',
    ctaPrimaryHref: 'mailto:hi@greenerai.top',
    ctaSecondary: '先看作品',
    ctaSecondaryHref: '#proof',
    stackCaption: '三样提示词给不了的东西。',
    footnote: '我们做的东西，自己天天在用。',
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

  how: {
    eyebrow: '做法',
    heading: '五个问题，任何一个都能让项目停下来。',
    stages: [
      {
        name: '到底能做到什么？',
        body: '不是演示好看，是能在设备上跑、延迟够低、成本扛得住。先把这条边界找出来。后面的每个决定，都拿它来算账。',
      },
      {
        name: '什么该留下？',
        body: '大部分活是决定删掉什么。最后落在一张纸上：留下什么，删掉什么，为什么。',
      },
      {
        name: '先做哪一版能跑？',
        body: '一块能跑起来的东西，能放到用户面前。不是一份方案，也不是一张图。',
      },
      {
        name: '它住在哪儿？',
        body: '别人的笔记库里、一台手机上、一局不会暂停的游戏里。落在哪儿，也是设计。',
      },
      {
        name: '陌生人怎么知道？',
        body: '一个数、一个出处、一条你自己能跑的命令。拿不出来，就不说。',
      },
    ],
    loopNote: '然后回到第一个问题。边界会动。',
    coda: '动手之前，先写下哪个结果会让我们改口。做完之后，把结果公开：成了是，没成也是。',
  },

  creed: {
    big: '做小，直到它成立。',
    small: '少一点要跑的，少一点会坏的，少一点只能相信的部分。',
  },

  practice: {
    eyebrow: '作品',
    heading: '四件事，各有一个数。',
    sub: '每一件都卡在一个数上。点开数字，就是出处。',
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
        tag: '端侧',
        title: 'Paradee-zh',
        subtag: '中英双语语音模型 · 进行中',
        flow: '8200 万教师 → 788.5 万学生 → 8.46 MB',
        body: '产品里没有地方放一把声音，我们把它压到放得下。8200 万参数的教师模型，压成 788.5 万参数的学生模型，装进 8.46 MB，中文、英文、一句话里混着说都能读。交付检查 6/6 过；更大范围那轮 3/5，两条失败都留在记录里。还没开源。',
        stats: [
          { value: '8.46', label: 'MB，int8' },
          { value: '33.2×', label: '实时，单核 CPU' },
          { value: '6/6', label: '交付检查' },
        ],
        cta: '读这篇',
        href: '/zh/blog/a-voice-in-8mb/',
      },
      {
        tag: '知识',
        title: 'Karpathy LLM Wiki',
        subtag: 'Obsidian 插件',
        flow: '笔记 → 串成一张网 → 有问必答，句句带出处',
        body: '一个把笔记库变成可查答案的插件。71,371 人装过它。每个答案都标着出自哪一段，而且整个过程不出你的库。',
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
        body: '一条消息只能挑一个模型，而默认挑的那个往往是错的。Shift-Router 在发出去之前先读一遍：常规的留在便宜模型上，真要紧的才交给强的。半路服务商不答了，就换一个，活接着干。',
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
      {
        tag: 'Agent',
        title: 'OpenTTD agent',
        subtag: 'LLM agent harness · 研究',
        flow: '事实和工具 → 一个实时模拟',
        body: '一个慢模型，在一局不会暂停的游戏里行动。harness 给它事实和工具；策略是它自己的。500 秒的跑局里，大约七成什么都没运出去——这个数就摆在旁边。目前还没有盈利策略。MIT。',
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
    ],
    more: {
      label: '也开着',
      title: 'dsh-plugin-dev-skill',
      body:
        '一个教 coding agent 扩展 DeepSeek Harness 的技能。做它，是因为同一件事我们做了第二遍。',
      cta: 'GitHub 源码',
      href: 'https://github.com/green-dalii/dsh-plugin-dev-skill',
    },
  },

  organism: {
    eyebrow: '你在跟谁做',
    heading: '工作室，不是外包公司。',
    body: [
      '跟你定范围的人，就是动手做的人，也是出事时回消息的人。',
      '两条线。这条做 AI 产品；另一条是设计工作室——模型做不了的那部分：什么该留、什么该删，在那里练。',
    ],
    tracks: [
      { name: '格润达理', role: 'AI 产品' },
      { name: '格润达理工作室', role: '设计' },
    ],
    bridge: '两条线，一个标准。',
  },

  blog: {
    meta: {
      title: '博客 · 格润达理',
      description: '做上一件事时学到的，包括没做成的部分。',
    },
    eyebrow: '博客',
    heading: '做事时写的字。',
    intro: '做上一件事时学到的，包括没做成的部分。',
    aboutLabel: '关于这个栏目',
    aboutBody:
      '不定时。有东西可看才写：一件撑住了的工具，一个被我们推翻的判断，一段什么都没做成的日子。',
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
    authorRole: 'AI 产品',
    authorNote: '工作室和这些字，是同一双手写的。',
    next: '接着读',
    nextNote: '下一篇写好了会出现在这里。RSS 是安静的订阅方式。',
    empty: '还没发。',
    backHome: '回首页',
    issue: '第 {n} 篇',
  },

  open: {
    eyebrow: '谈项目',
    heading: '说说你要做什么。',
    body:
      '一句话讲清产品、卡在哪儿、什么算做完。我们回信告诉你能不能接、从哪儿开始。',
    secondary: { label: '先看作品', href: '#proof' },
    email: { label: '写信', href: 'mailto:hi@greenerai.top' },
    note: '一次只接几个项目。',
  },

  footer: {
    tagline: '我们设计并做出 AI 产品。',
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
