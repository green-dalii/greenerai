// 全站文案字典类型 —— 唯一的文案契约。任何组件/页面不得绕过此接口。

/** 回执：把一条「声称」变成可核验的物件。source/endpoint/verify 必须真实可访问。 */
export interface Receipt {
  source: string;
  endpoint: string;
  key?: string;
  fetched: string;
  verify: string;
}

/** 第一个案例的四行索引：名称 / 数字 / 一句话 / 来源 */
export interface ProofRow {
  name: string;
  value: string;
  valueLabel: string;
  body: string;
  href: string;
  source: string;
  /** 该行的可核回执 */
  receipt: Receipt;
  /** 滚动进入视口时的计数目标（数字本身仍以 value 为静态兜底） */
  countTo?: number;
  /** 计数后缀，如 '%' */
  suffix?: string;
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
    native: string;
    work: string;
    team: string;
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
    panel: {
      oldLabel: string;
      newLabel: string;
      rows: { old: string; new: string }[];
      caption: string;
    };
  };

  /** 旧跑法：新工具装在旧流程上，还是旧流程 */
  retrofit: {
    eyebrow: string;
    heading: string;
    body: string[];
    oldLabel: string;
    oldSteps: string[];
    newLabel: string;
    newSteps: string[];
    handoffLabel: string;
    oldNote: string;
    nativeNote: string;
    closing: string;
  };

  /** 定义：原生不是一套工具，是活怎么组织 */
  native: {
    eyebrow: string;
    heading: string;
    rows: { label: string; body: string }[];
    closing: string;
  };

  /** 客户的变化：不是给产品加 AI，是重做活怎么流动 */
  change: {
    eyebrow: string;
    heading: string;
    body: string[];
    closing: string;
  };

  /** 第一个案例：自己的公司 */
  firstCase: {
    eyebrow: string;
    heading: string;
    body: string[];
    rows: ProofRow[];
    closing: string;
  };

  team: {
    eyebrow: string;
    heading: string;
    body: string[];
    bridge: string;
    tracks: { name: string; role: string }[];
  };

  receiptUi: {
    label: string;
    source: string;
    endpoint: string;
    field: string;
    verified: string;
    verify: string;
  };

  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    email: { label: string; href: string };
    note: string;
  };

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
    entry: string;
    entries: string;
    bilingual: string;
    readTime: string;
    published: string;
    onThisPage: string;
    anchorLabel: string;
    backToWriting: string;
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
    issue: string;
  };

  footer: {
    tagline: string;
    connectLabel: string;
    langsLabel: string;
    writing: string;
    github: string;
    studio: string;
    email: string;
    investors: string;
    projects: { label: string; items: { name: string; href: string }[] };
    rights: string;
    verifiedOn: string;
  };
}
