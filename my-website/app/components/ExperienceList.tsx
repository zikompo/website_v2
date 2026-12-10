"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { experiences, type ExperienceItem } from "@/app/data/experiences";

interface ExperienceListProps {
  initialVisible?: number;
}

const ExperienceRow: React.FC<{
  exp: ExperienceItem;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ exp, isOpen, onToggle }) => {
  const hasDetail = !!exp.description?.length;

  const content = (
    <div className="flex items-center gap-4 py-3.5">
      <div
        className={`relative h-8 w-8 shrink-0 overflow-hidden rounded-md ring-1 ring-inset ring-black/[0.06] dark:ring-white/[0.08] ${
          exp.lightLogoBg ? "bg-white" : "bg-card"
        }`}
      >
        {exp.logoDark ? (
          <>
            <Image
              src={exp.logo}
              alt={exp.company}
              fill
              sizes="32px"
              className="object-contain p-0.5 dark:hidden"
            />
            <Image
              src={exp.logoDark}
              alt={exp.company}
              fill
              sizes="32px"
              className="object-contain p-0.5 hidden dark:block"
            />
          </>
        ) : (
          <Image
            src={exp.logo}
            alt={exp.company}
            fill
            sizes="32px"
            className={exp.lightLogoBg ? "object-contain p-1" : "object-cover"}
          />
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <span className="text-[16.5px] font-medium text-foreground">
          {exp.title}
        </span>
        <span className="text-[16px] text-muted-foreground">{exp.company}</span>
      </div>

      <span className="text-[14.5px] text-muted-foreground whitespace-nowrap hidden sm:inline tabular-nums">
        {exp.date}
      </span>

      {hasDetail ? (
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-muted-foreground/70 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-foreground" : ""
          }`}
        />
      ) : exp.href ? (
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 group-hover:text-foreground transition-colors" />
      ) : (
        <span className="w-3.5 shrink-0" />
      )}
    </div>
  );

  return (
    <li>
      {hasDetail ? (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="group block w-[calc(100%+1rem)] text-left cursor-pointer rounded-md px-2 -mx-2 hover:bg-muted/60 transition-colors"
        >
          {content}
        </button>
      ) : exp.href ? (
        <Link
          href={exp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-md px-2 -mx-2 hover:bg-muted/60 transition-colors"
        >
          {content}
        </Link>
      ) : (
        <div className="px-2 -mx-2">{content}</div>
      )}

      <AnimatePresence initial={false}>
        {isOpen && hasDetail && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pl-12 pr-2 pb-4 pt-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {exp.tagline && (
                  <p className="text-[14.5px] text-foreground/75 font-medium">
                    {exp.tagline}
                  </p>
                )}
                <p className="text-[13.5px] text-muted-foreground sm:hidden">
                  {exp.date}
                </p>
              </div>
              <ul className="space-y-2 text-[15.5px] text-muted-foreground leading-relaxed list-disc pl-4">
                {exp.description!.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
              {exp.href && (
                <Link
                  href={exp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
                >
                  visit
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

export const ExperienceList: React.FC<ExperienceListProps> = ({
  initialVisible = 4,
}) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(initialVisible >= experiences.length);

  const visible = showAll ? experiences : experiences.slice(0, initialVisible);

  return (
    <div>
      <ul className="divide-y divide-border/80">
        {visible.map((exp) => (
          <ExperienceRow
            key={exp.id}
            exp={exp}
            isOpen={openId === exp.id}
            onToggle={() => setOpenId(openId === exp.id ? null : exp.id)}
          />
        ))}
      </ul>

      {experiences.length > initialVisible && (
        <button
          type="button"
          onClick={() => {
            if (showAll) setOpenId(null);
            setShowAll(!showAll);
          }}
          className="mt-3 font-mono text-[13px] text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 cursor-pointer"
        >
          <span>{showAll ? "show less" : `show all (${experiences.length})`}</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-200 ${
              showAll ? "rotate-180" : ""
            }`}
          />
        </button>
      )}
    </div>
  );
};
