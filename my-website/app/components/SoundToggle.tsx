"use client";

import React, { useEffect, useState } from "react";
import { isSfxEnabled, playUiTick, setSfxEnabled } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface SoundToggleProps {
  className?: string;
}

export const SoundToggle: React.FC<SoundToggleProps> = ({ className }) => {
  const [enabled, setEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEnabled(isSfxEnabled());
    setMounted(true);

    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail;
      if (typeof detail === "boolean") setEnabled(detail);
    };
    window.addEventListener("site-sfx-change", onSync);
    return () => window.removeEventListener("site-sfx-change", onSync);
  }, []);

  const handleToggle = () => {
    const next = !enabled;
    setSfxEnabled(next);
    setEnabled(next);
    if (next) {
      playUiTick("click", true);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={cn(
        "text-[14px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer select-none inline-flex items-center gap-1.5",
        className,
      )}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute subtle UI sounds" : "Enable subtle UI sounds"}
      title={enabled ? "UI sounds on" : "UI sounds off"}
    >
      <span
        className={cn(
          "inline-block h-1.5 w-1.5 rounded-full transition-colors",
          mounted && enabled ? "bg-foreground" : "bg-muted-foreground/35",
        )}
        aria-hidden="true"
      />
      <span>{mounted ? (enabled ? "sfx" : "muted") : "\u00A0"}</span>
    </button>
  );
};
