"use client";

import React, { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { ProjectMediaFrame } from "@/app/components/ProjectTile";
import { playUiTick } from "@/lib/sound";
import type { ProjectItem } from "@/app/projects/data";

interface CaseStudyDemoProps {
  project: ProjectItem;
}

export const CaseStudyDemo: React.FC<CaseStudyDemoProps> = ({ project }) => {
  const [showFullVideo, setShowFullVideo] = useState(false);
  const hasFullVideo = Boolean(project.demoMedia?.fullSrc);

  return (
    <div className="space-y-3">
      <div className="relative rounded-xl overflow-hidden bg-[#090b0f] ring-1 ring-inset ring-black/[0.08] dark:ring-white/[0.1] shadow-sm">
        <ProjectMediaFrame
          project={project}
          variant="modal"
          showFullVideo={showFullVideo}
          onToggleFullVideo={setShowFullVideo}
        />
      </div>

      {hasFullVideo && (
        <div className="flex items-center justify-between gap-4 px-0.5 text-[13.5px] text-muted-foreground">
          <span>
            {showFullVideo
              ? "Playing full walkthrough with controls"
              : "Showing silent preview loop"}
          </span>
          <button
            type="button"
            onClick={() => {
              playUiTick("click");
              setShowFullVideo((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 font-medium text-foreground hover:opacity-75 transition-opacity cursor-pointer"
          >
            {showFullVideo ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Back to preview loop</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>
                  Watch full video
                  {project.demoMedia?.fullDuration
                    ? ` (${project.demoMedia.fullDuration})`
                    : ""}
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
