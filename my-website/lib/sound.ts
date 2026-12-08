"use client";

const SOUND_KEY = "site-sfx-enabled";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSfxEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(SOUND_KEY) === "true";
}

export function setSfxEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SOUND_KEY, enabled ? "true" : "false");
  window.dispatchEvent(new CustomEvent("site-sfx-change", { detail: enabled }));
}

export function playUiTick(
  kind: "click" | "switch" | "book" | "soft" = "click",
  force = false,
): void {
  if (!force && !isSfxEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  filter.type = "bandpass";
  filter.Q.value = 1.8;

  if (kind === "switch") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.045);
    filter.frequency.setValueAtTime(1200, now);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
    return;
  }

  if (kind === "book") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(135, now + 0.06);
    filter.frequency.setValueAtTime(600, now);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.065);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
    return;
  }

  if (kind === "soft") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.028);
    filter.frequency.setValueAtTime(1600, now);
    gain.gain.setValueAtTime(0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.032);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.036);
    return;
  }

  osc.type = "triangle";
  osc.frequency.setValueAtTime(840, now);
  osc.frequency.exponentialRampToValueAtTime(320, now + 0.03);
  filter.frequency.setValueAtTime(1800, now);
  gain.gain.setValueAtTime(0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.035);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

export function playPianoNote(midi: number, velocity = 0.72): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const freq = 440 * Math.pow(2, (midi - 69) / 12);
  const now = ctx.currentTime;

  const master = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(Math.min(freq * 4.5, 3600), now);
  filter.frequency.exponentialRampToValueAtTime(
    Math.max(freq * 1.4, 340),
    now + 0.85,
  );

  const partials: { mult: number; amp: number; type: OscillatorType }[] = [
    { mult: 1, amp: 0.65, type: "triangle" },
    { mult: 2, amp: 0.24, type: "sine" },
    { mult: 3, amp: 0.09, type: "sine" },
  ];

  const peak = 0.14 * velocity;
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(peak, now + 0.012);
  master.gain.exponentialRampToValueAtTime(peak * 0.42, now + 0.22);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

  filter.connect(master);
  master.connect(ctx.destination);

  partials.forEach(({ mult, amp, type }) => {
    const osc = ctx.createOscillator();
    const pGain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq * mult, now);
    pGain.gain.setValueAtTime(amp, now);
    osc.connect(pGain);
    pGain.connect(filter);
    osc.start(now);
    osc.stop(now + 1.5);
  });
}
