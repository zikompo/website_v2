"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Award, Play, RotateCcw, X } from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";
import DevpostIcon from "@/app/components/DevpostIcon";
import { ProjectMediaFrame } from "./ProjectTile";
import { playUiTick } from "@/lib/sound";
import type { ProjectItem, ProjectLink } from "@/app/projects/data";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const LinkIconFor: React.FC<{ kind: ProjectLink["kind"] }> = ({
  kind,
}) => {
  switch (kind) {
    case "github":
      return <FaGithub className="h-3.5 w-3.5" />;
    case "youtube":
      return <FaYoutube className="h-3.5 w-3.5" />;
    case "devpost":
      return <DevpostIcon className="h-3.5 w-3.5" />;
    default:
      return <ArrowUpRight className="h-3.5 w-3.5" />;
  }
};

/**
 * Opens centered strictly inside the right stage pane on desktop
 * (lg:left-[385px] xl:left-[415px]) so the permanent left sidebar stays clear.
 */
export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [showFullVideo, setShowFullVideo] = useState(false);

  useEffect(() => {
    setShowFullVideo(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  const hasFullVideo = Boolean(project?.featured && project?.demoMedia?.fullSrc);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 lg:left-[385px] xl:left-[415px] z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-2xl"
          >
            {project.featured && (
              <div className="shrink-0 border-b border-border bg-[#090b0f]">
                <ProjectMediaFrame
                  project={project}
                  variant="modal"
                  showFullVideo={showFullVideo}
                  onToggleFullVideo={setShowFullVideo}
                />
              </div>
            )}

            <div className="p-6 space-y-5 overflow-y-auto">
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-[22px] font-semibold tracking-tight text-foreground">
                        {project.title}
                      </h2>
                      <span className="text-[14px] text-muted-foreground tabular-nums">
                        {project.year}
                      </span>
                      {project.isHackathonWinner && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-0.5 text-[12px] font-medium text-foreground">
                          <Award className="h-3.5 w-3.5" />
                          hackathon winner
                        </span>
                      )}
                    </div>
                    <p className="text-[14.5px] text-muted-foreground">
                      {project.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                    aria-label="Close project details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="text-[15.5px] leading-relaxed text-foreground/90 pt-2">
                  {project.caseStudy ? project.caseStudy.why : project.description}
                </p>
              </div>

              {project.caseStudy && (
                <div className="space-y-2.5 pt-1">
                  <h3 className="text-[13px] font-medium uppercase tracking-wider text-muted-foreground">
                    How it works
                  </h3>
                  <ul className="space-y-2">
                    {project.caseStudy.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2.5 text-[14.5px] leading-relaxed text-foreground/85"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-[13px] font-medium uppercase tracking-wider text-muted-foreground">
                  Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-muted/60 px-2.5 py-1 text-[13px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.links.length > 0 || hasFullVideo) && (
                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-border">
                  {project.links.map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        idx === 0
                          ? "inline-flex items-center gap-1.5 rounded-md bg-foreground text-background px-4 py-2 text-[14px] font-medium hover:opacity-85 transition-opacity"
                          : "inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-[14px] font-medium text-foreground hover:bg-muted transition-colors"
                      }
                    >
                      <LinkIconFor kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  ))}

                  {hasFullVideo && (
                    <button
                      type="button"
                      onClick={() => {
                        playUiTick("click");
                        setShowFullVideo((v) => !v);
                      }}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-3.5 py-2 text-[13.5px] font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
                    >
                      {showFullVideo ? (
                        <>
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Preview loop</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>
                            Full video
                            {project.demoMedia?.fullDuration
                              ? ` (${project.demoMedia.fullDuration})`
                              : ""}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
