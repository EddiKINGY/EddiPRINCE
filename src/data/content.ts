import {
  CurrentlyState,
  Project,
  LabExperiment,
  FieldNote,
  JourneyMilestone,
  NowData,
  ResourceItem,
  BeliefItem,
  SearchResult,
} from '../types';

export const CURRENTLY: CurrentlyState = {
  building: 'Tatashi Market (Paused)',
  buildingDetail: 'Building of Tatashi Market is paused until further notice. Prior architectural specifications and reflections remain documented in the archive.',
  buildingProjectId: 'tatashi-market',
  learning: 'AI-assisted product development',
  learningDetail: 'Testing cognitive leverage, code generation boundaries, and structured systems modeling.',
  exploring: 'Business systems and product design',
  exploringDetail: 'Incentive design in decentralized trade, logistics choke points, and payment rails.',
  writingAbout: 'Building from zero',
  writingAboutDetail: 'Deconstructing what it means to document an honest beginning without vanity metrics.',
};

export const BELIEFS: BeliefItem[] = [
  {
    id: 'b-1',
    principle: 'Compound effort beats sudden inspiration.',
    explanation: 'Consistent daily architectural iterations and steady documentation produce exponential leverage over a decade, while fleeting bursts of enthusiasm dissolve without trace.',
    relatedNotes: ['the-zero-state'],
    relatedProjects: ['tatashi-market'],
    relatedResources: ['res-02']
  },
  {
    id: 'b-2',
    principle: 'Intellectual honesty over synthetic prestige.',
    explanation: 'Pretending to have accomplished what you have not yet earned guarantees fragility. Embracing the zero state is the only way to build enduring competence.',
    relatedNotes: ['the-zero-state'],
    relatedExperiments: ['exp-004'],
    relatedResources: ['res-02']
  },
  {
    id: 'b-3',
    principle: 'Systems thinkers master complexity.',
    explanation: 'Isolated features are easy to assemble; durable businesses require understanding feedback loops, capital allocation, unit economics, and human incentives.',
    relatedProjects: ['tatashi-market'],
    relatedNotes: ['deconstructing-tatashi-market'],
    relatedExperiments: ['exp-003'],
    relatedResources: ['res-01']
  },
  {
    id: 'b-4',
    principle: 'Output precedes deep understanding.',
    explanation: 'Passive study creates an illusion of mastery. You only truly understand a database index, a customer bottleneck, or a market mechanic after you attempt to build it.',
    relatedProjects: ['tatashi-market'],
    relatedNotes: ['the-zero-state', 'ai-leverage-and-velocity'],
    relatedExperiments: ['exp-001', 'exp-004'],
    relatedResources: ['res-06']
  },
  {
    id: 'b-5',
    principle: 'Craft is an ethical stance.',
    explanation: 'Every clean interface, clear sentence, and disciplined data contract is a reflection of respect for the time and attention of the human on the other side.',
    relatedNotes: ['the-zero-state', 'ai-leverage-and-velocity'],
    relatedExperiments: ['exp-002'],
    relatedResources: ['res-05', 'res-07']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'tatashi-market',
    slug: 'tatashi-market',
    title: 'Tatashi Market',
    tagline: 'Cross-border digital commerce & verification protocol for emerging merchant networks.',
    shortDescription: 'An early-stage commerce infrastructure project exploring verified merchant identity, localized escrow settlement, and structured inventory discovery.',
    status: 'Paused',
    evidenceLevel: 'IN_PROGRESS',
    category: 'Marketplace & Commerce',
    dateStarted: 'September 2026',
    problem: 'Cross-border commerce across emerging markets suffers from persistent trust deficits: informal WhatsApp-based trade lacks escrow protections, supplier identities are unverifiable before payment, and cross-currency settlement incurs predatory exchange fees.',
    motivation: 'I wanted to understand how trade rails function from first principles. Rather than building another generic shop, I am researching how identity verification and lightweight milestone escrow can remove existential risk for first-time cross-border buyers and suppliers.',
    vision: 'A resilient, low-overhead commercial exchange that turns informal micro-exporters into verifiable global merchants, supported by transparent transaction proofs and localized payment integrations.',
    currentStage: 'Paused until further notice (October 2026). Backend consolidation and architectural visualization records remain preserved.',
    progressPercentage: 10,
    featured: true,
    technologies: [
      'TypeScript',
      'React / Vite',
      'Tailwind CSS',
      'Node.js / Express',
      'PostgreSQL / Supabase',
      'Statechart Machines'
    ],
    lessonsLearned: [
      'Theoretical principle: Trust is mechanical and social before it is technological; no smart contract or database replaces clear dispute arbitration.',
      'System design insight: Starting with the database schema too early locks you into rigid assumptions; customer journey wireframes must define the data entities.',
      'Payment topology assumption: Payment rails in developing economies have distinct latency and failure modes that require asynchronous reconciliation queues.',
      'Pragmatic architectural trade-off: Consolidating around a single working runtime (Express) beats maintaining competing backend implementations under mobile development constraints.'
    ],
    timeline: [
      {
        date: 'August 2026',
        title: 'Problem Framing & Informal Trade Mapping',
        notes: 'Formulated initial problem hypotheses based on secondary trade literature and informal corridor mapping. Qualitative merchant discovery research planned.'
      },
      {
        date: 'September 2026',
        title: 'System Architecture & Data Entity Formulation',
        notes: 'Outlined core state machines for MerchantProfile, VerificationTier, EscrowContract, and ShipmentMilestone.'
      },
      {
        date: 'September 2026',
        title: 'Backend Architecture Consolidation (Completed)',
        notes: 'Consolidated application architecture around a single canonical Node.js/Express backend with PostgreSQL/Supabase, removing competing backend paths and establishing one authoritative request flow. Python/FastAPI cleanly parked.'
      },
      {
        date: 'October 2026',
        title: 'Codebase Architecture Visualization (GitDiagram)',
        notes: 'Visualized the Tatashi Market codebase with GitDiagram to inspect structural boundaries and dependencies across services, operations, and the database, turning the diagram into a thinking tool for next engineering steps.'
      },
      {
        date: 'October 2026',
        title: 'Development Paused Until Further Notice',
        notes: 'Paused the building of Tatashi Market until further notice. Prior architectural specifications, backend consolidation, and system visualizations remain archived.'
      }
    ],
    relatedFieldNotes: ['seeing-tatashi-market-as-a-system', 'tatashi-market-backend-consolidation', 'deconstructing-tatashi-market', 'the-zero-state'],
    relatedExperiments: ['exp-001', 'exp-003'],
    relatedMilestones: ['jm-007', 'jm-006', 'jm-005', 'jm-003', 'jm-002'],
    relatedIdeas: ['b-3', 'b-4'],
    relatedResources: ['res-01', 'res-04'],
    architectureNotes: 'The canonical backend is consolidated around Node.js/Express with PostgreSQL/Supabase as the authoritative datastore. Python/FastAPI is parked as a future reference architecture.',
    links: [
      { label: 'Architecture Notes', url: '#notes', type: 'notes' },
      { label: 'Read System Reflection', url: 'field-note:seeing-tatashi-market-as-a-system', type: 'docs' },
      { label: 'Read Consolidation Note', url: 'field-note:tatashi-market-backend-consolidation', type: 'docs' },
      { label: 'Read Case Study Note', url: 'field-note:deconstructing-tatashi-market', type: 'docs' }
    ]
  }
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'exp-001',
    slug: 'structured-invoice-llm-parsing',
    title: 'Evaluating Language Models for Irregular Merchant Receipt Digitization',
    hypothesis: 'Can small-footprint language models reliably parse irregular multi-currency paper receipts into strict TypeScript schemas without custom fine-tuning?',
    evidenceLevel: 'PLANNED',
    objective: 'Formulate a reproducible testing protocol to evaluate whether micro-merchants could digitize paper manifests using smartphone photos instead of manual ledger entry.',
    process: 'Planned Protocol: Define evaluation criteria for paper receipts (printed thermal paper, handwritten tallies, multi-currency invoices) and specify structured JSON schema outputs for future testing.',
    result: 'Protocol & schema defined. Empirical benchmarking has not yet been executed and is planned for a future testing phase.',
    lesson: 'Core architectural hypothesis: Probabilistic extraction must always terminate in an explicit human-in-the-loop review step for accounting records rather than committing directly to a ledger.',
    status: 'PLANNED',
    date: 'August 2026',
    relatedProject: 'tatashi-market',
    relatedNotes: ['deconstructing-tatashi-market', 'ai-leverage-and-velocity'],
    relatedMilestones: ['jm-002'],
    relatedIdeas: ['b-4'],
    relatedResources: ['res-06'],
    tags: ['AI', 'Data Extraction', 'Validation', 'Commerce']
  },
  {
    id: 'exp-002',
    slug: 'client-side-instant-search-index',
    title: 'In-Memory Token Indexing for Zero-Latency Archive Retrieval',
    hypothesis: 'For personal sites and digital archives under 15,000 items, client-side normalized keyword indexing provides faster perceived retrieval (<10ms) than external cloud search APIs at zero hosting cost.',
    evidenceLevel: 'PROTOTYPE',
    objective: 'Evaluate latency, payload overhead, and search accuracy for eddiprince.com.',
    process: 'Constructed an in-memory normalized keyword index supporting prefix search, category weights, and multi-entity cross-referencing directly in the browser runtime.',
    result: 'Active in this application. Powers the global Cmd+K search modal across the local archive graph.',
    lesson: 'Resist the urge to deploy serverless search clusters when client-side data structures completely solve the problem with superior UX.',
    status: 'IN PROGRESS',
    date: 'September 2026',
    relatedNotes: ['ai-leverage-and-velocity'],
    relatedIdeas: ['b-5'],
    relatedResources: ['res-03', 'res-08'],
    tags: ['Performance', 'Algorithms', 'UX', 'Architecture']
  },
  {
    id: 'exp-003',
    slug: 'offline-first-merchant-ledger',
    title: 'Local-First State Synchronization for Unstable Mobile Networks',
    hypothesis: 'Using IndexedDB with an append-only transaction log and logical sequence IDs allows market sellers to log sales with zero connectivity and reconcile deterministically when online.',
    evidenceLevel: 'PLANNED',
    objective: 'Explore architectural patterns to prevent transaction data loss during frequent network blackouts in commercial open-air markets.',
    process: 'Architectural exploration of local-first state machines and sequence vector logs for basic conflict resolution.',
    result: 'Conceptual design drafted. Isolated testbench implementation has not yet been executed; testing planned.',
    lesson: 'Timestamp-based conflict resolution fails under mobile clock drift; monotonic sequence IDs are required.',
    status: 'PLANNED',
    date: 'September 2026',
    relatedProject: 'tatashi-market',
    relatedNotes: ['deconstructing-tatashi-market'],
    relatedIdeas: ['b-3'],
    relatedResources: ['res-01'],
    tags: ['Local-First', 'Databases', 'Resilience']
  },
  {
    id: 'exp-004',
    slug: 'pure-client-license-key-drm',
    title: 'Browser-Only Cryptographic Access Key Enforcement',
    hypothesis: 'Can a static web app using Web Crypto API enforce time-decayed offline access keys without a validation server?',
    evidenceLevel: 'REFUTED',
    objective: 'Analyze whether digital assets can be distributed with access control without maintaining a persistent server.',
    process: 'Theoretical modeling and security boundary analysis of client-side JavaScript execution.',
    result: 'Hypothesis disproven via security boundary analysis. Client-side execution in a browser is inherently inspectable and bypassable via standard developer tools; code running on the client cannot securely police itself without an authoritative server.',
    lesson: 'Client-side DRM is security theater. If access restrictions matter, verification must live on an authoritative backend; otherwise, rely on trust or open distribution.',
    status: 'REFUTED',
    date: 'July 2026',
    relatedNotes: ['the-zero-state'],
    relatedIdeas: ['b-2', 'b-4'],
    tags: ['Cryptography', 'Security', 'Web Standards']
  }
];

