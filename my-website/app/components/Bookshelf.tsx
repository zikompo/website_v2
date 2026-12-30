"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Star,
  StarHalf,
  X,
} from "lucide-react";
import type { BookReview, CurrentBook } from "@/app/reading/data";
import { playUiTick } from "@/lib/sound";
import { cn } from "@/lib/utils";

function spineWidthForPages(pages: number): number {
  return Math.round(Math.max(38, Math.min(68, 26 + pages * 0.038)));
}

function authorInitials(author: string): string {
  return author
    .trim()
    .split(/\s+/)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 2);
}

function renderStars(rating: number) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(
        <Star key={i} size={17} className="text-amber-500 fill-amber-500" />,
      );
    } else if (i - 0.5 === rating) {
      stars.push(
        <StarHalf
          key={i}
          size={17}
          className="text-amber-500 fill-amber-500"
        />,
      );
    } else {
      stars.push(
        <Star key={i} size={17} className="text-muted-foreground/35" />,
      );
    }
  }
  return stars;
}

/* -------------------------------------------------------------------------- */
/* Reusable In-Shelf 3D Expanding Book                                        */
/* Spine stays anchored in place; cover smoothly unfolds in-place from hinge. */
/* Gentle 12deg 3D perspective angle + bold, clearly legible heel ratings.    */
/* -------------------------------------------------------------------------- */

function spineTitleFontSize(title: string, heightPx: number): number {
  const availH = heightPx - 56;
  const maxPx = 12.5;
  const minPx = 9.5;
  const fitted = availH / (title.length * 0.7);
  if (fitted >= maxPx) return maxPx;
  return Math.max(minPx, Math.floor(fitted * 2) / 2);
}

interface ShelfBookProps {
  title: string;
  author: string;
  imageUrl?: string;
  spineBg: string;
  spineFg: string;
  pages: number;
  heightPx: number;
  ratingLabel?: string;
  bookmarkColor?: string;
  isOpen: boolean;
  onToggle: () => void;
  onHoverChange: (hovering: boolean) => void;
}

