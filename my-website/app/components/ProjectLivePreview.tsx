"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Square } from "lucide-react";
import { playPianoNote, playUiTick } from "@/lib/sound";

/* -------------------------------------------------------------------------- */
/* 1. Playable Sheet to Notes Mini-Piano Studio                               */
/* -------------------------------------------------------------------------- */

interface PianoKeyDef {
  midi: number;
  label: string;
  isBlack: boolean;
  blackLeftPct?: number;
  whiteIndex?: number;
}

const WHITE_MIDIS = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83];
const WHITE_NAMES = ["C", "D", "E", "F", "G", "A", "B", "C", "D", "E", "F", "G", "A", "B"];

const WHITE_KEYS: PianoKeyDef[] = WHITE_MIDIS.map((midi, i) => ({
  midi,
  label: WHITE_NAMES[i],
  isBlack: false,
  whiteIndex: i,
}));

const BLACK_SPECS: { midi: number; offset: number; label: string }[] = [
  { midi: 61, offset: 0, label: "C#" },
  { midi: 63, offset: 1, label: "D#" },
  { midi: 66, offset: 3, label: "F#" },
  { midi: 68, offset: 4, label: "G#" },
  { midi: 70, offset: 5, label: "A#" },
  { midi: 73, offset: 7, label: "C#" },
  { midi: 75, offset: 8, label: "D#" },
  { midi: 78, offset: 10, label: "F#" },
  { midi: 80, offset: 11, label: "G#" },
  { midi: 82, offset: 12, label: "A#" },
];

const BLACK_KEYS: PianoKeyDef[] = BLACK_SPECS.map((spec) => ({
  midi: spec.midi,
  label: spec.label,
  isBlack: true,
  blackLeftPct: ((spec.offset + 0.68) / 14) * 100,
}));

const KEYBOARD_MAP: Record<string, number> = {
  a: 60,
  w: 61,
  s: 62,
  e: 63,
  d: 64,
  f: 65,
  t: 66,
  g: 67,
  y: 68,
  h: 69,
  u: 70,
  j: 71,
  k: 72,
  o: 73,
  l: 74,
  p: 75,
  ";": 76,
};

function getMidiLeftPct(midi: number): number {
  const wIdx = WHITE_MIDIS.indexOf(midi);
  if (wIdx !== -1) return ((wIdx + 0.14) / 14) * 100;
  const bSpec = BLACK_SPECS.find((b) => b.midi === midi);
  if (bSpec) return ((bSpec.offset + 0.68) / 14) * 100;
  return 50;
}

const AMBIENT_NOTES = [
  { left: "10%", width: "5.8%", height: "22%", hand: "left" as const, finger: "5", delay: "0s" },
  { left: "24%", width: "5.8%", height: "16%", hand: "left" as const, finger: "2", delay: "-1.1s" },
  { left: "31%", width: "5.8%", height: "26%", hand: "left" as const, finger: "1", delay: "-2.3s" },
  { left: "52%", width: "5.8%", height: "24%", hand: "right" as const, finger: "1", delay: "-0.4s" },
  { left: "66%", width: "5.8%", height: "18%", hand: "right" as const, finger: "3", delay: "-1.5s" },
  { left: "73%", width: "5.8%", height: "28%", hand: "right" as const, finger: "4", delay: "-2.6s" },
  { left: "59%", width: "5.8%", height: "18%", hand: "right" as const, finger: "2", delay: "-3.4s" },
  { left: "80%", width: "5.8%", height: "20%", hand: "right" as const, finger: "5", delay: "-0.9s" },
];

const DEMO_SEQUENCE: { midi: number; delayMs: number }[] = [
  { midi: 65, delayMs: 0 },
  { midi: 77, delayMs: 0 },
  { midi: 73, delayMs: 420 },
  { midi: 77, delayMs: 840 },
  { midi: 75, delayMs: 1260 },
  { midi: 61, delayMs: 1680 },
  { midi: 73, delayMs: 1680 },
  { midi: 70, delayMs: 2100 },
  { midi: 73, delayMs: 2520 },
  { midi: 72, delayMs: 2940 },
  { midi: 60, delayMs: 3360 },
  { midi: 72, delayMs: 3360 },
  { midi: 69, delayMs: 3780 },
  { midi: 72, delayMs: 4200 },
  { midi: 70, delayMs: 4620 },
  { midi: 65, delayMs: 5040 },
  { midi: 77, delayMs: 5040 },
];

interface RisingNote {
  id: number;
  leftPct: number;
  hand: "left" | "right";
}

