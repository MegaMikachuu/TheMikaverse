// ============================================================
// Rift Café audio (Dec 22, 2026) — cozy jazz/lo-fi ambience,
// Regular Mika's talk blips, coffee-tarot pour + reveal.
// Own module (additive; doesn't touch sound.js while the
// Grudge build is in flight there), but it honors the same
// rules: global mute wins, and if Velvet Rift Radio is ON
// AIR the café music ducks under 112.9 — her station wins.
// All synthesized, no audio files.
// ============================================================

import {
  isMuted,
  onMuteChange,
  isRadioOnAir,
  onRadioChange,
} from "./sound.js";

let ctx = null;
let master = null;
let musicOut = null;
let timer = null;
let nodes = null;
let chordIdx = 0;
let nextBarAt = 0;
let nextClinkAt = 0;
let unsubs = [];

const LEVEL = 0.32;
const DUCKED = 0.05;
const BAR = 3.4; // slow cozy bar, seconds

// ii–V–I–vi in F, Rhodes-ish voicings (freq Hz).
const CHORDS = [
  { bass: 98.0, notes: [233.08, 293.66, 349.23, 440.0] }, // Gm9
  { bass: 130.81, notes: [246.94, 329.63, 392.0, 466.16] }, // C13-ish
  { bass: 87.31, notes: [220.0, 261.63, 329.63, 392.0] }, // Fmaj9-ish
  { bass: 73.42, notes: [220.0, 261.63, 349.23, 440.0] }, // Dm9-ish
];

function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = isMuted() ? 0 : 0.85;
  master.connect(ctx.destination);
  unsubs.push(
    onMuteChange((muted) => {
      if (master) master.gain.value = muted ? 0 : 0.85;
    })
  );
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && ctx?.state === "suspended") ctx.resume();
  });
  return ctx;
}

function ready() {
  const c = ensureCtx();
  if (!c) return false;
  if (c.state === "suspended") c.resume();
  return true;
}

function targetLevel() {
  return isRadioOnAir() ? DUCKED : LEVEL;
}

function rhodes(freq, t0, vol = 0.07, dur = 2.6) {
  [[freq, vol], [freq * 2, vol * 0.35], [freq * 3.01, vol * 0.1]].forEach(
    ([f, v]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(v, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(musicOut);
      osc.start(t0);
      osc.stop(t0 + dur + 0.1);
    }
  );
}

function bassNote(freq, t0, dur = 1.4) {
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.11, t0 + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(musicOut);
  osc.start(t0);
  osc.stop(t0 + dur + 0.1);
}

function brush(t0, vol = 0.016) {
  const dur = 0.16;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 6000;
  const g = ctx.createGain();
  g.gain.value = vol;
  src.connect(hp).connect(g).connect(musicOut);
  src.start(t0);
}

function cupClink(t0) {
  // Somewhere in the café, a cup meets a saucer. Cozy.
  [2093, 2637].forEach((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f * (0.98 + Math.random() * 0.04);
    const g = ctx.createGain();
    const t = t0 + i * 0.09;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.008, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    osc.connect(g).connect(musicOut);
    osc.start(t);
    osc.stop(t + 0.6);
  });
}

function scheduler() {
  if (!nodes || !ctx) return;
  const now = ctx.currentTime;
  while (nextBarAt < now + 0.9) {
    const t = Math.max(nextBarAt, now + 0.03);
    const chord = CHORDS[chordIdx % CHORDS.length];
    chordIdx += 1;
    // Comping: soft chord on 1, a lazier echo on the "and".
    chord.notes.forEach((f, i) => rhodes(f, t + i * 0.035, 0.055));
    if (Math.random() > 0.35) {
      chord.notes.forEach((f, i) => rhodes(f, t + BAR * 0.62 + i * 0.03, 0.04, 2.0));
    }
    // Walking-ish bass: root, then fifth/octave wander.
    bassNote(chord.bass, t);
    bassNote(chord.bass * 1.5, t + BAR * 0.5, 1.1);
    if (Math.random() > 0.5) bassNote(chord.bass * 2, t + BAR * 0.78, 0.8);
    // Brushes on 2 and 4, barely there.
    brush(t + BAR * 0.25);
    brush(t + BAR * 0.75, 0.013);
    nextBarAt = t + BAR;
  }
  if (now >= nextClinkAt) {
    cupClink(now + 0.05);
    nextClinkAt = now + 45 + Math.random() * 45;
  }
  timer = setTimeout(scheduler, 240);
}

export const cafeMusic = {
  start() {
    if (nodes || !ready()) return;
    const warmth = ctx.createBiquadFilter();
    warmth.type = "lowpass";
    warmth.frequency.value = 3200;
    musicOut = ctx.createGain();
    musicOut.gain.setValueAtTime(0.0001, ctx.currentTime);
    musicOut.gain.exponentialRampToValueAtTime(targetLevel(), ctx.currentTime + 2.2);
    musicOut.connect(warmth).connect(master);
    // Vinyl crackle bed.
    const len = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.015 * white) / 1.015;
      data[i] = last * 2.4 + (Math.random() < 0.0006 ? (Math.random() - 0.5) * 0.7 : 0);
    }
    const crackle = ctx.createBufferSource();
    crackle.buffer = buffer;
    crackle.loop = true;
    const crackleGain = ctx.createGain();
    crackleGain.gain.value = 0.035;
    crackle.connect(crackleGain).connect(musicOut);
    crackle.start();
    nodes = { crackle, warmth };
    nextBarAt = ctx.currentTime + 0.1;
    nextClinkAt = ctx.currentTime + 30 + Math.random() * 30;
    unsubs.push(
      onRadioChange(() => {
        if (!musicOut || !ctx) return;
        musicOut.gain.cancelScheduledValues(ctx.currentTime);
        musicOut.gain.setTargetAtTime(targetLevel(), ctx.currentTime, 0.6);
      })
    );
    scheduler();
  },
  stop() {
    if (!nodes) return;
    clearTimeout(timer);
    timer = null;
    const n = nodes;
    nodes = null;
    const out = musicOut;
    musicOut = null;
    try {
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3);
    } catch {
      /* already gone */
    }
    setTimeout(() => {
      try { n.crackle.stop(); } catch { /* done */ }
      try { out.disconnect(); } catch { /* done */ }
      try { n.warmth.disconnect(); } catch { /* done */ }
    }, 1000);
  },
  get playing() {
    return Boolean(nodes);
  },
};

