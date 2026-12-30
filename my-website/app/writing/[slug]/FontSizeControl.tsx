"use client";

import * as React from "react";
import Link from "next/link";
import { ArticleViews } from "./ArticleViews";

const STORAGE_KEY = "article-font-size";
const DEFAULT_SIZE = 18;
const MIN_SIZE = 14;
const MAX_SIZE = 24;
const STEP = 2;

interface FontSizeControlProps {
  slug: string;
  children: React.ReactNode;
}

export function FontSizeControl({ slug, children }: FontSizeControlProps) {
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
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <Link
            href="/writing"
            className="text-[14.5px] text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
          >
            <span>←</span>
            <span>blogs</span>
          </Link>
          <span className="text-border" aria-hidden="true">
            ·
          </span>
          <ArticleViews slug={slug} />
        </div>

        <div
          className="inline-flex items-center gap-2 text-[14px] text-muted-foreground"
          role="group"
          aria-label="Adjust article font size"
        >
          <span className="text-[13.5px] text-muted-foreground/85">
            Font size
          </span>
          <div className="inline-flex items-center gap-0.5 rounded-md border border-border p-0.5">
            <button
              type="button"
              onClick={() => updateSize(fontSize - STEP)}
              disabled={fontSize <= MIN_SIZE}
              title="Decrease font size"
              className="px-2 py-0.5 rounded hover:bg-muted hover:text-foreground disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default font-medium"
              aria-label="Decrease font size"
            >
              A−
            </button>
            <span className="w-11 text-center tabular-nums text-[13px] text-foreground/80">
              {mounted ? `${fontSize}px` : `${DEFAULT_SIZE}px`}
            </span>
            <button
              type="button"
              onClick={() => updateSize(fontSize + STEP)}
              disabled={fontSize >= MAX_SIZE}
              title="Increase font size"
              className="px-2 py-0.5 rounded hover:bg-muted hover:text-foreground disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default font-medium"
              aria-label="Increase font size"
            >
              A+
            </button>
          </div>
        </div>
      </div>

      <div style={{ fontSize: `${fontSize}px` }}>{children}</div>
    </div>
  );
}
