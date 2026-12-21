// ============================================================
// SNIPS & SPELLS sounds — tiny local synth for grooming
// noises (snips, spray, bubbles, dryer, happy chirps).
// Respects the site-wide mute via sound.js isMuted().
// ============================================================
import { isMuted } from "./sound.js";

let ctx = null;
let master = null;

function ensure() {
  if (typeof window === "undefined") return false;
  if (isMuted()) return false;
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return true;
  } catch {
    return false;
  }
}

function tone({ freq = 440, end = null, type = "sine", dur = 0.15, vol = 0.15, delay = 0 }) {
  if (!ensure()) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (end) osc.frequency.exponentialRampToValueAtTime(Math.max(20, end), t0 + dur);
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noise({ dur = 0.15, vol = 0.15, freq = 2000, q = 0.8, type = "bandpass", delay = 0 }) {
  if (!ensure()) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(gain).connect(master);
  src.start(t0);
}

// Scissors: two bright metallic ticks.
export function snipSnip() {
  noise({ dur: 0.04, vol: 0.2, freq: 4200, q: 2, type: "highpass" });
  tone({ freq: 2600, end: 1900, type: "square", dur: 0.05, vol: 0.05 });
  noise({ dur: 0.04, vol: 0.18, freq: 4600, q: 2, type: "highpass", delay: 0.09 });
  tone({ freq: 2800, end: 2000, type: "square", dur: 0.05, vol: 0.05, delay: 0.09 });
}

// Spray bottle / mister.
export function sprayPssht() {
  noise({ dur: 0.28, vol: 0.16, freq: 3200, q: 0.5, type: "highpass" });
}

// Brush swish.
export function brushSwish() {
  noise({ dur: 0.18, vol: 0.12, freq: 1200, q: 0.7 });
  noise({ dur: 0.14, vol: 0.09, freq: 900, q: 0.7, delay: 0.12 });
}

// Bubble pop (bath timing hits).
export function bubblePop(good = true) {
  tone({ freq: good ? 700 : 320, end: good ? 1200 : 200, type: "sine", dur: 0.09, vol: 0.16 });
}

// Dryer whoosh (short).
export function dryerWhoosh() {
  noise({ dur: 0.5, vol: 0.1, freq: 600, q: 0.4, type: "lowpass" });
  tone({ freq: 140, end: 110, type: "sawtooth", dur: 0.45, vol: 0.03 });
}

// Wiggle squeak.
export function wiggleSqueak() {
  tone({ freq: 900, end: 1400, type: "triangle", dur: 0.08, vol: 0.14 });
}

// Client happy chirp (step done well).
export function happyChirp() {
  tone({ freq: 880, type: "triangle", dur: 0.09, vol: 0.14 });
  tone({ freq: 1175, type: "triangle", dur: 0.12, vol: 0.14, delay: 0.08 });
  tone({ freq: 1568, type: "triangle", dur: 0.16, vol: 0.12, delay: 0.17 });
}

// Soft "oops" (gentle, never harsh).
export function softOops() {
  tone({ freq: 330, end: 262, type: "triangle", dur: 0.16, vol: 0.1 });
}

// Glimmer tip sparkle.
export function glimmerSparkle() {
  [1318, 1568, 2093].forEach((f, i) =>
    tone({ freq: f, type: "triangle", dur: 0.12, vol: 0.1, delay: i * 0.06 })
  );
}

// Unlock fanfare (small).
export function unlockFanfare() {
  [523, 659, 784, 1046].forEach((f, i) =>
    tone({ freq: f, type: "square", dur: 0.12, vol: 0.08, delay: i * 0.09 })
  );
}
