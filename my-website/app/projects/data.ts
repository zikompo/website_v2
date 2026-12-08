import { StaticImageData } from "next/image";
import SheetToNotes from "@/app/components/icons/sheettonotes.png";
import Wordle from "@/app/components/icons/wordle.png";
import Quest from "@/app/components/icons/quest.png";
import Lumen from "@/app/components/icons/lumen.png";
import Pothole from "@/app/components/icons/pothole.jpg";
import Heritrace from "@/app/components/icons/Heritrace.png";
import Salary from "@/app/components/icons/salary.png";
import Loan from "@/app/components/icons/loan.png";
import LocateAble from "@/app/components/icons/locateable.jpg";
import Sokoban from "@/app/components/icons/sokoban.png";
import Paint from "@/app/components/icons/paint.png";
import Trading from "@/app/components/icons/trading.jpeg";

export type ProjectCategory = "web" | "ai-ml" | "systems" | "hardware";

export interface ProjectMedia {
  /** Path under /public/demos/, e.g. "/demos/sheettonotes.mp4" or "/demos/wordle.gif" */
  src: string;
  type: "video" | "gif";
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
  imageUrl: StaticImageData;
  /**
   * Drop a .gif, .mp4, or .webm file into public/demos/ and set `demoMedia`
   * to display a looping recording directly inside the card and detail modal.
   */
  demoMedia?: ProjectMedia;
  /** Built-in lightweight animated preview used when demoMedia is not yet supplied */
  livePreview?: "sheettonotes" | "wordle";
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
      "A falling-notes piano visualizer for MusicXML scores, built for practicing on an iPad. Load a MuseScore export and watch the notes fall onto an on-screen keyboard with hand colours, fingering numbers, and sampled piano playback.",
    imageUrl: SheetToNotes,
    livePreview: "sheettonotes",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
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
    id: "multiplayer-wordle",
    title: "Multiplayer Wordle",
    year: "2026",
    category: "web",
    featured: true,
    tagline: "Head-to-head Wordle lobbies with live opponent grids",
    description:
      "Multiplayer Wordle clone where up to seven players share a lobby code and race through the same puzzle. Live opponent grids show greens and yellows as they land, with optional timed rounds and a session leaderboard scored on guesses used.",
    imageUrl: Wordle,
    livePreview: "wordle",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express"],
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
    featured: true,
    tagline: "RPG for personal development backed by a 5-agent AI party",
    description:
      "An RPG that gamifies personal development by turning life goals into quests. Pick one of six classes, earn XP across six core stats, and get guidance from an AI party of five specialized agents that surface opportunities, financial advice, and tool recommendations.",
    imageUrl: Quest,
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
    featured: true,
    tagline: "AI mental wellness companion with therapeutic mini-games",
    description:
      "Lumen is a mental wellness companion app that analyzes user emotions and provides therapeutic mini-games for personalized emotional support and trend tracking.",
    imageUrl: Lumen,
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
    imageUrl: Pothole,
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
    imageUrl: Heritrace,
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
    imageUrl: LocateAble,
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
    imageUrl: Trading,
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
    imageUrl: Sokoban,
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
    imageUrl: Paint,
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
    imageUrl: Salary,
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
    imageUrl: Loan,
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
