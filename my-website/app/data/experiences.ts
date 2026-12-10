import { StaticImageData } from "next/image";
import BorderPassLogo from "@/app/components/icons/BorderPassNew.png";
import UofTAILogo from "@/app/components/icons/UofTAI_Logo.png";
import RiskLabLogo from "@/app/components/icons/RiskLab.png";
import OntarioLogo from "@/app/components/icons/ontario.png";
import OntarioDarkLogo from "@/app/components/icons/ontario-dark.png";
import WealthSeedLogo from "@/app/components/icons/WealthseedLogo.jpg";
import SharpeLogo from "@/app/components/icons/sharpe.webp";
import EcobankLogo from "@/app/components/icons/EcobankLogo.png";

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  logo: StaticImageData;
  logoDark?: StaticImageData;
  lightLogoBg?: boolean;
  date: string;
  tagline?: string;
  description?: string[];
  href?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: "borderpass",
    title: "Software Developer",
    company: "BorderPass",
    logo: BorderPassLogo,
    date: "May 2026 – Present",
    tagline: "AI-powered immigration legaltech platform",
    description: [
      "Replaced a single consent modal with staged server-side capture; signup consent rose from 68% to 75%.",
      "Scaled IRCC status tracking from 2 application types to 31, merging 4 duplicate React components into one.",
      "Gated biometrics payment-state changes behind a 13-rule authorization layer with structured audit logs.",
    ],
    href: "https://borderpass.ai",
  },
  {
    id: "uoft-ai",
    title: "Web Developer",
    company: "UofT AI",
    logo: UofTAILogo,
    date: "Jan – Mar 2026",
    tagline: "Student AI research & conference web platform",
    href: "https://uoft.ai",
  },
  {
    id: "risklab",
    title: "Research Assistant",
    company: "RiskLab",
    logo: RiskLabLogo,
    date: "May 2025 – Jan 2026",
    tagline: "Quantitative & financial risk research at UofT",
    href: "https://risklab.ca",
  },
  {
    id: "ops",
    title: "Software Engineering Intern",
    company: "Ontario Public Service",
    logo: OntarioLogo,
    logoDark: OntarioDarkLogo,
    date: "May – Aug 2025",
    tagline: "Internal collaboration platform",
    description: [
      "Built a full-stack collaboration platform for OPS employees in React, Express.js, and PostgreSQL.",
      "Secured access with JWT sessions, bcrypt password hashing, and role-based access control.",
      "Raised Lighthouse score to 93/100 with sub-2s loads via server-side rendering and dynamic chunk splitting.",
      "Created an admin interface with Express.js and PostgreSQL, reducing manual oversight by 50%.",
    ],
    href: "https://www.ontario.ca/page/government-ontario",
  },
  {
    id: "wealthseed",
    title: "Founding Engineer",
    company: "Wealthseed",
    logo: WealthSeedLogo,
    date: "Jan – Sep 2025",
    tagline: "Financial e-learning platform",
    description: [
      "Built a multi-tenant PostgreSQL schema with subdomain routing and per-role student and teacher permissions.",
      "Built real-time announcements and messaging with Firebase Functions and Firestore.",
      "Improved page load times by 25% through centralized AWS S3 asset storage and SVG optimization.",
    ],
    href: "https://wealthseed.ca",
  },
  {
    id: "sharpe",
    title: "Quantitative Finance Analyst",
    company: "Sharpe Financial Research Group",
    logo: SharpeLogo,
    lightLogoBg: true,
    date: "Jul 2024 – Apr 2025",
    tagline: "Algorithmic trading research",
    description: [
      "Developed and backtested algorithmic trading strategies using statistical and machine learning techniques.",
      "Constructed quantitative financial models and conducted systematic market research.",
    ],
    href: "https://www.sharpe-research.com",
  },
  {
    id: "ecobank",
    title: "Machine Learning Intern",
    company: "Ecobank Transnational Incorporated",
    logo: EcobankLogo,
    date: "May – Jul 2024",
    tagline: "Predictive analytics & NLP tooling",
    description: [
      "Conducted extensive EDA and built predictive analytics models, including salary prediction and loan default forecasting, supporting data-driven decision-making.",
      "Used Python and NLP techniques to prototype an internal chatbot framework covering preprocessing, intent recognition, and response generation.",
    ],
  },
];
