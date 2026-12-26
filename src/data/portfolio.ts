export type ProjectCategory = 'All' | 'Systems' | 'Frontend' | 'AI Tools';

export interface ProjectItem {
  id: string;
  indexLabel?: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  summary: string;
  impact: string;
  impactTone: 'cobalt' | 'vermilion' | 'emerald' | 'purple';
  stack: string[];
  image?: string;
  poster?: {
    bg: string;
    accent: string;
    ink: string;
    motif: 'rings' | 'bars' | 'grid';
    label: string;
  };
  repoUrl: string;
  liveUrl: string;
  liveLabel?: string;
  problem: string;
  approach: string;
  highlights: string[];
}

export type ContributionCategory = 'All' | 'Performance' | 'Core Fixes' | 'Docs & DX';

export interface OpenSourceItem {
  id: string;
  repo: string;
  org: string;
  category: Exclude<ContributionCategory, 'All'>;
  prs: number;
  year: string;
  headline: string;
  impact: string;
  detail: string;
  prRefs: string[];
  url: string;
}

export interface HackathonItem {
  id: string;
  name: string;
  placement: string;
  year: string;
  teamSize: string;
  project: string;
  brief: string;
  highlight: string;
  stack: string[];
  takeaway: string;
  postUrl?: string;
  keywords?: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  score?: string;
  honors?: string;
  coursework: string[];
  leadership?: string;
}

export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  shortLabel: string;
  headline: string;
  body: string;
  highlight: string;
  lesson: string;
  tone: 'cobalt' | 'vermilion' | 'emerald';
}

export type MovieGenre = 'All' | 'Movies' | 'Series' | 'Animation';

export interface MoviePick {
  id: string;
  indexLabel?: string;
  title: string;
  creatorLabel: 'Directed by' | 'Created by';
  director: string;
  year: string;
  runtime: string;
  genre: Exclude<MovieGenre, 'All'>;
  subgenre: string;
  hook: string;
  whyWatch: string;
  bestFor: string;
  posterImage: string;
}

