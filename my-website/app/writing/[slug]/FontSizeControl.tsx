"use client";

import * as React from "react";
import Link from "next/link";

const STORAGE_KEY = "article-font-size";
const DEFAULT_SIZE = 18;
const MIN_SIZE = 14;
const MAX_SIZE = 24;
const STEP = 2;

interface FontSizeControlProps {
  children: React.ReactNode;
}

export function FontSizeControl({ children }: FontSizeControlProps) {
  const [fontSize, setFontSize] = React.useState(DEFAULT_SIZE);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (parsed >= MIN_SIZE && parsed <= MAX_SIZE) {
        setFontSize(parsed);
      }
    }
    setMounted(true);
  }, []);

  const updateSize = (next: number) => {
    const clamped = Math.max(MIN_SIZE, Math.min(MAX_SIZE, next));
    setFontSize(clamped);
    localStorage.setItem(STORAGE_KEY, String(clamped));
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-8">
        <Link
          href="/writing"
          className="font-mono text-[13px] text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
        >
          <span>←</span>
          <span>writing</span>
        </Link>

        <div
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground"
          role="group"
          aria-label="Adjust article text size"
        >
          <button
            type="button"
            onClick={() => updateSize(fontSize - STEP)}
            disabled={fontSize <= MIN_SIZE}
            className="px-1.5 py-0.5 rounded hover:bg-muted hover:text-foreground disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
            aria-label="Decrease text size"
          >
            A-
          </button>
          <span className="w-7 text-center tabular-nums text-muted-foreground/75">
            {mounted ? `${fontSize}` : `${DEFAULT_SIZE}`}
          </span>
          <button
            type="button"
            onClick={() => updateSize(fontSize + STEP)}
            disabled={fontSize >= MAX_SIZE}
            className="px-1.5 py-0.5 rounded hover:bg-muted hover:text-foreground disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
            aria-label="Increase text size"
          >
            A+
          </button>
        </div>
      </div>

      <div style={{ fontSize: `${fontSize}px` }}>{children}</div>
    </div>
  );
}