// ---------- Regular Mika voice blips ----------
// Animal Crossing-style, warm mid pitch (Ink is soft/high;
// Regular Mika is cozy/mid — booth energy). Throttled to
// syllables; punctuation pauses stay silent.

let lastBlipAt = 0;
export function regularMikaBlip(ch = "") {
  if (isMuted() || !ready()) return;
  if (!/[a-z0-9]/i.test(ch)) return;
  const now = performance.now();
  if (now - lastBlipAt < 46) return;
  lastBlipAt = now;
  const vowel = /[aeiou]/i.test(ch);
  const jitter = 1 + (Math.random() * 2 - 1) * 0.08;
  const freq = 610 * jitter * (vowel ? 1.14 : 0.95);
  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, t0);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.84, t0 + 0.055);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.042, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.06);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + 0.07);
}

// ---------- Nox voice blips ----------
// Animal Crossing-style, low + smooth (she's a singer;
// Regular Mika is cozy/mid, Ink soft/high, Nox low/velvet).
// Sung ♪ lines get a slightly musical glide.

let lastNoxBlipAt = 0;
export function noxBlip(ch = "") {
  if (isMuted() || !ready()) return;
  if (!/[a-z0-9]/i.test(ch)) return;
  const now = performance.now();
  if (now - lastNoxBlipAt < 52) return;
  lastNoxBlipAt = now;
  const vowel = /[aeiou]/i.test(ch);
  const jitter = 1 + (Math.random() * 2 - 1) * 0.05;
  const freq = 330 * jitter * (vowel ? 1.12 : 0.94);
  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, t0);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.06, t0 + 0.07);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + 0.1);
}

// Open mic: Nox harmonizes — a soft bass-note + fifth +
// octave bloom under your performance. Cozy, not a fanfare.
export function openMicHarmony() {
  if (isMuted() || !ready()) return;
  const t0 = ctx.currentTime + 0.05;
  [110, 164.81, 220, 261.63].forEach((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = i === 0 ? "triangle" : "sine";
    osc.frequency.value = f;
    const g = ctx.createGain();
    const t = t0 + i * 0.16;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(i === 0 ? 0.09 : 0.045, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + 1.7);
  });
  cupClink(t0 + 0.7);
}

// ---------- café door chime (Dec 22, 2026) ----------
// Mikachu: "the cafe ofc need a chime when you walk in."
// A cute two-note shop bell over the door (ding-dong, E6 →
// B5, with bell harmonics), a soft door whoosh under it,
// and one tiny helper-helper cup clink answering from the
// counter. Rings once per entry; mute wins, as everywhere.

