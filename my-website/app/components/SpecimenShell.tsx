"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { SiteMeta } from "./SiteMeta";
import BorderPassLogo from "@/app/components/icons/BorderPassNew.png";
import UofTLogo from "@/app/components/icons/UofTLogo.jpg";
import { playUiTick } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface SpecimenNavItem {
  num: string;
  label: string;
  subtitle: string;
  href: string;
  specimenTag: string;
  match: (pathname: string) => boolean;
}

const SPECIMENS: SpecimenNavItem[] = [
  {
    num: "01",
    label: "library",
    subtitle: "currently reading & reviews",
    href: "/",
    specimenTag: "01 / 04 · LIBRARY",
    match: (p) => p === "/" || p === "/reading" || p.startsWith("/reading/"),
  },
  {
    num: "02",
    label: "projects",
    subtitle: "interactive builds & work",
    href: "/projects",
    specimenTag: "02 / 04 · PROJECTS",
    match: (p) => p === "/projects" || p.startsWith("/projects/"),
  },
  {
    num: "03",
    label: "notes",
    subtitle: "essays & reflections",
    href: "/writing",
    specimenTag: "03 / 04 · NOTES",
    match: (p) => p === "/writing" || p.startsWith("/writing/"),
  },
  {
    num: "04",
    label: "experience",
    subtitle: "engineering & research",
    href: "/experiences",
    specimenTag: "04 / 04 · EXPERIENCE",
    match: (p) => p === "/experiences" || p.startsWith("/experiences/"),
  },
];

const SOCIALS = [
  { href: "mailto:zikora.chinedu@yahoo.com", label: "email" },
  { href: "https://github.com/zikompo", label: "github" },
  { href: "https://linkedin.com/in/zikorachinedu", label: "linkedin" },
] as const;

export const SpecimenShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  const activeIdx = Math.max(
    0,
    SPECIMENS.findIndex((s) => s.match(pathname)),
  );
  const current = SPECIMENS[activeIdx] ?? SPECIMENS[0];

  const stepSpecimen = (delta: number) => {
    const nextIdx = (activeIdx + delta + SPECIMENS.length) % SPECIMENS.length;
    playUiTick("switch");
    router.push(SPECIMENS[nextIdx].href);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="min-h-screen mx-auto max-w-[1480px] flex flex-col lg:flex-row">
        {/* PERMANENT LEFT SIDEBAR — ALWAYS VISIBLE */}
        <aside className="w-full lg:w-[385px] xl:w-[415px] shrink-0 lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between px-6 sm:px-9 lg:px-10 py-7 lg:py-8 border-b lg:border-b-0 lg:border-r border-border/80 overflow-y-auto">
          <div className="space-y-6">
            {/* Identity & tactile controls */}
            <div className="flex items-baseline justify-between gap-4">
              <Link
                href="/"
                onClick={() => playUiTick("soft")}
                className="text-[19px] font-semibold tracking-tight text-foreground hover:opacity-75 transition-opacity"
              >
                Zikora Chinedu
              </Link>
              <div className="flex items-center gap-4">
                <SoundToggle />
                <ThemeToggle />
              </div>
            </div>

            {/* Expanded complete-sentence bio with updated BorderPass logo */}
            <div className="space-y-3.5 text-[15.5px] leading-[1.68] text-muted-foreground">
              <p>
                I&apos;m a Computer Science student at the{" "}
                <a
                  href="https://utoronto.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 inline-flex items-baseline gap-1.5 font-medium text-foreground underline underline-offset-4 decoration-transparent hover:decoration-foreground/40 transition-colors"
                >
                  <Image
                    src={UofTLogo}
                    alt=""
                    width={16}
                    height={16}
                    className="inline-block h-4 w-4 rounded-[3px] object-cover translate-y-[2.5px]"
                  />
                  <span>University of Toronto</span>
                </a>
                , currently working as a Software Developer at{" "}
                <a
                  href="https://borderpass.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 inline-flex items-baseline gap-1.5 font-medium text-foreground underline underline-offset-4 decoration-transparent hover:decoration-foreground/40 transition-colors"
                >
                  <Image
                    src={BorderPassLogo}
                    alt=""
                    width={16}
                    height={16}
                    className="inline-block h-4 w-4 rounded-[3px] object-cover translate-y-[2.5px]"
                  />
                  <span>BorderPass</span>
                </a>
                , where I build AI-powered legaltech for immigration.
              </p>
              <p>
                Outside of work and school, I like building tools I actually
                use—like a falling-notes piano visualizer for practicing on my
                iPad and a multiplayer Wordle clone to race friends—alongside
                reading, writing, going to the gym, and playing soccer.
              </p>
            </div>

            {/* 4 Numbered Specimens */}
            <nav aria-label="Main sections">
              <ul className="divide-y divide-border/70 border-y border-border/70">
                {SPECIMENS.map((item) => {
                  const isActive = item.match(pathname);
                  return (
                    <li key={item.num}>
                      <Link
                        href={item.href}
                        onClick={() => playUiTick("switch")}
                        className={cn(
                          "group w-full py-3.5 flex items-baseline justify-between gap-4 text-left transition-colors",
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span
                            className={cn(
                              "text-[13.5px] tabular-nums transition-colors",
                              isActive
                                ? "text-foreground font-semibold"
                                : "text-muted-foreground/65 group-hover:text-muted-foreground",
                            )}
                          >
                            {item.num}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={cn(
                                "block text-[17.5px] tracking-tight leading-snug",
                                isActive ? "font-semibold" : "font-normal",
                              )}
                            >
                              {item.label}
                            </span>
                            <span className="block text-[14px] text-muted-foreground/85 mt-0.5">
                              {item.subtitle}
                            </span>
                          </div>
                        </div>

                        <span
                          className={cn(
                            "text-[15px] transition-all shrink-0",
                            isActive
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-1 group-hover:opacity-45 group-hover:translate-x-0",
                          )}
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-4">
                <a
                  href="/Zikora_Chinedu_resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playUiTick("soft")}
                  className="inline-flex items-center gap-1 text-[15px] text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>resume</span>
                  <span className="text-[13px] opacity-60">↗</span>
                </a>
              </div>
            </nav>
          </div>

          {/* Bottom socials & metadata */}
          <div className="pt-5 space-y-3">
            <div className="flex items-center gap-5 text-[15px]">
              {SOCIALS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    s.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <SiteMeta />
          </div>
        </aside>

        {/* RIGHT STAGE — ALWAYS TOP-ANCHORED (STATIC POSITION) */}
        <div className="flex-1 min-w-0 flex flex-col px-6 sm:px-9 lg:px-12 xl:px-16 py-8 lg:py-10">
          {/* Top specimen header bar */}
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-border/80">
            <span className="text-[14px] font-medium tracking-wide text-muted-foreground tabular-nums">
              {current.specimenTag}
            </span>

            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => stepSpecimen(-1)}
                className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Previous section"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepSpecimen(1)}
                className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Next section"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Static top-anchored content container */}
          <main className="flex-1 w-full max-w-[940px] pt-8 lg:pt-10 pb-12">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};