export const PROFILE = {
  firstName: 'Bibhabasu',
  fullName: 'Bibhabasu Bismay Ku. Naik',
  role: 'Full-Stack & Systems Engineer',
  location: 'Odisha, India',
  availability: 'Open to relocate',
  email: 'bismaybibhabasu33@gmail.com',
  githubUrl: 'https://github.com/its-bismay',
  linkedinUrl: 'https://www.linkedin.com/in/bismay-kumar',
  instagramUrl: 'https://www.instagram.com/bismay_11',
  moctaleUrl: 'https://www.moctale.in/u/bibhabasu_11',
  resumeUrl: '/resume/resume.pdf',
  portrait: '/profile.jpg',
  cinemaStill: '/src/assets/images/cinema_editorial_still_1797614232558.jpg',
  proofStats: [
    {
      value: '3×',
      label: 'Hackathon Winner',
      note: 'First place and podium finishes across 36-hour national builds.',
      tone: 'vermilion' as const,
    },
    {
      value: '300+',
      label: 'LeetCode Solved',
      note: 'Data structures, algorithms, and competitive problem solving.',
      tone: 'emerald' as const,
    },
    {
      value: '10+',
      label: 'Shipped Projects',
      note: 'Hosted web apps, developer tools, and full-stack builds.',
      tone: 'cobalt' as const,
    },
    {
      value: '—',
      label: 'GitHub Active Days',
      note: 'Days with GitHub contributions this year.',
      tone: 'cobalt' as const,
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sketcher',
    title: 'Sketcher',
    category: 'AI Tools',
    year: '2026',
    summary: 'AI-native workspace generating architecture diagrams, database schemas, and design docs from a single prompt.',
    impact: 'Diagrams, schemas & docs in 1 prompt',
    impactTone: 'purple',
    stack: ['Next.js', 'JavaScript', 'React', 'AI Agents'],
    image: '/images/sketcher.jpg',
    repoUrl: 'https://github.com/its-bismay/sketcher',
    liveUrl: 'https://sketcher-ashen.vercel.app/',
    problem: 'Engineers spend hours switching between docs, ER tools, and whiteboards just to keep system designs in sync.',
    approach: 'Built a split-pane workspace where an AI agent invokes structured tool calls (create_table, connect_tables, write_document) to stream live schemas, interactive canvas nodes, and design docs together.',
    highlights: [
      'Generates architecture diagrams, normalized database schemas, and design docs from one prompt.',
      'Interactive schema canvas with typed columns, primary/foreign-key links, and live editing.',
      'Synchronized design document and canvas view with step-by-step agent execution.',
    ],
  },
  {
    id: 'pixelpool',
    title: 'PixelPool',
    category: 'Systems',
    year: '2026',
    summary: 'Bulk image processing pipeline resizing up to 100 JPEG/PNGs concurrently via a Go worker pool, Neon Postgres, and R2.',
    impact: '4.87× speedup · 100/100 batch E2E',
    impactTone: 'emerald',
    stack: ['Go', 'React', 'TypeScript', 'PostgreSQL', 'Cloudflare R2', 'SSE'],
    image: '/images/pixelpool.jpg',
    repoUrl: 'https://github.com/its-bismay/pixelpool',
    liveUrl: 'https://frontend-orpin-psi-32.vercel.app/',
    problem: 'Batch-resizing user-uploaded images synchronously blocks HTTP handlers, while naive goroutine spawning risks OOM spikes and lost jobs on restart.',
    approach: 'Built a bounded Go worker pool backed by Neon PostgreSQL durable queues and private Cloudflare R2 storage, streaming live progress over SSE with per-image timeouts and signed download URLs.',
    highlights: [
      'Processes up to 100 images per batch into 1280px, 640px, and 320px JPEGs without upscaling.',
      '4.87× imaging speedup with 8 workers (193.22 images/s) and 171/171 Go race-detector tests passing.',
      'Verified 100/100 cloud batch completion (300 R2 outputs) with live SSE progress and cancellation.',
    ],
  },
  {
    id: 'relay-support',
    title: 'Support Agent',
    category: 'AI Tools',
    year: '2026',
    summary: 'Multilingual AI support triage and drafting pipeline with deterministic human-review escalation.',
    impact: 'Auditable triage & safe escalation',
    impactTone: 'emerald',
    stack: ['FastAPI', 'LangGraph', 'React', 'pgvector', 'Jev', 'Gemini'],
    image: '/images/relay-support.jpg',
    repoUrl: 'https://github.com/its-bismay/relay-support',
    liveUrl: 'https://github.com/user-attachments/assets/f497267b-7ae8-48ff-9fc6-99b96f0ad096',
    liveLabel: 'Watch Demo',
    problem: 'Customer support messages are often multilingual or ambiguous, and asking a single LLM to classify, route, and reply mixes policy decisions with text generation.',
    approach: 'Separated semantic triage (Jev evaluating 9 structured intent, urgency, and risk signals) from retrieval (Jina v3 + pgvector over 1,753 historical pairs) and Gemini draft generation inside a LangGraph pipeline with deterministic human-review escalation.',
    highlights: [
      'Evaluates 9 structured intent, urgency, and risk signals before generating any reply.',
      'Retrieves top-5 historical conversations via Jina v3 embeddings and pgvector cosine similarity.',
      'Interactive React playground exposes every stage from triage probabilities to routing.',
    ],
  },
  {
    id: 'pdf-voice-agent',
    title: 'Voice PDF Agent',
    category: 'AI Tools',
    year: '2026',
    summary: 'Multilingual PDF-grounded voice agent supporting English, Hindi, and Hinglish with stage-by-stage latency benchmarks.',
    impact: '100% grounding · 1.4% speech WER',
    impactTone: 'vermilion',
    stack: ['Python', 'Streamlit', 'Sarvam AI', 'Gemini', 'PyPDF'],
    image: '/images/pdf-voice-agent.png',
    repoUrl: 'https://github.com/its-bismay/pdf-voice-agent',
    liveUrl: 'https://pdf-voice-agent-sarvam.streamlit.app/',
    problem: 'Support teams repeatedly answer the same policy and FAQ questions, and most voice AI demos hide latency, grounding accuracy, and human-escalation behavior.',
    approach: 'Wired Sarvam Saaras v4 STT and Bulbul v4-flash TTS around Gemini 3.5 Flash-Lite with PDF grounding, function-called escalation, and an in-app benchmark suite measuring p50/p95 stage timings.',
    highlights: [
      '100% pass rate on PDF grounding (12/12), hallucination resistance (5/5), and multilingual (5/5) evals.',
      '1.4% mean word error rate across synthetic English and Hindi speech round-trips.',
      'Tracks per-turn STT, LLM, and TTS latency live in the Streamlit UI.',
    ],
  },
  {
    id: 'leetcode-stats-api',
    title: 'LeetCode Stats API',
    category: 'Systems',
    year: '2026',
    summary: 'Async FastAPI REST service serving LeetCode problem counts, contest ratings, and topic stats.',
    impact: 'Parallel GraphQL via asyncio',
    impactTone: 'cobalt',
    stack: ['Python', 'FastAPI', 'httpx', 'Pydantic'],
    image: '/images/leetcode-stats-api.png',
    repoUrl: 'https://github.com/its-bismay/leetcode-stats-api',
    liveUrl: 'https://leetcode-stats-api-five.vercel.app',
    problem: 'LeetCode does not expose a clean public REST API for user profiles, forcing portfolios and dashboards to write brittle GraphQL queries.',
    approach: 'Built a typed FastAPI service with httpx and Pydantic that fires GraphQL queries in parallel via asyncio.gather and serves clean REST endpoints with auto Swagger docs.',
    highlights: [
      'Exposes /all, /basic, /contest, and /topics endpoints under /api/v1/leetcode/{username}.',
      'Fetches user profile and contest data concurrently using asyncio.gather and httpx.',
      'Interactive OpenAPI 3.1 / Swagger UI documentation deployed on Vercel.',
    ],
  },
];

export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    id: 'oss-1',
    repo: 'foliojs/png.js',
    org: 'Open Source · Merged',
    category: 'Core Fixes',
    prs: 1,
    year: '2026',
    headline: 'Exposed unpackPaletteIndices() for 1-, 2-, and 4-bit indexed PNGs',
    impact: 'Merged · Unblocked PDFKit #1638',
    detail: 'Added unpackPaletteIndices() so consumers like PDFKit can extract one palette index per pixel from byte-packed scanlines when building tRNS transparency masks.',
    prRefs: ['#128'],
    url: 'https://github.com/foliojs/png.js/pull/128',
  },
  {
    id: 'oss-2',
    repo: 'foliojs/pdfkit',
    org: 'Open Source · Merged',
    category: 'Core Fixes',
    prs: 1,
    year: '2026',
    headline: 'Fixed soft-mask transparency for indexed PNGs with packed palette indices',
    impact: 'Merged · Fixes #1638',
    detail: 'Replaced byte-per-pixel reads with unpackPaletteIndices() when building PNG soft masks for issue #1638 so low-bit-depth indexed images render without missing pixels.',
    prRefs: ['#1925'],
    url: 'https://github.com/foliojs/pdfkit/pull/1925',
  },
  {
    id: 'oss-3',
    repo: 'Innoreva-2k21/Official_Website',
    org: 'Technical Club · Merged',
    category: 'Docs & DX',
    prs: 1,
    year: '2025',
    headline: 'Updated contact form logic and wired SheetDB API persistence',
    impact: 'Live on club website',
    detail: 'Cleaned up form validation logic and integrated the SheetDB API to persist contact submissions from the official technical club website.',
    prRefs: ['#4'],
    url: 'https://github.com/Innoreva-2k21/Official_Website/pull/4',
  },
  {
    id: 'oss-4',
    repo: 'Innoreva-2k21/Official_Website',
    org: 'Technical Club · Merged',
    category: 'Core Fixes',
    prs: 1,
    year: '2025',
    headline: 'Enabled mobile event-page navigation and resolved Nav.js errors',
    impact: 'Fixed mobile navigation flow',
    detail: 'Added click-handler navigation from month.js to the event page on mobile viewports and fixed runtime issues in Nav.js.',
    prRefs: ['#7'],
    url: 'https://github.com/Innoreva-2k21/Official_Website/pull/7',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'hk-1',
    name: 'HackHorizon AJU 2.0',
    placement: '2nd Place · Runner-Up',
    year: '2026',
    teamSize: 'Team Build',
    project: 'CitizenBridge',
    brief: 'Full-stack platform simplifying complex government and legal procedures with a RAG pipeline (Docling, Jina API, Qdrant, Gemini) returning step-by-step guidance in a flow UI.',
    highlight: 'Built the entire Express backend, RAG pipeline, and Clerk-to-MongoDB webhook sync',
    stack: ['React', 'Express', 'MongoDB', 'Qdrant', 'Docling', 'Gemini', 'Inngest'],
    takeaway: 'Synced Clerk auth with MongoDB using webhooks and Inngest background jobs after 3 hours of intense debugging under a 24-hour clock.',
    postUrl: 'https://lnkd.in/p/ddujpxYd',
    keywords: ['RAG pipeline', 'webhooks and Inngest'],
  },
  {
    id: 'hk-2',
    name: 'Agentic Premier League · GDG Ranchi',
    placement: '3rd Place · Podium Finish',
    year: '2026',
    teamSize: 'Team of 3',
    project: 'IPL Akinator',
    brief: 'IPL-themed Akinator app that predicts IPL players from user responses using filtering logic combined with the Google Gemini API and Firebase.',
    highlight: 'Debugged live Vercel & Firebase deployment issues during judging to secure 3rd place',
    stack: ['React', 'TypeScript', 'Gemini API', 'Firebase', 'Vercel'],
    takeaway: 'Fixed Firebase custom-domain auth redirects and vercel.json API routing live as judging began to secure 3rd place.',
    postUrl: 'https://lnkd.in/p/dRCrRdz3',
    keywords: ['Google Gemini API', '3rd place'],
  },
  {
    id: 'hk-3',
    name: 'Pravardhan 2025 · EE Society, NIT Jamshedpur',
    placement: '1st Place · Overall Winner',
    year: '2025',
    teamSize: 'Team Build',
    project: 'E-Commerce Platform',
    brief: 'Built a full-stack e-commerce platform with the MERN stack for the annual competition organized by the Electrical Engineering Society of NIT Jamshedpur, owning the entire backend.',
    highlight: '1st place finish building the complete MERN backend',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    takeaway: 'Architected the complete Express and MongoDB backend—REST APIs, schemas, and auth—end-to-end under competition deadlines.',
    keywords: ['MERN stack', 'entire backend'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'National Institute of Technology, Jamshedpur',
    degree: 'B.Tech in Electrical Engineering',
    period: '2023 – June 2027 (Expected)',
    location: 'Jamshedpur, India',
    coursework: [
      'Programming with C',
      'Data Structures & Algorithms',
      'Operating Systems',
      'Microprocessors & Systems',
    ],
  },
  {
    institution: 'Saraswati Vidya Mandir Residential, Keshavdham',
    degree: 'Class XII (Higher Secondary) · Information Technology',
    period: '2020 – 2022',
    location: 'Cuttack, India',
    score: '86%',
    coursework: ['HTML', 'CSS', 'Networking', 'Java Basics'],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'ch-1',
    year: '2023',
    shortLabel: 'First Website',
    title: 'I just wanted to build my own anime streaming site.',
    headline: 'While everyone else started with DSA, I picked web development.',
    body: 'In late 2023, my love for movies and anime pushed me to build a Netflix-style streaming site of my own. That single goal got me hooked on HTML, CSS, and JavaScript—learning by building pages I actually wanted to use.',
    highlight: 'Nov–Dec 2023 · HTML, CSS & JavaScript',
    lesson: 'Start with something you genuinely want to see exist.',
    tone: 'cobalt',
  },
  {
    id: 'ch-2',
    year: '2024',
    shortLabel: 'Clubs & Web',
    title: 'That curiosity got me into my college web teams.',
    headline: 'Joined Innoreva and Daksh as a web team member at NIT Jamshedpur.',
    body: 'Because of the projects I had built, I was selected for Innoreva—our college technical club—and the Daksh web team. Working alongside seniors, I helped host hackathons, ship event pages, and contribute to the college website.',
    highlight: 'Web Team · Innoreva & Daksh',
    lesson: 'Building with seniors turns solo curiosity into real teamwork.',
    tone: 'emerald',
  },
  {
    id: 'ch-3',
    year: '2025',
    shortLabel: 'Full Stack & Win',
    title: 'Went full-stack and won my first hackathon.',
    headline: 'Learned React, Redux, Node, Express, TypeScript, Prisma & PostgreSQL.',
    body: 'I spent 2025 going deeper into full-stack engineering—picking up React, Redux, Node.js, Express, TypeScript, Prisma, and Postgres. My teammate Ayush and I also competed in Pravardhan by the Electrical Engineering Society and secured 1st place.',
    highlight: '1st Place · Pravardhan (EES, NIT Jamshedpur)',
    lesson: 'Shipping under pressure shows you how much you actually know.',
    tone: 'vermilion',
  },
  {
    id: 'ch-4',
    year: '2026',
    shortLabel: 'DSA & Agentic AI',
    title: 'Now pairing DSA discipline with agentic AI.',
    headline: 'Learned Python, solved 300+ DSA problems, and won two more hackathons.',
    body: 'This year I picked up Python, locked in on DSA for placements with 300+ problems solved, and started building with agentic AI. Along the way, my team won two hackathons—including a 2nd place runner-up finish at a national-level hackathon.',
    highlight: '300+ DSA solved · 2 hackathon podiums',
    lesson: 'Strong fundamentals and fast execution belong together.',
    tone: 'cobalt',
  },
];

