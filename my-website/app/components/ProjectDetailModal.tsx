"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Award, X } from "lucide-react";
import DevpostIcon from "@/app/components/DevpostIcon";
import type { ProjectItem, ProjectLink } from "@/app/projects/data";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const GithubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const YoutubeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
  </svg>
);

export const LinkIconFor: React.FC<{ kind: ProjectLink["kind"] }> = ({
  kind,
}) => {
  switch (kind) {
    case "github":
      return <GithubIcon className="h-3.5 w-3.5" />;
    case "youtube":
      return <YoutubeIcon className="h-3.5 w-3.5" />;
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
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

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
                  {project.description}
                </p>
              </div>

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

              {project.links.length > 0 && (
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
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
