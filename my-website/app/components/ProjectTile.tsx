"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/app/projects/data";
import { playUiTick } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface ProjectMediaFrameProps {
  project: ProjectItem;
  className?: string;
}

export const ProjectMediaFrame: React.FC<ProjectMediaFrameProps> = ({
  project,
  className,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const src = project.demoMedia?.type === "video" ? project.demoMedia.src : null;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !src) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      // Abort any in-flight range requests immediately on route navigation
      el.pause();
      el.removeAttribute("src");
      el.load();
    };
  }, [src]);

  if (project.demoMedia?.type === "video") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-[#090b0f]",
          className,
        )}
      >
        <video
          ref={videoRef}
          src={project.demoMedia.src}
          poster={project.demoMedia.poster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (project.demoMedia?.type === "gif") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-card",
          className,
        )}
      >
        <Image
          src={project.demoMedia.src}
          alt={`${project.title} demo`}
          fill
          unoptimized
          className="object-cover"
        />
      </div>
    );
  }

  return null;
};

interface ProjectTileProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  priority?: boolean;
  className?: string;
}

export const ProjectTile: React.FC<ProjectTileProps> = ({
  project,
  onSelect,
  className,
}) => {
  const captionMeta = project.metaLabel ?? project.year;

  const tileContent = (
    <>
      <div className="relative rounded-xl overflow-hidden bg-card ring-1 ring-inset ring-black/[0.07] dark:ring-white/[0.08] transition-all duration-200 group-hover:ring-black/[0.18] dark:group-hover:ring-white/[0.2]">
        <ProjectMediaFrame project={project} />
        <div
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/[0.05] dark:ring-white/[0.08]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-background/85 text-foreground backdrop-blur-sm border border-border/60 opacity-0 translate-y-0.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-3 px-0.5">
        <span className="text-[16.5px] font-medium text-foreground group-hover:text-foreground/75 transition-colors truncate">
          {project.title}
        </span>
        <span className="text-[14.5px] text-muted-foreground shrink-0 tabular-nums">
          {captionMeta}
        </span>
      </div>
      <p className="mt-0.5 px-0.5 text-[14px] leading-snug text-muted-foreground line-clamp-2">
        {project.tagline}
      </p>
    </>
  );

  if (project.caseStudy) {
    return (
      <Link
        href={`/projects/${project.id}`}
        prefetch={true}
        onClick={() => playUiTick("click")}
        className={cn(
          "group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl cursor-pointer",
          className,
        )}
      >
        {tileContent}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        playUiTick("click");
        onSelect(project);
      }}
      className={cn(
        "group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl cursor-pointer",
        className,
      )}
    >
      {tileContent}
    </button>
  );
};