export const MOVIES: MoviePick[] = [
  {
    id: 'mv-interstellar',
    title: 'Interstellar',
    creatorLabel: 'Directed by',
    director: 'Christopher Nolan',
    year: '2014',
    runtime: '169 min',
    genre: 'Movies',
    subgenre: 'Sci-Fi · Drama',
    hook: 'Time, gravity, and human connection across the stars.',
    whyWatch: 'Hans Zimmer’s organ score, grounded astrophysics, and the emotional weight of every lost hour make it a benchmark for ambitious cinema.',
    bestFor: 'Biggest screen & best headphones you have',
    posterImage: '/images/cinema/interstellar.jpg',
  },
  {
    id: 'mv-martian',
    title: 'The Martian',
    creatorLabel: 'Directed by',
    director: 'Ridley Scott',
    year: '2015',
    runtime: '144 min',
    genre: 'Movies',
    subgenre: 'Sci-Fi · Survival',
    hook: 'Stranded on Mars with only wit, science, and duct tape.',
    whyWatch: 'Pure problem-solving optimism — every obstacle feels like debugging in real life, told with sharp humor and crisp pacing.',
    bestFor: 'When you need energy to tackle a tough problem',
    posterImage: '/images/cinema/the_martian.jpg',
  },
  {
    id: 'mv-shawshank',
    title: 'The Shawshank Redemption',
    creatorLabel: 'Directed by',
    director: 'Frank Darabont',
    year: '1994',
    runtime: '142 min',
    genre: 'Movies',
    subgenre: 'Drama',
    hook: 'Patience, friendship, and hope inside concrete walls.',
    whyWatch: 'Zero wasted scenes and one of the most rewarding payoffs in film history. It quietly reminds you how compounding small efforts changes everything.',
    bestFor: 'Timeless late-night rewatch',
    posterImage: '/images/cinema/shawshank.jpg',
  },
  {
    id: 'mv-baahubali',
    title: 'Baahubali: The Beginning',
    creatorLabel: 'Directed by',
    director: 'S. S. Rajamouli',
    year: '2015',
    runtime: '159 min',
    genre: 'Movies',
    subgenre: 'Epic · Action',
    hook: 'Mythic world-building and unapologetic theatrical scale.',
    whyWatch: 'Rajamouli stages every frame like a giant comic panel — from the waterfall climb to the Mahishmati reveal, the craft and music hit hard.',
    bestFor: 'High-volume movie night with friends',
    posterImage: '/images/cinema/baahubali.jpg',
  },
  {
    id: 'sr-dark',
    title: 'Dark',
    creatorLabel: 'Created by',
    director: 'Baran bo Odar & Jantje Friese',
    year: '2017–2020',
    runtime: '3 Seasons · 26 Ep',
    genre: 'Series',
    subgenre: 'Sci-Fi · Thriller',
    hook: 'The tightest time-loop puzzle ever put on television.',
    whyWatch: 'Every single character, date, and callback locks together like clockwork across three seasons without losing its melancholic heart.',
    bestFor: 'When you want to take notes while watching',
    posterImage: '/images/cinema/dark.jpg',
  },
  {
    id: 'sr-silo',
    title: 'Silo',
    creatorLabel: 'Created by',
    director: 'Graham Yost',
    year: '2023–2026',
    runtime: '3 Seasons · 30 Ep',
    genre: 'Series',
    subgenre: 'Sci-Fi · Mystery',
    hook: 'Ten thousand people buried underground with one forbidden question.',
    whyWatch: 'Claustrophobic production design, slow-burn tension, and a sharp detective core that makes every episode end on an irresistible hook.',
    bestFor: 'Weekend mystery binge',
    posterImage: '/images/cinema/silo.jpg',
  },
  {
    id: 'an-arcane',
    title: 'Arcane',
    creatorLabel: 'Created by',
    director: 'Christian Linke & Alex Yee',
    year: '2021–2024',
    runtime: '2 Seasons · 18 Ep',
    genre: 'Animation',
    subgenre: 'Steampunk · Drama',
    hook: 'Every single paused frame looks like a painted gallery piece.',
    whyWatch: 'Fortiche blends 3D motion with hand-painted brushwork and fearless editing. Even without playing the game, the sister story hits hard.',
    bestFor: 'Studying visual storytelling & motion craft',
    posterImage: '/images/cinema/arcane.jpg',
  },
  {
    id: 'an-naruto',
    title: 'Naruto',
    creatorLabel: 'Created by',
    director: 'Masashi Kishimoto',
    year: '2002–2007',
    runtime: '220 Episodes',
    genre: 'Animation',
    subgenre: 'Action · Adventure',
    hook: 'A loud underdog who refuses to quit on himself or his friends.',
    whyWatch: 'The soundtrack, Chunin Exams, and relentless persistence shaped how I think about discipline. Skip fillers and it still hits like magic.',
    bestFor: 'Long-haul comfort & motivation',
    posterImage: '/images/cinema/naruto.jpg',
  },
];
