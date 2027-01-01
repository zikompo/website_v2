export type ProjectCategory = "web" | "ai-ml" | "systems" | "hardware";

export interface ProjectMedia {
  /** Looping silent preview shown on the project card and initially on the case study page */
  src: string;
  /** Full-length demo video with controls/audio shown on demand */
  fullSrc?: string;
  /** Display duration for the full demo button, e.g. "0:30" */
  fullDuration?: string;
  /** Lightweight poster frame shown while the video loads */
  poster?: string;
  type: "video" | "gif";
}

export interface ProjectCaseStudy {
  /** Brief motivation / problem framing */
  why: string;
  /** Key engineering and architecture highlights */
  highlights: string[];
}

export interface ProjectLink {
  href: string;
  label: string;
  kind: "website" | "github" | "youtube" | "devpost";
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  /** Optional subtle right-hand label when overriding year in tile caption */
  metaLabel?: string;
  category: ProjectCategory;
  featured?: boolean;
  tagline: string;
  description: string;
  /** Looping preview + optional full-length demo recording */
  demoMedia?: ProjectMedia;
  /** Brief case study displayed on /projects/[id] */
  caseStudy?: ProjectCaseStudy;
  technologies: string[];
  isHackathonWinner?: boolean;
  links: ProjectLink[];
}