const ShelfBook: React.FC<ShelfBookProps> = ({
  title,
  author,
  imageUrl,
  spineBg,
  spineFg,
  pages,
  heightPx,
  ratingLabel,
  bookmarkColor,
  isOpen,
  onToggle,
  onHoverChange,
}) => {
  const spineW = spineWidthForPages(pages);
  const coverW = Math.round(heightPx * 0.68);
  // True 90-degree rigid book rotation:
  // Closed: spine = 0deg, cover = 90deg (hidden edge-on)
  // Open:   spine = -58deg (slants back-left), cover = +32deg (slants back-right)
  // Visible projected widths: spine * cos(58°) ≈ 0.53 * spineW, cover * cos(32°) ≈ 0.85 * coverW
  const openSpineSlot = Math.round(spineW * 0.55);
  const openCoverSlot = Math.round(coverW * 0.86);
  const openTotalW = openSpineSlot + openCoverSlot + 6;

  return (
    <button
      type="button"
      onMouseEnter={() => {
        onHoverChange(true);
        playUiTick("book");
      }}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
      onClick={() => {
        playUiTick("click");
        onToggle();
      }}
      aria-expanded={isOpen}
      aria-label={`${title} by ${author}`}
      className={cn(
        "group relative shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring text-left transition-[width,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isOpen ? "mx-3 z-20" : "z-10",
      )}
      style={{
        width: `${isOpen ? openTotalW : spineW}px`,
        height: `${heightPx}px`,
        perspective: "950px",
        perspectiveOrigin: "50% 50%",
      }}
    >
      {/* Rigid 3D book assembly — NO filter so spine text stays Retina-sharp */}
      <div
        className={cn(
          "relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          !isOpen && "group-hover:-translate-y-2.5",
        )}
        style={{
          transformStyle: "preserve-3d",
          transform: isOpen ? "translateY(-6px)" : "translateY(0px)",
        }}
      >
        {/* Left-aligned slot that locates the spine-to-cover corner hinge */}
        <div
          className="relative h-full transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: `${isOpen ? openSpineSlot : spineW}px`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* SPINE FACE — anchored at its right edge (the 90° corner hinge) */}
          <div
            className="absolute top-0 bottom-0 right-0 flex flex-col items-center justify-between rounded-t-[2px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${spineW}px`,
              backgroundColor: spineBg,
              color: spineFg,
              transformOrigin: "right center",
              transform: isOpen
                ? "rotateY(-58deg)"
                : "rotateY(0deg)",
              backfaceVisibility: "hidden",
              boxShadow: isOpen
                ? "inset 3px 0 8px rgba(0,0,0,0.28), inset -1px 0 3px rgba(255,255,255,0.14)"
                : "inset 3px 0 6px rgba(255,255,255,0.14), inset -3px 0 8px rgba(0,0,0,0.22), 1px 0 6px rgba(0,0,0,0.14)",
            }}
          >
            {bookmarkColor && (
              <span
                className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 w-2.5 h-5 rounded-t-[1px]"
                style={{
                  backgroundColor: bookmarkColor,
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)",
                }}
                aria-hidden="true"
              />
            )}

            <span
              className="pointer-events-none absolute inset-x-0 top-3 h-px bg-current opacity-20"
              aria-hidden="true"
            />

            <div className="flex-1 w-full flex items-center justify-center pt-3.5 pb-1.5 px-1 overflow-hidden">
              {(() => {
                const fontSize = spineTitleFontSize(title, heightPx);
                return (
                  <span
                    className={cn(
                      "book-spine-text font-semibold leading-none truncate",
                      fontSize >= 12 ? "tracking-wide" : "tracking-normal",
                    )}
                    style={{
                      fontSize: `${fontSize}px`,
                      maxHeight: `${heightPx - 54}px`,
                    }}
                  >
                    {title}
                  </span>
                );
              })()}
            </div>

            <div className="w-full h-9 shrink-0 border-t border-current/20 flex items-center justify-center">
              <span
                className={cn(
                  "leading-none tabular-nums tracking-tight",
                  ratingLabel
                    ? "text-[13.5px] font-bold opacity-95"
                    : "text-[11.5px] font-semibold opacity-85 tracking-wider",
                )}
              >
                {ratingLabel ?? authorInitials(author)}
              </span>
            </div>
          </div>

          {/* FRONT COVER FACE — meets spine right edge at exact 90° corner hinge */}
          <div
            className="absolute top-0 bottom-0 left-full overflow-hidden rounded-r-[3px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${coverW}px`,
              backgroundColor: spineBg,
              color: spineFg,
              transformOrigin: "left center",
              transform: isOpen ? "rotateY(32deg)" : "rotateY(90deg)",
              opacity: isOpen ? 1 : 0,
              pointerEvents: isOpen ? "auto" : "none",
              backfaceVisibility: "hidden",
              boxShadow: isOpen
                ? "inset 0 0 0 1px rgba(255,255,255,0.12), 14px 16px 28px -10px rgba(0,0,0,0.45)"
                : "none",
            }}
          >
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={`Cover of ${title}`}
                fill
                unoptimized
                sizes={`${coverW}px`}
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full p-4 pl-5 flex flex-col justify-between relative">
                <div
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, transparent 1px, transparent 3px)",
                  }}
                />
                <div className="relative space-y-2 pt-1">
                  <div className="h-px w-7 bg-current opacity-40" />
                  <p className="text-[17px] font-semibold leading-[1.2] tracking-tight break-words">
                    {title}
                  </p>
                </div>
                <div className="relative space-y-1">
                  <div className="h-px w-full bg-current opacity-20" />
                  <p className="text-[11px] uppercase tracking-wider opacity-85">
                    {author}
                  </p>
                </div>
              </div>
            )}

            {/* Realistic binding hinge crease right along the 90° corner */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-3.5"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,0.26) 0%, rgba(255,255,255,0.16) 35%, rgba(0,0,0,0.06) 62%, transparent 100%)",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </button>
  );
};

/* -------------------------------------------------------------------------- */
/* 1. Currently Reading 3D Shelf (Static fixed shelf height)                  */
/* -------------------------------------------------------------------------- */

interface CurrentlyReadingShelfProps {
  books: CurrentBook[];
}

