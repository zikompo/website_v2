"use client";

import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";

const cachedCounts = new Map<string, number>();
const inflightRequests = new Map<string, Promise<number | null>>();

function fetchArticleViewsOnce(slug: string): Promise<number | null> {
  const cached = cachedCounts.get(slug);
  if (cached !== undefined) {
    return Promise.resolve(cached);
  }
  let promise = inflightRequests.get(slug);
  if (!promise) {
    const key = `blog-${encodeURIComponent(slug)}`;
    promise = fetch(`https://abacus.jasoncameron.dev/hit/zikorachinedu.com/${key}`)
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.value === "number") {
          cachedCounts.set(slug, data.value);
          return data.value as number;
        }
        return null;
      })
      .catch(() =>
        fetch(`https://abacus.jasoncameron.dev/get/zikorachinedu.com/${key}`)
          .then((res) => res.json())
          .then((data) => {
            if (typeof data?.value === "number") {
              cachedCounts.set(slug, data.value);
              return data.value as number;
            }
            return null;
          })
          .catch(() => null),
      );
    inflightRequests.set(slug, promise);
  }
  return promise;
}

export const ArticleViews: React.FC<{ slug: string }> = ({ slug }) => {
  const [views, setViews] = useState<number | null>(
    () => cachedCounts.get(slug) ?? null,
  );

  useEffect(() => {
    let active = true;
    fetchArticleViewsOnce(slug).then((count) => {
      if (active && count !== null) {
        setViews(count);
      }
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const label =
    views !== null
      ? `${views.toLocaleString()} ${views === 1 ? "view" : "views"}`
      : "Views";

  return (
    <span
      title={label}
      aria-label={label}
      className="inline-flex items-center gap-1.5 text-[13.5px] text-muted-foreground tabular-nums"
    >
      <Eye className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
      <span>{views !== null ? views.toLocaleString() : "—"}</span>
    </span>
  );
};
