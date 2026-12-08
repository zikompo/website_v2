"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import BookReviewCard from "@/app/components/BookReviewCard";
import {
  currentlyReading,
  bookReviews,
  booksRead2025,
  booksRead2026,
} from "./data";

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
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-[calc(100%+1rem)] flex items-center justify-between py-3.5 px-2 -mx-2 rounded-md hover:bg-muted/60 transition-colors cursor-pointer"
      >
        <div className="flex items-baseline gap-2.5">
          <span className="text-[16px] font-medium text-foreground">
            {year}
          </span>
          <span className="font-mono text-[13px] text-muted-foreground tabular-nums">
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
            <ul className="pb-4 pt-1 space-y-2 pl-1">
              {books.map((entry, idx) => {
                const { title, author } = parseBookEntry(entry);
                return (
                  <li
                    key={idx}
                    className="flex items-baseline justify-between gap-4 text-[15px] leading-relaxed"
                  >
                    <span className="text-foreground/90">
                      <span className="italic">{title}</span>
                      {author && (
                        <span className="text-muted-foreground">
                          {" "}
                          — {author}
                        </span>
                      )}
                    </span>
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
  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h1 className="text-[28px] sm:text-[30px] font-semibold tracking-tight text-foreground">
          Reading
        </h1>
        <p className="text-[15.5px] text-muted-foreground leading-relaxed max-w-xl">
          Books I&apos;m currently reading, longer-form reviews, and yearly logs.
        </p>
      </header>

      {/* Currently Reading */}
      <section>
        <h2 className="font-mono text-[13px] text-muted-foreground tracking-wide mb-4">
          currently reading
        </h2>
        <ul className="divide-y divide-border">
          {currentlyReading.map((book) => (
            <li key={book.url}>
              <a
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline justify-between gap-4 py-3 px-2 -mx-2 rounded-md hover:bg-muted/60 transition-colors"
              >
                <span className="text-[15.5px] text-foreground">
                  <span className="italic">{book.title}</span>
                  <span className="text-muted-foreground"> — {book.author}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60 group-hover:text-foreground transition-colors" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Book Reviews */}
      <section>
        <div className="flex items-baseline justify-between gap-4 mb-5">
          <h2 className="font-mono text-[13px] text-muted-foreground tracking-wide">
            book reviews
          </h2>
          <span className="font-mono text-xs text-muted-foreground/75">
            click a cover to read
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-5 gap-y-7">
          {bookReviews.map((book) => (
            <BookReviewCard
              key={book.title}
              title={book.title}
              author={book.author}
              imageUrl={book.imageUrl}
              rating={book.rating}
              review={book.review}
            />
          ))}
        </div>
      </section>

      {/* Yearly Reading Log */}
      <section>
        <h2 className="font-mono text-[13px] text-muted-foreground tracking-wide mb-3">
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
