import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featuredProjects } from "@/app/projects/data";
import { LinkIconFor } from "@/app/components/ProjectDetailModal";
import { CaseStudyDemo } from "./CaseStudyDemo";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return featuredProjects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = featuredProjects.find((p) => p.id === id);
  if (!project) return { title: "Projects — Zikora Chinedu" };
  return {
    title: `${project.title} — Zikora Chinedu`,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { id } = await params;
  const index = featuredProjects.findIndex((p) => p.id === id);
  const project = index >= 0 ? featuredProjects[index] : undefined;

  if (!project) {
    notFound();
  }

  const prevProject =
    index > 0 ? featuredProjects[index - 1] : featuredProjects[featuredProjects.length - 1];
  const nextProject =
    index < featuredProjects.length - 1 ? featuredProjects[index + 1] : featuredProjects[0];

  return (
    <article className="space-y-7">
      {/* Top breadcrumb */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/projects"
          prefetch={true}
          className="inline-flex items-center gap-1.5 text-[14.5px] text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>projects</span>
        </Link>
        <span className="text-[14px] text-muted-foreground tabular-nums">
          {project.year}
        </span>
      </div>

      {/* Header + primary links */}
      <header className="space-y-4">
        <div className="space-y-2">
          <h1 className="text-[32px] sm:text-[36px] font-semibold tracking-tight text-foreground leading-tight">
            {project.title}
          </h1>
          <p className="text-[17px] text-muted-foreground leading-relaxed max-w-2xl">
            {project.tagline}
          </p>
        </div>

        {project.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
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
      </header>

      {/* Preview loop + optional full video */}
      <section>
        <CaseStudyDemo project={project} />
      </section>

      {/* Case study body */}
      <div className="space-y-9 max-w-[66ch]">
        <section className="space-y-2.5">
          <h2 className="text-[13.5px] font-medium uppercase tracking-wider text-muted-foreground">
            Overview
          </h2>
          <p className="text-[16.5px] leading-[1.7] text-foreground/90">
            {project.caseStudy ? project.caseStudy.why : project.description}
          </p>
        </section>

        {project.caseStudy && (
          <section className="space-y-3">
            <h2 className="text-[13.5px] font-medium uppercase tracking-wider text-muted-foreground">
              How it works
            </h2>
            <ul className="space-y-3">
              {project.caseStudy.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-[15.5px] leading-[1.7] text-foreground/85"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="space-y-3">
          <h2 className="text-[13.5px] font-medium uppercase tracking-wider text-muted-foreground">
            Technologies
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-muted/60 px-3 py-1 text-[13.5px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Prev / Next case study footer */}
      <nav
        aria-label="Other case studies"
        className="pt-6 border-t border-border/80 flex items-center justify-between gap-4"
      >
        <Link
          href={`/projects/${prevProject.id}`}
          prefetch={true}
          className="group inline-flex items-center gap-2 text-[14.5px] text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>{prevProject.title}</span>
        </Link>

        <Link
          href={`/projects/${nextProject.id}`}
          prefetch={true}
          className="group inline-flex items-center gap-2 text-[14.5px] text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>{nextProject.title}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </nav>
    </article>
  );
}
