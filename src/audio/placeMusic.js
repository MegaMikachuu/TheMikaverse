// ============================================================
// Place music (Dec 22, 2026) — Mikachu: "make sure
// everywhere has its own music."
//
// One conductor, one active theme at a time. Every place in
// the Verse gets a distinct synthesized identity (no audio
// files): its own chords, tempo, timbre, and little sonic
// props (shop bells, page turns, bubbles, static).
//
// Places that already own their music are NOT in here — the
// Grudge (grudgeMusic), the Rift Café (cafeMusic), and The
// Check Out (checkoutMusic + freezer hum) keep theirs; the
// conductor fades to silence there so nothing ever stacks.
//
// Rules, same as everywhere: global mute wins; Velvet Rift
// Radio ON AIR ducks place music to near-silence (112.9 is
// her station); navigation crossfades instead of cutting.
// ============================================================

import {
  isMuted,
  onMuteChange,
  isRadioOnAir,
  onRadioChange,
  isAudioUnlocked,
  onUnlock,
} from "./sound.js";

let ctx = null;
let master = null;
let unsubs = [];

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

// ---------- theme definitions ----------
// chords: pad voicings (Hz). bass: root per chord.
// melody: scale the wandering lead picks from (null = none).
// bar: seconds per chord. arp: 16th-ish pluck pattern rate
// (steps per bar, 0 = none). props: ambient one-shots.

