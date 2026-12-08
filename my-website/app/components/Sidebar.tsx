"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { SiteMeta } from "./SiteMeta";
import BorderPassLogo from "@/app/components/icons/BorderPass.jpeg";
import UofTLogo from "@/app/components/icons/UofTLogo.jpg";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { href: "/", label: "home", external: false },
  { href: "/projects", label: "projects", external: false },
  { href: "/writing", label: "writing", external: false },
  { href: "/reading", label: "reading", external: false },
  { href: "/Zikora_Chinedu_resume.pdf", label: "resume", external: true },
] as const;

export const SOCIAL_ITEMS = [
  { href: "mailto:zikora.chinedu@yahoo.com", label: "email" },
  { href: "https://github.com/zikompo", label: "github" },
  { href: "https://linkedin.com/in/zikorachinedu", label: "linkedin" },
] as const;

export const BioCopy: React.FC<{ className?: string }> = ({ className }) => {
  const quietLink =
    "text-foreground font-medium underline underline-offset-4 decoration-transparent hover:decoration-foreground/40 transition-colors";

  return (
    <div
      className={cn(
        "space-y-4 text-[15.5px] leading-[1.68] text-muted-foreground",
        className,
      )}
    >
      <p>
        Computer Science student at the{" "}
        <Link
          href="https://utoronto.ca"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(quietLink, "inline-flex items-baseline gap-1.5")}
        >
          <Image
            src={UofTLogo}
            alt=""
            width={16}
            height={16}
            className="inline-block h-4 w-4 rounded-[3px] object-cover translate-y-[2.5px]"
          />
          <span>University of Toronto</span>
        </Link>
        . Currently a Software Developer at{" "}
        <Link
          href="https://borderpass.ai"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(quietLink, "inline-flex items-baseline gap-1.5")}
        >
          <Image
            src={BorderPassLogo}
            alt=""
            width={16}
            height={16}
            className="inline-block h-4 w-4 rounded-[3px] object-cover translate-y-[2.5px]"
          />
          <span>BorderPass</span>
        </Link>
        , building legaltech for immigration.
      </p>

      <p>
        I like building tools I actually use, playing piano poorly, reading,
        writing, gym, and soccer. Reach out anytime if you want to chat.
      </p>
    </div>
  );
};

interface SidebarProps {
  onOpenCommand?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenCommand }) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="hidden lg:flex lg:flex-col lg:justify-between w-[355px] xl:w-[390px] shrink-0 sticky top-0 h-screen px-8 xl:px-10 py-10 overflow-y-auto">
      <div className="space-y-9">
        {/* Top bar: Name + text theme toggle */}
        <div className="flex items-baseline justify-between gap-4">
          <Link
            href="/"
            className="text-[17px] font-semibold tracking-tight text-foreground hover:opacity-75 transition-opacity"
          >
            Zikora Chinedu
          </Link>
          <ThemeToggle />
        </div>

        {/* Calm 2-paragraph bio */}
        <BioCopy />

        {/* Vertical navigation */}
        <nav aria-label="Main navigation">
          <ul className="space-y-2 text-[15.5px]">
            {NAV_ITEMS.map((item) => {
              const active = !item.external && isActive(item.href);
              return (
                <li key={item.href}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-0.5 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span
                        className="font-mono text-xs w-3 inline-block opacity-0"
                        aria-hidden="true"
                      >
                        /
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span>{item.label}</span>
                        <span className="font-mono text-xs opacity-55">↗</span>
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "inline-flex items-center gap-2 py-0.5 transition-colors",
                        active
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-xs w-3 inline-block transition-opacity",
                          active ? "opacity-100 text-foreground" : "opacity-0",
                        )}
                        aria-hidden="true"
                      >
                        /
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom socials & quiet single-line metadata */}
      <div className="pt-8 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <ul className="flex flex-col space-y-1.5 text-[15px]">
            {SOCIAL_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    item.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              className="font-mono text-xs text-muted-foreground/65 hover:text-foreground transition-colors cursor-pointer px-2 py-0.5 rounded border border-border/70 hover:border-border"
              aria-label="Open command palette"
            >
              ⌘k
            </button>
          )}
        </div>

        <SiteMeta />
      </div>
    </aside>
  );
};