export const FIELD_NOTES: FieldNote[] = [
  {
    id: 'fn-001',
    slug: 'the-zero-state',
    title: 'The Zero State: Why I Chose to Document from Scratch',
    subtitle: 'On resisting the impulse to simulate authority and choosing the compounding leverage of public learning.',
    author: 'EddiPRINCE',
    publicationDate: 'September 5, 2026',
    updatedDate: 'September 5, 2026',
    category: 'BUILDING',
    tags: ['philosophy', 'building-in-public', 'craft', 'foundations'],
    readingTime: '5 min read',
    featured: true,
    summary: 'The modern internet rewards performative competence. Here is why starting from genuine zero—with transparent experiments and empty vanity metrics—is the only sustainable strategy for a future founder.',
    tableOfContents: [
      { id: 'the-temptation-of-false-gravity', label: 'The Temptation of False Gravity', level: 2 },
      { id: 'the-mechanics-of-compounding', label: 'The Mechanics of Compounding', level: 2 },
      { id: 'what-this-site-actually-is', label: 'What This Site Actually Is', level: 2 },
      { id: 'the-rules-of-engagement', label: 'The Rules of Engagement', level: 2 }
    ],
    content: [
      '### The Temptation of False Gravity',
      'The easiest thing to do when launching a personal domain in 2026 is to dress it in the borrowed authority of people ten years ahead of you. You buy the template with the bold typography, write an ambiguous tagline about "scaling impactful ecosystems," sprinkle three fabricated customer testimonials with circular avatar photos, and pretend you are already the person you hope to become.',
      'This practice is pervasive because it works in the short term. It satisfies our fragile egos and allows us to hide behind jargon. But it carries a fatal cost: once you pretend to know, you forfeit the license to ask naive, profound questions. You trade genuine curiosity for the exhausting burden of maintaining an illusion.',
      'I am intentionally choosing the opposite path. I do not have a venture-backed startup. I do not have millions in revenue. I do not have a roster of Fortune 500 logos. What I do have is intense curiosity, the willingness to sit with hard problems until they yield, and the discipline to write down what I discover along the way.',
      '### The Mechanics of Compounding',
      'Knowledge does not accumulate in a straight line. When you read a paper, build a prototype, fail a deployment, and honestly record why it failed, you create an intellectual artifact. Over six months, that artifact looks like modest notes. Over six years, it becomes a distinct body of work that no one can counterfeit.',
      'Documenting from scratch is not performative vulnerability; it is technical hygiene. Writing forces fuzzy intuitions into clear propositions. When I state an experiment hypothesis in the Lab or describe a merchant friction point in Tatashi Market, I am forced to clarify my own thinking.',
      '### What This Site Actually Is',
      'This website, eddiprince.com, is my personal digital headquarters. It is not an electronic résumé designed to pass an automated recruiter filter. It is an active workshop, an editorial journal, and an engineering logbook.',
      'It is structured to hold whatever I build over the next two decades: experiments that failed in four days, long-term software systems, economic models, field observations on emerging commerce, and reflections on living an intentional life.',
      '### The Rules of Engagement',
      'To keep this space authentic as it grows, I have established three non-negotiable rules:',
      '1. **Zero synthetic prestige:** I will never publish fake testimonials, inflated metrics, or vague claims of authority. If a project is at 10% completion, it will say 10%. If an experiment was abandoned because my assumption was flawed, the failure will be recorded openly.',
      '2. **Craft in every detail:** Sparsity of content is not an excuse for sloppiness. Clean typography, thoughtful contrast, fast load times, and respectful tone are table stakes.',
      '3. **Action before publishing:** Writing follows building, not the other way around. Words exist to clarify and compound what has been tested in practice.',
      'This is page one. Welcome to the journey.'
    ],
    relatedProjects: ['tatashi-market'],
    relatedArticles: ['deconstructing-tatashi-market', 'ai-leverage-and-velocity'],
    relatedMilestones: ['jm-001', 'jm-004'],
    relatedIdeas: ['b-1', 'b-2'],
    relatedResources: ['res-02']
  },
  {
    id: 'fn-002',
    slug: 'deconstructing-tatashi-market',
    title: 'Deconstructing Tatashi Market: Architecture Before Line One',
    subtitle: 'Scoping a cross-border commerce system by identifying where trust actually breaks down.',
    author: 'EddiPRINCE',
    publicationDate: 'September 2, 2026',
    updatedDate: 'September 4, 2026',
    category: 'BUSINESS',
    tags: ['systems', 'commerce', 'tatashi-market', 'architecture'],
    readingTime: '7 min read',
    featured: true,
    summary: 'A first-principles breakdown of why informal cross-border trade stalls, and how decomposing the transaction lifecycle reveals what software should—and should not—try to solve.',
    tableOfContents: [
      { id: 'the-informal-trade-paradox', label: 'The Informal Trade Paradox', level: 2 },
      { id: 'the-three-points-of-failure', label: 'The Three Points of Failure', level: 2 },
      { id: 'why-pure-software-fails-here', label: 'Why Pure Software Fails Here', level: 2 },
      { id: 'architectural-hypotheses', label: 'Architectural Hypotheses for Tatashi', level: 2 }
    ],
    content: [
      '### The Informal Trade Paradox',
      'Every day, tens of thousands of micro-merchants conduct cross-border commerce across West Africa, East Africa, and Asian trading hubs. The volume is enormous—hundreds of millions of dollars annually in apparel, electronics, agricultural goods, and manufactured components.',
      'Yet virtually none of this trade happens on conventional e-commerce platforms like Amazon or Alibaba. Instead, it occurs in the chaotic trenches of WhatsApp status updates, voice notes, fragmented courier referrals, and informal money-transfer agents. Why does formal software struggle to capture this commerce?',
      'Because conventional platforms assume an institutional substrate that simply does not exist in informal corridors: predictable postal addresses, standardized dispute courts, uniform credit scoring, and frictionless banking rails. When software assumes institutions that do not exist, users abandon the software and return to personal relationships.',
      '### The Three Points of Failure',
      'When you trace a single trade between an independent supplier in Lagos or Nairobi and a buyer across a border, you find three distinct fracture points:',
      '1. **The Asymmetric Information Chasm:** The buyer cannot verify whether the product shown on a video call is the exact inventory packed into the shipping container. The seller cannot verify whether the buyer actually has liquid funds or will demand steep discounts upon arrival.',
      '2. **The Settlement Trap:** If the buyer pays upfront, they bear 100% of the counterparty risk. If the seller ships without upfront payment, they risk complete default. Standard card payments are prone to chargeback fraud, while bank wires take days and incur 8-12% cumulative exchange losses.',
      '3. **The Transit Black Hole:** Once goods are handed to informal freight consolidators, tracking ceases. Neither party knows if an item is clearing customs, impounded, or in transit.',
      '### Why Pure Software Fails Here',
      'The naive software engineer looks at this problem and says: "Let us build a decentralized smart contract on a blockchain!" or "Let us make an online storefront with Stripe checkout!"',
      'Both approaches fail because code cannot inspect physical boxes in a customs yard. Software cannot compel an informal clearing agent to release a pallet. The problem is socio-technical, not purely algorithmic.',
      '### Architectural Hypotheses for Tatashi',
      'With Tatashi Market, I am exploring a much more grounded system architecture:',
      '- **Decoupled Identity & Tiered Verification:** Rather than requiring full formal corporate incorporation on day one, suppliers build a verifiable track record through micro-transactions backed by counter-signed receiver confirmations.',
      '- **Asynchronous Multi-Step Escrow:** Funds are locked in a local currency account with transparent release conditions tied to freight weigh-in and physical handoff milestones.',
      '- **Lightweight Webhook Notifications:** Instead of forcing merchants to install a heavy native app with high data consumption, the system integrates seamlessly into their existing communications flows.',
      'Building this will be slow and full of messy real-world edge cases. That is precisely why it is worth pursuing.'
    ],
    relatedProjects: ['tatashi-market'],
    relatedArticles: ['the-zero-state'],
    relatedExperiments: ['exp-001', 'exp-003'],
    relatedMilestones: ['jm-003'],
    relatedIdeas: ['b-3'],
    relatedResources: ['res-01', 'res-04']
  },
  {
    id: 'fn-003',
    slug: 'ai-leverage-and-velocity',
    title: 'Cognitive Leverage: AI as an Acceleration Engine, Not an Intellectual Crutch',
    subtitle: 'How learning velocity changes when you treat modern AI models as relentless sparring partners rather than answer generators.',
    author: 'EddiPRINCE',
    publicationDate: 'August 28, 2026',
    updatedDate: 'August 30, 2026',
    category: 'TECHNOLOGY',
    tags: ['ai', 'learning', 'mental-models', 'craft'],
    readingTime: '5 min read',
    featured: false,
    summary: 'The biggest danger of generative AI for a beginning builder is intellectual atrophy. Here is how I structure my workflows to maximize comprehension while retaining speed.',
    tableOfContents: [
      { id: 'the-trap-of-instant-code', label: 'The Trap of Instant Code', level: 2 },
      { id: 'the-socratic-sandbox-method', label: 'The Socratic Sandbox Method', level: 2 },
      { id: 'compounding-taste', label: 'Compounding Architectural Taste', level: 2 }
    ],
    content: [
      '### The Trap of Instant Code',
      'When an AI model can generate fifty lines of TypeScript or a working database migration in three seconds, the temptation is to become a passive compiler of prompts. You type what you want, paste the result, see the test pass, and move on.',
      'If your goal is to pump out disposable landing pages for affiliate traffic, this approach is fine. But if your goal is to become an exceptional founder and technical architect, it is poison.',
      'When you paste code you do not deeply comprehend, you are borrowing technical debt from your future self at usurious interest rates. When the system breaks under high load or an unhandled edge case in production, you will not have the cognitive scaffolding to diagnose it.',
      '### The Socratic Sandbox Method',
      'Instead of using AI to replace thought, I use it as a relentless sparring partner. My prompt structure is rarely "Write this component for me." Instead, it looks like:',
      '- "Here is my proposed database schema for merchant escrow. Critique this design from the perspective of high-frequency concurrency locks."',
      '- "Explain the memory trade-offs between an inverted index and a prefix trie for a dataset of 20,000 items in the browser."',
      '- "Quiz me on how distributed consensus handles network partitions until I can defend every choice."',
      '### Compounding Architectural Taste',
      'Taste is the ability to recognize elegance, economy, and robustness before execution begins. It cannot be downloaded; it is forged by comparing bad ideas to better ones.',
      'By using AI models to rapidly generate counter-arguments, simulate failure scenarios, and walk through unfamiliar domain landscapes, my learning velocity has noticeably accelerated. Not because the AI writes the future for me, but because it accelerates the speed at which I can test my own understanding.'
    ],
    relatedProjects: ['tatashi-market'],
    relatedArticles: ['the-zero-state'],
    relatedExperiments: ['exp-001', 'exp-002'],
    relatedIdeas: ['b-4', 'b-5'],
    relatedResources: ['res-06', 'res-07']
  },
  {
    id: 'fn-004',
    slug: 'tatashi-market-backend-consolidation',
    title: 'Tatashi Market: Consolidating the Backend',
    subtitle: 'From dual backend implementations to one canonical request path.',
    author: 'EddiPRINCE',
    publicationDate: 'September 26, 2026',
    updatedDate: 'September 26, 2026',
    category: 'TECHNOLOGY',
    tags: ['systems', 'backend', 'architecture', 'tatashi-market', 'consolidation'],
    readingTime: '6 min read',
    featured: true,
    summary: 'Tatashi Market previously contained both an Express/Node.js application server and a separate FastAPI implementation. Because only the Express runtime was actually connected to the development and deployment path, I consolidated the active architecture around Express to eliminate competing backend implementations and establish one canonical request path.',
    tableOfContents: [
      { id: 'the-dual-backend-dilemma', label: 'The Dual Backend Dilemma', level: 2 },
      { id: 'the-reality-of-resource-constraints', label: 'The Reality of Resource Constraints', level: 2 },
      { id: 'the-canonical-request-path', label: 'Establishing One Canonical Request Path', level: 2 },
      { id: 'future-architecture-status', label: 'Status of the Python Architecture', level: 2 },
      { id: 'next-engineering-steps', label: 'Next Engineering Steps', level: 2 }
    ],
    content: [
      '### The Dual Backend Dilemma',
      'Tatashi Market was originally conceived with dual backend trajectories: an active Express/Node.js application server wired into the early client build, alongside a separate Python/FastAPI implementation intended for domain services.',
      'This created an architectural split:',
      '```\nFrontend (React / Vite)\n   │\n   ├──> Node.js / Express (Active runtime in dev & deployment path)\n   │\n   └──> Python / FastAPI (Initial architectural direction, unmounted)\n```',
      'In theory, maintaining two clean backend specifications allows evaluating framework trade-offs in parallel. In practice, when building under real-world constraints, dual implementations quickly produce cognitive friction, split attention, and diverging data schemas.',
      '### The Reality of Resource Constraints',
      'I still prefer Python for backend engineering and systems programming. However, honest engineering requires acknowledging the physical reality of one\'s development environment.',
      'My current operational constraints include:',
      '- Strictly limited development resources and solo execution.',
      '- Building and testing primarily from a mobile setup and phone terminal.',
      '- Friction maintaining and synchronizing a parallel Python virtualenv workflow in the current environment.',
      '- The existing application already had a working, tested Node.js/Express server in place.',
      'Faced with these realities, maintaining two competing backend codebases was not rigor—it was unnecessary overhead. The pragmatic engineering decision was straightforward: consolidate the currently running application around Express.',
      'This was not an indictment of Python, nor an assertion that Express is universally superior. It is a contextual, resource-aware architectural decision. Engineering is about making optimal trade-offs within actual constraints, not hypothetical ideals.',
      '### Establishing One Canonical Request Path',
      'By consolidating around Node.js/Express as the sole canonical application server, the system topology becomes clean, unified, and verifiable:',
      '```\nFrontend (React / Vite)\n   │\n   ▼\nCanonical Application Server (Node.js / Express)\n   │\n   ▼\nAuthoritative Datastore (PostgreSQL / Supabase)\n```',
      'Every verification state machine, escrow webhook handler, and merchant profile endpoint now terminates through a single, unambiguous request pipeline. Schema changes happen once, migrations run cleanly against Supabase, and verification endpoints can be developed without cross-runtime ambiguity.',
      '### Status of the Python Architecture',
      'To maintain complete integrity about what is actually built and running:',
      '- Python/FastAPI remains an approved future architectural option, not the active backend runtime.',
      '- The Python codebase is parked as reference architecture rather than an actively running service.',
      '- FastAPI is not currently running or deployed in production.',
      '- Tatashi Market is not "shipped" or "production-ready"—it is in active, grounded development with a newly consolidated backend core.',
      '### Next Engineering Steps',
      'With the backend unified around Express and PostgreSQL/Supabase, the development roadmap focuses on concrete domain mechanics:',
      '- Implementing verified merchant identity state transitions (Unverified → Submitted → Attested → Active).',
      '- Building the milestone-based escrow release coordinator with multi-signature webhooks.',
      '- Documenting API contracts with strict TypeScript schemas matching our PostgreSQL tables.',
      'Simplicity is not the absence of ambition; it is the discipline to remove duplicate paths so real progress can compound.'
    ],
    relatedProjects: ['tatashi-market'],
    relatedArticles: ['seeing-tatashi-market-as-a-system', 'deconstructing-tatashi-market', 'the-zero-state'],
    relatedExperiments: ['exp-001', 'exp-003'],
    relatedMilestones: ['jm-006', 'jm-005', 'jm-003'],
    relatedIdeas: ['b-4'],
    relatedResources: ['res-01']
  },
  {
    id: 'fn-005',
    slug: 'seeing-tatashi-market-as-a-system',
    title: 'Seeing Tatashi Market as a System',
    subtitle: 'What happened when I visualized the architecture behind the code.',
    author: 'EddiPRINCE',
    publicationDate: 'October 5, 2026',
    updatedDate: 'October 5, 2026',
    category: 'BUILDING',
    tags: ['Architecture', 'Systems Thinking', 'Tatashi Market', 'Visualization', 'Field Notes'],
    readingTime: '6 min read',
    featured: true,
    summary: 'I visualized the Tatashi Market codebase using GitDiagram. Seeing the system as a connected architecture rather than isolated files shifted my perspective, helping me identify boundaries, evaluate dependencies, and decide what deserves attention next.',
    tableOfContents: [
      { id: 'above-the-fold-insight', label: 'The Shift in Perspective', level: 2 },
      { id: 'the-visual-diagram', label: 'The Codebase Visualization', level: 2 },
      { id: 'what-became-visible', label: 'What Became Visible', level: 2 },
      { id: 'the-perspective-shift', label: 'The Perspective Was the Insight', level: 2 },
      { id: 'before-and-after', label: 'Inside the Codebase vs. Seeing the System', level: 2 },
      { id: 'connection-to-consolidation', label: 'From Consolidation to Inspection', level: 2 },
      { id: 'what-to-focus-on-next', label: 'What Deserves Attention Next', level: 2 },
      { id: 'builders-note', label: "Builder's Note", level: 2 },
      { id: 'what-i-learned', label: 'What I Learned', level: 2 }
    ],
    content: [
      '### The Shift in Perspective',
      'I had been looking at Tatashi Market one file, feature, and workflow at a time. Then I visualized the codebase.',
      'Seeing the relationships between the application shell, authentication, business workspace, marketplace, backend services, database, inventory, ledger, AI, and other systems gave me a different perspective on what I was actually building.',
      'The diagram didn\'t build the system for me. It helped me see the system.',
      '### The Codebase Visualization',
      'A generated view of the Tatashi Market codebase using GitDiagram shows the primary structural relationships between front-of-house merchant experiences, business operations, exchange protocols, and the canonical persistence layer.',
      '### What Became Visible',
      'Rather than an undifferentiated list of components, the codebase organized into four distinct operational clusters: Product Experience, Marketplace & Trade, Business Operations, and Services & Platform.',
      'This visual representation depicts relationships and boundaries rather than production maturity or completion.',
      '### The Perspective Was the Insight',
      'The useful part wasn\'t the diagram. The useful part was the perspective it created. It forced me to ask:',
      '- What depends on what?',
      '- Where is the authoritative boundary?',
      '- Which systems are actually connected?',
      '- Which parts are core vs. supporting systems?',
      '- Where is complexity accumulating?',
      '- What should I simplify?',
      '- What should I verify next?',
      '- What can wait?',
      '### From Consolidation to Inspection',
      'This reflection follows the backend consolidation completed in late September 2026: moving from divergent runtimes to a unified Express/PostgreSQL core, and now using architecture visualization as an inspection tool to guide our next decisions.',
      '### What I Learned',
      'Code tells me how the pieces are implemented. A system view helps me think about how the pieces relate.',
      'Building a product can make you too close to the individual parts. Stepping back and seeing the whole system can reveal relationships that are difficult to notice when you\'re moving file by file.',
      'Visualization is not validation. But it can be a powerful way to generate better questions.',
      'Building is not only writing code. It is developing better ways to understand what you\'re building.'
    ],
    relatedProjects: ['tatashi-market'],
    relatedArticles: ['tatashi-market-backend-consolidation', 'deconstructing-tatashi-market'],
    relatedMilestones: ['jm-006', 'jm-005', 'jm-003'],
    relatedIdeas: ['b-3', 'b-4']
  }
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'jm-007',
    date: '2026-10-25',
    formattedMonth: 'October 2026',
    title: 'Paused Building Tatashi Market Until Further Notice',
    type: 'decision',
    evidenceLevel: 'OBSERVATION',
    description: 'Paused the building of Tatashi Market until further notice. All prior domain modeling, backend consolidation, and codebase visualization artifacts remain preserved in the archive.',
    context: 'Status: Paused until further notice.',
    relatedProjects: ['tatashi-market'],
    relatedNotes: ['seeing-tatashi-market-as-a-system', 'tatashi-market-backend-consolidation'],
    relatedExperiments: ['exp-001'],
    relatedIdeas: ['b-2', 'b-3'],
    relatedResources: ['res-01'],
    relatedRoute: { page: 'builds', id: 'tatashi-market', label: 'View Project Details' }
  },
  {
    id: 'jm-006',
    date: '2026-10-05',
    formattedMonth: 'October 2026',
    title: 'Visualized Tatashi Market Architecture as a System',
    type: 'breakthrough',
    evidenceLevel: 'OBSERVATION',
    description: 'Visualized the Tatashi Market codebase with GitDiagram. The resulting system view helped me step back from individual files and think more clearly about relationships, boundaries, and what deserves attention next.',
    context: 'Status: Observed / Reflected. Used visualization as a thinking and inspection tool to evaluate architectural boundaries and prioritize what deserves attention next.',
    relatedProjects: ['tatashi-market'],
    relatedNotes: ['seeing-tatashi-market-as-a-system', 'tatashi-market-backend-consolidation'],
    relatedIdeas: ['b-3', 'b-4'],
    relatedRoute: { page: 'notes', id: 'seeing-tatashi-market-as-a-system', label: 'Read System Reflection' }
  },
  {
    id: 'jm-005',
    date: '2026-09-26',
    formattedMonth: 'September 2026',
    title: 'Consolidated Tatashi Market Backend Architecture',
    type: 'breakthrough',
    evidenceLevel: 'PROTOTYPE',
    description: 'Consolidated Tatashi Market from competing Express/FastAPI implementations into a single canonical Express backend with PostgreSQL/Supabase, establishing one request path and authoritative storage boundaries.',
    context: 'Milestone completed: Express is the active backend; Tatashi Market product development remains in progress.',
    relatedProjects: ['tatashi-market'],
    relatedNotes: ['tatashi-market-backend-consolidation', 'deconstructing-tatashi-market'],
    relatedIdeas: ['b-4'],
    relatedRoute: { page: 'notes', id: 'tatashi-market-backend-consolidation', label: 'Read Consolidation Record' }
  },
  {
    id: 'jm-004',
    date: '2026-09-05',
    formattedMonth: 'September 2026',
    title: 'Started EddiPRINCE.com — The Digital Headquarters',
    type: 'project_started',
    evidenceLevel: 'PROTOTYPE',
    description: 'Launched the personal digital headquarters at eddiprince.com to anchor my identity, projects, experiments, and writing as I build from scratch.',
    context: 'Built with a commitment to zero synthetic prestige, meticulous typography, and complete public accountability.',
    relatedNotes: ['the-zero-state'],
    relatedIdeas: ['b-1', 'b-2'],
    relatedRoute: { page: 'notes', id: 'the-zero-state', label: 'Read Manifesto Note' }
  },
  {
    id: 'jm-003',
    date: '2026-09-02',
    formattedMonth: 'September 2026',
    title: 'Formalized Tatashi Market Architecture Spec',
    type: 'breakthrough',
    evidenceLevel: 'PLANNED',
    description: 'Decomposed the core entities for cross-border trade verification: MerchantProfile, VerificationTier, EscrowOrder, and DisputeLog.',
    context: 'Transitioned from informal notebook scribbles to formal domain modeling and state machine charts.',
    relatedProjects: ['tatashi-market'],
    relatedNotes: ['deconstructing-tatashi-market'],
    relatedIdeas: ['b-3'],
    relatedRoute: { page: 'builds', id: 'tatashi-market', label: 'View Project Details' }
  },
  {
    id: 'jm-002',
    date: '2026-08-18',
    formattedMonth: 'August 2026',
    title: 'Framed Lab Experiment #001: Structured Invoice Parsing Protocol',
    type: 'experiment',
    evidenceLevel: 'PLANNED',
    description: 'Outlined the test protocol and structured schema constraints to evaluate whether language models can reliably digitize irregular merchant paper receipts.',
    context: 'Established the architectural principle that probabilistic extraction requires human confirmation for accounting records.',
    relatedProjects: ['tatashi-market'],
    relatedExperiments: ['exp-001'],
    relatedNotes: ['deconstructing-tatashi-market', 'ai-leverage-and-velocity'],
    relatedRoute: { page: 'lab', id: 'exp-001', label: 'Read Experiment Protocol' }
  },
  {
    id: 'jm-001',
    date: '2026-07-15',
    formattedMonth: 'July 2026',
    title: 'The Decision to Build in the Open',
    type: 'decision',
    evidenceLevel: 'IDEA',
    description: 'Made the foundational commitment to reject vanity resume templates and instead document my entire founder trajectory publicly from zero.',
    context: 'Decided that compounding real work and public learning will be the long-term engine of my future companies.',
    relatedNotes: ['the-zero-state'],
    relatedIdeas: ['b-1', 'b-2'],
    relatedResources: ['res-02']
  }
];

