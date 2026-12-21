let ctx: AudioContext | null = null;
let muted = false;
let hooked = false;

export function setMuted(next: boolean) {
  muted = next;
  if (muted && ctx && ctx.state === "running") {
    void ctx.suspend();
  }
  if (!muted && ctx && ctx.state === "suspended") {
    void ctx.resume();
  }
}

export function unlockAudio() {
  if (typeof window === "undefined") return;
  const AC = window.AudioContext;
  if (!ctx) ctx = new AC();
  if (!muted && ctx.state === "suspended") void ctx.resume();
  if (!hooked) {
    hooked = true;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && ctx && !muted && ctx.state === "suspended") {
        void ctx.resume();
      }
    });
  }
}

export function buzz() {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  try {
    navigator.vibrate(45);
  } catch {
    /* some browsers throw if vibration is blocked */
  }
}

function tone(freq: number, dur: number, type: OscillatorType, peak: number) {
  if (muted) return;
  unlockAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur + 0.02);
}

export const sfx = {
  strike() {
    tone(90, 0.28, "sine", 0.22);
    tone(180, 0.18, "triangle", 0.06);
  },
  ok() {
    tone(392, 0.12, "sine", 0.06);
    setTimeout(() => tone(523, 0.18, "sine", 0.05), 90);
  },
  no() {
    buzz();
    tone(140, 0.16, "triangle", 0.05);
  },
  wind() {
    tone(220, 0.2, "sawtooth", 0.03);
  },
  night() {
    tone(82, 1.1, "sine", 0.08);
    tone(123, 1.3, "triangle", 0.04);
  },
  hail() {
    tone(640, 0.05, "square", 0.03);
  },
};
