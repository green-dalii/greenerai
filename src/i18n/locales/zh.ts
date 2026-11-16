import type { Dict } from './types';

/** 所有回执的核对日期 —— 每次改数字必须同步改这里 */
const VERIFIED = '2026-11-15';

export const zh: Dict = {
  meta: {
    title: '格润达理 — AI 原生团队',
    description: '一支 AI 原生团队。我们按 AI 能做什么，重做企业做事的方式。',
    ogTitle: 'AI 原生，不是给旧流程加 AI。',
    ogDescription: '工具换了，活没变。我们按 AI 能做什么，重做活，再重做公司。',
  },

  notFound: {
    title: '404 — 页面不存在 · 格润达理',
    eyebrow: '404 · 页面不存在',
    heading: '这个页面不存在。',
    body: '链接断了，或者页面搬走了。还在的，是下面这几个：',
    home: '首页',
    note: '如果你觉得这是个错误 — hi@greenerai.top',
  },

  brand: {
    homeHref: '/',
  },

  langSwitch: {
    label: '语言',
  },

  nav: {
    native: 'AI 原生',
    work: '作品',
    team: '我们',
    blog: '博客',
    github: 'GitHub',
    githubHref: 'https://github.com/green-dalii',
    menuLabel: '菜单',
  },

  hero: {
    eyebrow: 'AI 原生团队',
    h1a: 'AI 原生。',
    h1b: '不是给旧流程加 AI。',
    sub: '大多数公司是在原来的做法上加 AI。工具换了，活没变。先看 AI 现在能做什么，据此重排流程；组织、汇报、谁拍板，跟着流程改。',
    ctaPrimary: '把你卡住的流程带来',
    ctaPrimaryHref: 'mailto:hi@greenerai.top',
    ctaSecondary: '先看第一个案例',
    ctaSecondaryHref: '#first-case',
    panel: {
      oldLabel: 'AI 改造',
      newLabel: 'AI 原生',
      rows: [
        { old: '在旧步骤上加 AI', new: '按 AI 重排整条流程' },
        { old: '交接还在', new: '没有接力' },
        { old: '更快的旧公司', new: '另一家公司' },
      ],
      caption: '差的不是模型。是流程怎么组织。',
    },
  },

  retrofit: {
    eyebrow: 'AI 改造',
    heading: '新工具装在旧流程上，还是旧流程。',
    body: [
      '大多数 AI 项目从一件工具开始。客服流程里加一个模型，编辑器里加一个 copilot，网站上加一个聊天框。工具有用。公司没变。',
      '该交接的还交接，该审批的还审批。过一次手，同一份信息就再抄一遍。演示是新的，做法还是旧的。',
    ],
    oldLabel: '旧跑法',
    oldSteps: ['需求', '研究', '设计', '构建', '上线', '验收'],
    newLabel: 'AI 原生',
    newSteps: ['问题', '上下文', '模型', '产品', '验收'],
    handoffLabel: '交接',
    oldNote: '5 次交接',
    nativeNote: '0 次交接',
    closing: '这就是 AI 改造。它让一家旧公司更快地做旧事。',
  },

  native: {
    eyebrow: 'AI 原生',
    heading: 'AI 原生不是一套工具，是做事的方式。',
    rows: [
      {
        label: '流程',
        body: '流程按模型能做什么来设计，不是按以前有哪些步骤来设计。',
      },
      {
        label: '工具',
        body: '工具自己造，因为市面上的软件装的是别人的流程。你的数据、你的审批、你的例外，它不管。',
      },
      {
        label: '人',
        body: '拍板的人就是动手的人。中间没有接力。',
      },
    ],
    closing: '模型可以换。做法不能。',
  },

  change: {
    eyebrow: '改变什么',
    heading: '我们重做你的流程。',
    body: [
      '我们看一件事在公司里怎么走：在哪儿停，在哪儿换了人，在哪儿丢了上下文。然后按 AI 现在能做的事，把这条流程重做——模型、agent、界面、部署。',
      '产出会变，成本结构会变，谁拍板、谁执行、谁验收，有时也会变。',
    ],
    closing: '大多数 AI 项目停在演示。流程，是他们跳过的那一段。',
  },

  firstCase: {
    eyebrow: '第一个案例',
    heading: '我们自己的第一个案例，是我们自己。',
    body: [
      '我们没有客户案例。我们有一家按这套方式运转的公司，四件公开的产物，和没删掉的失败。',
      '其中四件是公开的。它们不是我们的业务，是这套做法的产物。',
    ],
    rows: [
      {
        name: 'Karpathy LLM Wiki',
        value: '71,371',
        valueLabel: '下载',
        body: '一个从笔记里回答、每个答案带出处的知识工具。',
        href: 'https://github.com/GD4AI/obsidian-llm-wiki',
        source: '源码',
        receipt: {
          source: 'Obsidian 社区插件统计',
          endpoint: 'https://cdn.jsdelivr.net/gh/obsidianmd/obsidian-releases@master/community-plugin-stats.json',
          key: 'karpathywiki.downloads',
          fetched: '2026-11-15',
          verify:
            'curl -s https://cdn.jsdelivr.net/gh/obsidianmd/obsidian-releases@master/community-plugin-stats.json | jq -r .karpathywiki.downloads',
        },
        countTo: 71371,
      },
      {
        name: 'Paradee-zh',
        value: '8.46',
        valueLabel: 'MB',
        body: '一个中英双语的语音模型，小到能装进产品。',
        href: '/zh/blog/a-voice-in-8mb/',
        source: '读这篇',
        receipt: {
          source: '项目笔记',
          endpoint: 'https://greenerai.top/zh/blog/a-voice-in-8mb/',
          key: '8.46 MB int8',
          fetched: '2026-11-15',
          verify: '打开这篇短记',
        },
        countTo: 8.46,
      },
      {
        name: 'Shift-Router',
        value: '2,110',
        valueLabel: '次月下载',
        body: '一个零运行时依赖的路由，已经在生产里跑。',
        href: 'https://shiftrouter.greenerai.top',
        source: '项目站',
        receipt: {
          source: 'npm 下载 API',
          endpoint: 'https://api.npmjs.org/downloads/point/last-month/pi-shift-router',
          key: 'downloads',
          fetched: '2026-11-15',
          verify: 'curl -s https://api.npmjs.org/downloads/point/last-month/pi-shift-router',
        },
        countTo: 2110,
      },
      {
        name: 'OpenTTD agent',
        value: '70%',
        valueLabel: '的跑局没有交付',
        body: '一个把失败公开的 agent。',
        href: 'https://github.com/green-dalii/openttd-agent',
        source: '源码',
        receipt: {
          source: 'GitHub README',
          endpoint: 'https://github.com/green-dalii/openttd-agent',
          key: '70% no delivery',
          fetched: '2026-11-15',
          verify: '读 README',
        },
        countTo: 70,
        suffix: '%',
      },
    ],
    closing: '失败也是案例的一部分。',
  },

  team: {
    eyebrow: '团队',
    heading: '一支 AI 原生团队，不是外包公司。',
    body: [
      '没有客户经理这一层。跟你谈范围的人就是动手的人，出了问题也找他。',
      '做产品的人也在做设计工作室。两件事是一件事：先判断什么算好，再把它做出来。',
      '项目一次只接几个。',
    ],
    bridge: '两条线，一个标准。',
    tracks: [
      { name: '格润达理', role: 'AI 产品' },
      { name: '格润达理工作室', role: '设计' },
    ],
  },

  receiptUi: {
    label: '回执',
    source: '来源',
    endpoint: '地址',
    field: '字段',
    verified: '核对',
    verify: '核验',
  },

  contact: {
    eyebrow: '谈项目',
    heading: '你不需要先有一个 AI 项目。',
    body:
      '只要你公司的流程还是按老样子走，或者 AI 只是加在上面——把你卡住的那条流程带来。告诉我们它在哪儿停。我们会告诉你它能不能重做，要花什么代价。',
    email: { label: '写信', href: 'mailto:hi@greenerai.top' },
    note: '一次只接几个项目。',
  },

  blog: {
    meta: {
      title: '博客 · 格润达理',
      description: '一支 AI 原生团队的笔记，包括没做成的部分。',
    },
    eyebrow: '博客',
    heading: '一支 AI 原生团队的笔记。',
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
    authorRole: 'AI 原生团队',
    authorNote: '团队和这些字，是同一双手写的。',
    next: '接着读',
    nextNote: '下一篇写好了会出现在这里。RSS 是安静的订阅方式。',
    empty: '还没发。',
    backHome: '回首页',
    issue: '第 {n} 篇',
  },

  footer: {
    tagline: '一支 AI 原生团队。我们重做企业做事的方式。',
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
