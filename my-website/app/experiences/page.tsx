import React from "react";
import { ExperienceList } from "@/app/components/ExperienceList";
import { experiences } from "@/app/data/experiences";

export default function ExperiencesPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <header className="space-y-1.5">
        <h1 className="text-[32px] sm:text-[36px] font-semibold tracking-tight text-foreground leading-tight">
          Experience
        </h1>
        <p className="text-[16.5px] text-muted-foreground leading-relaxed">
          Engineering, research, and quantitative roles.
        </p>
      </header>

      <ExperienceList initialVisible={experiences.length} />
    </div>
  );
}
