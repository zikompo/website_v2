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
    title: "Software Engineer Intern",
    company: "Ontario Public Service",
    logo: OntarioLogo,
    logoDark: OntarioDarkLogo,
    date: "May – Aug 2025",
    tagline: "Internal collaboration platform",
    description: [
      "Built a collaboration platform serving 400+ OPS employees, with anonymous posting and AI-powered content enhancement that increased post engagement by 40% in user testing.",
      "Shipped 15+ responsive React/TypeScript components with Tailwind CSS, optimized via lazy loading and memoization to hit a 93 Lighthouse score and sub-2s loads.",
      "Built a super admin interface on Express.js with PostgreSQL/Drizzle ORM, cutting manual oversight time by 50%.",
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
      "Built the frontend of a financial e-learning platform: notification system, multi-role auth, and a responsive course management UI for students and teachers.",
      "Implemented authentication with NextAuth.js (JWT + bcrypt) supporting role-based access for students, teachers, and admins across multiple schools.",
      "Built a real-time notification system with conditional rendering and state management, cutting page load times by 25%.",
    ],
    href: "https://wealthseed.ca",
  },
  {
    id: "sharpe",
    title: "Quantitative Finance Analyst",
    company: "Sharpe Financial Research Group",
    logo: SharpeLogo,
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
