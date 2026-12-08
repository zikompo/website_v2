import React from "react";
import { ExperienceList } from "@/app/components/ExperienceList";
import { experiences } from "@/app/data/experiences";

export default function ExperiencesPage() {
  return (
    <div className="space-y-8 max-w-2xl">
      <header className="space-y-2">
        <h1 className="text-[28px] sm:text-[30px] font-semibold tracking-tight text-foreground">
          Experience
        </h1>
        <p className="text-[15.5px] text-muted-foreground leading-relaxed">
          Engineering, research, and quantitative roles.
        </p>
      </header>

      <ExperienceList initialVisible={experiences.length} />
    </div>
  );
}
