import type { Dict } from './types';

/** 所有回执的核对日期 —— 每次改数字必须同步改这里 */
const VERIFIED = '2026-11-15';

export const en: Dict = {
  meta: {
    title: 'Greener-Dalii — AI-native team',
    description: 'An AI-native team. We rebuild how businesses run, around what AI can do.',
    ogTitle: 'AI-native. Not AI-retrofitted.',
    ogDescription:
      'Most companies add AI to the way they already work. The tools change. The work doesn’t.',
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
    native: 'AI-native',
    work: 'Work',
    team: 'About',
    blog: 'Blog',
    github: 'GitHub',
    githubHref: 'https://github.com/green-dalii',
    menuLabel: 'Menu',
  },

  hero: {
    eyebrow: 'AI-native team',
    h1a: 'AI-native.',
    h1b: 'Not AI-retrofitted.',
    sub: 'Most companies add AI to the way they already work. The tools change. The work doesn’t. We start from what AI can do now, rebuild the workflow around it, and change who decides and who checks along with it.',
    ctaPrimary: 'Bring us the workflow',
    ctaPrimaryHref: 'mailto:hi@greenerai.top',
    ctaSecondary: 'See the first case',
    ctaSecondaryHref: '#first-case',
    panel: {
      oldLabel: 'AI-RETROFITTED',
      newLabel: 'AI-NATIVE',
      rows: [
        { old: 'AI added to a step', new: 'Work designed around AI' },
        { old: 'Handoffs stay', new: 'No relay' },
        { old: 'Faster old company', new: 'A different company' },
      ],
      caption: 'The difference is not the model. It is the work.',
    },
  },

  retrofit: {
    eyebrow: 'The retrofit',
    heading: 'A new tool on an old workflow is still an old workflow.',
    body: [
      'Most AI projects start with a tool. A model in support. A copilot in the editor. A chatbot on the site. The tool works. The company doesn’t change.',
      'The handoffs stay. The approvals stay. Every handoff re-types the same facts. The demo looks new; the operating model is the one you had before.',
    ],
    oldLabel: 'The old way',
    oldSteps: ['brief', 'research', 'design', 'build', 'ship', 'check'],
    newLabel: 'AI-native',
    newSteps: ['problem', 'context', 'model', 'product', 'check'],
    handoffLabel: 'handoff',
    oldNote: '5 handoffs',
    nativeNote: '0 handoffs',
    closing: 'That is AI-retrofitted. It makes an old company faster at being old.',
  },

  native: {
    eyebrow: 'AI-native',
    heading: 'AI-native is how the work is organized. The tools follow.',
    rows: [
      {
        label: 'Work',
        body: 'The workflow is designed around what the model can do — not around the steps that existed before it.',
      },
      {
        label: 'Tools',
        body: 'We build the tools because the work is specific: your data, your approvals, your exceptions. Off-the-shelf software encodes someone else’s workflow.',
      },
      {
        label: 'People',
        body: 'The people who decide are the people who do. There is no relay between the decision and the work.',
      },
    ],
    closing: 'The model is replaceable. The work is not.',
  },

  change: {
    eyebrow: 'What changes',
    heading: 'We rebuild how the work moves.',
    body: [
      'We look at how work moves through your company: where it waits, where ownership changes, where the context drops. Then we rebuild that flow around what AI can do now — the model, the agent, the interface, the deployment.',
      'The output changes. The cost structure changes. Who decides, who executes, who checks — sometimes that changes too.',
    ],
    closing: 'Most AI projects stop at the demo. The flow is the part they skip.',
  },

  firstCase: {
    eyebrow: 'The first case',
    heading: 'We are our own first case.',
    body: [
      'We have no client case studies. We have a company that runs this way, four public artifacts it produced, and the failures we didn’t delete.',
      'They are artifacts of running this way, not our business.',
    ],
    rows: [
      {
        name: 'Karpathy LLM Wiki',
        value: '71,371',
        valueLabel: 'downloads',
        body: 'A knowledge tool that answers from your notes, with sources.',
        href: 'https://github.com/GD4AI/obsidian-llm-wiki',
        source: 'Source',
        receipt: {
          source: 'Obsidian community plugin stats',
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
        body: 'A bilingual voice model small enough to live inside a product.',
        href: '/blog/a-voice-in-8mb/',
        source: 'Read the note',
        receipt: {
          source: 'Project note',
          endpoint: 'https://greenerai.top/blog/a-voice-in-8mb/',
          key: '8.46 MB int8',
          fetched: '2026-11-15',
          verify: 'Read the note',
        },
        countTo: 8.46,
      },
      {
        name: 'Shift-Router',
        value: '2,110',
        valueLabel: 'downloads/month',
        body: 'A router with zero runtime dependencies, in production.',
        href: 'https://shiftrouter.greenerai.top',
        source: 'Project site',
        receipt: {
          source: 'npm downloads API',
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
        valueLabel: 'runs deliver nothing',
        body: 'An agent that publishes its failures.',
        href: 'https://github.com/green-dalii/openttd-agent',
        source: 'Source',
        receipt: {
          source: 'GitHub README',
          endpoint: 'https://github.com/green-dalii/openttd-agent',
          key: '70% no delivery',
          fetched: '2026-11-15',
          verify: 'Read the README',
        },
        countTo: 70,
        suffix: '%',
      },
    ],
    closing: 'The failures are part of the case.',
  },

  team: {
    eyebrow: 'The team',
    heading: 'An AI-native team, not an agency.',
    body: [
      'There is no account layer. The person who scopes your project builds it, and answers when it breaks.',
      'The people who build your product also run the design studio. Both jobs are the same: deciding what good looks like, then making it.',
      'We take a few projects at a time.',
    ],
    bridge: 'Two practices. One standard.',
    tracks: [
      { name: 'Greener-Dalii', role: 'AI products' },
      { name: 'Greener-Dalii Studio', role: 'Design' },
    ],
  },

  receiptUi: {
    label: 'RECEIPT',
    source: 'SOURCE',
    endpoint: 'ENDPOINT',
    field: 'FIELD',
    verified: 'VERIFIED',
    verify: 'VERIFY',
  },

  contact: {
    eyebrow: 'Work with us',
    heading: 'You don’t need an AI project.',
    body:
      'If your company still runs the way it did before AI — or AI is bolted on and the work hasn’t changed — bring us the workflow that’s stuck. Tell us where it waits. We’ll tell you whether it can be rebuilt, and what it would take.',
    email: { label: 'Write to us', href: 'mailto:hi@greenerai.top' },
    note: 'A few projects at a time.',
  },

  blog: {
    meta: {
      title: 'Blog · Greener-Dalii',
      description:
        'What we learned building an AI-native team — including the parts that didn’t work.',
    },
    eyebrow: 'Blog',
    heading: 'Notes from an AI-native team.',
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
    authorRole: 'AI-native team',
    authorNote: 'The team and this journal are the same hands.',
    next: 'Read next',
    nextNote: 'More notes are on the way. The RSS feed is the quiet way to know.',
    empty: 'Nothing published yet.',
    backHome: 'Back to home',
    issue: 'No. {n}',
  },

  footer: {
    tagline: 'An AI-native team. We rebuild how businesses run.',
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
