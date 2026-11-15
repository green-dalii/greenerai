// 全站文案字典类型 —— 唯一的文案契约。任何组件/页面不得绕过此接口。

/** 回执：把一条「声称」变成可核验的物件。source/endpoint/verify 必须真实可访问。 */
export interface Receipt {
  /** 人类可读的来源名（如 'npm downloads API'） */
  source: string;
  /** 可直接打开的源地址 */
  endpoint: string;
  /** 取自源里的哪个字段（存在才显示） */
  key?: string;
  /** 构建/核对时间（ISO 日期即可，如 '2026-08-28'） */
  fetched: string;
  /** 可复制执行的核验命令 */
  verify: string;
}

export interface ProofStat {
  value: string;
  label: string;
  /** 若设置，滚动进入视口时数字从 0 计数到此值（value 会被带千分位格式化重写） */
  countTo?: number;
  /** 计数后缀，如 ' kB'（仅与 countTo 同用时生效） */
  suffix?: string;
  /** 该数字的来源回执 */
  receipt?: Receipt;
}

/** 硬声称（依赖数 / 体积 / 许可）：每条都能自证 */
export interface Claim {
  text: string;
  receipt: Receipt;
}

export interface ProofCardData {
  tag: string;
  title: string;
  /** 副标（产品口径，如 'for Pi & DeepSeek Harness'） */
  subtag?: string;
  /** 条目内嵌一行文字微流程（纯文字，无自绘图形） */
  flow?: string;
  body: string;
  /** 受众有感的权威数字（stat 大字位；工程琐数放 claims 脚注） */
  stats: ProofStat[];
  /** 硬声称清单（每条带回执） */
  claims?: Claim[];
  cta: string;
  href: string;
}

export interface Dict {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  /** 404 是唯一的双语同页：两份字典各取一半，同屏呈现。 */
  notFound: {
    title: string;
    eyebrow: string;
    heading: string;
    body: string;
    home: string;
    note: string;
  };
  brand: { homeHref: string };
  langSwitch: { label: string };
  nav: {
    how: string;
    work: string;
    organism: string;
    blog: string;
    github: string;
    githubHref: string;
    menuLabel: string;
  };

  hero: {
    eyebrow: string;
    h1a: string;
    h1b: string;
    sub: string;
    ctaPrimary: string;
    ctaPrimaryHref: string;
    ctaSecondary: string;
    ctaSecondaryHref: string;
    /** 面板下方的一行图注（杠杆语义收束） */
    stackCaption: string;
    /** Hero 底部 mono 脚注 */
    footnote: string;
  };
  /**
   * 证据层（P5-A 新增命名空间）。
   * 所有内容都必须能溯源到项目自己的 README / 仓库 —— 在主张「可查验」的站上，
   * 编造一个看起来像产品的实物是最重的自伤。
   */
  evidence: {
    /** 笔记 → wiki 页的转化（源自 obsidian-llm-wiki README 文档化的原例） */
    translation: {
      beforeLabel: string;
      beforePath: string;
      beforeNote: string;
      afterLabel: string;
      afterPath: string;
      rows: { k: string; v: string }[];
      caption: string;
    };
    /** 真实会话摘录（源自 pi-shift-router README 的 How it works 代码块） */
    session: {
      label: string;
      lines: { text: string; tag: string }[];
      caption: string;
    };

    /** 模型卡（TTS 项目内部记录；尚无公开仓库） */
    model: {
      label: string;
      rows: { k: string; v: string }[];
      caption: string;
    };
    /** Agent harness 的三行结构（源自 openttd-agent README） */
    harness: {
      label: string;
      rows: { k: string; v: string }[];
      caption: string;
    };
    /** 满宽数字带：三个带凭据的真实数字 */
    ledger: {
      claim: string;
      items: { value: string; label: string }[];
      note: string;
      href: string;
    };
  };

  /** Hero 右侧面板：知/品/行 三行（无徽章、无图例、无杠杆仪表、无产品名） */
  stack: {
    rows: { idx: string; name: string; gloss: string }[];
  };
  thesis: {
    eyebrow: string;
    heading: string;
    items: {
      /** 罗马数字 I–IV；收束项为空串（它不参与编号） */
      index: string;
      title: string;
      body: string;
      /** 收束项（不是第五个并列支柱，是前四条的合成） */
      synthesis?: boolean;
    }[];
  };
  how: {
    eyebrow: string;
    heading: string;
    sub: string;
    stages: { name: string; body: string }[];
    methodLabel: string;
    methodSteps: { name: string; body: string }[];
    loopNote: string;
  };

  practice: {
    eyebrow: string;
    heading: string;
    sub: string;
    /** 右栏凭据区标题 */
    evidenceLabel: string;
    /** 回执界面标签 */
    receiptUi: {
      open: string;
      close: string;
      source: string;
      endpoint: string;
      key: string;
      fetched: string;
      verify: string;
    };
    cards: ProofCardData[];
    /** 卡片之后的轻量条目：不是产品，是造工具用的工具（不占卡片位） */
    more: {
      label: string;
      title: string;
      body: string;
      cta: string;
      href: string;
    };
  };
  organism: {
    eyebrow: string;
    heading: string;
    body: string[];
    /** 双轨结构：一个品牌一轨（用本名，不用域名），桥线点明同源 */
    tracks: { name: string; role: string }[];
    bridge: string;
  };
  road: {
    eyebrow: string;
    heading: string;
    sub: string;
    /** 当下练习三条 */
    practices: string[];
    coda: string;
  };
  /**
   * Blog / 文章 —— 栏目自身的界面文案。
   * 正文不在这里：文章是 Content Collection 里的 Markdown，
   * 这里只放列表页、文章页骨架与交互的文字（组件内仍不写死文案）。
   */
  blog: {
    meta: { title: string; description: string };
    eyebrow: string;
    heading: string;
    intro: string;
    aboutLabel: string;
    aboutBody: string;
    startHere: string;
    rss: string;
    rssTitle: string;
    /** 条目计数（单/复数），如 `entry` / `entries` */
    entry: string;
    entries: string;
    bilingual: string;
    /** `{n}` 会被替换成分钟数 */
    readTime: string;
    published: string;
    onThisPage: string;
    anchorLabel: string;
    backToWriting: string;
    /** 「另有」+ otherLanguage */
    alsoIn: string;
    otherLanguage: string;
    share: string;
    copyLink: string;
    copied: string;
    shareOnX: string;
    shareOnLinkedIn: string;
    shareByEmail: string;
    filedUnder: string;
    authorRole: string;
    authorNote: string;
    next: string;
    nextNote: string;
    empty: string;
    backHome: string;
    /** `{n}` 会被替换成两位期号 */
    issue: string;
  };
  open: {
    eyebrow: string;
    heading: string;
    body: string;
    secondary: { label: string; href: string };
    email: { label: string; href: string };
    note: string;
  };

  footer: {
    tagline: string;
    connectLabel: string;
    langsLabel: string;
    writing: string;
    github: string;
    studio: string;
    /** 邮箱（mailto 直显地址） */
    email: string;
    /** 低调入口：给投资人 */
    investors: string;
    /** 项目链接带（diflowy / d2l-note 在此，不占主叙事） */
    projects: { label: string; items: { name: string; href: string }[] };
    rights: string;
    /** 底行右侧：数字核对日期（必须与 VERIFIED 同步，它是回执的索引，不是口号） */
    verifiedOn: string;
  };
}
