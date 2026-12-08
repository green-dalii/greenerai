import type { Dict } from './types';

const VERIFIED = '2026-12-07';

export const en: Dict = {
  meta: {
    title: 'Greener-Dalii — AI Engineering × Design Studio',
    description:
      'From model weights to the final pixel. Greener-Dalii is an AI-native engineering and design team building systems, models, and workflows that hold up in production.',
    ogTitle: 'From model weights to the final pixel.',
    ogDescription:
      'AI-native engineering and studio craft under one roof. Open-source models, routers, knowledge engines, and rebuilt workflows.',
  },

  notFound: {
    title: '404 — Page not found · Greener-Dalii',
    eyebrow: '404 · off the grid',
    heading: 'This page does not exist.',
    body: 'The link moved or never existed. Everything we publish starts from one of these:',
    home: 'Back to home',
    note: 'NEED A HUMAN? — hi@greenerai.top',
  },

  brand: { homeHref: '/' },
  langSwitch: { label: 'Language' },

  nav: {
    shift: 'Shift',
    lab: 'Lab',
    craft: 'Craft',
    blog: 'Blog',
    github: 'GitHub',
    githubHref: 'https://github.com/green-dalii',
    menuLabel: 'Menu',
  },

  home: {
    hero: {
      eyebrow: 'GREENER-DALII · AI ENGINEERING × DESIGN STUDIO',
      line1: 'From model weights',
      line2Prefix: 'to the',
      line2Accent: 'final pixel.',
      sub: 'We don’t bolt chatbots onto legacy workflows. We design and engineer AI-native systems from the ground up — combining model-level rigor with studio-grade interface craft.',
      ctaPrimary: 'Play with our live lab',
      ctaSecondary: 'Start a conversation',
      telemetryLabel: 'OPEN ARTIFACTS · VERIFIED 2026-12-07',
      stats: [
        { value: '76,894', label: 'Obsidian Wiki downloads' },
        { value: '8.46 MB', label: 'Bilingual CPU TTS model' },
        { value: '0 deps', label: 'Turn-level agent router' },
      ],
      scrollHint: 'Scroll to inspect',
    },

    shift: {
      eyebrow: '01 / THE SHIFT',
      heading: 'Adding AI to an old workflow only speeds up the friction.',
      sub: 'Toggle between bolting a model onto an existing relay and rebuilding the loop around what AI actually does well.',
      modeRetro: 'AI-Retrofitted',
      modeNative: 'AI-Native',
      retroCaption:
        'A copilot sits inside one step while context still leaks across five manual handoffs.',
      nativeCaption:
        'Handoffs collapse into a shared system: intent, model execution, interface, and live verification move as one.',
      retroNodes: ['Brief', 'Research', 'Design', 'Build', 'Review', 'Ship'],
      retroGate: 'Handoff',
      retroSticker: '+ AI copilot',
      nativeNodes: ['Intent', 'Context & Model', 'Interface', 'Live Verify'],
      nativeLoopLabel: 'Continuous feedback loop · 0 manual relays',
      metrics: {
        handoffsLabel: 'MANUAL HANDOFFS',
        contextLabel: 'CONTEXT INTEGRITY',
        cadenceLabel: 'ITERATION LOOP',
        retro: {
          handoffs: '5 relays',
          context: 'Compressed & lossy',
          cadence: 'Weeks per cycle',
        },
        native: {
          handoffs: '0 relays',
          context: 'Live in system',
          cadence: 'Hours to verified',
        },
      },
      pillars: [
        {
          index: '01',
          title: 'Workflow first, never tools first',
          body: 'We map where decisions stall and context drops, then architect the flow around current model capabilities rather than legacy org charts.',
        },
        {
          index: '02',
          title: 'Custom instruments over generic glue',
          body: 'When off-the-shelf software encodes someone else’s assumptions, we build focused models, routers, and harnesses tailored to your constraints.',
        },
        {
          index: '03',
          title: 'Zero distance between thinking and shipping',
          body: 'No account managers translating requirements. The engineers tuning inference and the designers shaping every interaction are the same team.',
        },
      ],
    },

    lab: {
      eyebrow: '02 / OPEN WORKBENCH',
      heading: 'Don’t take our word for it. Try what we’ve built.',
      sub: 'Four open-source systems built in-house. Real numbers, playable mechanics, verifiable sources, and the exact technical limits we accept.',
      verifyToggle: 'Verify source',
      verifyClose: 'Hide receipt',
      copyCmd: 'Copy command',
      copiedCmd: 'Copied',
      sourceLabel: 'SOURCE',
      verifiedLabel: 'VERIFIED',
      boundaryLabel: 'HONEST BOUNDARY',

      paradee: {
        tag: 'ON-DEVICE SPEECH · APACHE-2.0',
        name: 'Paradee-zh',
        summary:
          'A bilingual Mandarin & English neural TTS distilled from an 82M-parameter teacher into a single 8.46 MB int8 ONNX file (7.885M params). Runs 35–37× real time on one CPU thread — directly inside a browser, with deterministic byte-identical output.',
        boundary:
          'Mandarin naturalness sits 0.38 MOS below the 82M teacher on UTMOS22, with no human listening panel run yet. Published directly on the model card.',
        demoCta: 'Open live browser demo',
        githubCta: 'GitHub',
        hfCta: 'Hugging Face',
        synthBtn: 'Run 35× CPU trace',
        synthRunning: 'Synthesizing…',
        computeLabel: 'CPU SYNTHESIS',
        audioLabel: 'AUDIO OUTPUT',
        ratioLabel: 'REAL-TIME FACTOR',
        sizeLabel: 'MODEL FOOTPRINT',
        samples: [
          {
            id: 'mix',
            label: 'Code-Switch',
            text: '这个 PR 我下午再 review 一下',
            tokens: [
              { text: '这个', lang: 'zh' },
              { text: 'PR', lang: 'en' },
              { text: '我下午再', lang: 'zh' },
              { text: 'review', lang: 'en' },
              { text: '一下', lang: 'zh' },
            ],
            metric: 'Code-switch CER 3.79% vs teacher 5.75%',
            computeMs: 138,
            audioSec: 5.0,
          },
          {
            id: 'en',
            label: 'English',
            text: 'A voice small enough to live inside the product.',
            tokens: [
              { text: 'A voice', lang: 'en' },
              { text: 'small enough', lang: 'en' },
              { text: 'to live', lang: 'en' },
              { text: 'inside the product.', lang: 'en' },
            ],
            metric: 'English WER 3.31% vs teacher 3.45%',
            computeMs: 142,
            audioSec: 5.1,
          },
          {
            id: 'zh',
            label: 'Mandarin',
            text: '单核 CPU 三十五倍实时合成。',
            tokens: [
              { text: '单核', lang: 'zh' },
              { text: 'CPU', lang: 'en' },
              { text: '三十五倍', lang: 'zh' },
              { text: '实时合成。', lang: 'zh' },
            ],
            metric: 'Mandarin CER 8.49% vs teacher 8.84%',
            computeMs: 132,
            audioSec: 4.8,
          },
        ],
        receipt: {
          source: 'green-dalii/paradee-zh · release/README.md + Hugging Face',
          endpoint: 'https://github.com/green-dalii/paradee-zh',
          verified: VERIFIED,
          verifyCmd:
            'curl -s https://raw.githubusercontent.com/green-dalii/paradee-zh/main/README.md | head -n 40',
        },
      },

      router: {
        tag: 'MODEL ROUTING · MIT · 0 RUNTIME DEPS',
        name: 'Shift-Router',
        summary:
          'Task-level probabilistic router for coding agents (Pi & DeepSeek Harness). A lightweight judge estimates the probability that a fast model is enough per turn — escalating instantly when a task gets subtle, and failing over mid-turn on rate limits.',
        boundary:
          'Prints routing confidence, not whether the downstream model’s final answer held up.',
        siteCta: 'Project site',
        npmCta: 'npm registry',
        promptLabel: 'TEST A CODING TURN',
        probLabel: 'P(FAST MODEL SUFFICIENT)',
        routeLabel: 'ACTIVE SIGNAL PATH',
        fastTier: 'Fast / Low-Cost',
        strongTier: 'Frontier / Strong',
        failoverTier: 'Same-Turn Failover',
        scenarios: [
          {
            id: 'typo',
            chip: 'Docs edit',
            prompt: 'Fix broken markdown links and rename `cfg` to `config` in README.md',
            prob: 0.94,
            route: 'fast',
            detail: 'High confidence routine edit → stays on fast tier',
            latency: '14ms triage',
          },
          {
            id: 'deadlock',
            chip: 'Concurrency bug',
            prompt: 'Trace intermittent deadlock across worker pool shutdown and retry queue',
            prob: 0.11,
            route: 'strong',
            detail: 'Below threshold → escalated immediately to frontier model',
            latency: '16ms triage',
          },
          {
            id: 'ratelimit',
            chip: 'HTTP 429 burst',
            prompt: 'Primary endpoint returned 429 mid-stream during multi-file refactor',
            prob: 0.24,
            route: 'failover',
            detail: 'Rate limit caught → seamless same-turn provider failover',
            latency: '0 dropped turns',
          },
        ],
        stats: [
          { value: '2,156', label: '30-day npm downloads' },
          { value: '0', label: 'Runtime dependencies' },
          { value: '710 KB', label: 'Unpacked package' },
        ],
        receipt: {
          source: 'npm downloads API (pi 893 + dsh 1,263, 2026-11-07 → 12-06)',
          endpoint: 'https://api.npmjs.org/downloads/point/last-month/pi-shift-router',
          verified: VERIFIED,
          verifyCmd:
            'curl -s https://api.npmjs.org/downloads/point/last-month/pi-shift-router && echo "" && curl -s https://api.npmjs.org/downloads/point/last-month/dsh-shift-router',
        },
      },

      wiki: {
        tag: 'LOCAL KNOWLEDGE · APACHE-2.0',
        name: 'Karpathy LLM Wiki',
        summary:
          'Turns your Obsidian Markdown vault into a living, queryable knowledge base. Every synthesized sentence traces directly back to the exact line in your own notes.',
        boundary:
          'Built to cite, never to pretend authority — it points to your line, not whether your original note was right.',
        siteCta: 'Project site',
        githubCta: 'GitHub',
        answerLabel: 'SYNTHESIZED ANSWER',
        vaultLabel: 'LOCAL VAULT · architecture.md',
        hint: 'Hover or click a claim to trace its source line',
        claims: [
          {
            id: 'c1',
            text: 'Voice weights stay under 9 MB by quantizing a distilled 7.885M student to int8.',
            ref: 'L14',
            line: '14',
          },
          {
            id: 'c2',
            text: 'Both English and Mandarin share one 178-slot vocabulary for seamless switching.',
            ref: 'L29',
            line: '29',
          },
          {
            id: 'c3',
            text: 'All release checks stay reproducible from a single ONNX artifact hash.',
            ref: 'L42',
            line: '42',
          },
        ],
        vaultLines: [
          { num: '13', text: '## Distillation & Footprint' },
          {
            num: '14',
            text: '- Student: 7.885M params → int8 ONNX = 8.46 MB.',
            claimId: 'c1',
          },
          { num: '28', text: '## Bilingual Vocabulary' },
          {
            num: '29',
            text: '- Unified 178-slot vocab handles ZH/EN mid-sentence.',
            claimId: 'c2',
          },
          { num: '41', text: '## Verification' },
          {
            num: '42',
            text: '- Deterministic inference: same input → identical bytes.',
            claimId: 'c3',
          },
        ],
        stats: [
          { value: '76,894', label: 'Obsidian downloads' },
          { value: '837 ★', label: 'GitHub stars · 100 forks' },
        ],
        receipt: {
          source: 'obsidianmd/obsidian-releases community-plugin-stats.json + GitHub API',
          endpoint: 'https://github.com/GD4AI/obsidian-llm-wiki',
          verified: VERIFIED,
          verifyCmd:
            'curl -s https://raw.githubusercontent.com/obsidianmd/obsidian-releases/master/community-plugin-stats.json | python3 -c "import sys,json; print(json.load(sys.stdin)[\'karpathywiki\'][\'downloads\'])"',
        },
      },

      openttd: {
        tag: 'AGENT HARNESS & EVALUATION · MIT',
        name: 'OpenTTD Agent',
        summary:
          'A live simulation harness where an LLM agent runs a transport company using raw facts and typed tools — zero scripted strategy. Every run writes its own inspectable savegame.',
        boundary:
          'Profitable freight routes are verified; whether cross-run memory improves performance remains honestly marked “not determinable” because noise outstrips a small sample.',
        githubCta: 'Inspect repository',
        tabProfit: 'Verified profit runs',
        tabBoundary: 'Honest evaluation math',
        profitCaption:
          'Operating profit per game day across verified autonomous freight runs (zero scripted strategy):',
        runs: [
          { label: 'Issue #113 · 151d', profit: '+14.13 / day', delivered: '+2,134 total', pct: 38 },
          { label: 'Gate Run A', profit: '+20.66 / day', delivered: '2,188 units', pct: 56 },
          { label: 'Gate Run B', profit: '+36.90 / day', delivered: '2,459 units', pct: 99 },
          { label: 'Gate Run C', profit: '+36.91 / day', delivered: '2,496 units', pct: 100 },
        ],
        boundaryTitle: 'Why we publish “not determinable” instead of cherry-picking.',
        boundaryBody:
          'On the open question of cross-run memory (paired A/B, same map seed), 4 pairs ran and 2 arrived valid (+8.11 and +8.59/day). With paired CV ≈ 1.12, reliably detecting a +20% lift takes ~500 pairs (~1.25B tokens) — whereas naive 5v5 tests carry only 8–20% power. Knowing when an eval cannot answer saves teams months of self-deception.',
        boundaryStats: [
          { value: '4 → 2', label: 'Pairs run / valid' },
          { value: '1.12', label: 'Observed paired CV' },
          { value: '~500', label: 'Pairs needed for +20%' },
          { value: '8–20%', label: 'Power of naive 5v5' },
        ],
        receipt: {
          source: 'green-dalii/openttd-agent · ROADMAP.md & SPEC.md §10.126',
          endpoint: 'https://github.com/green-dalii/openttd-agent',
          verified: VERIFIED,
          verifyCmd: 'curl -s https://api.github.com/repos/green-dalii/openttd-agent | head -n 20',
        },
      },
    },

    craft: {
      eyebrow: '03 / TWO WINGS, ONE HAND',
      heading: 'Deep AI engineering and sharp design taste shouldn’t live in separate buildings.',
      sub: 'Most AI shops ship clunky demos. Most design studios can’t touch model weights or inference harnesses. We run both practices under one roof.',
      wingAi: {
        label: 'PRACTICE 01',
        title: 'AI Systems Engineering',
        domain: 'greenerai.top',
        body: 'From model distillation and probabilistic routing to agent harnesses and rigorous evaluation — built to survive real traffic and real constraints.',
        items: [
          'Workflow architecture & AI-native system rebuilds',
          'On-device / edge model compression & inference pipelines',
          'Agent orchestration, routing, and honest eval suites',
        ],
      },
      wingDesign: {
        label: 'PRACTICE 02',
        title: 'Design Studio',
        domain: 'greenerdalii.top',
        domainHref: 'https://greenerdalii.top',
        body: 'Editorial typography, tactile interaction physics, and coherent visual systems — so complex technology feels immediate, clear, and unmistakable.',
        items: [
          'Product interfaces & kinetic interaction systems',
          'Brand direction, typography, and bilingual web craft',
          'Interactive prototypes that prove the experience early',
        ],
      },
      howTitle: 'How we work with teams',
      howPoints: [
        {
          title: 'You don’t need an “AI project” on paper',
          body: 'Bring us a core product or operational bottleneck that feels heavier than it should. We’ll tell you straight whether an AI-native rebuild makes sense.',
        },
        {
          title: 'Direct access to the hands doing the work',
          body: 'No sales decks, no account-manager relay. The people scoping the architecture are the exact people shipping the code and refining the interface.',
        },
        {
          title: 'Deliberately selective',
          body: 'We take a few engagements at a time and have no interest in agency volume. We prefer hard problems with high standards.',
        },
      ],
    },

    notes: {
      eyebrow: '04 / FIELD NOTES',
      heading: 'Writing from the workbench.',
      allCta: 'All essays',
    },

    door: {
      eyebrow: '05 / START A CONVERSATION',
      line1: 'Bring us a workflow',
      line2Accent: 'worth rebuilding.',
      sub: 'Tell us what you’re building, what’s stuck, and what good looks like. You’ll hear directly from the builders.',
      email: 'hi@greenerai.top',
      copyBtn: 'Copy email',
      copiedBtn: 'Copied to clipboard',
      writeBtn: 'Open mail app',
      footnote: 'We take a small number of engagements at a time · No account layers.',
    },
  },

  blog: {
    meta: {
      title: 'Blog · Greener-Dalii',
      description:
        'Field notes from Greener-Dalii — model compression, AI-native workflows, and the failures worth keeping.',
    },
    eyebrow: 'Field Notes',
    heading: 'Notes from the workbench.',
    intro: 'What we learned building our systems — including the experiments that didn’t hold.',
    aboutLabel: 'About this journal',
    aboutBody:
      'Published without a content calendar. A piece goes up when there is real engineering or design work worth inspecting.',
    startHere: 'Back to overview',
    rss: 'RSS feed',
    rssTitle: 'Greener-Dalii · Field Notes',
    entry: 'entry',
    entries: 'entries',
    bilingual: 'English + 中文',
    readTime: '{n} min read',
    published: 'Published',
    onThisPage: 'On this page',
    anchorLabel: 'Link to this section',
    backToWriting: 'All notes',
    alsoIn: 'Also in',
    otherLanguage: '中文',
    share: 'Share',
    copyLink: 'Copy link',
    copied: 'Copied',
    shareOnX: 'X',
    shareOnLinkedIn: 'LinkedIn',
    shareByEmail: 'Email',
    filedUnder: 'Filed under',
    authorRole: 'AI Engineering × Design Studio',
    authorNote: 'Written directly by the team building the systems.',
    next: 'Read next',
    nextNote: 'More field notes on the way. RSS is the quiet way to follow.',
    empty: 'Nothing published yet.',
    backHome: 'Back to home',
    issue: 'No. {n}',
  },

  investors: {
    title: 'For investors · Greener-Dalii',
    description:
      'Greener-Dalii operates as an AI-native engineering and design team, proving the model on our own open systems first.',
    eyebrow: 'For investors',
    heading: 'The operating model is the bet.',
    lead: 'Greener-Dalii combines AI systems engineering and studio-grade design in one tightly coupled team — testing what happens when handoffs disappear and both disciplines share the same hands.',
    p1: 'We run this model on our own artifacts first: a local knowledge plugin with 76,894 Obsidian downloads, an 8.46 MB bilingual on-device TTS model with open weights (Apache-2.0), a zero-dependency coding-agent router with 2,156 monthly npm downloads, and an OpenTTD agent running verified profitable freight lines while openly publishing its statistical evaluation boundaries.',
    p2: 'We do not claim client transformations we haven’t done yet. The next milestone is rebuilding core client workflows end to end — changing output quality, speed, and unit economics by removing the relay layers legacy organizations pay for.',
    statusLabel: 'Capital status',
    statusBody: 'We are not raising. If this thesis overlaps with yours, write directly to',
  },

  footer: {
    tagline: 'From model weights to the final pixel. AI engineering × Design studio.',
    exploreLabel: 'Explore',
    projectsLabel: 'Open Source',
    langsLabel: 'Language',
    writing: 'Field Notes',
    github: 'GitHub',
    studio: 'Design Studio',
    email: 'hi@greenerai.top',
    investors: 'For investors',
    projects: [
      { name: 'Paradee-zh', href: 'https://green-dalii.github.io/paradee-zh/' },
      { name: 'Shift-Router', href: 'https://shiftrouter.greenerai.top' },
      { name: 'Karpathy LLM Wiki', href: 'https://llmwiki.greenerai.top' },
      { name: 'OpenTTD Agent', href: 'https://github.com/green-dalii/openttd-agent' },
    ],
    rights: '© 2026 Greener-Dalii',
    verifiedOn: `Figures verified ${VERIFIED}`,
  },
};