export const SheetToNotesPreview: React.FC<{ enableKeyboard?: boolean }> = ({
  enableKeyboard = false,
}) => {
  const [activeMidis, setActiveMidis] = useState<Set<number>>(new Set());
  const [risingNotes, setRisingNotes] = useState<RisingNote[]>([]);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const noteIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const triggerNote = useCallback((midi: number, velocity = 0.72) => {
    playPianoNote(midi, velocity);
    setHasInteracted(true);
    setActiveMidis((prev) => {
      const next = new Set(prev);
      next.add(midi);
      return next;
    });

    const id = ++noteIdRef.current;
    const hand = midi < 72 ? "left" : "right";
    setRisingNotes((prev) => [
      ...prev.slice(-16),
      { id, leftPct: getMidiLeftPct(midi), hand },
    ]);

    window.setTimeout(() => {
      setActiveMidis((prev) => {
        const next = new Set(prev);
        next.delete(midi);
        return next;
      });
    }, 240);

    window.setTimeout(() => {
      setRisingNotes((prev) => prev.filter((n) => n.id !== id));
    }, 1150);
  }, []);

  useEffect(() => {
    if (!enableKeyboard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const midi = KEYBOARD_MAP[e.key.toLowerCase()];
      if (midi) triggerNote(midi, 0.7);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableKeyboard, triggerNote]);

  const stopDemo = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setIsPlayingDemo(false);
  }, []);

  const toggleDemo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isPlayingDemo) {
      stopDemo();
      return;
    }

    setIsPlayingDemo(true);
    timersRef.current = [];

    DEMO_SEQUENCE.forEach((step) => {
      const id = window.setTimeout(() => {
        triggerNote(step.midi, 0.65);
      }, step.delayMs);
      timersRef.current.push(id);
    });

    const endId = window.setTimeout(() => {
      setIsPlayingDemo(false);
    }, 5650);
    timersRef.current.push(endId);
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0c0d10] text-white select-none flex flex-col justify-between"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="relative z-20 flex items-center justify-between px-3 py-2 text-[10px] font-mono text-white/55 border-b border-white/[0.06] bg-[#0c0d10]/90">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
          <span className="text-white/80 truncate">
            {hasInteracted
              ? enableKeyboard
                ? "playable · click keys or A–L"
                : "playable · tap keys"
              : enableKeyboard
                ? "Clair de Lune.musicxml · keys A–L"
                : "Clair de Lune.musicxml"}
          </span>
        </div>

        <button
          type="button"
          onClick={toggleDemo}
          className="inline-flex items-center gap-1 rounded px-2 py-0.5 bg-white/[0.08] hover:bg-white/[0.16] text-white/90 transition-colors cursor-pointer shrink-0"
          aria-label={isPlayingDemo ? "Stop piano demo" : "Play piano demo"}
        >
          {isPlayingDemo ? (
            <>
              <Square className="h-2.5 w-2.5 fill-current" />
              <span>stop</span>
            </>
          ) : (
            <>
              <Play className="h-2.5 w-2.5 fill-current" />
              <span>play</span>
            </>
          )}
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-14 pointer-events-none">
          {WHITE_KEYS.map((k) => (
            <div
              key={k.midi}
              className="border-r border-white/[0.035] last:border-r-0"
            />
          ))}
        </div>

        {!hasInteracted &&
          AMBIENT_NOTES.map((note, idx) => (
            <div
              key={idx}
              className="animate-piano-fall pointer-events-none absolute top-0 rounded-[4px] flex items-end justify-center pb-1 font-mono text-[9px] font-medium"
              style={{
                left: note.left,
                width: note.width,
                height: note.height,
                animationName: "piano-fall",
                animationDuration: "4.4s",
                animationDelay: note.delay,
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
                background:
                  note.hand === "right"
                    ? "linear-gradient(180deg, #34d399 0%, #10b981 100%)"
                    : "linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)",
                color: "#052e16",
                boxShadow:
                  note.hand === "right"
                    ? "0 0 12px rgba(16, 185, 129, 0.3)"
                    : "0 0 12px rgba(59, 130, 246, 0.3)",
              }}
            >
              <span className="opacity-85 leading-none">{note.finger}</span>
            </div>
          ))}

        {risingNotes.map((note) => (
          <div
            key={note.id}
            className="animate-piano-rise pointer-events-none absolute bottom-0 w-[5.2%] h-7 rounded-[4px]"
            style={{
              left: `${note.leftPct}%`,
              animationName: "piano-rise",
              animationDuration: "1.1s",
              animationTimingFunction: "ease-out",
              animationFillMode: "forwards",
              background:
                note.hand === "right"
                  ? "linear-gradient(180deg, #6ee7b7 0%, #10b981 100%)"
                  : "linear-gradient(180deg, #93c5fd 0%, #3b82f6 100%)",
              boxShadow:
                note.hand === "right"
                  ? "0 0 14px rgba(16, 185, 129, 0.55)"
                  : "0 0 14px rgba(59, 130, 246, 0.55)",
            }}
          />
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-emerald-500/15 to-transparent" />
      </div>

      <div className="relative z-20 h-[31%] bg-[#14161a] border-t border-white/10 px-1 pt-0.5 pb-1">
        <div className="relative h-full w-full flex gap-[1.5px]">
          {WHITE_KEYS.map((key) => {
            const active = activeMidis.has(key.midi);
            const isRight = key.midi >= 72;
            return (
              <button
                key={key.midi}
                type="button"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  triggerNote(key.midi);
                }}
                aria-label={`Play piano note ${key.label}`}
                className="relative flex-1 rounded-b-[3px] transition-colors cursor-pointer focus:outline-none"
                style={{
                  backgroundColor: active
                    ? isRight
                      ? "#34d399"
                      : "#60a5fa"
                    : "#f4f4f5",
                }}
              />
            );
          })}

          {BLACK_KEYS.map((key) => {
            const active = activeMidis.has(key.midi);
            const isRight = key.midi >= 72;
            return (
              <button
                key={key.midi}
                type="button"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  triggerNote(key.midi);
                }}
                aria-label={`Play piano note ${key.label}`}
                className="absolute top-0 h-[58%] w-[4.5%] rounded-b-[2px] border border-black/70 shadow-sm z-10 transition-colors cursor-pointer focus:outline-none"
                style={{
                  left: `${key.blackLeftPct}%`,
                  backgroundColor: active
                    ? isRight
                      ? "#10b981"
                      : "#3b82f6"
                    : "#17191e",
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Playable Multiplayer Wordle Tile                                        */
/* -------------------------------------------------------------------------- */

type TileStatus = "correct" | "present" | "absent" | "empty";

const WORD_BANK = [
  "SOLVE",
  "PIANO",
  "CHORD",
  "CRISP",
  "FRAME",
  "LIGHT",
  "CRAFT",
  "NOTES",
];

function evaluateGuess(guess: string, target: string): TileStatus[] {
  const result: TileStatus[] = Array(5).fill("absent");
  const remaining: Record<string, number> = {};

  for (let i = 0; i < 5; i++) {
    if (guess[i] === target[i]) {
      result[i] = "correct";
    } else {
      remaining[target[i]] = (remaining[target[i]] ?? 0) + 1;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;
    const ch = guess[i];
    if ((remaining[ch] ?? 0) > 0) {
      result[i] = "present";
      remaining[ch] -= 1;
    }
  }

  return result;
}

const OPPONENT_TEMPLATES: { name: string; rows: TileStatus[][] }[] = [
  {
    name: "alex",
    rows: [
      ["absent", "present", "absent", "absent", "present"],
      ["correct", "absent", "present", "correct", "correct"],
      ["correct", "correct", "correct", "absent", "correct"],
      ["correct", "correct", "correct", "correct", "correct"],
    ],
  },
  {
    name: "maya",
    rows: [
      ["present", "absent", "absent", "present", "absent"],
      ["correct", "present", "absent", "absent", "correct"],
      ["correct", "present", "correct", "absent", "correct"],
      ["correct", "correct", "correct", "correct", "correct"],
    ],
  },
];

const statusBg: Record<TileStatus, string> = {
  correct: "bg-[#538d4e] border-[#538d4e] text-white",
  present: "bg-[#b59f3b] border-[#b59f3b] text-white",
  absent: "bg-[#2c2d30] border-[#2c2d30] text-white/85",
  empty: "bg-transparent border-white/15 text-white",
};

export const WordlePreview: React.FC<{ large?: boolean }> = ({
  large = false,
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const target = WORD_BANK[wordIndex];

  const [guesses, setGuesses] = useState<string[]>(["CRANE"]);
  const [current, setCurrent] = useState<string>("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const solved = guesses.includes(target);
  const maxRows = large ? 5 : 4;
  const gameOver = solved || guesses.length >= maxRows;

  const resetGame = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextIdx = (wordIndex + 1) % WORD_BANK.length;
    setWordIndex(nextIdx);
    setGuesses([]);
    setCurrent("");
    playUiTick("click");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (gameOver) {
      if (e.key === "Enter") {
        e.preventDefault();
        resetGame();
      }
      return;
    }

    if (e.key === "Backspace") {
      e.preventDefault();
      setCurrent((prev) => prev.slice(0, -1));
      playUiTick("soft");
      return;
    }

    if (e.key === "Enter" && current.length === 5) {
      e.preventDefault();
      setGuesses((prev) => [...prev, current]);
      setCurrent("");
      playUiTick("switch");
      return;
    }

    if (/^[a-zA-Z]$/.test(e.key) && current.length < 5) {
      e.preventDefault();
      setCurrent((prev) => prev + e.key.toUpperCase());
      playUiTick("soft");
    }
  };

  const oppRowsVisible = Math.min(4, Math.max(2, guesses.length + 1));

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0e0f12] text-white select-none flex flex-col cursor-text"
      onClick={(e) => {
        e.stopPropagation();
        inputRef.current?.focus();
      }}
    >
      <input
        ref={inputRef}
        type="text"
        value=""
        onChange={() => {}}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label="Type a 5-letter Wordle guess"
        className="sr-only"
      />

      <div className="flex items-center justify-between px-3 py-2 text-[10px] font-mono text-white/55 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              focused ? "bg-emerald-400 animate-pulse" : "bg-[#538d4e]"
            }`}
          />
          <span className="text-white/85">
            {solved
              ? `SOLVED · ${target}`
              : gameOver
                ? `WORD · ${target}`
                : focused
                  ? "TYPE 5 LETTERS + ↵"
                  : "LOBBY #A7K2 · CLICK TO PLAY"}
          </span>
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 bg-white/[0.07] hover:bg-white/[0.15] text-white/80 transition-colors cursor-pointer shrink-0"
          aria-label="New Wordle puzzle"
        >
          <RotateCcw className="h-2.5 w-2.5" />
          <span>new</span>
        </button>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-3 p-3.5 items-center">
        <div className="col-span-7 flex flex-col items-center justify-center gap-1.5">
          {Array.from({ length: maxRows }, (_, rowIdx) => {
            const submitted = guesses[rowIdx];
            const isActiveRow = !gameOver && rowIdx === guesses.length;
            const statuses = submitted
              ? evaluateGuess(submitted, target)
              : null;

            return (
              <div key={rowIdx} className="grid grid-cols-5 gap-1.5">
                {Array.from({ length: 5 }, (_, colIdx) => {
                  const letter = submitted
                    ? submitted[colIdx]
                    : isActiveRow
                      ? current[colIdx] ?? ""
                      : "";
                  const status: TileStatus = statuses
                    ? statuses[colIdx]
                    : "empty";
                  const highlightCursor =
                    isActiveRow && focused && colIdx === current.length;

                  return (
                    <div
                      key={colIdx}
                      className={`${
                        large
                          ? "h-10 w-10 sm:h-11 sm:w-11 text-sm"
                          : "h-6 w-6 sm:h-7 sm:w-7 text-[11px]"
                      } rounded-[4px] border flex items-center justify-center font-mono font-semibold transition-colors ${statusBg[status]} ${
                        highlightCursor
                          ? "border-white/70 bg-white/[0.06]"
                          : ""
                      } ${letter && !submitted ? "border-white/40" : ""}`}
                    >
                      {letter}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="col-span-5 flex flex-col gap-2.5 border-l border-white/[0.07] pl-3">
          <span className="font-mono text-[9px] uppercase tracking-wider text-white/40">
            live grids
          </span>
          {OPPONENT_TEMPLATES.map((opp, oi) => {
            const rowsToShow = Math.max(1, oppRowsVisible - oi);
            return (
              <div
                key={opp.name}
                className="rounded-md bg-white/[0.03] border border-white/[0.06] p-2 space-y-1.5"
              >
                <div className="flex items-center justify-between font-mono text-[9.5px] text-white/65">
                  <span>{opp.name}</span>
                  <span className="text-[#6aaa64]">
                    {solved ? "gg" : "live"}
                  </span>
                </div>
                <div className="space-y-1">
                  {Array.from({ length: 3 }, (_, ri) => {
                    const row =
                      ri < rowsToShow
                        ? opp.rows[ri]
                        : (Array(5).fill("empty") as TileStatus[]);
                    return (
                      <div key={ri} className="grid grid-cols-5 gap-1">
                        {row.map((st, ci) => (
                          <span
                            key={ci}
                            className={`${large ? "h-2.5" : "h-2"} rounded-[2px] border ${statusBg[st]}`}
                          />
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