export const NOW_DATA: NowData = {
  lastUpdated: 'October 25, 2026',
  building: [
    {
      title: 'Tatashi Market (Paused Until Further Notice)',
      desc: 'Paused the building of Tatashi Market until further notice. Previous architectural specifications and engineering reflections remain available in the Builds archive.',
      linkRoute: 'builds',
      linkId: 'tatashi-market'
    },
    {
      title: 'EddiPRINCE.com Digital Headquarters',
      desc: 'Refining the design system, knowledge archive, and build logs to scale cleanly over the next decade.',
      linkRoute: 'home'
    }
  ],
  learning: [
    {
      title: 'Distributed Systems & Transaction Isolation',
      desc: 'Studying how consensus, two-phase commits, and asynchronous reconciliation function in unreliable network topologies.'
    },
    {
      title: 'Modern AI-Assisted Architecture',
      desc: 'Testing how language model workflows can accelerate conceptual prototyping without eroding technical rigor.'
    }
  ],
  exploring: [
    {
      title: 'Informal African & Cross-Border Trade Corridors',
      desc: 'Analyzing how currency volatility, informal transport hubs, and social networks shape commerce in Lagos, Nairobi, and Accra.'
    },
    {
      title: 'Digital Garden Taxonomy & Knowledge Graph Architecture',
      desc: 'Investigating how personal publications can seamlessly link thoughts, experiments, code commits, and business outcomes.'
    }
  ],
  reading: [
    {
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      status: 'Currently Reading (Chapter 7: Transactions)',
      note: 'Essential foundation for understanding data consistency, replication lag, and partition tolerances.',
      resourceId: 'res-01'
    },
    {
      title: 'Poor Charlie’s Almanack',
      author: 'Charles T. Munger',
      status: 'Continuous Reference',
      note: 'Masterclass on multidisciplinary mental models, cognitive biases, and inversion.'
    }
  ],
  thinkingAbout: [
    'How simple, repeatable habits compound into unassailable advantages over a 10-year horizon.',
    'Why the most critical enterprise problems are socio-technical rather than purely computational.',
    'How to design digital products that treat user attention as a scarce and sacred resource.'
  ],
  next: [
    'Tatashi Market remains paused until further notice while reassessing upcoming build priorities.',
    'Continue documenting systems research, architectural reflections, and foundational learning on EddiPRINCE.com.'
  ]
};

