export type Locale = 'en' | 'zh';

export interface ParadeePhrase {
  id: string;
  key: string;
  label: string;
  subline: string;
  segments: { text: string; lang: 'zh' | 'en'; ms: number }[];
  computeMs: number;
  audioSec: number;
  metric: string;
}

export interface RouterTask {
  id: string;
  tag: string;
  label: string;
  prompt: string;
  route: 'fast' | 'strong' | 'failover';
  latency: string;
  verdict: string;
}

export interface WikiNote {
  id: string;
  file: string;
  line: string;
  snippet: string;
  claim: string;
  topic: string;
}

export interface TtdRun {
  label: string;
  profitPerDay: string;
  detail: string;
  pct: number;
}

export interface Dict {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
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
    work: string;
    studio: string;
    essays: string;
    contact: string;
    menuLabel: string;
  };

  site: {
    opening: {
      eyebrow: string;
      line1: string;
      line2Prefix: string;
      line2Accent: string;
      sub: string;
      cue: string;
      beats: {
        kicker: string;
        headline: string;
        accent: string;
        body: string;
        pillars?: string[];
      }[];
    };

    paradee: {
      index: string;
      kicker: string;
      headline: string;
      accent: string;
      story: string;
      scaleFrom: { num: string; unit: string; caption: string };
      scaleTo: { num: string; unit: string; caption: string };
      scaleShed: string;
      scaleFootnote: string;
      deckLabel: string;
      playBtn: string;
      playingBtn: string;
      computeLabel: string;
      speechLabel: string;
      phrases: ParadeePhrase[];
      honesty: string;
      links: { demo: string; github: string; hf: string };
    };

    router: {
      index: string;
      kicker: string;
      headline: string;
      accent: string;
      story: string;
      stats: string;
      triggerLabel: string;
      randomBtn: string;
      laneFast: string;
      laneStrong: string;
      laneFailover: string;
      prismLabel: string;
      tasks: RouterTask[];
      siteCta: string;
      npmCta: string;
    };

    wiki: {
      index: string;
      kicker: string;
      headline: string;
      accent: string;
      story: string;
      stats: string;
      promptHint: string;
      synthHeader: string;
      vaultHeader: string;
      vaultTag: string;
      notes: WikiNote[];
      siteCta: string;
      githubCta: string;
    };

    sim: {
      index: string;
      kicker: string;
      headline: string;
      accent: string;
      story: string;
      runsLabel: string;
      runs: TtdRun[];
      simKicker: string;
      simTitle: string;
      simSub: string;
      deltaLabel: string;
      rollBtn: string;
      historyLabel: string;
      pairPrefix: string;
      verdictWin: string;
      verdictLose: string;
      verdictFlat: string;
      realityPunchline: string;
      githubCta: string;
    };

    studio: {
      kicker: string;
      headline: string;
      accent: string;
      p1: string;
      p2: string;
      engLabel: string;
      engDesc: string;
      designLabel: string;
      designDesc: string;
      designCta: string;
      essaysKicker: string;
      essaysHeading: string;
      essaysAll: string;
    };

    finale: {
      kicker: string;
      line1: string;
      line2Accent: string;
      sub: string;
      email: string;
      copyBtn: string;
      copiedBtn: string;
      mailBtn: string;
      footnote: string;
    };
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

  investors: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: string;
    p1: string;
    p2: string;
    statusLabel: string;
    statusBody: string;
  };

  footer: {
    tagline: string;
    exploreLabel: string;
    projectsLabel: string;
    langsLabel: string;
    writing: string;
    github: string;
    studio: string;
    email: string;
    investors: string;
    projects: { name: string; href: string }[];
    rights: string;
  };
}
