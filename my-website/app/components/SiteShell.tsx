"use client";

import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { MobileHeader, MobileFooter } from "./MobileHeader";
import { CommandPalette } from "./CommandPalette";
import type { ArticleMetadata } from "@/lib/mdx";

interface SiteShellProps {
  articles: ArticleMetadata[];
  children: React.ReactNode;
}

export const SiteShell: React.FC<SiteShellProps> = ({ articles, children }) => {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-[1400px] min-h-screen flex flex-col lg:flex-row">
        <Sidebar onOpenCommand={() => setCommandOpen(true)} />
        <MobileHeader />
        <div className="flex-1 min-w-0 flex flex-col">
          <main className="flex-1 w-full max-w-[920px] px-5 sm:px-8 lg:px-12 xl:px-16 py-8 lg:py-10">
            {children}
          </main>
          <MobileFooter />
        </div>
      </div>

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        articles={articles}
      />
    </div>
  );
};
