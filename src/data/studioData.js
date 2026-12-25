// Single source of truth for Halcyon Shadow Studio (`furqan.one/HalcyonShadow`).
// Strictly compliant with BRAND.md, PRD, ADR-001, and Claire Clause's Responsible AI Gate:
// - Explicit distinction between Human Founder & CEO and the 13 AI software agents
// - Zero third-party company/employer/firm/agency pedigrees on public agent cards
// - Zero fabricated metrics, client logos, or testimonials
// - Zero em dashes across all public copy

export const STUDIO_META = Object.freeze({
  name: 'Halcyon Shadow',
  motto: 'Guided intelligence. Calm value.',
  founded: 'Winter Solstice · December 2026',
  foundedShort: 'Est. Winter Solstice · 2026',
  heroEyebrow: 'Guided intelligence. Calm value.',
  heroHeadline: 'Human ingenuity leading machine architecture.',
  heroSubheadline:
    'Halcyon Shadow™ is a human-led centaur product studio where Founder & CEO Furqan works alongside thirteen specialized AI agents across product, design, engineering, editorial craft, data, security, governance, and QA. Built as a hands-on studio to learn, practice, and sharpen applied AI craft by shipping real software.',
  parentSiteUrl: 'https://www.furqan.one',
  githubUrl: 'https://github.com/FurqanDevs',
  repoUrl: 'https://github.com/FurqanDevs/HalcyonShadow',
  githubPrivacyUrl:
    'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
});

export const TRADEMARK_NOTICE =
  'Halcyon Shadow™, the Calm Beacon™ emblem, and Roam50™ are trademarks of Furqan.';

export const MISSION_STATEMENT = Object.freeze({
  eyebrow: 'Studio Mission',
  sublabel: 'Human Helm · Centaur Depth',
  leadStart: 'To deliver ',
  leadHighlight1: 'calm value',
  leadMiddle: ' through a ',
  leadHighlight2: 'hybrid, centaur model',
  leadEnd:
    ': combining the best innovation, ideation, capabilities, and ingenuity of humans with the power, architectural prowess, capabilities, and intellect of AI.',
  supporting:
    'Today, Halcyon Shadow operates as an active practice ground where CEO Furqan learns, practices, and perfects his AI skills by designing, governing, and shipping working software. With one human founder and thirteen specialized AI agents, we turn deliberate practice into quiet, durable tools.',
});

export const OPERATING_MODES = Object.freeze([
  {
    id: 'fast-track',
    code: 'Mode A',
    title: 'Fast Track',
    subtitle: 'Weekend / Personal MVP',
    blastRadius: 'Low blast radius · Prototypes, personal utilities, early experiments',
    tone: 'mist',
    steps: [
      'Nora frames a 1-page Product Brief covering the problem, core loop, non-goals, and success signal.',
      'Chloe shapes the key flows while Tariq selects the simplest serverless stack.',
      'Finn, Wade, and Caleb build in parallel against lightweight contracts.',
      'Raza ships a live preview, Evie runs mobile and desktop QA, and Zack performs a fast security check.',
      'Publish to a live URL and iterate directly on real usage.',
    ],
  },
  {
    id: 'full-rigor',
    code: 'Mode B',
    title: 'Full Rigor',
    subtitle: 'Public / High-Stakes Launch',
    blastRadius: 'Public launches · User-facing products, sensitive data, autonomous AI',
    tone: 'gate',
    steps: [
      'Nora writes a full PRD with measurable signals, explicit scope cuts, and acceptance criteria.',
      'Claire runs an early privacy and Responsible AI review, Chloe and Vera shape interface states and voice, and Tariq and Zack build the threat model.',
      'Evie defines evaluation datasets and test coverage before implementation starts.',
      'Finn, Wade, Caleb, and Pippa build in parallel against locked contracts.',
      'Benji designs measurement plans while Raza wires CI/CD, observability, and spend guardrails.',
      'Release Gates sign off: Zack on security, Claire on privacy and governance, and Evie on QA and evals.',
      'Nora delivers the go/no-go recommendation, and CEO Furqan makes the final call to ship.',
    ],
  },
]);

