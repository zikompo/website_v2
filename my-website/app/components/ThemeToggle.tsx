"use client";

import React from "react";
import { useTheme } from "@/hooks/useTheme";
import { playUiTick } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
  const { theme, toggleTheme, mounted } = useTheme();
  const nextLabel = theme === "dark" ? "light" : "dark";

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playUiTick("switch");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (
      typeof document.startViewTransition !== "function" ||
      prefersReducedMotion
    ) {
      toggleTheme();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => {
      toggleTheme();
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 460,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "text-[14px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer select-none",
        className,
      )}
      aria-label={mounted ? `Switch to ${nextLabel} mode` : "Toggle color theme"}
    >
      {mounted ? nextLabel : "\u00A0"}
    </button>
  );
};
