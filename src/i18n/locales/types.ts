export type Locale = 'en' | 'zh';

export interface ParadeeComparator {
  id: string;
  label: string;
  sizeMb: number;
  sizeText: string;
  note: string;
  highlight?: boolean;
}

export interface ParadeePhrase {
  id: string;
  key: string;
  label: string;
  subline: string;
  segments: { text: string; lang: 'zh' | 'en'; ms: number }[];
  computeMs: number;
  cloudMs: number;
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

export interface WikiSatellite {
  id: string;
  kind: 'entity' | 'concept';
  links: string[];
}

export interface WikiRawNote {
  id: string;
  file: string;
  title: string;
  date: string;
  excerpt: string;
  initial?: boolean;
  concepts: string[];
  satellites?: WikiSatellite[];
}

export interface WikiConcept {
  id: string;
  kind: 'entity' | 'concept';
  file: string;
  label: string;
  aliases: string[];
  summary: string;
  citations: { noteId: string; file: string; line: string; quote: string }[];
  related: string[];
}

export interface TtdSeed {
  id: string;
  label: string;
  profitPerDay: string;
  profitNum: number;
  detail: string;
  seedCode: number;
  difficulty: 'plains' | 'river' | 'endurance' | 'ridge';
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
      weightTitle: string;
      weightHint: string;
      sliderLabel: string;
      sliderStages: [string, string, string];
      comparators: ParadeeComparator[];
      deckLabel: string;
      offlineToggle: string;
      offlineOn: string;
      raceBtn: string;
      racingBtn: string;
      localLane: string;
      cloudLane: string;
      cloudOfflineMsg: string;
      cloudWaitingMsg: string;
      localDoneMsg: string;
      simNote: string;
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
      chaosToggle: string;
      chaosActive: string;
      inputPlaceholder: string;
      inputBtn: string;
      laneFast: string;
      laneStrong: string;
      laneFailover: string;
      prismLabel: string;
      customFastVerdict: string;
      customStrongVerdict: string;
      customFailoverVerdict: string;
      metricFast: string;
      metricStrong: string;
      metricSaved: string;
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
      inboxLabel: string;
      dropAllBtn: string;
      resetBtn: string;
      graphHint: string;
      nodesLabel: string;
      entitiesLabel: string;
      conceptsLabel: string;
      edgesLabel: string;
      entityKindLabel: string;
      conceptKindLabel: string;
      linksHeader: string;
      inspectorHeader: string;
      citationsHeader: string;
      vaultTag: string;
      rawNotes: WikiRawNote[];
      concepts: WikiConcept[];
      siteCta: string;
      githubCta: string;
    };

    sim: {
      index: string;
      kicker: string;
      headline: string;
      accent: string;
      story: string;
      mapLabel: string;
      exploreBtn: string;
      phaseScan: string;
      phaseBuild: string;
      phaseRun: string;
      cargoLabel: string;
      profitLabel: string;
      seeds: TtdSeed[];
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