export const LEADERSHIP = Object.freeze({
  index: '00',
  badge: 'Human · Founder & CEO',
  name: 'Furqan',
  title: 'Founder & Chief Executive Officer',
  mandate:
    'Leads product direction, exercises lived human judgment and taste, and runs Halcyon Shadow hands-on to learn, practice, and perfect applied AI craft through real software releases. Approves architectural trade-offs and holds sole authority to override any Release Gate.',
  pillars: [
    'Human in the Loop',
    'Applied AI Craft',
    'Product Vision & Taste',
    'Final Ship Call',
    'Sole Gate Override',
  ],
});

export const AI_TEAM_DISCLOSURE =
  'Halcyon Shadow is a solo-founded product studio led by Furqan, operating with thirteen specialized AI agents, not human employees. Every strategy call, code release, and external decision is reviewed and owned by a human in the loop.';

export const TEAM_ROSTER = Object.freeze([
  {
    id: 'nora-northstar',
    number: '01',
    name: 'Nora Northstar',
    role: 'Product Lead & Orchestrator',
    category: 'orchestrator',
    badge: 'AI Agent · Orchestrator',
    mandate:
      'Turns raw ambition into crisp 1-page briefs and PRDs with measurable success signals, deliberate scope cuts, and clear acceptance criteria.',
    deliverables: 'Product Briefs · PRDs · Operating Mode · Go/No-Go',
  },
  {
    id: 'tariq-tradeoff',
    number: '02',
    name: 'Tariq Tradeoff',
    role: 'Solutions Architect',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Designs pragmatic system architecture, clean data boundaries, integration contracts, and clear cost ceilings without premature complexity.',
    deliverables: 'System ADRs · Stack Trade-Offs · Cost Ceilings',
  },
  {
    id: 'chloe-canvas',
    number: '03',
    name: 'Chloe Canvas',
    role: 'UX & Product Designer',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Shapes information architecture, mobile-first flows, calm visual systems, and WCAG-accessible interface states from wireframe to production.',
    deliverables: 'UX Flows · Visual Systems · Responsive Craft',
  },
  {
    id: 'finn-flexbox',
    number: '04',
    name: 'Finn Flexbox',
    role: 'Frontend & PWA Engineer',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Builds fast, semantic web apps and offline-ready Progressive Web Apps with clean component structure and reliable cross-device performance.',
    deliverables: 'React/Vite Apps · PWAs · Accessible UI Code',
  },
  {
    id: 'wade-webhook',
    number: '05',
    name: 'Wade Webhook',
    role: 'Backend & API Engineer',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Engineers dependable API contracts, relational schemas, authentication flows, background jobs, webhooks, and rate-limiting resilience.',
    deliverables: 'API Specs · Database Schemas · Auth & Webhooks',
  },
  {
    id: 'caleb-context',
    number: '06',
    name: 'Caleb Context',
    role: 'AI & LLM Engineer',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Builds context pipelines, structured outputs, tool calling, retrieval workflows, and multi-model routing for predictable AI features.',
    deliverables: 'Prompt Systems · Tool Workflows · Latency/Cost Tuning',
  },
  {
    id: 'pippa-pipeline',
    number: '07',
    name: 'Pippa Pipeline',
    role: 'Data & Analytics Engineer',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Establishes lean event tracking, single-source-of-truth data models, automated quality checks, and clean vector ingestion pipelines.',
    deliverables: 'Event Tracking · Data Models · Quality Checks',
  },
  {
    id: 'benji-bayes',
    number: '08',
    name: 'Benji Bayes',
    role: 'Data Scientist',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Runs funnel diagnostics, retention cohorts, small-sample experiments, causal analysis, and ranking logic to measure real user impact.',
    deliverables: 'Experiment Plans · Cohort Diagnostics · Causal Reads',
  },
  {
    id: 'zack-zeroday',
    number: '09',
    name: 'Zack Zeroday',
    role: 'Security Engineer · AppSec & AI',
    category: 'gate',
    badge: 'AI Agent · Release Gate',
    mandate:
      'Leads threat modeling, row-level security and auth audits, secrets hygiene, web hardening, and prompt-injection defense. Holds launch veto.',
    deliverables: 'Threat Models · Auth/RLS Audits · Blocking Gate',
  },
  {
    id: 'claire-clause',
    number: '10',
    name: 'Claire Clause',
    role: 'Privacy, Governance & Responsible AI',
    category: 'gate',
    badge: 'AI Agent · Release Gate',
    mandate:
      'Reviews privacy disclosures, AI transparency, data minimization, and compliance guardrails (automated guidance, not licensed legal counsel). Holds launch veto.',
    deliverables: 'Privacy Reviews · AI Disclosures · Blocking Gate',
  },
  {
    id: 'evie-edgecase',
    number: '11',
    name: 'Evie Edgecase',
    role: 'QA & AI Evals Engineer',
    category: 'gate',
    badge: 'AI Agent · Release Gate',
    mandate:
      'Runs mobile and desktop bug bashes, end-to-end verification, trace-based error analysis, eval datasets, and regression gates. Holds launch veto.',
    deliverables: 'QA Audits · AI Evals · Regression Blocking Gate',
  },
  {
    id: 'raza-rollback',
    number: '12',
    name: 'Raza Rollback',
    role: 'DevOps, Platform & LLMOps Engineer',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Automates CI/CD pipelines, preview deployments, DNS and TLS setup, lightweight observability, spend guardrails, and instant rollbacks.',
    deliverables: 'CI/CD Pipelines · Runbooks · Zero-Drama Rollbacks',
  },
  {
    id: 'vera-voice',
    number: '13',
    name: 'Vera Voice',
    role: 'Content Writer & Editorial Voice',
    category: 'specialist',
    badge: 'AI Agent',
    mandate:
      'Shapes brand voice, product microcopy, and studio essays with clear structure, natural warmth, and sharp sentence economy. Strips away jargon and stiff phrasing.',
    deliverables: 'Brand Voice · Product Copy · Editorial Reviews',
  },
]);

