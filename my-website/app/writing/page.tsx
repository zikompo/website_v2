import React from "react";
import Link from "next/link";
import { getAllArticles, type ArticleMetadata } from "@/lib/mdx";

function formatDate(date: string) {
  if (date === "Living Document") return "living";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const ArticleRow = ({ article }: { article: ArticleMetadata }) => {
  const isLiving = article.date === "Living Document";

  return (
    <article className="py-5">
      <Link
        href={`/writing/${article.slug}`}
        prefetch={true}
        className="group block rounded-md px-2.5 py-2 -mx-2.5 -my-2 hover:bg-muted/60 transition-colors"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
          <h2 className="text-[18px] font-medium text-foreground group-hover:text-foreground/80 transition-colors">
            {article.title}
          </h2>
          <span
            className={
              isLiving
                ? "text-[13.5px] text-foreground bg-muted border border-border rounded px-2.5 py-0.5 w-fit shrink-0"
                : "text-[14.5px] text-muted-foreground whitespace-nowrap shrink-0 tabular-nums"
            }
          >
            {formatDate(article.date)}
          </span>
        </div>
        <p className="mt-1.5 text-[16px] text-muted-foreground leading-relaxed max-w-2xl">
          {article.description}
        </p>
      </Link>
    </article>
  );
};

export default async function WritingPage() {
  const articles = await getAllArticles();

  return (
    <div className="space-y-6 max-w-2xl">
      <header className="space-y-1.5">
        <h1 className="text-[32px] sm:text-[36px] font-semibold tracking-tight text-foreground leading-tight">
          Blogs
        </h1>
        <p className="text-[16.5px] text-muted-foreground leading-relaxed">
          Thoughts, stories, and reflections on school, software, and life.
        </p>
      </header>

      <div className="divide-y divide-border">
        {articles.map((article) => (
          <ArticleRow key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
