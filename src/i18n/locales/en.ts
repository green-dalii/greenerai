import type { Dict } from './types';

/** 所有回执的核对日期 —— 每次改数字必须同步改这里 */
const VERIFIED = '2026-11-15';
const STATS_STREAM =
  'https://cdn.jsdelivr.net/gh/obsidianmd/obsidian-releases@master/community-plugin-stats.json';
const GH_WIKI = 'https://api.github.com/repos/GD4AI/obsidian-llm-wiki';

export const en: Dict = {
  meta: {
    title: 'Greener-Dalii — AI product studio',
    description:
      'We design and build AI products: the model, the agent, the interface, the deploy. Small enough to run, honest enough to check.',
    ogTitle: 'The demo is easy now. Shipping is the work.',
    ogDescription:
      'An AI product studio. Four projects, every number traced to its source.',
  },

  notFound: {
    title: '404 — Page not found · Greener-Dalii',
    eyebrow: '404 · not found',
    heading: 'This page does not exist.',
    body: 'The link is broken or the page moved. Everything that does exist is one of these:',
    home: 'Home',
    note: 'IF YOU THINK THIS IS A MISTAKE — hi@greenerai.top',
  },

  brand: {
    homeHref: '/',
  },

  langSwitch: {
    label: 'Language',
  },

  nav: {
    how: 'How',
    work: 'Work',
    organism: 'About',
    blog: 'Blog',
    github: 'GitHub',
    githubHref: 'https://github.com/green-dalii',
    menuLabel: 'Menu',
  },

  hero: {
    eyebrow: 'AI product studio',
    h1a: 'The demo is easy now.',
    h1b: 'Shipping is the work.',
    sub: 'The gap is where projects die. We build the product that comes out the other side — model, agent, interface, deploy — and we show what it took, including what didn’t work.',
    ctaPrimary: 'Tell us what you’re building',
    ctaPrimaryHref: 'mailto:hi@greenerai.top',
    ctaSecondary: 'See the work',
    ctaSecondaryHref: '#proof',
    stackCaption: 'Three things you can’t prompt.',
    footnote: 'We use everything we ship.',
  },

  evidence: {
    translation: {
      beforeLabel: 'A flat note',
      beforePath: 'notes/machine-learning.md',
      beforeNote: 'One file, no structure.',
      afterLabel: 'What you get back',
      afterPath: 'wiki/concepts/supervised-learning.md',
      rows: [
        { k: 'aliases', v: 'supervised learning · SL' },
        { k: 'links', v: '[[unsupervised-learning]] [[training-data]]' },
        { k: 'sources', v: 'quoted where they land' },
        { k: 'index', v: 'wiki/index.md → Concepts' },
      ],
      caption: 'The before-and-after the project README documents.',
    },
    session: {
      label: 'One session',
      lines: [
        { text: 'deepseek-v4.1-flash → fix the failing test', tag: 'routine' },
        { text: 'claude-fable-5 ← \"design the auth flow\"', tag: 'upgraded' },
        { text: 'deepseek-v4.1-flash 429 → glm-5.3-flash', tag: 'failed over' },
      ],
      caption: 'Excerpt from the project README, icons removed.',
    },
    model: {
      label: 'One model',
      rows: [
        { k: 'teacher', v: '82M params' },
        { k: 'student', v: '7.885M params · 8.46 MB int8' },
        { k: 'release', v: '6/6 checks' },
        { k: 'evaluation', v: '3/5 · two failures on record' },
        { k: 'gap', v: '0.22 MOS, zh vs teacher' },
      ],
      caption: 'From the internal model card. Not open yet.',
    },
    harness: {
      label: 'One loop',
      rows: [
        { k: 'model', v: 'a slow language model' },
        { k: 'tools', v: 'facts · mechanisms · protocol' },
        { k: 'game', v: 'a live simulation, no pause' },
        { k: 'rule', v: "the strategy is the model's" },
        { k: 'run', v: 'every run keeps its savegame' },
      ],
      caption: 'From the project README.',
    },
    ledger: {
      claim: 'Three numbers you can check without taking our word for it.',
      items: [
        { value: '71,371', label: 'installs' },
        { value: '2,110', label: 'npm downloads a month' },
        { value: '0', label: 'runtime dependencies' },
      ],
      note: 'each one opens into a receipt',
      href: '#proof',
    },
  },

  stack: {
    rows: [
      { idx: '01', name: 'Know', gloss: "what you've lived through" },
      { idx: '02', name: 'Taste', gloss: 'what you refuse to ship' },
      { idx: '03', name: 'Do', gloss: 'what you actually finish' },
    ],
  },

  how: {
    eyebrow: 'How we work',
    heading: 'Five questions. Any one can kill the project.',
    stages: [
      {
        name: 'What’s actually possible?',
        body:
          'Not what demos well — what runs on the device, fast enough, cheap enough to keep. We find that edge first. Every later decision gets priced against it.',
      },
      {
        name: 'What should exist?',
        body: 'Most of the work is deciding what to leave out. What you get is one page: what’s in, what’s out, and why.',
      },
      {
        name: 'What’s the smallest version that runs?',
        body: 'A working piece you can put in front of a user. Not a deck, not a mock.',
      },
      {
        name: 'Where does it live?',
        body:
          'A plugin in a vault. A voice on a phone. An agent in a game that never pauses. Where it lands is part of the design.',
      },
      {
        name: 'How would a stranger know?',
        body: 'A number, a source, a command they can run. If we can’t show it, we don’t say it.',
      },
    ],
    loopNote: 'Then the first question again. The edge moves.',
    coda:
      'Before we build, we write down the result that would change our mind. Then we publish it — pass or fail.',
  },

  creed: {
    big: 'Make it smaller until it’s true.',
    small: 'Less to run. Less to break. Less to take on faith.',
  },

  practice: {
    eyebrow: 'Work',
    heading: 'Four things we built. Each had one number it could not beat.',
    sub:
      'Each one had a constraint it couldn’t get around. Every number opens the receipt behind it.',
    evidenceLabel: 'Evidence',
    receiptUi: {
      open: 'Show receipt',
      close: 'Hide receipt',
      source: 'Source',
      endpoint: 'Endpoint',
      key: 'Field',
      fetched: 'Verified',
      verify: 'Verify',
    },
    cards: [
      {
        tag: 'On-device',
        title: 'Paradee-zh',
        subtag: 'Bilingual voice model · in progress',
        flow: '82M teacher → 7.9M student → 8.46 MB',
        body:
          'A voice for a product that had no room for one. We compressed an 82M-parameter teacher down to 7.9M parameters — 8.46 MB — and it reads Chinese, English, and the two mixed in a sentence. Release checks pass 6/6. The wider evaluation is 3/5, and both failures are on the record. Not open yet.',
        stats: [
          { value: '8.46', label: 'MB, int8' },
          { value: '33.2×', label: 'real time, one CPU thread' },
          { value: '6/6', label: 'release checks' },
        ],
        cta: 'Read the note',
        href: '/blog/a-voice-in-8mb/',
      },
      {
        tag: 'Knowledge',
        title: 'Karpathy LLM Wiki',
        subtag: 'Obsidian plugin',
        flow: 'Notes → connected pages → answers with sources',
        body:
          'A plugin that turns a vault of notes into answers you can trace. 71,371 people have installed it. Every answer points back to the note it came from, and nothing leaves the vault.',
        stats: [
          {
            value: '71,371',
            label: 'downloads',
            countTo: 71371,
            receipt: {
              source: 'Obsidian community plugin stats',
              endpoint: STATS_STREAM,
              key: 'karpathywiki.downloads',
              fetched: VERIFIED,
              verify: `curl -s ${STATS_STREAM} | jq -r .karpathywiki.downloads`,
            },
          },
          {
            value: '794',
            label: 'stars',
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
            label: 'languages supported',
            countTo: 11,
            receipt: {
              source: 'Repository i18n directory',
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
              source: 'GitHub license detection',
              endpoint: 'https://github.com/GD4AI/obsidian-llm-wiki',
              key: 'license.spdx_id',
              fetched: VERIFIED,
              verify: `curl -s ${GH_WIKI} | jq -r .license.spdx_id`,
            },
          },
        ],
        cta: 'Source on GitHub',
        href: 'https://github.com/GD4AI/obsidian-llm-wiki',
      },
      {
        tag: 'Routing',
        title: 'Shift-Router',
        subtag: 'Runs on Pi and DeepSeek Harness',
        flow: 'Cheap model by default → strong model when it counts',
        body:
          'One message, one model — and the default is usually wrong. Shift-Router reads each turn before it’s sent: routine work stays on the cheap model, the strong model only sees what needs it. If a provider stops answering mid-task, the next attempt goes elsewhere and the work continues.',
        stats: [
          {
            value: '2,110',
            label: 'npm downloads / month',
            countTo: 2110,
            receipt: {
              source: 'npm downloads API — both implementations',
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
            text: 'zero runtime dependencies',
            receipt: {
              source: 'npm registry manifest',
              endpoint: 'https://www.npmjs.com/package/pi-shift-router',
              key: 'dependencies',
              fetched: VERIFIED,
              verify: 'npm view pi-shift-router dependencies',
            },
          },
          {
            text: '669 kB unpacked',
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
              source: 'npm registry manifest',
              endpoint: 'https://www.npmjs.com/package/pi-shift-router',
              key: 'license',
              fetched: VERIFIED,
              verify: 'npm view pi-shift-router license',
            },
          },
        ],
        cta: 'Project site',
        href: 'https://shiftrouter.greenerai.top',
      },
      {
        tag: 'Agent',
        title: 'OpenTTD agent',
        subtag: 'LLM agent harness · research',
        flow: 'Facts and tools → a live simulation',
        body:
          'A slow model in a game that never pauses. The harness hands it facts and tools; the strategy is the model’s own. About 70% of 500-second runs deliver nothing, and that number sits next to the rest. No profitable policy yet. MIT.',
        stats: [
          { value: '8–20%', label: 'statistical power, earlier A/B' },
          { value: '70%', label: '500s runs with no delivery' },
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
        cta: 'Source on GitHub',
        href: 'https://github.com/green-dalii/openttd-agent',
      },
    ],
    more: {
      label: 'Also open',
      title: 'dsh-plugin-dev-skill',
      body:
        'A skill that teaches coding agents to extend DeepSeek Harness. We built it because we needed to do the same job twice.',
      cta: 'Source on GitHub',
      href: 'https://github.com/green-dalii/dsh-plugin-dev-skill',
    },
  },

  organism: {
    eyebrow: 'Who you’re working with',
    heading: 'A studio, not an agency.',
    body: [
      'The person who scopes your project builds it, and answers when it breaks.',
      'Two practices. This one builds AI products. The other is a design studio — where we do what a model can’t: decide what to leave out.',
    ],
    tracks: [
      { name: 'Greener-Dalii', role: 'AI products' },
      { name: 'Greener-Dalii Studio', role: 'Design' },
    ],
    bridge: 'Two practices. One standard.',
  },

  blog: {
    meta: {
      title: 'Blog · Greener-Dalii',
      description:
        'What we learned building the last thing — including the parts that didn’t work.',
    },
    eyebrow: 'Blog',
    heading: 'Notes from the work.',
    intro:
      'What we learned building the last thing — including the parts that didn’t work.',
    aboutLabel: 'About this journal',
    aboutBody:
      'No schedule. A post goes up when there’s something to show: a tool that held, a call we reversed, a stretch where nothing worked.',
    startHere: 'Start with the front page',
    rss: 'RSS feed',
    rssTitle: 'Greener-Dalii · Blog',
    entry: 'entry',
    entries: 'entries',
    bilingual: 'English + 中文',
    readTime: '{n} min read',
    published: 'Published',
    onThisPage: 'On this page',
    anchorLabel: 'Link to this section',
    backToWriting: 'All writing',
    alsoIn: 'Also in',
    otherLanguage: '中文',
    share: 'Share',
    copyLink: 'Copy link',
    copied: 'Copied',
    shareOnX: 'X',
    shareOnLinkedIn: 'LinkedIn',
    shareByEmail: 'Email',
    filedUnder: 'Filed under',
    authorRole: 'AI products',
    authorNote: 'The studio and this journal are the same hands.',
    next: 'Read next',
    nextNote: 'More notes are on the way. The RSS feed is the quiet way to know.',
    empty: 'Nothing published yet.',
    backHome: 'Back to home',
    issue: 'No. {n}',
  },

  open: {
    eyebrow: 'Work with us',
    heading: 'Tell us what you’re building.',
    body:
      'A sentence about the product, the constraint you’re stuck on, and what done looks like. We’ll tell you whether we can help, and how we’d start.',
    secondary: { label: 'See the work first', href: '#proof' },
    email: { label: 'Write to us', href: 'mailto:hi@greenerai.top' },
    note: 'A few projects at a time.',
  },

  footer: {
    tagline: 'We design and build AI products.',
    connectLabel: 'Connect',
    langsLabel: 'Language',
    writing: 'Blog',
    github: 'GitHub',
    studio: 'Design Studio',
    email: 'hi@greenerai.top',
    investors: 'For investors',
    projects: {
      label: 'Projects',
      items: [
        { name: 'Karpathy LLM Wiki', href: 'https://llmwiki.greenerai.top' },
        { name: 'Shift-Router', href: 'https://shiftrouter.greenerai.top' },
        { name: 'OpenTTD Agent', href: 'https://github.com/green-dalii/openttd-agent' },
        { name: 'DSH Plugin Dev Skill', href: 'https://github.com/green-dalii/dsh-plugin-dev-skill' },
        { name: 'Diflowy', href: 'https://diflowy.greenerai.top' },
        { name: 'd2l-note', href: 'https://github.com/green-dalii/d2l-note' },
      ],
    },
    rights: '© 2026 Greener-Dalii',
    verifiedOn: `Figures checked ${VERIFIED}`,
  },
};
