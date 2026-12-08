"use client";

import React from "react";
import { ArrowUpRight, Award, X } from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import DevpostIcon from "@/app/components/DevpostIcon";
import { ProjectMediaFrame } from "./ProjectTile";
import type { ProjectItem, ProjectLink } from "@/app/projects/data";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const LinkIconFor: React.FC<{ kind: ProjectLink["kind"] }> = ({ kind }) => {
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

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-2xl p-0 overflow-hidden bg-background border-border gap-0"
      >
        {project && (
          <>
            <div className="border-b border-border bg-card">
              <ProjectMediaFrame project={project} />
            </div>

            <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
              <DialogHeader className="text-left space-y-1.5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <DialogTitle className="text-xl font-semibold tracking-tight text-foreground">
                      {project.title}
                    </DialogTitle>
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.year}
                    </span>
                    {project.isHackathonWinner && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                        <Award className="h-3 w-3" />
                        hackathon winner
                      </span>
                    )}
                  </div>
                  <DialogClose
                    className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                    aria-label="Close project details"
                  >
                    <X className="h-4 w-4" />
                  </DialogClose>
                </div>
                <DialogDescription className="text-[15.5px] leading-relaxed text-foreground/80 pt-1">
                  {project.description}
                </DialogDescription>
              </DialogHeader>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-muted/60 px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action links */}
              {project.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-border">
                  {project.links.map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        idx === 0
                          ? "inline-flex items-center gap-1.5 rounded-md bg-foreground text-background px-3.5 py-1.5 text-[13px] font-medium hover:opacity-85 transition-opacity"
                          : "inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-1.5 text-[13px] font-medium text-foreground hover:bg-muted transition-colors"
                      }
                    >
                      <LinkIconFor kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
