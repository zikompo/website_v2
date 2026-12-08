"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  FileText,
  FolderKanban,
  Home,
  Moon,
  PenLine,
  Sun,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useTheme } from "@/hooks/useTheme";
import { projects } from "@/app/projects/data";
import type { ArticleMetadata } from "@/lib/mdx";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  articles: ArticleMetadata[];
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  articles,
}) => {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const navigate = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  const openExternal = (href: string) => {
    onOpenChange(false);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("zikora.chinedu@yahoo.com");
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
      onOpenChange(false);
    }, 600);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Command Palette"
      description="Navigate pages, projects, writing, or run quick actions."
    >
      <CommandInput
        placeholder="Jump to a page, project, or essay..."
        className="font-sans"
      />
      <CommandList className="max-h-[360px]">
        <CommandEmpty className="py-8 text-center font-mono text-xs text-muted-foreground">
          No results found.
        </CommandEmpty>

        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => navigate("/")}>
            <Home className="h-4 w-4" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/projects")}>
            <FolderKanban className="h-4 w-4" />
            <span>Projects</span>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/writing")}>
            <PenLine className="h-4 w-4" />
            <span>Writing</span>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/reading")}>
            <BookOpen className="h-4 w-4" />
            <span>Reading</span>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/experiences")}>
            <Briefcase className="h-4 w-4" />
            <span>Experience</span>
          </CommandItem>
          <CommandItem onSelect={() => openExternal("/Zikora_Chinedu_resume.pdf")}>
            <FileText className="h-4 w-4" />
            <span>Resume (PDF)</span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-50" />
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Projects">
          {projects.map((project) => (
            <CommandItem
              key={project.id}
              value={`${project.title} ${project.technologies.join(" ")}`}
              onSelect={() => {
                const primary = project.links[0]?.href;
                if (primary) {
                  openExternal(primary);
                } else {
                  navigate("/projects");
                }
              }}
            >
              <span className="truncate">{project.title}</span>
              <span className="ml-auto font-mono text-[11px] text-muted-foreground shrink-0">
                {project.year}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        {articles.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Writing">
              {articles.map((article) => (
                <CommandItem
                  key={article.slug}
                  value={`${article.title} ${article.description}`}
                  onSelect={() => navigate(`/writing/${article.slug}`)}
                >
                  <span className="truncate">{article.title}</span>
                  <span className="ml-auto font-mono text-[11px] text-muted-foreground shrink-0">
                    {article.date === "Living Document" ? "living" : article.date}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        <CommandSeparator />

        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() => {
              toggleTheme();
              onOpenChange(false);
            }}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
            <span>Switch to {theme === "dark" ? "light" : "dark"} mode</span>
          </CommandItem>
          <CommandItem onSelect={handleCopyEmail}>
            {copiedEmail ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span>{copiedEmail ? "Email copied" : "Copy email address"}</span>
          </CommandItem>
          <CommandItem onSelect={() => openExternal("https://github.com/zikompo")}>
            <ArrowUpRight className="h-4 w-4" />
            <span>Open GitHub</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              openExternal("https://linkedin.com/in/zikorachinedu")
            }
          >
            <ArrowUpRight className="h-4 w-4" />
            <span>Open LinkedIn</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};