const THEMES = {
  // Bare desktop / generic windows: dreamy OS synth, sparse
  // square arps like a screensaver thinking.
  desktop: {
    level: 0.2,
    filter: 2600,
    bar: 7.2,
    padType: "triangle",
    padVol: 0.045,
    chords: [
      [220, 261.63, 329.63, 493.88], // Am9
      [174.61, 220, 261.63, 392], // Fmaj7add
      [196, 246.94, 293.66, 440], // Gadd9
      [164.81, 246.94, 329.63, 415.3], // E-ish shimmer
    ],
    bass: [55, 43.65, 49, 41.2],
    melody: [440, 523.25, 587.33, 659.25, 783.99],
    melodyWave: "square",
    melodyVol: 0.016,
    melodyGap: [2.2, 4.5],
    props: ["sparkle"],
    propGap: [11, 22],
  },
  // Spawn Point plaza: dawn pads, welcome chimes, a distant
  // bell over the cobblestones.
  spawn: {
    level: 0.24,
    filter: 3400,
    bar: 6.4,
    padType: "triangle",
    padVol: 0.05,
    chords: [
      [261.63, 329.63, 392, 587.33], // Cadd9
      [220, 261.63, 329.63, 440], // Am7
      [174.61, 261.63, 349.23, 440], // Fadd9
      [196, 293.66, 392, 493.88], // Gadd9
    ],
    bass: [65.4, 55, 43.65, 49],
    melody: [523.25, 587.33, 659.25, 783.99, 880],
    melodyWave: "sine",
    melodyVol: 0.035,
    melodyGap: [1.8, 3.6],
    props: ["bell", "sparkle"],
    propGap: [9, 18],
  },
  // Hexchange street: crooked market bounce — plucky melody,
  // soft hand-ticks, shop bells from the storefronts (Gallery
  // of Echoes, Curio Cradle, Velvet Hexchange, Hex & Dagger
  // are street doors; this is their shared street song).
  hexchange: {
    level: 0.26,
    filter: 3600,
    bar: 4.8,
    padType: "triangle",
    padVol: 0.038,
    chords: [
      [293.66, 349.23, 440, 523.25], // Dm7
      [261.63, 329.63, 392, 466.16], // C7-ish
      [233.08, 293.66, 349.23, 440], // Bbmaj7
      [220, 277.18, 329.63, 392], // A7-ish turnaround
    ],
    bass: [73.42, 65.4, 58.27, 55],
    bassBounce: true,
    ticks: true,
    melody: [587.33, 698.46, 880, 783.99, 659.25],
    melodyWave: "triangle",
    melodyVol: 0.045,
    melodyGap: [0.9, 2.0],
    props: ["shopBell"],
    propGap: [8, 16],
  },
  // Witch Better Have My Hex: sassy minor groove, snaps,
  // a wobbly lead that struts.
  witchHex: {
    level: 0.26,
    filter: 3200,
    bar: 4.4,
    padType: "sawtooth",
    padVol: 0.016,
    chords: [
      [220, 261.63, 311.13, 392], // Am7b5-ish sass
      [207.65, 261.63, 311.13, 415.3],
      [174.61, 220, 261.63, 349.23],
      [196, 233.08, 293.66, 392],
    ],
    bass: [55, 51.91, 43.65, 49],
    bassBounce: true,
    snaps: true,
    melody: [440, 523.25, 622.25, 698.46, 783.99],
    melodyWave: "sawtooth",
    melodyVol: 0.014,
    melodyGlide: true,
    melodyGap: [1.1, 2.4],
    props: ["sparkle"],
    propGap: [10, 20],
  },
  // Cosmic Chaos Shop: wonder shimmer, high arps, soft storm
  // rumble under the counter cloud.
  chaosShop: {
    level: 0.24,
    filter: 4200,
    bar: 6.8,
    padType: "sine",
    padVol: 0.05,
    chords: [
      [329.63, 392, 493.88, 587.33], // Em9
      [261.63, 329.63, 440, 523.25], // Cadd9-ish
      [293.66, 369.99, 440, 554.37], // Dadd9
      [246.94, 311.13, 392, 493.88], // shimmer
    ],
    bass: [41.2, 65.4, 73.42, 49],
    arp: [659.25, 783.99, 987.77, 1174.66, 987.77, 783.99],
    arpVol: 0.02,
    melody: null,
    props: ["rumble", "sparkle"],
    propGap: [7, 15],
  },
  // The Codex: citadel archive — deep slow pads, portal hum,
  // a bell like a citizen being filed.
  codex: {
    level: 0.22,
    filter: 2200,
    bar: 9.0,
    padType: "sine",
    padVol: 0.06,
    chords: [
      [146.83, 220, 261.63, 349.23], // Dm9
      [130.81, 196, 261.63, 311.13], // Cm9-ish
      [138.59, 207.65, 261.63, 329.63],
      [146.83, 220, 293.66, 349.23],
    ],
    bass: [36.71, 32.7, 34.65, 36.71],
    drone: 73.42,
    melody: [349.23, 440, 523.25, 587.33],
    melodyWave: "sine",
    melodyVol: 0.03,
    melodyGap: [3.0, 5.5],
    props: ["bell"],
    propGap: [13, 24],
  },
  // Book Vibe Check: cozy reading nook, warm chords, pages.
  bookVibe: {
    level: 0.24,
    filter: 3000,
    bar: 5.6,
    padType: "triangle",
    padVol: 0.05,
    chords: [
      [174.61, 220, 261.63, 329.63], // Fmaj7
      [164.81, 246.94, 293.66, 392], // Em7-ish
      [146.83, 220, 261.63, 349.23], // Dm9
      [130.81, 196, 246.94, 329.63], // Cmaj7-ish
    ],
    bass: [43.65, 41.2, 36.71, 32.7],
    melody: [349.23, 392, 440, 523.25, 587.33],
    melodyWave: "triangle",
    melodyVol: 0.04,
    melodyGap: [1.6, 3.2],
    props: ["page"],
    propGap: [8, 16],
  },
  // Glitch Serpent: gentle arcade chiptune, snack-run bounce.
  glitchSerpent: {
    level: 0.2,
    filter: 3800,
    bar: 3.2,
    padType: "square",
    padVol: 0.012,
    chords: [
      [261.63, 329.63, 392],
      [220, 261.63, 329.63],
      [174.61, 220, 261.63],
      [196, 246.94, 293.66],
    ],
    bass: [65.4, 55, 43.65, 49],
    bassBounce: true,
    arp: [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25],
    arpVol: 0.016,
    arpWave: "square",
    melody: null,
    props: [],
    propGap: [99, 99],
  },
  // Snips & Spells: salon spa bubbles, marimba-ish plinks,
  // a very soft dryer sigh now and then.
  snips: {
    level: 0.24,
    filter: 3600,
    bar: 5.2,
    padType: "sine",
    padVol: 0.045,
    chords: [
      [293.66, 369.99, 440, 554.37], // Dadd9
      [261.63, 329.63, 392, 493.88], // Cmaj7
      [246.94, 293.66, 369.99, 440], // Bm7-ish
      [220, 277.18, 329.63, 440], // Aadd9
    ],
    bass: [73.42, 65.4, 61.74, 55],
    melody: [587.33, 739.99, 880, 987.77, 1174.66],
    melodyWave: "sine",
    melodyVol: 0.04,
    melodyGap: [1.2, 2.6],
    props: ["bubble", "dryer"],
    propGap: [6, 13],
  },
  // Velvet Rift Radio studio, OFF AIR: room tone — faint
  // static, equipment hum, tape hiss swells. (ON AIR, the
  // 112.9 loop itself is the music and this ducks away.)
  radioStudio: {
    level: 0.16,
    filter: 2400,
    bar: 8.0,
    padType: "sine",
    padVol: 0.028,
    chords: [
      [220, 261.63, 329.63, 392], // Am7 — the station's home chord
      [174.61, 220, 261.63, 329.63],
    ],
    bass: [55, 43.65],
    drone: 60,
    melody: null,
    props: ["staticSwell"],
    propGap: [6, 12],
  },
  // The World: starfield wander — slow pads, a sine melody
  // drifting between landmarks, twinkles.
  world: {
    level: 0.22,
    filter: 3000,
    bar: 8.4,
    padType: "triangle",
    padVol: 0.045,
    chords: [
      [196, 246.94, 293.66, 440], // Gadd9
      [164.81, 220, 261.63, 392], // Am7-ish
      [174.61, 220, 329.63, 440], // Fmaj9-ish
      [146.83, 220, 293.66, 392], // Dm add
    ],
    bass: [49, 55, 43.65, 36.71],
    melody: [392, 440, 523.25, 587.33, 659.25, 783.99],
    melodyWave: "sine",
    melodyVol: 0.032,
    melodyGap: [2.0, 4.2],
    props: ["sparkle"],
    propGap: [8, 17],
  },
  // Memorium Grounds: soft moonlit pads, a distant bell,
  // almost no melody — the garden hums so you don't have to.
  memorium: {
    level: 0.17,
    filter: 2200,
    bar: 8.4,
    padType: "sine",
    padVol: 0.05,
    chords: [
      [220, 261.63, 329.63, 392], // Am7
      [174.61, 220, 261.63, 349.23], // Fmaj7
      [196, 246.94, 293.66, 392], // G
      [164.81, 220, 261.63, 329.63], // Am/E
    ],
    bass: [55, 43.65, 49, 41.2],
    melody: [659.25, 587.33, 523.25, 440],
    melodyWave: "sine",
    melodyVol: 0.022,
    melodyGap: [3.4, 6.5],
    props: ["bell"],
    propGap: [14, 26],
  },
};

