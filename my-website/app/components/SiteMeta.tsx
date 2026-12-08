"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

let cachedVisitorCount: number | null = null;
let visitorFetchPromise: Promise<number | null> | null = null;

function fetchVisitorCountOnce(): Promise<number | null> {
  if (cachedVisitorCount !== null) {
    return Promise.resolve(cachedVisitorCount);
  }
  if (!visitorFetchPromise) {
    visitorFetchPromise = fetch(
      "https://abacus.jasoncameron.dev/hit/zikorachinedu.com/visitors",
    )
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.value === "number") {
          cachedVisitorCount = data.value;
          return data.value as number;
        }
        return null;
      })
      .catch(() =>
        fetch("https://abacus.jasoncameron.dev/get/zikorachinedu.com/visitors")
          .then((res) => res.json())
          .then((data) => {
            if (typeof data?.value === "number") {
              cachedVisitorCount = data.value;
              return data.value as number;
            }
            return null;
          })
          .catch(() => null),
      );
  }
  return visitorFetchPromise;
}

function formatLastUpdated(isoDate: string | undefined): string {
  if (!isoDate) return "";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

interface SiteMetaProps {
  className?: string;
}

export const SiteMeta: React.FC<SiteMetaProps> = ({ className }) => {
  const [visitorCount, setVisitorCount] = useState<number | null>(
    cachedVisitorCount,
  );
  const lastUpdated = formatLastUpdated(
    process.env.NEXT_PUBLIC_LAST_COMMIT_DATE,
  );

  useEffect(() => {
    let active = true;
    fetchVisitorCountOnce().then((count) => {
      if (active && count !== null) {
        setVisitorCount(count);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      title={lastUpdated ? `Last updated ${lastUpdated}` : undefined}
      className={cn(
        "flex items-center gap-2 font-mono text-xs text-muted-foreground/80 tabular-nums",
        className,
      )}
    >
      <Link
        href="https://uoftwebring.com/redirect?nav=prev&id=11"
        className="hover:text-foreground transition-colors"
        aria-label="Previous site in UofT Webring"
      >
        ←
      </Link>
      <Link
        href="https://uoftwebring.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center opacity-70 hover:opacity-100 transition-opacity"
        aria-label="UofT Webring"
      >
        <Image
          src="https://uoftwebring.com/ring_logo.svg"
          alt="UofT Webring"
          width={15}
          height={15}
          unoptimized
          className="h-[15px] w-[15px] dark:brightness-110"
        />
      </Link>
      <Link
        href="https://uoftwebring.com/redirect?nav=next&id=11"
        className="hover:text-foreground transition-colors"
        aria-label="Next site in UofT Webring"
      >
        →
      </Link>
      <span className="text-border select-none">·</span>
      <span>
        {visitorCount !== null
          ? `${visitorCount.toLocaleString()} visitors`
          : "— visitors"}
      </span>
    </div>
  );
};