export const RESOURCES: ResourceItem[] = [
  {
    id: 'res-01',
    title: 'Designing Data-Intensive Applications',
    description: 'The definitive handbook on the architectures, trade-offs, and internal mechanics of modern databases and distributed systems.',
    url: 'https://dataintensive.net',
    category: 'BOOKS',
    tags: ['Architecture', 'Distributed Systems', 'Databases', 'Backend'],
    recommendationLevel: 'Essential / Foundation',
    notes: 'Required reading for anyone planning to build data-handling software. Martin Kleppmann demystifies replication, partitioning, transactions, and consensus with unparalleled clarity.',
    relatedProjects: ['tatashi-market'],
    relatedNotes: ['deconstructing-tatashi-market'],
    relatedExperiments: ['exp-003'],
    relatedIdeas: ['b-3']
  },
  {
    id: 'res-02',
    title: 'Paul Graham Essays',
    description: 'Timeless essays on startups, writing, independent thinking, craft, and the nature of ambitious work.',
    url: 'https://paulgraham.com/articles.html',
    category: 'BUSINESS',
    tags: ['Startups', 'Writing', 'Thinking', 'Foundations'],
    recommendationLevel: 'Essential / Foundation',
    notes: 'Particularly "Do Things That Don\'t Scale", "How to Do Great Work", and "Maker\'s Schedule, Manager\'s Schedule". Clean, unpretentious prose.',
    relatedNotes: ['the-zero-state'],
    relatedIdeas: ['b-1', 'b-2']
  },
  {
    id: 'res-03',
    title: 'Crafting Interpreters',
    description: 'A complete handbook on designing and implementing programming languages and compilers from scratch.',
    url: 'https://craftinginterpreters.com',
    category: 'DEVELOPMENT',
    tags: ['Compilers', 'Computer Science', 'Craft', 'Languages'],
    recommendationLevel: 'High Impact',
    notes: 'Bob Nystrom demonstrates what world-class technical pedagogy looks like. Building a tree-walk interpreter and bytecode VM builds deep intuition.',
    relatedExperiments: ['exp-002'],
    relatedIdeas: ['b-5']
  },
  {
    id: 'res-04',
    title: 'Stripe Press',
    description: 'Ideas for progress: books on scientific discovery, economic history, infrastructure, and ambitious engineering.',
    url: 'https://press.stripe.com',
    category: 'BOOKS',
    tags: ['Progress', 'History', 'Engineering', 'Economics'],
    recommendationLevel: 'High Impact',
    notes: 'Titles like "Working in Public" by Nadia Eghbal and "The Revolt of The Public" by Martin Gurri provide rare strategic altitude.',
    relatedProjects: ['tatashi-market'],
    relatedNotes: ['deconstructing-tatashi-market']
  },
  {
    id: 'res-05',
    title: 'Refactoring UI',
    description: 'A practical, developer-friendly guide to visual design, visual hierarchy, spacing, and typography without fluff.',
    url: 'https://refactoringui.com',
    category: 'DESIGN',
    tags: ['UI', 'Visual Hierarchy', 'Typography', 'Frontend'],
    recommendationLevel: 'Essential / Foundation',
    notes: 'Adam Wathan and Steve Schoger break down visual decisions into actionable heuristics that any technical builder can immediately apply.',
    relatedIdeas: ['b-5']
  },
  {
    id: 'res-06',
    title: 'Anthropic Prompt Engineering & Constitutional AI Research',
    description: 'Technical guidance on prompt structuring, chain-of-thought elicitation, and safety boundaries for language models.',
    url: 'https://docs.anthropic.com',
    category: 'AI',
    tags: ['AI', 'Prompt Engineering', 'LLMs', 'Systems'],
    recommendationLevel: 'Field Reference',
    notes: 'Clear, empirical breakdown of system prompt constraints and multi-shot prompting patterns.',
    relatedExperiments: ['exp-001'],
    relatedNotes: ['ai-leverage-and-velocity'],
    relatedIdeas: ['b-4']
  },
  {
    id: 'res-07',
    title: 'Bret Victor — Inventing on Principle',
    description: 'A legendary presentation on creators living by a guiding principle and inventing tools that collapse the feedback loop.',
    url: 'https://worrydream.com',
    category: 'CREATORS',
    tags: ['Invention', 'Human-Computer Interaction', 'Vision', 'Craft'],
    recommendationLevel: 'Essential / Foundation',
    notes: 'Radically reshaped my understanding of what software interfaces can be. Creators need immediate, tactile feedback on what they make.',
    relatedNotes: ['ai-leverage-and-velocity'],
    relatedIdeas: ['b-5']
  },
  {
    id: 'res-08',
    title: 'Tailwind CSS Documentation & Source',
    description: 'A utility-first CSS framework and design system architecture.',
    url: 'https://tailwindcss.com',
    category: 'TOOLS',
    tags: ['CSS', 'Frontend', 'Design Systems', 'Web'],
    recommendationLevel: 'High Impact',
    notes: 'Beyond being a productive CSS utility, studying Tailwind’s design token constraints teaches you the discipline of constrained palettes.',
    relatedExperiments: ['exp-002']
  }
];