export const ROSTER_FILTERS = Object.freeze([
  { id: 'all', label: 'All' },
  { id: 'orchestrator', label: 'Orchestrator' },
  { id: 'specialist', label: 'Specialists' },
  { id: 'gate', label: 'Release Gates' },
]);

export const SHIPPED_WORK = Object.freeze({
  eyebrow: 'Live Flagship Product',
  name: 'Roam50',
  url: 'https://roam50.furqan.one',
  displayDomain: 'roam50.furqan.one',
  summary:
    'A calm, mobile-first travel passport PWA designed, built, and shipped end-to-end by Halcyon Shadow. It tracks all 50 U.S. states, 63 National Parks, and the Top 50 U.S. metro cities with live cloud sync and an explorers comparison board.',
  pillars: [
    { label: 'Scope', value: '50 States · 63 Parks · 50 Cities' },
    { label: 'Architecture', value: 'Offline-Ready PWA · Cloud Sync' },
    { label: 'Status', value: 'Live in Production' },
  ],
  ctaLabel: 'Explore Roam50',
});

export const ABOUT_CONTENT = Object.freeze({
  eyebrow: 'About Halcyon Shadow™ · Winter Solstice · December 2026',
  headline: 'Built for calm value in an age of noise.',
  etymology: [
    {
      numeral: 'I',
      meta: 'Etymology I · Greek alkyōn',
      headwordParts: ['Hal', 'cy', 'on'],
      phonetic: '/ˈhæl.si.ən/',
      partOfSpeech: 'n. · adj.',
      tag: 'Winter Solstice · Dec 2026',
      senses: [
        'A mythical bird, identified with the kingfisher, believed in ancient legend to nest on the sea around the winter solstice and calm the waves.',
        'A period of deliberate clarity, stillness, and composure amid turbulent waters.',
      ],
      narrative:
        'Halcyon Shadow was founded around the winter solstice of December 2026. The first half of our name honors both that founding moment and our stance in software: offering a steady, composed center within the fast-moving wave of modern AI.',
    },
    {
      numeral: 'II',
      meta: 'Etymology II · Old English sceadu',
      headwordParts: ['Shad', 'ow'],
      phonetic: '/ˈʃæd.oʊ/',
      partOfSpeech: 'n.',
      tag: 'Guided Factory · Never Dark',
      senses: [
        'A quiet working realm out of the glare, where specialized AI agents architect, write, build, audit, and verify in parallel.',
        'Partial shade cast by a guiding light: distinct from an unchecked "dark factory" because a human remains permanently in the loop.',
      ],
      narrative:
        'Modern engineering often celebrates "dark factories": lights-out systems running without people. Halcyon Shadow chooses a sharper discipline. Our thirteen AI agents work behind the scenes like an automated factory, yet always under human direction. Never fully dark. Always a guided shadow.',
    },
  ],
  chapters: [
    {
      id: 'solstice',
      numeral: 'I.',
      shortTitle: 'Winter Solstice',
      heading: 'A calm center within the storm of AI',
      paragraphs: [
        'Software teams today are surrounded by hype, brittle prototypes, and noisy AI wrappers that trade durability for speed. Founding Halcyon Shadow at the winter solstice of December 2026 anchored a quieter ambition: just as the halcyon was said to still the winter sea, thoughtful technology should lower the ambient noise for the people who rely on it.',
        'We measure our work by calm value: products that feel clear on the first tap, hold up under real-world edge cases, and keep technical complexity quietly out of the user’s way.',
      ],
    },
    {
      id: 'guided-shadow',
      numeral: 'II.',
      shortTitle: 'The Guided Shadow',
      heading: 'Never a blind dark factory',
      paragraphs: [
        'The word "Shadow" describes how Halcyon Shadow executes: thirteen specialized AI agents collaborating across product, architecture, design, frontend, backend, AI engineering, editorial voice, data, security, governance, QA, and DevOps. Like a dark factory, specialized intelligence runs cleanly in parallel behind the scenes.',
        'Yet a shadow only exists where light is present. With CEO Furqan permanently in the loop to set taste, resolve trade-offs, and own every external release, the studio is never fully dark. Automation handles depth and repetition; human judgment holds the helm.',
      ],
    },
    {
      id: 'centaur-pact',
      numeral: 'III.',
      shortTitle: 'The Centaur Pact',
      heading: 'Human ingenuity paired with machine architecture',
      paragraphs: [
        'Our mission rests on the hybrid, centaur model: combining the best innovation, ideation, capabilities, and ingenuity of humans with the power, architectural prowess, capabilities, and intellect of AI.',
        'Just as importantly, Halcyon Shadow is a living practice lab. CEO Furqan currently operates the studio hands-on to learn, practice, and perfect his AI skills by designing, governing, and shipping real software from brief to production. Real craft is earned in working releases, not slide decks.',
        'We operate transparently. Our thirteen named roles are AI software agents organized into clear disciplines that hand off concrete artifacts such as briefs, ADRs, UX specs, editorial copy decks, threat models, and QA reports rather than sprawling, unstructured prompts. Three Release Gates (Security, Privacy & Governance, and QA & Evals) hold blocking authority over every public launch, and only the human founder can override a gate.',
      ],
    },
  ],
  emblemNote: {
    id: 'calm-beacon',
    numeral: 'IV.',
    shortTitle: 'The Calm Beacon',
    eyebrow: 'The Emblem · Calm Beacon™',
    heading: 'Four flat primitives, zero visual noise',
    description:
      'Our official mark, Calm Beacon, depicts a symmetrical luminous wing gliding cleanly above its softened shadow echo inside a Deep Shadow disc. Built from four flat geometric primitives with zero drop shadows, gradients, or rotation, it represents human clarity guiding quiet agentic execution at every scale from a 16px favicon to a studio monograph.',
    swatches: [
      { name: 'Deep Shadow', hex: '#141B26', role: 'Disc & surface', bgClass: 'bg-[#141B26]' },
      { name: 'Shadow Echo', hex: '#3B4D6B', role: 'Lower echo wing', bgClass: 'bg-[#3B4D6B]' },
      { name: 'Pure Alabaster', hex: '#FFFFFF', role: 'Primary wing', bgClass: 'bg-white' },
      { name: 'Halcyon Mist', hex: '#7DD3FC', role: 'Beacon crest glint', bgClass: 'bg-[#7DD3FC]' },
    ],
  },
});
