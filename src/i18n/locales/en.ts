import type { Dict } from './types';

export const en: Dict = {
  meta: {
    title: 'Greener-Dalii — Smart is everywhere. Grace isn’t.',
    description:
      'Greener-Dalii is an AI & design house. We build AI software so light, calm, and sure of itself that you forget the AI is even there.',
    ogTitle: 'Smart is everywhere. Grace isn’t.',
    ogDescription:
      'AI software so light, calm, and sure of itself that you forget the AI is even there.',
  },

  notFound: {
    title: '404 · Greener-Dalii',
    eyebrow: '404',
    heading: 'An empty room.',
    body: 'Whatever you were looking for either moved or never lived here. Let’s walk back to the entrance:',
    home: 'Return to the beginning',
    note: 'Or write directly — hi@greenerai.top',
  },

  brand: { homeHref: '/' },
  langSwitch: { label: 'Language' },

  nav: {
    work: 'Work',
    studio: 'Studio',
    essays: 'Essays',
    contact: 'Contact',
    menuLabel: 'Menu',
  },

  site: {
    opening: {
      eyebrow: 'GREENER-DALII · AI & DESIGN HOUSE',
      line1: 'Smart is everywhere.',
      line2Prefix: 'Grace',
      line2Accent: 'isn’t.',
      sub: 'We build AI software so light, calm, and sure of itself that you forget the AI is even there.',
      cue: 'Scroll',
      beats: [
        {
          kicker: 'THE NOISE',
          headline: 'Billions of parameters,',
          accent: 'zero sense of timing.',
          body: 'Today’s AI makes you wait on a server just to speak, burns forty seconds overthinking a typo, rewrites your own notes without leaving a trail, and calls a coin flip a breakthrough.',
        },
        {
          kicker: 'OUR ANSWER',
          headline: 'Polish can be painted on.',
          accent: 'Grace starts underneath.',
          body: 'Four quiet refusals — built in the open, down to the bare metal.',
          pillars: ['01 · Weightlessness', '02 · Restraint', '03 · Provenance', '04 · Spine'],
        },
      ],
    },

    paradee: {
      index: '01 · WEIGHTLESSNESS',
      kicker: 'PARADEE-ZH',
      headline: 'A voice shouldn’t wait',
      accent: 'on a data center.',
      story:
        'Cloud speech sounds effortless in a conference room — right up until a train enters a tunnel, a private note crosses someone else’s wire, or half a second of latency kills the beat of a conversation. We distilled an 82-million-parameter bilingual teacher down to one 8.46 MB file. No GPU, no meter, no round-trip. One CPU thread computes five seconds of natural Mandarin and English in 138 milliseconds — finished before your finger leaves the key.',
      scaleFrom: {
        num: '82.0M',
        unit: 'THE CLOUD GIANT',
        caption: 'Server GPU · Per-character billing · Half-second wait',
      },
      scaleTo: {
        num: '8.46 MB',
        unit: '7.885M PARAMS · ONE FILE',
        caption: '1 CPU thread · 35–37× real time · Offline anywhere',
      },
      scaleShed: '89.7% WEIGHT SHED · SHIPS LIKE A TYPEFACE',
      scaleFootnote:
        'One unified 178-slot bilingual vocabulary · Byte-identical PCM output on any CPU',
      deckLabel: 'ACOUSTIC BENCH · PLUCK THE STRINGS OR TAP ANY WORD',
      playBtn: 'Synthesize in 138ms',
      playingBtn: 'Computed · Resonating',
      computeLabel: '1-THREAD CPU',
      speechLabel: 'SPOKEN AUDIO',
      phrases: [
        {
          id: 'mix',
          key: '01',
          label: 'One breath',
          subline:
            'Mandarin and English share one vocal tract — none of that jarring seam between two stitched engines.',
          segments: [
            { text: '这版', lang: 'zh', ms: 260 },
            { text: 'typography', lang: 'en', ms: 460 },
            { text: '的呼吸感对了，', lang: 'zh', ms: 540 },
            { text: 'shader', lang: 'en', ms: 340 },
            { text: '再退半格。', lang: 'zh', ms: 460 },
          ],
          computeMs: 138,
          audioSec: 5.0,
          metric: 'Code-switch CER 3.79% (teacher 5.75%)',
        },
        {
          id: 'en',
          key: '02',
          label: 'English poise',
          subline:
            'Bundled right inside the product — private, instant, and impervious to flaky Wi-Fi.',
          segments: [
            { text: 'A voice', lang: 'en', ms: 320 },
            { text: 'belongs to', lang: 'en', ms: 380 },
            { text: 'the craft,', lang: 'en', ms: 420 },
            { text: 'not a meter.', lang: 'en', ms: 480 },
          ],
          computeMs: 141,
          audioSec: 5.1,
          metric: 'English WER 3.31% (teacher 3.45%)',
        },
        {
          id: 'zh',
          key: '03',
          label: 'Mandarin flow',
          subline: 'Browser tabs, museum kiosks, fanless laptops — speaking before you blink.',
          segments: [
            { text: '不用等服务器，', lang: 'zh', ms: 420 },
            { text: '不用看网络脸色，', lang: 'zh', ms: 480 },
            { text: '点下去，', lang: 'zh', ms: 320 },
            { text: '就听见。', lang: 'zh', ms: 400 },
          ],
          computeMs: 132,
          audioSec: 4.8,
          metric: 'Mandarin CER 8.49% (teacher 8.84%)',
        },
      ],
      honesty:
        'The trade-off, unedited: on UTMOS22 automated scoring, Mandarin naturalness still trails the 82M teacher by 0.38 MOS (no human blind panel yet). Physics charges a toll; we print it on page one of the model card.',
      links: {
        demo: 'Hear it live in your browser',
        github: 'GitHub',
        hf: 'Hugging Face',
      },
    },

    router: {
      index: '02 · RESTRAINT',
      kicker: 'SHIFT-ROUTER',
      headline: 'Sending a genius to fix a typo',
      accent: 'isn’t smart. It’s theater.',
      story:
        'Watching a coding agent brood for forty seconds over a dead Markdown link feels faintly absurd — almost as absurd as watching a real six-file refactor vaporize because an API threw HTTP 429 halfway through. Shift-Router weighs 710 KB with zero runtime dependencies, yet reads the room in ~15 milliseconds: brisk edits glide straight through, genuine snarls climb to frontier reasoning, and rate limits snap onto backup rails mid-flight without spilling a single token of context.',
      stats: '2,156 monthly npm installs · 0 runtime deps · 710 KB · MIT',
      triggerLabel: 'DROP A REAL MOMENT FROM THE EDITOR INTO THE PRISM',
      randomBtn: 'Surprise the prism',
      laneFast: 'FAST LANE',
      laneStrong: 'FRONTIER DEPTH',
      laneFailover: 'MID-FLIGHT FAILOVER',
      prismLabel: 'SHIFT PRISM · 15ms',
      tasks: [
        {
          id: 'typo',
          tag: 'TRIVIAL',
          label: 'Fix three dead README anchors',
          prompt: 'Repair 3 broken anchors in README.md and align the table pipes.',
          route: 'fast',
          latency: '13ms triage → Fast Lane',
          verdict: 'Pure housekeeping. Straight through the fast lane — frontier models stay asleep.',
        },
        {
          id: 'safari',
          tag: 'KNOTTY',
          label: 'Hunt a Safari WebGL resize race',
          prompt:
            'Trace an intermittent shader framebuffer disposal race during Safari viewport resize.',
          route: 'strong',
          latency: '16ms triage → Frontier Depth',
          verdict: 'Real concurrency trouble detected. Beam bends upward to full reasoning power.',
        },
        {
          id: 'limit',
          tag: 'HTTP 429',
          label: 'Rate-limited mid-migration',
          prompt: 'Primary provider returns HTTP 429 halfway through a 6-file schema refactor.',
          route: 'failover',
          latency: '0 dropped turns → Backup Rail',
          verdict:
            'Caught in mid-air. The diverter snaps to backup with your entire turn intact.',
        },
        {
          id: 'rename',
          tag: 'SWEEP',
          label: 'Rename 12 CSS color tokens',
          prompt: 'Replace --surface-muted with --stone-muted across four Astro stylesheets.',
          route: 'fast',
          latency: '12ms triage → Fast Lane',
          verdict: 'Zero ambiguity, zero brooding. Handled on the fast lane in a blink.',
        },
      ],
      siteCta: 'Explore Shift-Router',
      npmCta: 'npm',
    },

    wiki: {
      index: '03 · PROVENANCE',
      kicker: 'KARPATHY LLM WIKI',
      headline: 'An AI that reads your life’s notes',
      accent: 'should keep its hands visible.',
      story:
        'Nothing erodes trust faster than an assistant that paraphrases five years of your own thinking into confident, untraceable fog. Downloaded 76,894 times in the Obsidian community (837★ on GitHub), our open-source plugin weaves plain local Markdown into a living wiki — where every synthesized sentence keeps a visible thread tied straight back to the exact line you wrote.',
      stats: '76,894 Obsidian downloads · 837 ★ · 100 forks · Apache-2.0',
      promptHint: 'Hover or click any line to pull its original ink',
      synthHeader: 'SYNTHESIZED THOUGHT',
      vaultHeader: 'YOUR ORIGINAL INK',
      vaultTag: '100% local Markdown',
      notes: [
        {
          id: 'n1',
          topic: 'Threshold',
          file: 'notes/why-small-wins.md',
          line: 'L18',
          claim:
            'Once a speech model drops below 10 MB, it stops behaving like a rented utility and starts behaving like a typeface.',
          snippet:
            '> Nov 12 — The moment we hit 8.46 MB, the room changed. Nobody talked about API billing anymore; they started designing with sound.',
        },
        {
          id: 'n2',
          topic: 'Dead ends',
          file: 'notes/dead-ends-log.md',
          line: 'L41',
          claim:
            'Our two cleverest whiteboard detours — retraining the decoder and a short GAN fine-tune — made every metric worse.',
          snippet:
            '> Nov 28 — Leave both failed branches in git. Clever theories are cheap; only the checkpoint that survives all 6 release gates ships.',
        },
        {
          id: 'n3',
          topic: 'Latency is taste',
          file: 'notes/taste-and-latency.md',
          line: 'L09',
          claim:
            'Four hundred milliseconds of network hesitation breaks the spell of a product faster than any misaligned pixel.',
          snippet:
            '> Dec 01 — You cannot mock latency in Figma. Computing 5s of speech in 138ms on one CPU thread is an aesthetic decision.',
        },
      ],
      siteCta: 'Explore LLM Wiki',
      githubCta: 'GitHub',
    },

    sim: {
      index: '04 · SPINE',
      kicker: 'OPENTTD AGENT',
      headline: 'Teach it to run a railroad.',
      accent: 'Refuse to fake the scorecard.',
      story:
        'Drop an LLM into a live OpenTTD economy with raw state, typed tools, and zero scripted strategy — and it already lays tracks, dispatches freight, and turns a real profit. Then we asked a harder question: does cross-run memory actually make it smarter? Real-world variance handed us something far rarer than a hockey-stick chart.',
      runsLabel: 'ZERO SCRIPTED STRATEGY · VERIFIED PROFITABLE RUNS',
      runs: [
        { label: '151-day endurance', profitPerDay: '+14.13 / day', detail: '+2,134 net profit', pct: 38 },
        { label: 'Gate Run A', profitPerDay: '+20.66 / day', detail: '2,188 units delivered', pct: 56 },
        { label: 'Gate Run B', profitPerDay: '+36.90 / day', detail: '2,459 units delivered', pct: 99 },
        { label: 'Gate Run C', profitPerDay: '+36.91 / day', detail: '2,496 units delivered', pct: 100 },
      ],
      simKicker: 'PLAY BENCHMARK JUDGE · REAL OBSERVED NOISE (CV = 1.12)',
      simTitle: 'Why a 5v5 AI eval is basically a coin flip.',
      simSub:
        'Everyone loves a five-pair bar chart. Click below to draw five fresh pairs at our real observed variance (CV = 1.12, even assuming a genuine +20% gain). Click three times and watch the exact same model turn into a hero, then a disaster.',
      deltaLabel: '5v5 MEAN DELTA',
      rollBtn: 'Roll another 5v5',
      historyLabel: 'YOUR LAST ROLLS',
      pairPrefix: 'Pair',
      verdictWin: 'Massive breakout! Draft the launch thread?',
      verdictLose: 'Ouch — regression?! Revert the PR immediately!',
      verdictFlat: 'Dead flat. Maybe add “think step by step”?',
      realityPunchline:
        'Same model. Same true +20% lift. At CV 1.12, a 5v5 eval carries just 8–20% statistical power — proving it honestly takes ~500 pairs (~1.25B tokens). That is why we published our 4→2 pilot as “not determinable.” Real craft knows when to put the megaphone down.',
      githubCta: 'Inspect repo & live savegames',
    },

    studio: {
      kicker: 'THE HOUSE',
      headline: 'Everything you just touched',
      accent: 'came off the same desk.',
      p1: 'Weightlessness, restraint, provenance, spine — every one begins as an instinct of taste and finishes as hard engineering.',
      p2: 'That is why we never split the room or hired layers of translators in between. The pair of hands profiling quantization error at ten in the morning is the exact pair tuning optical spacing and spring physics at three. No wall between the two means no scar down the middle of the product.',
      engLabel: 'AI ENGINEERING · GREENERAI.TOP',
      engDesc:
        'On-device distillation, zero-dependency routers, agent harnesses, and native software rebuilt around how models actually behave.',
      designLabel: 'DESIGN STUDIO · GREENERDALII.TOP',
      designDesc:
        'Brand architecture, typography, and tactile interfaces — turning hard engineering into things people genuinely want to hold.',
      designCta: 'Visit Greener-Dalii Design Studio',
      essaysKicker: 'ESSAYS',
      essaysHeading: 'Notes left on the workbench.',
      essaysAll: 'All essays',
    },

    finale: {
      kicker: 'WRITE TO US',
      line1: 'Building something hard',
      line2Accent: 'you refuse to ship ordinary?',
      sub: 'Tell us which piece of your product feels heavier than it should — and what a breathtaking version of it would feel like. The people who build the work read and answer every letter.',
      email: 'hi@greenerai.top',
      copyBtn: 'Copy email',
      copiedBtn: 'Copied',
      mailBtn: 'Write a note',
      footnote: 'Very few engagements at a time · Answered directly by the builders',
    },
  },

  blog: {
    meta: {
      title: 'Essays · Greener-Dalii',
      description:
        'Long-form notes from Greener-Dalii on why most AI feels like a server room, and what happens when you shrink a voice to 8.46 MB.',
    },
    eyebrow: 'Essays',
    heading: 'Notes left on the workbench.',
    intro:
      'Written between builds — on models we shrank, noise we refused to sell, and why grace is an engineering constraint.',
    aboutLabel: 'Cadence',
    aboutBody:
      'No content calendar. We sit down to write only when something we built changed how we see the craft.',
    startHere: 'Back to home',
    rss: 'RSS feed',
    rssTitle: 'Greener-Dalii · Essays',
    entry: 'essay',
    entries: 'essays',
    bilingual: 'English + 中文',
    readTime: '{n} min read',
    published: 'Published',
    onThisPage: 'Contents',
    anchorLabel: 'Link to section',
    backToWriting: 'All essays',
    alsoIn: 'Also in',
    otherLanguage: '中文',
    share: 'Share',
    copyLink: 'Copy link',
    copied: 'Copied',
    shareOnX: 'X',
    shareOnLinkedIn: 'LinkedIn',
    shareByEmail: 'Email',
    filedUnder: 'Topics',
    authorRole: 'AI & Design House',
    authorNote: 'Written directly by the hands building the models and shaping the glass.',
    next: 'Continue reading',
    nextNote: 'New essays arrive quietly via RSS whenever the next piece of work earns one.',
    empty: 'Nothing published yet.',
    backHome: 'Back home',
    issue: 'No. {n}',
  },

  investors: {
    title: 'For investors · Greener-Dalii',
    description:
      'Greener-Dalii collapses AI systems engineering and studio-grade design craft into one tightly coupled house.',
    eyebrow: 'For investors',
    heading: 'We bet on removing the seam.',
    lead: 'Greener-Dalii is built around a quiet conviction: when deep AI engineering and studio-grade taste sit inside the same pair of hands, the ceiling of software shifts.',
    p1: 'We proved it first on our own open work — not slide decks. Karpathy LLM Wiki (76,894 Obsidian downloads, 837★), Paradee-zh (an 8.46 MB Apache-2.0 bilingual voice model running 35–37× real time on one CPU thread), Shift-Router (2,156 monthly npm installs, zero runtime dependencies), and OpenTTD Agent (verified profitable autonomous freight lines alongside published statistical power limits).',
    p2: 'We never invent client case studies. We work on a very small number of high-conviction products where rebuilding from engine to interface changes the speed, beauty, and economics of the whole thing.',
    statusLabel: 'Capital status',
    statusBody:
      'We are not raising. If this matches how you see software evolving, write directly to',
  },

  footer: {
    tagline: 'Smart is everywhere. Grace isn’t.',
    exploreLabel: 'Navigate',
    projectsLabel: 'Open Source',
    langsLabel: 'Language',
    writing: 'Essays',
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
  },
};
