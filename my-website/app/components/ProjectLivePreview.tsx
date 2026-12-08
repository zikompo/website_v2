"use client";

import React from "react";

interface FallingNote {
  left: string;
  width: string;
  height: string;
  hand: "left" | "right";
  finger: string;
  delay: string;
  duration: string;
}

const FALLING_NOTES: FallingNote[] = [
  { left: "10%", width: "6%", height: "22%", hand: "left", finger: "5", delay: "0s", duration: "4.2s" },
  { left: "24%", width: "6%", height: "16%", hand: "left", finger: "2", delay: "-1.1s", duration: "4.2s" },
  { left: "31%", width: "6%", height: "26%", hand: "left", finger: "1", delay: "-2.3s", duration: "4.2s" },
  { left: "52%", width: "6%", height: "24%", hand: "right", finger: "1", delay: "-0.4s", duration: "4.2s" },
  { left: "66%", width: "6%", height: "18%", hand: "right", finger: "3", delay: "-1.5s", duration: "4.2s" },
  { left: "73%", width: "6%", height: "28%", hand: "right", finger: "4", delay: "-2.6s", duration: "4.2s" },
  { left: "59%", width: "6%", height: "18%", hand: "right", finger: "2", delay: "-3.4s", duration: "4.2s" },
  { left: "17%", width: "6%", height: "18%", hand: "left", finger: "3", delay: "-3.1s", duration: "4.2s" },
  { left: "80%", width: "6%", height: "20%", hand: "right", finger: "5", delay: "-0.9s", duration: "4.2s" },
];

const WHITE_KEYS = Array.from({ length: 14 }, (_, i) => i);
const BLACK_KEY_OFFSETS = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];
const ACTIVE_LEFT_KEYS = new Set([1, 3, 4]);
const ACTIVE_RIGHT_KEYS = new Set([7, 9, 10]);