export const PLACE_THEME_IDS = Object.keys(THEMES);

// Route → theme. null = the place owns its music (Grudge,
// Café, Check Out) or is the radio loop itself.
export function themeForPath(pathname) {
  switch (pathname) {
    case "/":
      return "spawn";
    case "/world":
      return "world";
    case "/hexchange":
      return "hexchange";
    case "/hexchange/witch-better-have-my-hex":
      return "witchHex";
    case "/shop":
      return "chaosShop";
    case "/codex":
    case "/citadel":
      return "codex";
    case "/apps/book-vibe-check":
      return "bookVibe";
    case "/apps/glitch-serpent":
      return "glitchSerpent";
    case "/apps/snips-and-spells":
      return "snips";
    case "/radio":
      return "radioStudio";
    case "/memorium":
      return "memorium";
    case "/grudge-library":
    case "/hexchange/rift-cafe":
    case "/check-out":
    case "/apps/the-check-out":
      return null; // own music lives there
    default:
      return "desktop";
  }
}

// ---------- engine ----------

let active = null; // { id, owner, out, timer, nodes, state }
let paused = false;
let unlockOff = null;

function targetLevel(theme) {
  if (paused) return 0.0001;
  return isRadioOnAir() ? theme.level * 0.16 : theme.level;
}

function refreshLevel() {
  if (!active || !ctx) return;
  const theme = THEMES[active.id];
  active.out.gain.cancelScheduledValues(ctx.currentTime);
  active.out.gain.setTargetAtTime(targetLevel(theme), ctx.currentTime, 0.6);
}

let radioOff = null;
function watchRadio() {
  if (radioOff) return;
  radioOff = onRadioChange(refreshLevel);
}