let lastDoorChimeAt = 0;
export function cafeDoorChime() {
  if (isMuted() || !ready()) return;
  // Once per entry, never a loop (Dec 24, 2026: remounts /
  // route bounce retriggered it "all the time"). Re-arms
  // after 30s away from the door.
  const nowMs = performance.now();
  if (nowMs - lastDoorChimeAt < 30000) return;
  lastDoorChimeAt = nowMs;
  const t0 = ctx.currentTime + 0.02;
  // Door whoosh: warm air + candlelight escaping.
  const dur = 0.5;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(700, t0);
  bp.frequency.exponentialRampToValueAtTime(1600, t0 + dur * 0.6);
  const wg = ctx.createGain();
  wg.gain.setValueAtTime(0.0001, t0);
  wg.gain.exponentialRampToValueAtTime(0.02, t0 + 0.12);
  wg.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(bp).connect(wg).connect(master);
  src.start(t0);
  // The bell itself: ding… dong, bright but gentle.
  [
    { f: 1318.51, t: t0 + 0.03, vol: 0.055 }, // E6 ding
    { f: 987.77, t: t0 + 0.24, vol: 0.045 }, // B5 dong
  ].forEach(({ f, t, vol }) => {
    [[1, vol], [2.76, vol * 0.35], [5.4, vol * 0.12]].forEach(([mul, v]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f * mul;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + 1.7);
    });
  });
  // A tiny helper answers with a cup, from behind the counter.
  cupClink(t0 + 0.62);
}

// ---------- coffee tarot sounds ----------

export function coffeePour() {
  if (isMuted() || !ready()) return;
  const dur = 1.1;
  const len = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 1.4;
  bp.frequency.setValueAtTime(500, ctx.currentTime);
  bp.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + dur * 0.8);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.15);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  src.connect(bp).connect(g).connect(master);
  src.start();
}

export function tarotReveal() {
  if (isMuted() || !ready()) return;
  [880, 1174.66, 1567.98].forEach((f, i) => {
    const t0 = ctx.currentTime + i * 0.09;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.06, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
    osc.connect(g).connect(master);
    osc.start(t0);
    osc.stop(t0 + 1.2);
  });
  cupClink(ctx.currentTime + 0.05);
}

// ---------- café ordering sounds (Dec 22, 2026) ----------
// Mikachu: "a cute little sound of like coffee shit."
// Steam wand hiss, cup set down on the counter, a happy
// sip, the pastry-case ding, and a served sparkle. All
// synth, mute wins, gentle volumes under the jazz.

function noiseBurst({ dur, type = "bandpass", freqFrom, freqTo, q = 1, vol = 0.04, delay = 0 }) {
  const t0 = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(freqFrom, t0);
  if (freqTo) filter.frequency.exponentialRampToValueAtTime(freqTo, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.25);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(g).connect(master);
  src.start(t0);
}

// Steam wand: shhhh-tss, milk getting silky.
export function steamWand() {
  if (isMuted() || !ready()) return;
  noiseBurst({ dur: 0.9, type: "highpass", freqFrom: 3500, vol: 0.028 });
  noiseBurst({ dur: 0.5, freqFrom: 900, freqTo: 500, q: 2.5, vol: 0.02, delay: 0.15 });
}

// Cup meets counter: soft ceramic thunk + clink.
export function cupSetDown() {
  if (isMuted() || !ready()) return;
  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(320, t0);
  osc.frequency.exponentialRampToValueAtTime(180, t0 + 0.09);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + 0.2);
  cupClink(t0 + 0.03);
}

// A happy little sip: tiny upward slurp.
export function sipSound() {
  if (isMuted() || !ready()) return;
  noiseBurst({ dur: 0.28, freqFrom: 600, freqTo: 1800, q: 3, vol: 0.03 });
  noiseBurst({ dur: 0.18, freqFrom: 900, freqTo: 2200, q: 3, vol: 0.02, delay: 0.34 });
}

// Pastry case / oven ding: bright service bell.
export function pastryDing() {
  if (isMuted() || !ready()) return;
  const t0 = ctx.currentTime;
  [[1567.98, 0.05], [2093, 0.028], [2637, 0.014]].forEach(([f, v]) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
    osc.connect(g).connect(master);
    osc.start(t0);
    osc.stop(t0 + 1.2);
  });
}

// Served! A little sparkle arpeggio, Nox humming along.
export function servedSparkle() {
  if (isMuted() || !ready()) return;
  [659.25, 880, 1108.73].forEach((f, i) => {
    const t0 = ctx.currentTime + i * 0.08;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.04, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
    osc.connect(g).connect(master);
    osc.start(t0);
    osc.stop(t0 + 1);
  });
}
