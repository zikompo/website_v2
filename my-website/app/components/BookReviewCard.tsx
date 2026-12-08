"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import BookReviewModal from "./BookReviewModal";

interface BookReviewCardProps {
  title: string;
  author: string;
  imageUrl: StaticImageData | string;
  rating: number;
  review: string | string[];
}

const BookReviewCard: React.FC<BookReviewCardProps> = ({
  title,
  author,
  imageUrl,
  rating,
  review,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="group block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-card ring-1 ring-inset ring-black/[0.07] dark:ring-white/[0.08] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:ring-black/[0.2] dark:group-hover:ring-white/[0.22]">
          <Image
            src={imageUrl}
            alt={`Cover of ${title}`}
            fill
            sizes="(max-width: 640px) 50vw, 240px"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] dark:brightness-[0.94] group-hover:dark:brightness-100"
          />
          <span
            className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-background/90 backdrop-blur-sm border border-border/70 px-2 py-0.5 font-mono text-[10px] text-foreground opacity-0 translate-y-0.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
            aria-hidden="true"
          >
            review →
          </span>
        </div>

        <div className="mt-2.5 space-y-0.5 px-0.5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-[15px] font-medium text-foreground leading-snug line-clamp-1 group-hover:text-foreground/75 transition-colors">
              {title}
            </h3>
            <span className="font-mono text-xs text-muted-foreground shrink-0 tabular-nums">
              {rating}/5
            </span>
          </div>
          <p className="text-[13.5px] text-muted-foreground line-clamp-1">{author}</p>
        </div>
      </button>

      <BookReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={title}
        author={author}
        imageUrl={imageUrl}
        rating={rating}
        review={review}
      />
    </>
  );
};

export default BookReviewCard;