function pad(theme, freqs, t0, dur, out) {
  freqs.forEach((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = theme.padType;
    osc.frequency.value = f;
    osc.detune.value = (i - 1.5) * 3;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(theme.padVol, t0 + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(out);
    osc.start(t0);
    osc.stop(t0 + dur + 0.1);
  });
}

function bassNote(freq, t0, dur, out, vol = 0.1) {
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(out);
  osc.start(t0);
  osc.stop(t0 + dur + 0.1);
}

function pluck(theme, freq, t0, out, vol, wave) {
  const osc = ctx.createOscillator();
  osc.type = wave || theme.melodyWave || "sine";
  osc.frequency.setValueAtTime(freq, t0);
  if (theme.melodyGlide) {
    osc.frequency.exponentialRampToValueAtTime(freq * 1.03, t0 + 0.18);
  }
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.8);
  osc.connect(g).connect(out);
  osc.start(t0);
  osc.stop(t0 + 1.9);
  // soft octave shimmer
  const osc2 = ctx.createOscillator();
  osc2.type = "sine";
  osc2.frequency.value = freq * 2;
  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.0001, t0);
  g2.gain.exponentialRampToValueAtTime(vol * 0.3, t0 + 0.015);
  g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
  osc2.connect(g2).connect(out);
  osc2.start(t0);
  osc2.stop(t0 + 1.2);
}

function noiseHit(t0, out, { dur, vol, freq, q = 0.9, type = "bandpass", sweepTo }) {
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, t0);
  if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  filter.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(g).connect(out);
  src.start(t0);
  src.stop(t0 + dur + 0.05);
}

function bellTone(t0, out, base, vol) {
  [[1, vol], [2.76, vol * 0.4], [5.4, vol * 0.15]].forEach(([mul, v]) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = base * mul;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.4);
    osc.connect(g).connect(out);
    osc.start(t0);
    osc.stop(t0 + 2.5);
  });
}

const PROPS = {
  sparkle(t0, out) {
    [1568, 2093, 2637].forEach((f, i) =>
      pluck({ melodyWave: "sine" }, f, t0 + i * 0.07, out, 0.02, "sine")
    );
  },
  bell(t0, out) {
    bellTone(t0, out, 659.25, 0.035);
  },
  shopBell(t0, out) {
    // A storefront door somewhere on the street.
    bellTone(t0, out, 1318.5, 0.03);
    bellTone(t0 + 0.16, out, 987.77, 0.024);
  },
  page(t0, out) {
    noiseHit(t0, out, { dur: 0.5, vol: 0.025, freq: 1000, sweepTo: 2400 });
  },
  bubble(t0, out) {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const f = 600 + Math.random() * 500;
    osc.frequency.setValueAtTime(f, t0);
    osc.frequency.exponentialRampToValueAtTime(f * 1.8, t0 + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.03, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
    osc.connect(g).connect(out);
    osc.start(t0);
    osc.stop(t0 + 0.2);
  },
  dryer(t0, out) {
    noiseHit(t0, out, { dur: 1.6, vol: 0.012, freq: 900, q: 0.5, sweepTo: 600 });
  },
  rumble(t0, out) {
    noiseHit(t0, out, { dur: 2.2, vol: 0.03, freq: 140, q: 0.6, type: "lowpass" });
  },
  staticSwell(t0, out) {
    noiseHit(t0, out, { dur: 1.4, vol: 0.014, freq: 2800, q: 0.4, type: "highpass" });
  },
};

function startTheme(id, owner) {
  const theme = THEMES[id];
  if (!theme || !ensureCtx()) return;
  if (ctx.state === "suspended") ctx.resume();
  watchRadio();

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = theme.filter;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, ctx.currentTime);
  out.gain.exponentialRampToValueAtTime(
    Math.max(targetLevel(theme), 0.0002),
    ctx.currentTime + 1.8
  );
  out.connect(filter).connect(master);

  const nodes = [];
  if (theme.drone) {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = theme.drone;
    const g = ctx.createGain();
    g.gain.value = 0.05;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.02;
    lfo.connect(lfoGain).connect(g.gain);
    osc.connect(g).connect(out);
    osc.start();
    lfo.start();
    nodes.push(osc, lfo);
  }

  const state = {
    chordIdx: 0,
    melodyIdx: 2,
    nextBarAt: ctx.currentTime + 0.1,
    nextNoteAt: ctx.currentTime + 1.0,
    nextPropAt: ctx.currentTime + 5 + Math.random() * 6,
  };

  const entry = { id, owner, out, filter, nodes, timer: null };
  active = entry;

  const scheduler = () => {
    if (active !== entry || !ctx) return;
    const now = ctx.currentTime;
    const horizon = now + 0.9;
    while (state.nextBarAt < horizon) {
      const t = Math.max(state.nextBarAt, now + 0.03);
      const ci = state.chordIdx % theme.chords.length;
      state.chordIdx += 1;
      pad(theme, theme.chords[ci], t, theme.bar + 1.6, out);
      const root = theme.bass[ci % theme.bass.length];
      bassNote(root, t, theme.bar * 0.55, out);
      if (theme.bassBounce) {
        bassNote(root * 1.5, t + theme.bar * 0.5, theme.bar * 0.3, out, 0.07);
        bassNote(root * 2, t + theme.bar * 0.75, theme.bar * 0.22, out, 0.055);
      }
      if (theme.ticks) {
        for (let i = 0; i < 4; i++) {
          noiseHit(t + (theme.bar / 4) * i + theme.bar / 8, out, {
            dur: 0.05, vol: 0.012, freq: 3200, q: 1, type: "highpass",
          });
        }
      }
      if (theme.snaps) {
        [0.25, 0.75].forEach((frac) =>
          noiseHit(t + theme.bar * frac, out, {
            dur: 0.07, vol: 0.03, freq: 1800, q: 1.2,
          })
        );
      }
      if (theme.arp) {
        const steps = theme.arp.length * 2;
        for (let i = 0; i < steps; i++) {
          const f = theme.arp[i % theme.arp.length];
          pluck(theme, f, t + (theme.bar / steps) * i, out, theme.arpVol, theme.arpWave);
        }
      }
      state.nextBarAt = t + theme.bar;
    }
    if (theme.melody) {
      while (state.nextNoteAt < horizon) {
        const t = Math.max(state.nextNoteAt, now + 0.03);
        if (Math.random() > 0.25) {
          const step = [0, 1, 1, -1, -1, 2, -2][Math.floor(Math.random() * 7)];
          state.melodyIdx = Math.max(
            0,
            Math.min(theme.melody.length - 1, state.melodyIdx + step)
          );
          pluck(theme, theme.melody[state.melodyIdx], t, out, theme.melodyVol);
        }
        const [lo, hi] = theme.melodyGap;
        state.nextNoteAt = t + lo + Math.random() * (hi - lo);
      }
    }
    if (theme.props.length && now >= state.nextPropAt) {
      const prop = theme.props[Math.floor(Math.random() * theme.props.length)];
      PROPS[prop]?.(now + 0.05, out);
      const [lo, hi] = theme.propGap;
      state.nextPropAt = now + lo + Math.random() * (hi - lo);
    }
    entry.timer = setTimeout(scheduler, 240);
  };
  scheduler();
}