export const projects: ProjectItem[] = [
  {
    id: "sheet-to-notes",
    title: "Sheet to Notes",
    year: "2026",
    category: "web",
    featured: true,
    tagline: "Falling-notes piano visualizer for MusicXML scores on iPad",
    description:
      "A falling-notes piano visualizer for MusicXML scores, built for practicing on an iPad. Load a MuseScore export and watch the notes fall onto an on-screen keyboard with hand colours, fingering numbers, sustain pedal support, and sampled piano playback.",
    demoMedia: {
      src: "/demos/sheettonotes.mp4",
      fullSrc: "/demos/sheettonotes-full.mp4",
      fullDuration: "0:30",
      poster: "/demos/sheettonotes-poster.jpg",
      type: "video",
    },
    caseStudy: {
      why: "I wanted a Synthesia-style falling-notes practice tool for my iPad that worked straight from MuseScore exports—without subscription paywalls or flaky sheet-music OCR.",
      highlights: [
        "Built a deterministic MusicXML (.mxl/.musicxml) parser that walks staves and voices, merges ties, extracts fingerings and sustain pedals, and maps beats to seconds across tempo changes.",
        "Engineered a Web Audio lookahead scheduler clocked by AudioContext.currentTime driving sampled grand piano audio with pitch-preserving 0.5×–1.5× playback speed and damper-pedal sustain.",
        "Rendered the falling-note lane and keyboard on a single DPR-scaled HTML5 canvas with hand colors, toggleable note/finger labels, live parsed-note inspection, and Supabase-backed song libraries and checkpoints.",
      ],
    },
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Web Audio",
      "Supabase",
    ],
    links: [
      {
        href: "https://sheettonotes.zikorachinedu.com",
        label: "Website",
        kind: "website",
      },
      {
        href: "https://github.com/zikompo/sheet_to_notes",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
  {
    id: "leettrack",
    title: "LeetTrack",
    year: "2026",
    category: "web",
    featured: true,
    tagline: "Offline-first Chrome extension & spaced-repetition tracker for LeetCode",
    description:
      "A Chrome MV3 extension and companion web app that automatically logs LeetCode and NeetCode attempts, schedules FSRS spaced-repetition reviews, tracks pattern mastery, and plans prep around upcoming interview dates.",
    demoMedia: {
      src: "/demos/leettrack.mp4",
      fullSrc: "/demos/leettrack-full.mp4",
      fullDuration: "0:43",
      poster: "/demos/leettrack-poster.jpg",
      type: "video",
    },
    caseStudy: {
      why: "Tracking LeetCode prep in spreadsheets breaks down as soon as you're actually grinding. I built an offline-first extension and dashboard that capture submissions automatically and tell me what to review next.",
      highlights: [
        "Built a Chrome MV3 extension (WXT + React) with page-world interceptors for LeetCode and NeetCode that store attempts, code, and notes locally in IndexedDB, with optional two-way Supabase sync and auto-commits of Accepted solutions to GitHub.",
        "Implemented FSRS spaced repetition, Blind 75 / NeetCode 150 pattern-mastery metrics (retention vs. cold-solve rate), and code diffs between attempts in shared pure-TypeScript core packages.",
        "Added an interview-date planner with a day-by-day pace chart, reviews-only taper days before interviews, a Clue Journal, and a mock-interview log.",
      ],
    },
    technologies: [
      "Next.js",
      "TypeScript",
      "Chrome MV3",
      "WXT",
      "Tailwind CSS",
      "Supabase",
      "IndexedDB",
    ],
    links: [
      {
        href: "https://leetcode.zikorachinedu.com",
        label: "Website",
        kind: "website",
      },
      {
        href: "https://github.com/zikompo/leetcode_tracker",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
  {
    id: "interview-practice",
    title: "Interview Practice",
    year: "2026",
    category: "systems",
    featured: true,
    tagline: "CoderPad-style multi-part interview runner backed by isolated microVMs",
    description:
      "A two-part technical interview practice platform for stdin-to-stdout Python problems across Systems and Algorithms tracks, running untrusted code inside ephemeral Vercel Sandbox microVMs with hidden edge-case and performance suites.",
    demoMedia: {
      src: "/demos/interview-practice.mp4",
      fullSrc: "/demos/interview-practice-full.mp4",
      fullDuration: "0:29",
      poster: "/demos/interview-practice-poster.jpg",
      type: "video",
    },
    caseStudy: {
      why: "Real onsite coding rounds are multi-part stdin/stdout problems with hidden edge cases and strict time complexity limits—not single-function LeetCode snippets. I built a realistic practice workbench to train under interview conditions.",
      highlights: [
        "Executes user Python solutions inside throwaway Vercel Sandbox microVMs (1 vCPU, network blocked, ephemeral per run) rather than inside the web server process.",
        "Keeps expected hidden-test outputs off the sandbox VM completely—the harness returns SHA-256 output hashes, with LeetCode-style Reveal and 'Use as testcase' for the first failing hidden case.",
        "Includes original Part 1 → Part 2 problem tracks (Systems & Algorithms) with 100k-scale perf tests, custom testcases, a 90-minute timer, and browser-persisted solutions.",
      ],
    },
    technologies: [
      "Python",
      "Vercel Sandbox",
      "CodeMirror",
      "WSGI",
      "JavaScript",
    ],
    links: [
      {
        href: "https://interview.zikorachinedu.com",
        label: "Website",
        kind: "website",
      },
      {
        href: "https://github.com/zikompo/interview-practice",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
  {
    id: "google-health-api",
    title: "Health Ledger",
    year: "2027",
    category: "systems",
    featured: true,
    tagline: "Private Fitbit Air dashboard, Google Health v4 sync engine & MCP server",
    description:
      "A private single-user personal biometrics platform pulling Fitbit Air data from the Google Health API v4 into PostgreSQL 16, pairing an editorial React dashboard and BYOK tool-calling fitness chat with a read-only REST API and remote MCP server.",
    demoMedia: {
      src: "/demos/google-health-api.mp4",
      fullSrc: "/demos/google-health-api-full.mp4",
      fullDuration: "0:30",
      poster: "/demos/google-health-api-poster.jpg",
      type: "video",
    },
    caseStudy: {
      why: "After the legacy Fitbit API shut down, I wanted my own durable health ledger, a clean dashboard to explore sleep and recovery trends without clutter, and a secure way for AI assistants to query my history—without handing broad OAuth access to third-party apps.",
      highlights: [
        "Built a durable PostgreSQL 16 sync engine covering 14 Google Health API v4 data types with leased jobs, window-replacement reconciliation, Tink ECDSA P-256 webhook verification, and explicit null-vs-zero coverage so unworn days never distort averages.",
        "Shipped a React 19 + Recharts PWA dashboard with civil-date daily summaries, wake-date sleep stage breakdowns, multi-metric trends that render missing days as genuine gaps, searchable workout details, and source-separated Google vs. local weight logs.",
        "Added a BYOK streaming fitness chat backed by read-only SQL tools and daily budget guardrails alongside a stateless Streamable HTTP MCP server (/mcp), hardened with AES-256-GCM token encryption (AAD + key rotation), Argon2id sessions, and revocable 256-bit Bearer tokens.",
      ],
    },
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express 5",
      "PostgreSQL",
      "Recharts",
      "Google Health API v4",
      "MCP",
    ],
    links: [],
  },
  {
    id: "multiplayer-wordle",
    title: "Wordle Royale",
    year: "2026",
    category: "web",
    featured: true,
    tagline: "Head-to-head Wordle lobbies with live opponent grids",
    description:
      "Multiplayer Wordle clone where up to seven players share a lobby code and race through the same puzzle. Live opponent grids show greens and yellows as they land, with optional timed rounds, live spectating, and a session leaderboard scored on guesses used.",
    demoMedia: {
      src: "/demos/wordle.mp4",
      fullSrc: "/demos/wordle-full.mp4",
      fullDuration: "0:27",
      poster: "/demos/wordle-poster.jpg",
      type: "video",
    },
    caseStudy: {
      why: "Daily Wordle is fun solo, so I built a real-time multiplayer version where friends can join a shared lobby code and race through the exact same word head-to-head.",
      highlights: [
        "Built an Express + Socket.IO backend handling real-time lobby lifecycles, server-authoritative guess validation, reconnection state, and optional countdown rounds for up to seven players.",
        "Streams live color-coded opponent mini-grids as guesses land—without leaking letters—alongside post-solve spectating and a multi-round leaderboard scored by guesses used.",
        "Shipped a responsive React 19 + Tailwind CSS v4 frontend deployed on Vercel (with the WebSocket server on Railway) featuring animated tile flips and end-of-round comparison grids.",
      ],
    },
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express",
      "Socket.IO",
    ],
    links: [
      {
        href: "https://wordle.zikorachinedu.com",
        label: "Website",
        kind: "website",
      },
      {
        href: "https://github.com/zikompo/wordle-clone",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
  {
    id: "quest",
    title: "Quest",
    year: "2026",
    category: "ai-ml",
    tagline: "RPG for personal development backed by a 5-agent AI party",
    description:
      "An RPG that gamifies personal development by turning life goals into quests. Pick one of six classes, earn XP across six core stats, and get guidance from an AI party of five specialized agents that surface opportunities, financial advice, and tool recommendations.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "MongoDB",
      "LangChain",
      "LangGraph",
      "NextAuth.js",
      "Framer Motion",
    ],
    links: [
      {
        href: "https://www.sololeveling.tech",
        label: "Website",
        kind: "website",
      },
      {
        href: "https://youtu.be/M5LP0WvI9iQ",
        label: "Demo",
        kind: "youtube",
      },
      {
        href: "https://devpost.com/software/quest-jrow9d",
        label: "Devpost",
        kind: "devpost",
      },
      {
        href: "https://github.com/nathancmaniego/UofTHacks13",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
  {
    id: "lumen",
    title: "Lumen",
    year: "2025",
    metaLabel: "Winner · 2025",
    category: "ai-ml",
    tagline: "AI mental wellness companion with therapeutic mini-games",
    description:
      "Lumen is a mental wellness companion app that analyzes user emotions and provides therapeutic mini-games for personalized emotional support and trend tracking.",
    technologies: [
      "React",
      "Vite",
      "Gemini API",
      "TypeScript",
      "MongoDB",
      "Unity",
      "Framer Motion",
    ],
    isHackathonWinner: true,
    links: [
      {
        href: "https://devpost.com/software/lumen-qsgcn4",
        label: "Devpost",
        kind: "devpost",
      },
    ],
  },
  {
    id: "pothole-risk-assessor",
    title: "Pot-Hole Risk Assessor",
    year: "2025",
    metaLabel: "Winner · 2025",
    category: "hardware",
    tagline: "Sub-surface sensor unit predicting road pothole formation",
    description:
      "Hardware creation designed to sit underground beneath high-traffic roads and assess the likelihood of a pothole forming by continuously gathering environmental and structural sensor data.",
    technologies: ["Arduino", "C++", "Sensors"],
    isHackathonWinner: true,
    links: [
      {
        href: "https://youtu.be/Lw7XOLuH0Jc",
        label: "Demo",
        kind: "youtube",
      },
      {
        href: "https://devpost.com/software/pot-hole-risk-assessor",
        label: "Devpost",
        kind: "devpost",
      },
    ],
  },
  {
    id: "heritrace",
    title: "Heritrace",
    year: "2025",
    category: "web",
    tagline: "Explore cultural and geographic roots behind your name",
    description:
      "A web application that traces where you're from based on your name, combining etymology, regional history, and interactive visualization.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Stripe",
      "Prisma",
    ],
    links: [
      {
        href: "https://github.com/arsencameron/deerhacks25",
        label: "GitHub",
        kind: "github",
      },
      {
        href: "https://youtu.be/OO03esVLhNg",
        label: "Demo",
        kind: "youtube",
      },
      {
        href: "https://devpost.com/software/heritrace",
        label: "Devpost",
        kind: "devpost",
      },
    ],
  },
  {
    id: "locateable",
    title: "LocateAble",
    year: "2025",
    category: "web",
    tagline: "Accessibility ratings and reviews layered over Google Maps",
    description:
      "LocateAble fosters inclusivity by allowing users to post reviews, rate, and search for locations on Google Maps based on accessibility across a wide range of perspectives.",
    technologies: [
      "React",
      "PostgreSQL",
      "Gemini API",
      "Google Maps API",
      "Python",
      "Supabase",
      "Flask",
    ],
    links: [
      {
        href: "https://github.com/arsencameron/uofthacks12",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
  {
    id: "trading-simulator",
    title: "Trading Simulator",
    year: "2025",
    category: "ai-ml",
    tagline: "Stock trading sandbox with a custom ML prediction engine",
    description:
      "A stock trading simulator with an ML prediction engine enabling users to test custom models against real-time market data.",
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "NumPy",
      "React",
      "Node.js",
      "MongoDB",
    ],
    links: [
      {
        href: "https://github.com/zikompo/Trading_Simulator",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
  {
    id: "sokoban",
    title: "Sokoban in RISC-V",
    year: "2024",
    category: "systems",
    tagline: "Classic Sokoban puzzle game written in RISC-V 32 Assembly",
    description:
      "A complete, playable implementation of the classic Sokoban puzzle game written from scratch in RISC-V 32 Assembly.",
    technologies: ["Assembly", "RISC-V 32"],
    links: [
      {
        href: "https://youtu.be/mxxnWkp0m3U",
        label: "Demo",
        kind: "youtube",
      },
    ],
  },
  {
    id: "paint-application",
    title: "Paint Application",
    year: "2024",
    category: "systems",
    tagline: "Desktop vector & raster drawing app built in JavaFX",
    description:
      "A desktop paint application built with Java and JavaFX supporting custom brushes, geometric primitives, undo/redo history, and canvas export.",
    technologies: ["Java", "JavaFX"],
    links: [
      {
        href: "https://youtu.be/l3glq9MeplM",
        label: "Demo",
        kind: "youtube",
      },
    ],
  },
  {
    id: "salary-prediction",
    title: "Salary Prediction Model",
    year: "2024",
    category: "ai-ml",
    tagline: "Regression pipeline estimating compensation from career signals",
    description:
      "A machine learning pipeline for predicting salaries based on highest level of educational attainment, job title, demographic features, and years of experience.",
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "NumPy",
      "Seaborn",
    ],
    links: [
      {
        href: "https://github.com/zikompo/Salary-ML-Model",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
  {
    id: "loan-prediction",
    title: "Loan Prediction Model",
    year: "2024",
    category: "ai-ml",
    tagline: "Classification model forecasting loan default probability",
    description:
      "A supervised classification model predicting the likelihood that an applicant will default on a loan using numerical and categorical financial features.",
    technologies: [
      "Python",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "NumPy",
      "Seaborn",
    ],
    links: [
      {
        href: "https://github.com/zikompo/Loan_ML_Model",
        label: "Source Code",
        kind: "github",
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
