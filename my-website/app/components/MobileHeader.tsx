"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { NAV_ITEMS, SOCIAL_ITEMS } from "./Sidebar";
import { SiteMeta } from "./SiteMeta";
import { cn } from "@/lib/utils";

export const MobileHeader: React.FC = () => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="lg:hidden sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border/80">
      <div className="px-5 sm:px-8 py-4 space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <Link
            href="/"
            className="text-[17px] font-semibold tracking-tight text-foreground"
          >
            Zikora Chinedu
          </Link>
          <ThemeToggle />
        </div>

        <nav aria-label="Mobile navigation">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14.5px]">
            {NAV_ITEMS.map((item) => {
              const active = !item.external && isActive(item.href);
              return (
                <li key={item.href}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] opacity-60">↗</span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "transition-colors",
                        active
                          ? "text-foreground font-medium underline underline-offset-4 decoration-foreground/40"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export const MobileFooter: React.FC = () => {
  return (
    <footer className="lg:hidden border-t border-border/80 mt-12 px-5 sm:px-8 py-6 space-y-3.5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14.5px]">
        {SOCIAL_ITEMS.map((item) => (
          <a
            key={item.href}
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
        ))}
      </div>
      <SiteMeta />
    </footer>
  );
};