export const SheetToNotesPreview: React.FC = () => {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0c0d10] text-white select-none flex flex-col justify-between"
      aria-hidden="true"
    >
      {/* Subtle top HUD */}
      <div className="relative z-10 flex items-center justify-between px-3.5 py-2.5 text-[10px] font-mono text-white/55 border-b border-white/[0.06] bg-[#0c0d10]/85 backdrop-blur-xs">
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-white/80">Clair de Lune.musicxml</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-xs bg-sky-400" />L
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-xs bg-emerald-400" />R
          </span>
          <span className="hidden sm:inline text-white/40">92 BPM</span>
        </div>
      </div>

      {/* Falling note waterfall */}
      <div className="relative flex-1 overflow-hidden">
        {/* Vertical octave lane dividers */}
        <div className="absolute inset-0 grid grid-cols-14 pointer-events-none">
          {WHITE_KEYS.map((idx) => (
            <div
              key={idx}
              className="border-r border-white/[0.035] last:border-r-0"
            />
          ))}
        </div>

        {/* Animated falling bars */}
        {FALLING_NOTES.map((note, idx) => (
          <div
            key={idx}
            className="animate-piano-fall absolute top-0 rounded-[4px] flex items-end justify-center pb-1 font-mono text-[9px] font-medium shadow-sm"
            style={{
              left: note.left,
              width: note.width,
              height: note.height,
              animationName: "piano-fall",
              animationDuration: note.duration,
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
                  ? "0 0 14px rgba(16, 185, 129, 0.35)"
                  : "0 0 14px rgba(59, 130, 246, 0.35)",
            }}
          >
            <span className="opacity-85 leading-none">{note.finger}</span>
          </div>
        ))}

        {/* Bottom impact horizon glow */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-emerald-500/15 to-transparent" />
      </div>

      {/* Mini on-screen keyboard */}
      <div className="relative z-10 h-[27%] bg-[#14161a] border-t border-white/10 px-1 pt-0.5 pb-1">
        <div className="relative h-full w-full flex gap-[1.5px]">
          {WHITE_KEYS.map((idx) => {
            const isLeft = ACTIVE_LEFT_KEYS.has(idx);
            const isRight = ACTIVE_RIGHT_KEYS.has(idx);
            return (
              <div
                key={idx}
                className="relative flex-1 rounded-b-[3px] bg-zinc-100 overflow-hidden"
              >
                {(isLeft || isRight) && (
                  <div
                    className="animate-key-pulse absolute inset-0"
                    style={{
                      backgroundColor: isRight ? "#34d399" : "#60a5fa",
                      animationName: "key-pulse",
                      animationDuration: "4.2s",
                      animationDelay: isRight ? "-0.8s" : "-1.9s",
                      animationIterationCount: "infinite",
                    }}
                  />
                )}
              </div>
            );
          })}

          {/* Black keys */}
          {BLACK_KEY_OFFSETS.map((offset) => {
            const leftPct = ((offset + 0.68) / 14) * 100;
            return (
              <div
                key={offset}
                className="absolute top-0 h-[58%] w-[4.4%] rounded-b-[2px] bg-[#17191e] border border-black/60 shadow-sm z-10"
                style={{ left: `${leftPct}%` }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

type TileStatus = "correct" | "present" | "absent" | "empty";

const MAIN_BOARD: { letter: string; status: TileStatus }[][] = [
  [
    { letter: "C", status: "absent" },
    { letter: "R", status: "present" },
    { letter: "A", status: "absent" },
    { letter: "N", status: "absent" },
    { letter: "E", status: "correct" },
  ],
  [
    { letter: "S", status: "correct" },
    { letter: "L", status: "present" },
    { letter: "O", status: "correct" },
    { letter: "P", status: "absent" },
    { letter: "E", status: "correct" },
  ],
  [
    { letter: "S", status: "correct" },
    { letter: "O", status: "present" },
    { letter: "L", status: "correct" },
    { letter: "V", status: "correct" },
    { letter: "E", status: "correct" },
  ],
  [
    { letter: "", status: "empty" },
    { letter: "", status: "empty" },
    { letter: "", status: "empty" },
    { letter: "", status: "empty" },
    { letter: "", status: "empty" },
  ],
];

const OPPONENTS: { name: string; rows: TileStatus[][] }[] = [
  {
    name: "alex",
    rows: [
      ["absent", "present", "absent", "absent", "present"],
      ["correct", "absent", "present", "correct", "correct"],
      ["correct", "correct", "correct", "absent", "correct"],
    ],
  },
  {
    name: "maya",
    rows: [
      ["present", "absent", "absent", "present", "absent"],
      ["correct", "present", "absent", "absent", "correct"],
      ["empty", "empty", "empty", "empty", "empty"],
    ],
  },
];

const statusBg: Record<TileStatus, string> = {
  correct: "bg-[#538d4e] border-[#538d4e] text-white",
  present: "bg-[#b59f3b] border-[#b59f3b] text-white",
  absent: "bg-[#2c2d30] border-[#2c2d30] text-white/85",
  empty: "bg-transparent border-white/15 text-transparent",
};

export const WordlePreview: React.FC = () => {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0e0f12] text-white select-none flex flex-col"
      aria-hidden="true"
    >
      {/* Top lobby header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 text-[10px] font-mono text-white/55 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#538d4e]" />
          <span className="text-white/85">LOBBY #A7K2</span>
        </div>
        <div className="flex items-center gap-2.5 text-white/45">
          <span>3 players</span>
          <span className="text-white/80">00:42</span>
        </div>
      </div>

      {/* Main game + live opponent sidebar */}
      <div className="flex-1 grid grid-cols-12 gap-3 p-3.5 items-center">
        {/* Player board */}
        <div className="col-span-7 flex flex-col items-center justify-center gap-1.5">
          {MAIN_BOARD.map((row, rowIdx) => (
            <div key={rowIdx} className="grid grid-cols-5 gap-1.5">
              {row.map((cell, colIdx) => (
                <div
                  key={colIdx}
                  className={`animate-wordle-flip h-6 w-6 sm:h-7 sm:w-7 rounded-[4px] border flex items-center justify-center font-mono text-[11px] font-semibold ${statusBg[cell.status]}`}
                  style={
                    rowIdx === 2
                      ? {
                          animationName: "wordle-flip",
                          animationDuration: "5.2s",
                          animationDelay: `${colIdx * 0.14}s`,
                          animationIterationCount: "infinite",
                        }
                      : undefined
                  }
                >
                  {cell.letter}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Live opponents panel */}
        <div className="col-span-5 flex flex-col gap-2.5 border-l border-white/[0.07] pl-3">
          <span className="font-mono text-[9px] uppercase tracking-wider text-white/40">
            live grids
          </span>
          {OPPONENTS.map((opp) => (
            <div
              key={opp.name}
              className="rounded-md bg-white/[0.03] border border-white/[0.06] p-2 space-y-1.5"
            >
              <div className="flex items-center justify-between font-mono text-[9px] text-white/65">
                <span>{opp.name}</span>
                <span className="text-[#6aaa64]">live</span>
              </div>
              <div className="space-y-1">
                {opp.rows.map((r, ri) => (
                  <div key={ri} className="grid grid-cols-5 gap-1">
                    {r.map((st, ci) => (
                      <span
                        key={ci}
                        className={`h-2 rounded-[2px] border ${statusBg[st]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
