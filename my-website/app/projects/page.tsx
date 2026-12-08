"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ProjectTile } from "@/app/components/ProjectTile";
import { ProjectDetailModal } from "@/app/components/ProjectDetailModal";
import {
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/app/projects/data";
import { cn } from "@/lib/utils";

type FilterValue = "all" | ProjectCategory | "winners";

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "all" },
  { value: "web", label: "web" },
  { value: "ai-ml", label: "ai / ml" },
  { value: "systems", label: "systems" },
  { value: "hardware", label: "hardware" },
  { value: "winners", label: "winners" },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    if (activeFilter === "winners") {
      return projects.filter((p) => p.isHackathonWinner);
    }
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-[28px] sm:text-[30px] font-semibold tracking-tight text-foreground">
          Projects
        </h1>
        <p className="text-[15.5px] text-muted-foreground leading-relaxed max-w-xl">
          Tools, experiments, and hackathon builds. Click any tile to inspect
          details, stack, and links.
        </p>
      </header>

      {/* Filter bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-1.5"
      >
        {FILTERS.map((filter) => {
          const active = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                "rounded-md px-3 py-1 font-mono text-[13px] transition-colors cursor-pointer",
                active
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Visual 2-column grid */}
      <motion.div
        key={activeFilter}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8"
      >
        {filteredProjects.map((project, idx) => (
          <ProjectTile
            key={project.id}
            project={project}
            onSelect={setSelectedProject}
            priority={idx < 4}
          />
        ))}
      </motion.div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