// Inverted Search Index for Global Search
export function performGlobalSearch(query: string): SearchResult[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  const results: SearchResult[] = [];

  // Search Projects
  for (const p of PROJECTS) {
    const text = `${p.title} ${p.tagline} ${p.shortDescription} ${p.category} ${p.technologies.join(' ')} ${p.problem} ${p.vision}`.toLowerCase();
    if (text.includes(clean)) {
      results.push({
        id: `project-${p.id}`,
        title: p.title,
        snippet: p.shortDescription,
        type: 'Build',
        targetPage: 'builds',
        targetId: p.id,
        meta: `${p.status} • ${p.category}`
      });
    }
  }

  // Search Field Notes
  for (const n of FIELD_NOTES) {
    const text = `${n.title} ${n.subtitle} ${n.summary} ${n.category} ${n.tags.join(' ')} ${n.content.join(' ')}`.toLowerCase();
    if (text.includes(clean)) {
      results.push({
        id: `note-${n.id}`,
        title: n.title,
        snippet: n.summary,
        type: 'Field Note',
        targetPage: 'notes',
        targetId: n.slug,
        meta: `${n.category} • ${n.readingTime}`
      });
    }
  }

  // Search Lab Experiments
  for (const exp of LAB_EXPERIMENTS) {
    const text = `${exp.title} ${exp.hypothesis} ${exp.objective} ${exp.lesson} ${exp.tags.join(' ')}`.toLowerCase();
    if (text.includes(clean)) {
      results.push({
        id: `lab-${exp.id}`,
        title: exp.title,
        snippet: exp.hypothesis,
        type: 'Lab',
        targetPage: 'lab',
        targetId: exp.id,
        meta: `Status: ${exp.status}`
      });
    }
  }

  // Search Journey Milestones
  for (const m of JOURNEY_MILESTONES) {
    const text = `${m.title} ${m.description} ${m.context || ''} ${m.formattedMonth}`.toLowerCase();
    if (text.includes(clean)) {
      results.push({
        id: `journey-${m.id}`,
        title: m.title,
        snippet: m.description,
        type: 'Journey',
        targetPage: 'journey',
        targetId: m.id,
        meta: `${m.formattedMonth} • ${m.type}`
      });
    }
  }

  // Search Resources
  for (const r of RESOURCES) {
    const text = `${r.title} ${r.description} ${r.notes} ${r.category} ${r.tags.join(' ')}`.toLowerCase();
    if (text.includes(clean)) {
      results.push({
        id: `res-${r.id}`,
        title: r.title,
        snippet: r.description,
        type: 'Resource',
        targetPage: 'resources',
        targetId: r.id,
        meta: `${r.category} • ${r.recommendationLevel}`
      });
    }
  }

  // Search Principles & Ideas
  for (const b of BELIEFS) {
    const text = `${b.principle} ${b.explanation}`.toLowerCase();
    if (text.includes(clean)) {
      results.push({
        id: `idea-${b.id}`,
        title: b.principle,
        snippet: b.explanation,
        type: 'Idea',
        targetPage: 'about',
        targetId: b.id,
        meta: 'Principle / Foundational Stance'
      });
    }
  }

  return results;
}
