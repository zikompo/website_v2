"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BioCopy } from "./Sidebar";
import { ProjectTile } from "./ProjectTile";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { ExperienceList } from "./ExperienceList";
import { featuredProjects, type ProjectItem } from "@/app/projects/data";
import { currentlyReading } from "@/app/reading/data";
import type { ArticleMetadata } from "@/lib/mdx";

interface HomeShowcaseProps {
  articles: ArticleMetadata[];
}

function formatArticleDate(date: string): string {
  if (date === "Living Document") return "living";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const SectionHeader: React.FC<{
  title: string;
  actionHref?: string;
  actionLabel?: string;
}> = ({ title, actionHref, actionLabel }) => (
  <div className="flex items-baseline justify-between gap-4 mb-4">
    <h2 className="font-mono text-[13px] text-muted-foreground tracking-wide">
      {title}
    </h2>
    {actionHref && actionLabel && (
      <Link
        href={actionHref}
        className="font-mono text-[13px] text-muted-foreground hover:text-foreground transition-colors"
      >
        {actionLabel}
      </Link>
    )}
  </div>
);

export const HomeShowcase: React.FC<HomeShowcaseProps> = ({ articles }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const recentArticles = articles.slice(0, 4);

  return (
    <div className="space-y-14">
      {/* Mobile / tablet intro bio (shown in sticky sidebar on desktop) */}
      <section className="lg:hidden pb-8 border-b border-border">
        <BioCopy />
      </section>

      {/* Selected Projects — Visual 2x2 Grid */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <SectionHeader
          title="selected projects"
          actionHref="/projects"
          actionLabel="all projects →"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-7">
          {featuredProjects.map((project, idx) => (
            <ProjectTile
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              priority={idx < 2}
            />
          ))}
        </div>
      </motion.section>

      {/* Experience */}
      <motion.section
        id="experience"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.06, ease: "easeOut" }}
      >
        <SectionHeader title="experience" />
        <ExperienceList initialVisible={4} />
      </motion.section>

      {/* Writing */}
      {recentArticles.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}
        >
          <SectionHeader
            title="writing"
            actionHref="/writing"
            actionLabel="all writing →"
          />
          <ul className="divide-y divide-border/80">
            {recentArticles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/writing/${article.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-3 px-2 -mx-2 rounded-md hover:bg-muted/60 transition-colors"
                >
                  <span className="text-[15.5px] text-foreground group-hover:text-foreground/80 transition-colors">
                    {article.title}
                  </span>
                  <span className="font-mono text-[13px] text-muted-foreground whitespace-nowrap shrink-0 tabular-nums">
                    {formatArticleDate(article.date)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.section>
      )}

      {/* Currently Reading — Single quiet editorial line */}
      {currentlyReading.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.16, ease: "easeOut" }}
          className="pt-3 border-t border-border/70 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 text-[15px] text-muted-foreground"
        >
          <p className="leading-relaxed">
            Currently reading{" "}
            {currentlyReading.map((book, idx) => (
              <React.Fragment key={book.url}>
                {idx > 0 &&
                  (idx === currentlyReading.length - 1
                    ? currentlyReading.length > 2
                      ? ", and "
                      : " and "
                    : ", ")}
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="italic text-foreground underline underline-offset-4 decoration-transparent hover:decoration-foreground/40 transition-colors"
                >
                  {book.title}
                </a>
                <span> by {book.author}</span>
              </React.Fragment>
            ))}
            .
          </p>
          <Link
            href="/reading"
            className="font-mono text-[13px] text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap shrink-0"
          >
            reading list →
          </Link>
        </motion.section>
      )}

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
