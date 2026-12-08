"use client";

import React from "react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
  const { theme, toggleTheme, mounted } = useTheme();
  const nextLabel = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "font-mono text-[13px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer select-none",
        className,
      )}
      aria-label={mounted ? `Switch to ${nextLabel} mode` : "Toggle color theme"}
    >
      {mounted ? nextLabel : "\u00A0"}
    </button>
  );
};
