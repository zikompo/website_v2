"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import {
  CurrentlyReadingShelf,
  ReviewedBookshelf,
} from "@/app/components/Bookshelf";
import {
  currentlyReading,
  bookReviews,
  booksRead2025,
  booksRead2026,
} from "./data";
import { playUiTick } from "@/lib/sound";
import { cn } from "@/lib/utils";

function parseBookEntry(entry: string): { title: string; author: string } {
  if (entry.includes(" by ")) {
    const idx = entry.lastIndexOf(" by ");
    return {
      title: entry.slice(0, idx),
      author: entry.slice(idx + 4),
    };
  }
  return { title: entry, author: "" };
}

const YearLogSection: React.FC<{
  year: string;
  books: string[];
  defaultOpen?: boolean;
}> = ({ year, books, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={() => {
          playUiTick("soft");
          setIsOpen(!isOpen);
        }}
        aria-expanded={isOpen}
        className="w-[calc(100%+1rem)] flex items-center justify-between py-4 px-2 -mx-2 rounded-md hover:bg-muted/60 transition-colors cursor-pointer"
      >
        <div className="flex items-baseline gap-3">
          <span className="text-[17px] font-medium text-foreground">
            {year}
          </span>
          <span className="text-[14.5px] text-muted-foreground tabular-nums">
            {books.length} books
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <ul className="pb-5 pt-1 space-y-2.5 pl-1">
              {books.map((entry, idx) => {
                const { title, author } = parseBookEntry(entry);
                return (
                  <li
                    key={idx}
                    className="text-[16px] leading-relaxed text-foreground/90"
                  >
                    <span className="italic">{title}</span>
                    {author && (
                      <span className="text-muted-foreground">
                        {" "}
                        — {author}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function ReadingPage() {
  const [shelfTab, setShelfTab] = useState<"reviewed" | "current">("reviewed");

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-[32px] sm:text-[36px] font-semibold tracking-tight text-foreground leading-tight">
            Library
          </h1>
          <p className="text-[16.5px] text-muted-foreground leading-relaxed max-w-xl">
            Spines scaled by page count and matched to each cover.
          </p>
        </div>

        <div className="inline-grid grid-cols-2 items-center gap-1 text-[14px] border border-border rounded-lg p-1">
          <button
            type="button"
            onClick={() => {
              playUiTick("soft");
              setShelfTab("reviewed");
            }}
            className={cn(
              "px-3.5 py-1 rounded-md transition-colors cursor-pointer font-medium text-center whitespace-nowrap",
              shelfTab === "reviewed"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            reviewed
          </button>
          <button
            type="button"
            onClick={() => {
              playUiTick("soft");
              setShelfTab("current");
            }}
            className={cn(
              "px-3.5 py-1 rounded-md transition-colors cursor-pointer font-medium text-center whitespace-nowrap",
              shelfTab === "current"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            currently reading
          </button>
        </div>
      </div>

      {/* Fixed-position 3D Bookshelf (never shifts Y when toggling tabs or opening reviews) */}
      <section>
        {shelfTab === "reviewed" ? (
          <ReviewedBookshelf books={bookReviews} />
        ) : (
          <CurrentlyReadingShelf books={currentlyReading} />
        )}
      </section>

      {/* Yearly Reading Log */}
      <section className="pt-4 border-t border-border/70">
        <h2 className="text-[14.5px] font-medium text-muted-foreground mb-3">
          reading log
        </h2>
        <div>
          <YearLogSection year="2026" books={booksRead2026} defaultOpen />
          <YearLogSection year="2025" books={booksRead2025} />
        </div>
      </section>
    </div>
  );
}
