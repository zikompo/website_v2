"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { Star, StarHalf } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface BookReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  author: string;
  imageUrl: StaticImageData | string;
  rating: number;
  review: string | string[];
}

const BookReviewModal: React.FC<BookReviewModalProps> = ({
  isOpen,
  onClose,
  title,
  author,
  imageUrl,
  rating,
  review,
}) => {
  const paragraphs = Array.isArray(review)
    ? review
    : review.split("\n\n").filter(Boolean);

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(
          <Star key={i} size={15} className="text-amber-500 fill-amber-500" />,
        );
      } else if (i - 0.5 === rating) {
        stars.push(
          <StarHalf
            key={i}
            size={15}
            className="text-amber-500 fill-amber-500"
          />,
        );
      } else {
        stars.push(
          <Star key={i} size={15} className="text-muted-foreground/35" />,
        );
      }
    }
    return stars;
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl bg-background border-border p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="shrink-0 w-32 sm:w-36 mx-auto sm:mx-0">
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md border border-border bg-card">
              <Image
                src={imageUrl}
                alt={`Cover of ${title}`}
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-4">
            <DialogHeader className="text-left space-y-1">
              <DialogTitle className="text-xl font-semibold tracking-tight text-foreground pr-6">
                {title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground italic">
                {author}
              </DialogDescription>
              <div className="flex items-center gap-2 pt-1.5">
                <div className="flex items-center gap-0.5">{renderStars()}</div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {rating.toFixed(1)} / 5
                </span>
              </div>
            </DialogHeader>

            <div className="space-y-3.5 text-[14.5px] leading-[1.7] text-foreground/85">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookReviewModal;
