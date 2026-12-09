export type Locale = 'en' | 'zh';

export interface ParadeeSample {
  id: string;
  label: string;
  text: string;
  subline: string;
  segments: { text: string; lang: 'zh' | 'en' }[];
  computeMs: number;
  audioSec: number;
  metric: string;
}

export interface RouterScenario {
  id: string;
  label: string;
  prompt: string;
  pFast: number;
  forceFailover?: boolean;
  fastNote: string;
  strongNote: string;
  failoverNote: string;
}

export interface WikiClaim {
  id: string;
  text: string;
  lineNum: string;
}

export interface WikiLine {
  num: string;
  text: string;
  claimId?: string;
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
    voice: string;
    tools: string;
    sim: string;
    studio: string;
    blog: string;
    contact: string;
    menuLabel: string;
  };

  film: {
    /* Movement I: Scroll-scrubbed Obsidian Opening */
    opening: {
      eyebrow: string;
      line1: string;
      line2Prefix: string;
      line2Accent: string;
      sub: string;
      scrollCue: string;
      beats: {
        kicker: string;
        headline: string;
        accent: string;
        body: string;
      }[];
    };

    /* Movement II: Paradee-zh — Scroll-scrubbed Compression + Acoustic Instrument */
    paradee: {
      chapter: string;
      eyebrow: string;
      headline: string;
      headlineAccent: string;
      story: string;
      compression: {
        fromLabel: string;
        fromValue: string;
        fromMeta: string;
        toLabel: string;
        toValue: string;
        toMeta: string;
        ratioNote: string;
      };
      instrument: {
        eyebrow: string;
        runBtn: string;
        runningBtn: string;
        computeLabel: string;
        audioLabel: string;
        vocabLabel: string;
        samples: ParadeeSample[];
      };
      honesty: string;
      links: {
        demo: string;
        github: string;
        hf: string;
      };
    };

    /* Movement III: Tools Spread — Shift-Router & Karpathy LLM Wiki */
    tools: {
      chapter: string;
      introLead: string;
      introSub: string;
      router: {
        eyebrow: string;
        name: string;
        headline: string;
        story: string;
        statLine: string;
        scenarioLabel: string;
        thresholdLabel: string;
        probLabel: string;
        routeFast: string;
        routeStrong: string;
        routeFailover: string;
        scenarios: RouterScenario[];
        siteCta: string;
        npmCta: string;
      };
      wiki: {
        eyebrow: string;
        name: string;
        headline: string;
        story: string;
        statLine: string;
        hint: string;
        synthTitle: string;
        vaultTitle: string;
        claims: WikiClaim[];
        vaultLines: WikiLine[];
        siteCta: string;
        githubCta: string;
      };
    };

    /* Movement IV: OpenTTD — Darkroom Simulation & Statistical Power Explorer */
    sim: {
      chapter: string;
      eyebrow: string;
      headline: string;
      headlineAccent: string;
      story: string;
      runsTitle: string;
      runsSub: string;
      runs: TtdRun[];
      power: {
        eyebrow: string;
        title: string;
        body: string;
        sliderLabel: string;
        pairsUnit: string;
        tokensLabel: string;
        powerLabel: string;
        verdictNoise: string;
        verdictWeak: string;
        verdictReal: string;
        marker5v5: string;
        markerOurs: string;
        markerNeeded: string;
      };
      githubCta: string;
    };

    /* Movement V: One House, Two Hands + Essays + Final Door */
    studio: {
      chapter: string;
      eyebrow: string;
      headline: string;
      headlineAccent: string;
      lead: string;
      body: string;
      engTitle: string;
      engDomain: string;
      engBody: string;
      designTitle: string;
      designDomain: string;
      designHref: string;
      designBody: string;
      designCta: string;
      notesEyebrow: string;
      notesHeading: string;
      notesAll: string;
    };

    finale: {
      eyebrow: string;
      line1: string;
      line2Accent: string;
      sub: string;
      email: string;
      copyBtn: string;
      copiedBtn: string;
      mailBtn: string;
      quietNote: string;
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
