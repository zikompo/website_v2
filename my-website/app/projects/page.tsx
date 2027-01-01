"use client";

import React, { useState } from "react";
import { ProjectTile } from "@/app/components/ProjectTile";
import {
  LinkIconFor,
  ProjectDetailModal,
} from "@/app/components/ProjectDetailModal";
import {
  featuredProjects,
  projects,
  type ProjectItem,
} from "@/app/projects/data";
import { playUiTick } from "@/lib/sound";

const otherProjects = projects.filter((p) => !p.featured);

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <div className="space-y-7">
      <header className="space-y-1.5">
        <h1 className="text-[32px] sm:text-[36px] font-semibold tracking-tight text-foreground leading-tight">
          Projects
        </h1>
        <p className="text-[16.5px] text-muted-foreground leading-relaxed max-w-xl">
          Tools, experiments, and hackathon builds. Click any featured project
          for a brief case study and full demo.
        </p>
      </header>

      {/* Featured Visual Showcase */}
      <section className="space-y-3.5">
        <h2 className="text-[14.5px] font-medium text-muted-foreground">
          featured projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
          {featuredProjects.map((project, idx) => {
            const isLoneRow =
              featuredProjects.length % 2 === 1 &&
              idx === featuredProjects.length - 1;
            return (
              <ProjectTile
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
                priority={idx < 4}
                className={
                  isLoneRow ? "sm:col-span-2 sm:mx-auto sm:w-[66%]" : undefined
                }
              />
            );
          })}
        </div>
      </section>

      {/* Remaining Projects — Single-Row Name + Links */}
      <section className="space-y-4 pt-2 border-t border-border/70">
        <h2 className="text-[14.5px] font-medium text-muted-foreground">
          more projects
        </h2>
        <ul className="divide-y divide-border/80">
          {otherProjects.map((project) => (
            <li
              key={project.id}
              className="py-3.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
            >
              <button
                type="button"
                onClick={() => {
                  playUiTick("click");
                  setSelectedProject(project);
                }}
                className="inline-flex items-baseline gap-2.5 text-left cursor-pointer group focus:outline-none"
              >
                <span className="text-[16.5px] font-medium text-foreground group-hover:underline underline-offset-4 decoration-border">
                  {project.title}
                </span>
                {project.isHackathonWinner && (
                  <span className="text-[12.5px] font-medium text-muted-foreground bg-muted border border-border rounded px-2 py-0.5">
                    winner
                  </span>
                )}
              </button>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playUiTick("soft")}
                    className="inline-flex items-center gap-1.5 text-[14.5px] text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <LinkIconFor kind={link.kind} />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
