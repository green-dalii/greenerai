/**
 * Site-wide typed copy contract — single source of truth for EN and ZH.
 */

export interface SourceReceipt {
  source: string;
  endpoint: string;
  verified: string;
  verifyCmd: string;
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
    shift: string;
    lab: string;
    craft: string;
    blog: string;
    github: string;
    githubHref: string;
    menuLabel: string;
  };
  home: {
    hero: {
      eyebrow: string;
      line1: string;
      line2Prefix: string;
      line2Accent: string;
      sub: string;
      ctaPrimary: string;
      ctaSecondary: string;
      telemetryLabel: string;
      stats: [
        { value: string; label: string },
        { value: string; label: string },
        { value: string; label: string },
      ];
      scrollHint: string;
    };
    shift: {
      eyebrow: string;
      heading: string;
      sub: string;
      modeRetro: string;
      modeNative: string;
      retroCaption: string;
      nativeCaption: string;
      retroNodes: string[];
      retroGate: string;
      retroSticker: string;
      nativeNodes: string[];
      nativeLoopLabel: string;
      metrics: {
        handoffsLabel: string;
        contextLabel: string;
        cadenceLabel: string;
        retro: { handoffs: string; context: string; cadence: string };
        native: { handoffs: string; context: string; cadence: string };
      };
      pillars: [
        { index: string; title: string; body: string },
        { index: string; title: string; body: string },
        { index: string; title: string; body: string },
      ];
    };
    lab: {
      eyebrow: string;
      heading: string;
      sub: string;
      verifyToggle: string;
      verifyClose: string;
      copyCmd: string;
      copiedCmd: string;
      sourceLabel: string;
      verifiedLabel: string;
      boundaryLabel: string;
      paradee: {
        tag: string;
        name: string;
        summary: string;
        boundary: string;
        demoCta: string;
        githubCta: string;
        hfCta: string;
        synthBtn: string;
        synthRunning: string;
        computeLabel: string;
        audioLabel: string;
        ratioLabel: string;
        sizeLabel: string;
        samples: [
          {
            id: string;
            label: string;
            text: string;
            tokens: { text: string; lang: 'zh' | 'en' }[];
            metric: string;
            computeMs: number;
            audioSec: number;
          },
          {
            id: string;
            label: string;
            text: string;
            tokens: { text: string; lang: 'zh' | 'en' }[];
            metric: string;
            computeMs: number;
            audioSec: number;
          },
          {
            id: string;
            label: string;
            text: string;
            tokens: { text: string; lang: 'zh' | 'en' }[];
            metric: string;
            computeMs: number;
            audioSec: number;
          },
        ];
        receipt: SourceReceipt;
      };
      router: {
        tag: string;
        name: string;
        summary: string;
        boundary: string;
        siteCta: string;
        npmCta: string;
        promptLabel: string;
        probLabel: string;
        routeLabel: string;
        fastTier: string;
        strongTier: string;
        failoverTier: string;
        scenarios: [
          {
            id: string;
            chip: string;
            prompt: string;
            prob: number;
            route: 'fast' | 'strong' | 'failover';
            detail: string;
            latency: string;
          },
          {
            id: string;
            chip: string;
            prompt: string;
            prob: number;
            route: 'fast' | 'strong' | 'failover';
            detail: string;
            latency: string;
          },
          {
            id: string;
            chip: string;
            prompt: string;
            prob: number;
            route: 'fast' | 'strong' | 'failover';
            detail: string;
            latency: string;
          },
        ];
        stats: [
          { value: string; label: string },
          { value: string; label: string },
          { value: string; label: string },
        ];
        receipt: SourceReceipt;
      };
      wiki: {
        tag: string;
        name: string;
        summary: string;
        boundary: string;
        siteCta: string;
        githubCta: string;
        answerLabel: string;
        vaultLabel: string;
        hint: string;
        claims: [
          { id: string; text: string; ref: string; line: string },
          { id: string; text: string; ref: string; line: string },
          { id: string; text: string; ref: string; line: string },
        ];
        vaultLines: { num: string; text: string; claimId?: string }[];
        stats: [
          { value: string; label: string },
          { value: string; label: string },
        ];
        receipt: SourceReceipt;
      };
      openttd: {
        tag: string;
        name: string;
        summary: string;
        boundary: string;
        githubCta: string;
        tabProfit: string;
        tabBoundary: string;
        profitCaption: string;
        runs: [
          { label: string; profit: string; delivered: string; pct: number },
          { label: string; profit: string; delivered: string; pct: number },
          { label: string; profit: string; delivered: string; pct: number },
          { label: string; profit: string; delivered: string; pct: number },
        ];
        boundaryTitle: string;
        boundaryBody: string;
        boundaryStats: [
          { value: string; label: string },
          { value: string; label: string },
          { value: string; label: string },
          { value: string; label: string },
        ];
        receipt: SourceReceipt;
      };
    };
    craft: {
      eyebrow: string;
      heading: string;
      sub: string;
      wingAi: {
        label: string;
        title: string;
        domain: string;
        body: string;
        items: string[];
      };
      wingDesign: {
        label: string;
        title: string;
        domain: string;
        domainHref: string;
        body: string;
        items: string[];
      };
      howTitle: string;
      howPoints: [
        { title: string; body: string },
        { title: string; body: string },
        { title: string; body: string },
      ];
    };
    notes: {
      eyebrow: string;
      heading: string;
      allCta: string;
    };
    door: {
      eyebrow: string;
      line1: string;
      line2Accent: string;
      sub: string;
      email: string;
      copyBtn: string;
      copiedBtn: string;
      writeBtn: string;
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
    verifiedOn: string;
  };
}
