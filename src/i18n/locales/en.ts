import type { Dict } from './types';

/** 所有回执的核对日期 —— 每次改数字必须同步改这里 */
const VERIFIED = '2026-11-15';
const STATS_STREAM =
  'https://cdn.jsdelivr.net/gh/obsidianmd/obsidian-releases@master/community-plugin-stats.json';
const GH_WIKI = 'https://api.github.com/repos/GD4AI/obsidian-llm-wiki';

export const en: Dict = {
  meta: {
    title: 'Greener-Dalii: We turn what you know into leverage',
    description:
      'An AI-native company of one, building AI products end to end — model, agent, interface, deployment — with the receipts.',
    ogTitle: 'Intelligence is no longer scarce. Leverage is the new company.',
    ogDescription:
      'One person, instruments built on the job, and every figure on this site traced to its source.',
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
    eyebrow: 'An AI-native company of one',
    h1a: 'Intelligence is no longer scarce.',
    h1b: 'Leverage is the new company.',
    sub: 'One person, building AI products end to end — research, design, build, ship, verify — and showing the receipts.',
    ctaPrimary: 'Start a project',
    ctaPrimaryHref: 'mailto:hi@greenerai.top',
    ctaSecondary: 'See the work',
    ctaSecondaryHref: '#proof',
    stackCaption: 'Three things a model cannot have.',
    footnote: 'Made by the person who uses them.',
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

  thesis: {
    eyebrow: 'The belief',
    heading: 'What changed, and what did not.',
    items: [
      {
        index: 'I',
        title: 'Intelligence is no longer scarce.',
        body:
          'AI is doing to thinking what steam did to muscle power: supply went up, the price fell, and any advantage that rested on thinking stopped being an advantage.',
      },
      {
        index: 'II',
        title: 'What you know is the moat.',
        body:
          'The decisions you got wrong and paid for. The instincts that took years. Nobody can buy it, scrape it or copy it, and it does not get cheaper as the models get better.',
      },
      {
        index: 'III',
        title: 'What you choose is the edge.',
        body:
          'When anyone can generate anything, the question that decides the work becomes what deserves to exist. Nobody answers that in the abstract — you answer it by hand. We answer it in a design studio: one page, one rejected draft, one millimetre at a time.',
      },
      {
        index: 'IV',
        title: 'What you finish is the proof.',
        body:
          'Anyone can start; almost nobody finishes. Tools do the repetition, people decide. Finishing is the only part a stranger can verify.',
      },
      {
        index: '',
        title: 'Leverage turns all three into a company.',
        body:
          'Know, taste and do all scale with the same thing: a tool that takes the repetition. That is what leverage means here — not a bigger team, just a shorter path from what you know to what you ship.',
        synthesis: true,
      },
    ],
  },

  how: {
    eyebrow: 'How we work',
    heading: 'One person runs the whole loop.',
    sub: 'Most teams hand you a slice. We run research, design, build, ship, and verify — with no handoffs between them.',
    stages: [
      {
        name: 'Research',
        body:
          'What is actually possible? A model that has to fit on a device; an agent that has to act in a live system.',
      },
      {
        name: 'Design',
        body: 'What should exist? A page, a rejected draft, and a reason. Taste is not a tool.',
      },
      {
        name: 'Build',
        body:
          'Make the smallest end-to-end slice that can be tested. If it cannot run, it is not a demo.',
      },
      {
        name: 'Ship',
        body:
          'Put it where the user is: a site, a binary, a plugin. Deployment is part of the design.',
      },
      {
        name: 'Verify',
        body: 'Can a stranger check it? Gates, receipts, and the failures we left in.',
      },
    ],
    methodLabel: 'The method',
    methodSteps: [
      { name: 'Claim', body: 'Write down what will be true when this works.' },
      { name: 'Gate', body: 'Set a number that is allowed to fail before the build starts.' },
      { name: 'Build', body: 'Ship the smallest end-to-end slice that can produce the number.' },
      { name: 'Receipt', body: 'Publish the result, including the failure.' },
    ],
    loopNote: '↺ back to research',
  },

  practice: {
    eyebrow: 'Work',
    heading: 'Selected work.',
    sub:
      'Instances of the loop: a model, an agent, a knowledge tool, a router. The numbers are evidence, not the point.',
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
        tag: 'Research',
        title: 'Paradee-zh',
        subtag: 'On-device TTS · in progress',
        flow: '82M teacher → 7.885M student → 8.46 MB int8',
        body:
          'A bilingual voice model small enough to live inside a product. It reads Chinese, English, and the two mixed in one sentence. The release check passes 6/6; the broader evaluation is 3/5, and the two failures are on the record. Chinese naturalness is 0.22 MOS below the teacher. Not open yet.',
        stats: [
          { value: '8.46', label: 'MB, int8' },
          { value: '33.2×', label: 'real time, one CPU thread' },
          { value: '6/6', label: 'release checks' },
        ],
        cta: 'Read the argument',
        href: '/blog/lever-not-headcount/',
      },
      {
        tag: 'Build',
        title: 'OpenTTD agent',
        subtag: 'LLM agent harness · research',
        flow: 'Facts and tools → a live simulation',
        body:
          'A slow language model playing a continuous simulation. The harness gives it facts, mechanisms, and a protocol; the strategy is the model’s. Experiments are pre-registered, power is reported (8–20%), and about 70% of 500-second runs deliver nothing. No profitable policy yet. MIT.',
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
      {
        tag: 'Knowledge',
        title: 'Karpathy LLM Wiki',
        subtag: 'Obsidian plugin',
        flow: 'Your notes → connected pages → answers with sources attached',
        body:
          'A plugin for Obsidian. Once it is installed, you can question your own notes directly — every answer links back to the note it came from, and the whole thing runs inside your vault.',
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
          'One message, one model — and the default is usually the wrong one. Shift-Router reads each turn before it is sent: routine work stays on the cheap model, and the strong one only sees the turns that need it. If a provider stops answering mid-task, the next attempt goes to another model and the task keeps running.',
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
    ],
    more: {
      label: 'Also open',
      title: 'dsh-plugin-dev-skill',
      body:
        'A skill for coding agents. Load it and the agent knows how to extend DeepSeek Harness — tools, adapters, services, events, packaging — without being told the same rules again. It is how we make the next instrument faster to build.',
      cta: 'Source on GitHub',
      href: 'https://github.com/green-dalii/dsh-plugin-dev-skill',
    },
  },

  organism: {
    eyebrow: 'Who we are',
    heading: 'One person. Two practices. One stack.',
    body: [
      'No layers, no handoffs. One person doing the work of a small department, with instruments picking up the rest.',
      'We are not forecasting how companies will be organised in five years. We are running one version of the answer now.',
      'We are not hiring. The next step is instrumenting, not adding people.',
    ],
    tracks: [
      { name: 'Greener-Dalii', role: 'The AI-native track' },
      { name: 'Greener-Dalii Studio', role: 'The design track' },
    ],
    bridge: 'Same person. Two practices. One way of working.',
  },

  road: {
    eyebrow: "What's next",
    heading: 'What we have to prove next.',
    sub:
      'You send someone a proposal. They click a sentence and see which document it came from, and who changed it since. That is what we are building next — the same thing this page does for its own numbers, applied to the work itself. It does not exist yet. When it does, you will be able to test it in exactly the same way.',
    practices: ['Open by default', "Sourced, or it doesn't ship", 'We use it on our own work first'],
    coda: 'We are early. You can see exactly how early.',
  },

  blog: {
    meta: {
      title: 'Blog · Greener-Dalii',
      description:
        "Essays on leverage, judgment, and the work of running a company of one.",
    },
    eyebrow: 'Blog',
    heading: 'Notes on leverage.',
    intro:
      'Notes on the loop as it runs: research, design, build, ship, verify — and where it does not.',
    aboutLabel: 'About this journal',
    aboutBody:
      'No fixed schedule. A post goes up when there is something to show — a tool that held up, a call we had to reverse, a stretch where nothing worked. When there is nothing, the page stays quiet.',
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
    authorRole: 'The AI-native track',
    authorNote: 'One person. The studio and this track are the same person.',
    next: 'Read next',
    nextNote: 'More notes are on the way. The RSS feed is the quiet way to know.',
    empty: 'Nothing published yet.',
    backHome: 'Back to home',
    issue: 'No. {n}',
  },

  open: {
    eyebrow: 'Work with us',
    heading: 'Bring the whole loop.',
    body:
      'If you are building an AI product and want one person to take it from research to deployment — model, agent, interface, verification — write to us. A small number of projects at a time. Start with a sentence about what done means.',
    secondary: { label: 'See the work first', href: '#proof' },
    email: { label: 'Write to us', href: 'mailto:hi@greenerai.top' },
    note: 'One person. No handoffs.',
  },

  footer: {
    tagline: 'We turn what you know into leverage.',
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
