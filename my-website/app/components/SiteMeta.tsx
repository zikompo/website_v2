"use client";

import React, { useEffect, useState } from "react";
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
        "text-[13.5px] text-muted-foreground/85 tabular-nums",
        className,
      )}
    >
      {visitorCount !== null
        ? `${visitorCount.toLocaleString()} visitors`
        : "— visitors"}
    </div>
  );
};