export const CurrentlyReadingShelf: React.FC<CurrentlyReadingShelfProps> = ({
  books,
}) => {
  const [hovered, setHovered] = useState<CurrentBook | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedBook =
    selectedIndex !== null ? (books[selectedIndex] ?? null) : null;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex min-w-full h-[274px] items-end gap-2 px-4 pt-6 pb-0">
            {books.map((book, idx) => (
              <ShelfBook
                key={book.url}
                title={book.title}
                author={book.author}
                imageUrl={book.imageUrl}
                spineBg={book.spineBg}
                spineFg={book.spineFg}
                pages={book.pages}
                heightPx={book.heightPx}
                bookmarkColor={book.bookmarkColor}
                isOpen={selectedIndex === idx}
                onToggle={() =>
                  setSelectedIndex(selectedIndex === idx ? null : idx)
                }
                onHoverChange={(h) => setHovered(h ? book : null)}
              />
            ))}

            {/* Matte architectural L-bookend */}
            <div
              className="ml-1 flex items-end pointer-events-none select-none shrink-0"
              aria-hidden="true"
            >
              <div className="w-[5px] h-[116px] rounded-t-[2px] bg-foreground/20 dark:bg-white/15" />
              <div className="w-8 h-[4px] bg-foreground/20 dark:bg-white/15" />
            </div>
          </div>

          <div className="h-[6px] w-full rounded-[2px] bg-gradient-to-b from-border via-border/80 to-foreground/15 dark:from-white/15 dark:via-white/10 dark:to-black/40 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.22)]" />
        </div>

        <div className="min-h-[26px] flex items-center justify-between gap-4 px-0.5 text-[15px] text-muted-foreground">
          {hovered ? (
            <span className="truncate">
              <span className="italic font-medium text-foreground">
                {hovered.title}
              </span>
              <span> — {hovered.author}</span>
            </span>
          ) : (
            <span>Click a spine to expand it on the shelf</span>
          )}
          {hovered && (
            <span className="shrink-0 tabular-nums text-[14px]">
              {hovered.pages} pages
            </span>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selectedBook && (
          <motion.div
            key={selectedBook.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="rounded-xl border border-border bg-card/55 p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[22px] font-semibold tracking-tight text-foreground">
                  {selectedBook.title}
                </h3>
                <p className="text-[16px] text-muted-foreground italic mt-0.5">
                  {selectedBook.author} · {selectedBook.pages} pages
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playUiTick("soft");
                  setSelectedIndex(null);
                }}
                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                aria-label="Close current book note"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-[16px] leading-[1.75] text-foreground/85">
              {selectedBook.note}
            </p>

            <a
              href={selectedBook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
            >
              <span>View book</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Reviewed Books 3D Shelf (In-place 3D expansion + rating & review below) */
/* -------------------------------------------------------------------------- */

function formatRating(rating: number): string {
  return Number.isInteger(rating) ? String(rating) : rating.toFixed(1);
}

interface ReviewedBookshelfProps {
  books: BookReview[];
}

export const ReviewedBookshelf: React.FC<ReviewedBookshelfProps> = ({
  books,
}) => {
  const [hovered, setHovered] = useState<BookReview | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedBook =
    selectedIndex !== null ? (books[selectedIndex] ?? null) : null;

  const stepBook = (delta: number) => {
    if (selectedIndex === null) return;
    playUiTick("book");
    setSelectedIndex((selectedIndex + delta + books.length) % books.length);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex min-w-full h-[274px] items-end gap-[6px] px-4 pt-6 pb-0">
            {books.map((book, idx) => (
              <ShelfBook
                key={book.title}
                title={book.title}
                author={book.author}
                imageUrl={book.imageUrl}
                spineBg={book.spineBg}
                spineFg={book.spineFg}
                pages={book.pages}
                heightPx={book.heightPx}
                ratingLabel={formatRating(book.rating)}
                isOpen={selectedIndex === idx}
                onToggle={() =>
                  setSelectedIndex(selectedIndex === idx ? null : idx)
                }
                onHoverChange={(h) => setHovered(h ? book : null)}
              />
            ))}
          </div>

          <div className="h-[6px] w-full rounded-[2px] bg-gradient-to-b from-border via-border/80 to-foreground/15 dark:from-white/15 dark:via-white/10 dark:to-black/40 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.22)]" />
        </div>

        <div className="min-h-[26px] flex items-center justify-between gap-4 px-0.5 text-[15px] text-muted-foreground">
          {hovered ? (
            <span className="truncate">
              <span className="italic font-medium text-foreground">
                {hovered.title}
              </span>
              <span> — {hovered.author}</span>
            </span>
          ) : (
            <span>Click any spine to expand it in 3D &amp; read my review</span>
          )}
          {hovered && (
            <span className="shrink-0 tabular-nums text-[14px] text-foreground/80">
              {formatRating(hovered.rating)} / 5 · {hovered.pages}p
            </span>
          )}
        </div>
      </div>

      {/* Rating & Review below the shelf */}
      <AnimatePresence mode="wait">
        {selectedBook && (
          <motion.div
            key={selectedBook.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="rounded-xl border border-border bg-card/50 p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-tight text-foreground">
                  {selectedBook.title}
                </h3>
                <p className="text-[16px] text-muted-foreground italic mt-0.5">
                  {selectedBook.author}
                </p>
                <div className="flex items-center gap-2.5 mt-2.5">
                  <div className="flex items-center gap-0.5">
                    {renderStars(selectedBook.rating)}
                  </div>
                  <span className="text-[15px] font-semibold text-foreground/90 tabular-nums">
                    {formatRating(selectedBook.rating)} / 5
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => stepBook(-1)}
                  className="rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                  aria-label="Previous book"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepBook(1)}
                  className="rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                  aria-label="Next book"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playUiTick("soft");
                    setSelectedIndex(null);
                  }}
                  className="rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer ml-1"
                  aria-label="Close review"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 text-[16px] leading-[1.78] text-foreground/85">
              {selectedBook.review.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