function stopActive(fadeSeconds = 0.9) {
  if (!active) return;
  const entry = active;
  active = null;
  clearTimeout(entry.timer);
  if (!ctx) return;
  try {
    entry.out.gain.cancelScheduledValues(ctx.currentTime);
    entry.out.gain.setTargetAtTime(0.0001, ctx.currentTime, fadeSeconds / 3);
  } catch {
    /* already gone */
  }
  setTimeout(() => {
    entry.nodes.forEach((n) => {
      try { n.stop(); } catch { /* done */ }
      try { n.disconnect(); } catch { /* done */ }
    });
    try { entry.out.disconnect(); } catch { /* done */ }
    try { entry.filter.disconnect(); } catch { /* done */ }
  }, fadeSeconds * 1000 + 400);
}

// The conductor's one call: crossfade to a place's theme
// (or null for silence / own-music places). Same theme =
// no-op, so re-renders and route echoes never stack.
// `owner` lets two shells (desktop + world) hand off safely:
// a stale owner's clear can't kill the new owner's theme.
export function setPlaceTheme(id, owner = "app") {
  if (active && active.id === id) {
    active.owner = owner;
    return;
  }
  unlockOff?.();
  unlockOff = null;
  stopActive();
  if (!id) return;
  if (!isAudioUnlocked()) {
    // Deep link before any gesture: wait for the unlock,
    // then start whatever place we're in by then.
    unlockOff?.();
    unlockOff = onUnlock(() => {
      unlockOff = null;
      if (active?.pending && active.id === id) startTheme(id, owner);
    });
    // Remember the intent so a later navigation can replace it.
    active = { id, owner, pending: true, out: null, nodes: [], timer: null };
    return;
  }
  startTheme(id, owner);
}

export function clearPlaceTheme(owner = "app") {
  if (active && active.owner === owner) {
    unlockOff?.();
    unlockOff = null;
    stopActive();
  }
}

// World HUD hum toggle: pause/resume place music in place.
export function setPlaceMusicPaused(next) {
  paused = Boolean(next);
  refreshLevel();
}

export function getPlaceTheme() {
  return active ? active.id : null;
}
