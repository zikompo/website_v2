"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/app/projects/data";
import { SheetToNotesPreview, WordlePreview } from "./ProjectLivePreview";
import { playUiTick } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface ProjectMediaFrameProps {
  project: ProjectItem;
  className?: string;
  priority?: boolean;
}

export const ProjectMediaFrame: React.FC<ProjectMediaFrameProps> = ({
  project,
  className,
  priority = false,
}) => {
  if (project.demoMedia?.type === "video") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-card",
          className,
        )}
      >
        <video
          src={project.demoMedia.src}
          poster={project.imageUrl.src}
          autoPlay
          loop
          muted
          playsInline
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

  if (project.livePreview === "sheettonotes") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-[#0c0d10]",
          className,
        )}
      >
        <SheetToNotesPreview />
      </div>
    );
  }

  if (project.livePreview === "wordle") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-[#0e0f12]",
          className,
        )}
      >
        <WordlePreview />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden bg-card",
        className,
      )}
    >
      <Image
        src={project.imageUrl}
        alt={project.title}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 440px"
        className="object-cover transition-all duration-500 ease-out dark:brightness-[0.88] dark:contrast-[1.03] group-hover:dark:brightness-95 group-hover:scale-[1.02]"
      />
    </div>
  );
};

interface ProjectTileProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  priority?: boolean;
}

export const ProjectTile: React.FC<ProjectTileProps> = ({
  project,
  onSelect,
  priority = false,
}) => {
  const captionMeta = project.metaLabel ?? project.year;
  const isInteractive = !project.demoMedia && !!project.livePreview;

  const openModal = () => {
    playUiTick("click");
    onSelect(project);
  };

  if (isInteractive) {
    return (
      <div className="group block w-full text-left">
        <div className="relative rounded-xl overflow-hidden bg-card ring-1 ring-inset ring-black/[0.07] dark:ring-white/[0.08] transition-all duration-200 group-hover:ring-black/[0.18] dark:group-hover:ring-white/[0.2]">
          <ProjectMediaFrame project={project} priority={priority} />
          <div
            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/[0.05] dark:ring-white/[0.08]"
            aria-hidden="true"
          />
        </div>

        <button
          type="button"
          onClick={openModal}
          className="mt-2.5 w-full flex items-baseline justify-between gap-3 px-0.5 text-left cursor-pointer focus:outline-none focus-visible:underline"
        >
          <span className="inline-flex items-center gap-1.5 text-[16.5px] font-medium text-foreground group-hover:text-foreground/75 transition-colors truncate">
            <span>{project.title}</span>
            <ArrowUpRight className="h-4 w-4 opacity-0 -translate-x-0.5 transition-all duration-200 group-hover:opacity-65 group-hover:translate-x-0 shrink-0" />
          </span>
          <span className="text-[14.5px] text-muted-foreground shrink-0 tabular-nums">
            {captionMeta}
          </span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={openModal}
      className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl cursor-pointer"
    >
      <div className="relative rounded-xl overflow-hidden bg-card ring-1 ring-inset ring-black/[0.07] dark:ring-white/[0.08] transition-all duration-200 group-hover:ring-black/[0.18] dark:group-hover:ring-white/[0.2]">
        <ProjectMediaFrame project={project} priority={priority} />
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
    </button>
  );
};
