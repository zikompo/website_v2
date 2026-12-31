"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { playUiTick } from "@/lib/sound";
import type { ProjectItem } from "@/app/projects/data";

interface CaseStudyDemoProps {
  project: ProjectItem;
}

export const CaseStudyDemo: React.FC<CaseStudyDemoProps> = ({ project }) => {
  const [showFullVideo, setShowFullVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const demo = project.demoMedia;
  const poster = demo?.poster;
  const hasFullVideo = Boolean(demo?.fullSrc);
  const activeSrc =
    showFullVideo && demo?.fullSrc ? demo.fullSrc : (demo?.src ?? null);

  useEffect(() => {
    const el = videoRef.current;
    return () => {
      if (!el) return;
      // Release any active video range stream immediately when leaving the page
      el.pause();
      el.removeAttribute("src");
      el.load();
    };
  }, [activeSrc]);

  if (!demo || demo.type !== "video") return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#090b0f] ring-1 ring-inset ring-black/[0.08] dark:ring-white/[0.1] shadow-sm">
        {showFullVideo && demo.fullSrc ? (
          <video
            ref={videoRef}
            key={demo.fullSrc}
            src={demo.fullSrc}
            poster={poster}
            autoPlay
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-contain"
          />
        ) : (
          <video
            ref={videoRef}
            key={demo.src}
            src={demo.src}
            poster={poster}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {hasFullVideo && (
        <div className="flex items-center justify-between gap-4 px-0.5 text-[14px]">
          <span className="text-muted-foreground">
            {showFullVideo ? "Full demo" : "Preview loop"}
          </span>
          <button
            type="button"
            onClick={() => {
              playUiTick("click");
              setShowFullVideo((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 hover:bg-muted px-3.5 py-1.5 text-[13.5px] font-medium text-foreground transition-colors cursor-pointer"
          >
            {showFullVideo ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Back to preview</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>
                  Watch full video
                  {demo.fullDuration ? ` (${demo.fullDuration})` : ""}
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
