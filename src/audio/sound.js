// ============================================================
// Mikaverse OS sound engine — every sound is synthesized with
// the Web Audio API. No audio files, no dependencies.
// Old-school PC / dial-up / arcade flavor, kept quiet.
//
// Browsers block audio before a user gesture, so the context
// is created lazily and unlocked on the first pointer/key
// interaction (see unlockAudio + App.jsx). Mute choice
// persists in localStorage; default is ON but modest.
// ============================================================

const MUTE_KEY = "mikaverse-sound-muted";

let ctx = null;
let master = null;
let muted = false;
let unlocked = false;

try {
  muted = window.localStorage.getItem(MUTE_KEY) === "1";
} catch {
  muted = false;
}

const listeners = new Set();

function emitMute() {
  listeners.forEach((fn) => fn(muted));
}

export function isMuted() {
  return muted;
}

export function setMuted(next) {
  muted = next;
  try {
    window.localStorage.setItem(MUTE_KEY, next ? "1" : "0");
  } catch {
    /* private mode — mute just won't persist */
  }
  if (master) master.gain.value = muted ? 0 : MASTER_GAIN;
  emitMute();
}

export function onMuteChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

const MASTER_GAIN = 0.5;

function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : MASTER_GAIN;
  master.connect(ctx.destination);
  return ctx;
}

// Call from the first user gesture anywhere in the app.
export function unlockAudio() {
  const c = ensureCtx();
  if (!c) return;
  if (c.state === "suspended") c.resume();
  unlocked = true;
}

function ready() {
  if (!unlocked) return false;
  const c = ensureCtx();
  if (!c) return false;
  if (c.state === "suspended") c.resume();
  return true;
}

// ---------- primitives ----------

function tone({ freq = 440, end = null, type = "square", dur = 0.12, vol = 0.15, delay = 0, curve = "exp" }) {
  if (!ready()) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (end) osc.frequency.exponentialRampToValueAtTime(Math.max(end, 1), t0 + dur);
  gain.gain.setValueAtTime(vol, t0);
  if (curve === "exp") gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  else gain.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noiseBurst({ dur = 0.2, vol = 0.12, delay = 0, freq = 1200, q = 0.8, type = "bandpass" }) {
  if (!ready()) return;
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

// ---------- boot ----------

export function pcBeep() {
  tone({ freq: 880, type: "square", dur: 0.14, vol: 0.1 });
}

export function diskBlip() {
  // Floppy/disk chatter: short filtered ticks.
  noiseBurst({ dur: 0.05, vol: 0.06, freq: 2600, q: 2 });
  tone({ freq: 180 + Math.random() * 120, type: "square", dur: 0.04, vol: 0.04, delay: 0.02 });
}

export function readyChime() {
  tone({ freq: 659, type: "triangle", dur: 0.12, vol: 0.1 });
  tone({ freq: 988, type: "triangle", dur: 0.18, vol: 0.1, delay: 0.09 });
}

export function modemHandshake() {
  if (!ready()) return;
  // Dial tones, then the screechy negotiation, then a happy connect blip.
  tone({ freq: 941, type: "sine", dur: 0.09, vol: 0.08 });
  tone({ freq: 1209, type: "sine", dur: 0.09, vol: 0.08 });
  tone({ freq: 852, type: "sine", dur: 0.09, vol: 0.08, delay: 0.12 });
  tone({ freq: 1336, type: "sine", dur: 0.09, vol: 0.08, delay: 0.12 });
  noiseBurst({ dur: 0.5, vol: 0.07, delay: 0.28, freq: 1800, q: 0.4 });
  tone({ freq: 2250, end: 1400, type: "sawtooth", dur: 0.35, vol: 0.035, delay: 0.3 });
  tone({ freq: 1200, end: 2400, type: "sawtooth", dur: 0.3, vol: 0.03, delay: 0.55 });
  noiseBurst({ dur: 0.3, vol: 0.05, delay: 0.8, freq: 2400, q: 0.6 });
  tone({ freq: 1046, type: "triangle", dur: 0.1, vol: 0.09, delay: 1.05 });
  tone({ freq: 1568, type: "triangle", dur: 0.16, vol: 0.09, delay: 1.14 });
}

// ---------- UI ----------

export function uiClick() {
  tone({ freq: 1200, type: "square", dur: 0.04, vol: 0.06 });
}

export function windowOpen() {
  tone({ freq: 520, end: 880, type: "triangle", dur: 0.09, vol: 0.09 });
}

export function windowClose() {
  tone({ freq: 700, end: 320, type: "triangle", dur: 0.09, vol: 0.08 });
}

export function startPop() {
  tone({ freq: 440, type: "square", dur: 0.05, vol: 0.07 });
  tone({ freq: 660, type: "square", dur: 0.07, vol: 0.07, delay: 0.05 });
}

export function iconBlip() {
  tone({ freq: 988, type: "square", dur: 0.05, vol: 0.07 });
  tone({ freq: 1318, type: "square", dur: 0.06, vol: 0.06, delay: 0.05 });
}

export function taskPress() {
  tone({ freq: 330, type: "square", dur: 0.06, vol: 0.08 });
}

let lastTick = 0;
export function hoverTick() {
  const now = performance.now();
  if (now - lastTick < 90) return; // throttle — hovers fire a lot
  lastTick = now;
  tone({ freq: 1560, type: "sine", dur: 0.03, vol: 0.035 });
}

export function discoveryChime() {
  [1046, 1318, 1568, 2093].forEach((f, i) =>
    tone({ freq: f, type: "triangle", dur: 0.22, vol: 0.09, delay: i * 0.07 })
  );
}

export function bark() {
  // Two-tone synthesized woof, twice — Luna has reviewed you.
  [0, 0.16].forEach((d) => {
    tone({ freq: 320, end: 150, type: "square", dur: 0.11, vol: 0.14, delay: d });
    noiseBurst({ dur: 0.07, vol: 0.05, delay: d, freq: 700, q: 1 });
  });
}

export function cassetteClick() {
  noiseBurst({ dur: 0.05, vol: 0.14, freq: 900, q: 1.2 });
  tone({ freq: 220, type: "square", dur: 0.05, vol: 0.08, delay: 0.05 });
  noiseBurst({ dur: 0.04, vol: 0.1, delay: 0.09, freq: 1400, q: 1.2 });
}

export function staticBurst() {
  noiseBurst({ dur: 0.55, vol: 0.12, freq: 2000, q: 0.3, type: "highpass" });
  tone({ freq: 1800, end: 900, type: "sawtooth", dur: 0.3, vol: 0.02, delay: 0.1 });
}

// ---------- The Check Out ----------

export function doorBell() {
  // The bell that rings a half-second before you touch the door.
  tone({ freq: 2093, type: "triangle", dur: 0.5, vol: 0.1 });
  tone({ freq: 3136, type: "sine", dur: 0.35, vol: 0.05, delay: 0.01 });
  tone({ freq: 1568, type: "triangle", dur: 0.4, vol: 0.07, delay: 0.14 });
}

export function chaChing() {
  tone({ freq: 1568, type: "triangle", dur: 0.3, vol: 0.1 });
  tone({ freq: 2093, type: "sine", dur: 0.35, vol: 0.07, delay: 0.02 });
  noiseBurst({ dur: 0.12, vol: 0.09, delay: 0.08, freq: 600, q: 1 });
  tone({ freq: 880, type: "square", dur: 0.06, vol: 0.05, delay: 0.16 });
}

export function paChime() {
  // The unseen manager's two-tone PA chime.
  tone({ freq: 659, type: "sine", dur: 0.35, vol: 0.09 });
  tone({ freq: 523, type: "sine", dur: 0.5, vol: 0.09, delay: 0.22 });
}

export function freezerThunk() {
  tone({ freq: 140, end: 70, type: "sine", dur: 0.18, vol: 0.14 });
  noiseBurst({ dur: 0.1, vol: 0.06, freq: 300, q: 1 });
}

export function glitchZap() {
  tone({ freq: 2400, end: 300, type: "sawtooth", dur: 0.12, vol: 0.05 });
  noiseBurst({ dur: 0.08, vol: 0.06, delay: 0.03, freq: 3200, q: 0.5 });
}

// ---------- loops (start/stop) ----------

function makeLoop(build) {
  let nodes = null;
  return {
    start() {
      if (nodes || !ready()) return;
      nodes = build();
    },
    stop() {
      if (!nodes) return;
      nodes.forEach((n) => {
        try {
          n.stop?.();
        } catch {
          /* already stopped */
        }
        try {
          n.disconnect?.();
        } catch {
          /* already gone */
        }
      });
      nodes = null;
    },
    get playing() {
      return Boolean(nodes);
    },
  };
}

// Freezer hum — low compressor drone with a slow wobble.
export const freezerHum = makeLoop(() => {
  const osc = ctx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.value = 118;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 320;
  const gain = ctx.createGain();
  gain.gain.value = 0.035;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.4;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.012;
  lfo.connect(lfoGain).connect(gain.gain);
  osc.connect(filter).connect(gain).connect(master);
  osc.start();
  lfo.start();
  return [osc, lfo, gain];
});

// World ambience — soft starfield hum, very quiet.
export const ambience = makeLoop(() => {
  const gain = ctx.createGain();
  gain.gain.value = 0.028;
  const o1 = ctx.createOscillator();
  o1.type = "sine";
  o1.frequency.value = 55;
  const o2 = ctx.createOscillator();
  o2.type = "sine";
  o2.frequency.value = 82.5;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.08;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.012;
  lfo.connect(lfoGain).connect(gain.gain);
  o1.connect(gain);
  o2.connect(gain);
  gain.connect(master);
  o1.start();
  o2.start();
  lfo.start();
  return [o1, o2, lfo, gain];
});

// Velvet Rift Radio — lo-fi chord loop, Dawn FM daydream energy.
// Am7 → Fmaj7 → Cmaj7 → G6, soft triangles through a lowpass,
// with a whisper of vinyl crackle.
export const radioLoop = makeLoop(() => {
  const out = ctx.createGain();
  out.gain.value = 0.16;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1400;
  out.connect(filter).connect(master);

  const CHORDS = [
    [220, 261.6, 329.6, 392], // Am7
    [174.6, 220, 261.6, 329.6], // Fmaj7
    [261.6, 329.6, 392, 493.9], // Cmaj7
    [196, 246.9, 293.7, 329.6], // G6
  ];
  const CHORD_MS = 3200;
  let step = 0;
  let timer = null;
  const active = [];

  function playChord() {
    const t0 = ctx.currentTime;
    const chord = CHORDS[step % CHORDS.length];
    step += 1;
    chord.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = f;
      osc.detune.value = (i - 1.5) * 3;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.4);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + CHORD_MS / 1000 + 0.3);
      osc.connect(g).connect(out);
      osc.start(t0);
      osc.stop(t0 + CHORD_MS / 1000 + 0.4);
      active.push(osc);
    });
    // soft bass root
    const bass = ctx.createOscillator();
    bass.type = "sine";
    bass.frequency.value = chord[0] / 2;
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.0001, t0);
    bg.gain.exponentialRampToValueAtTime(0.22, t0 + 0.25);
    bg.gain.exponentialRampToValueAtTime(0.0001, t0 + CHORD_MS / 1000);
    bass.connect(bg).connect(out);
    bass.start(t0);
    bass.stop(t0 + CHORD_MS / 1000 + 0.1);
    active.push(bass);
    timer = setTimeout(playChord, CHORD_MS);
  }
  playChord();

  // vinyl crackle
  const crackleLen = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, crackleLen, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < crackleLen; i++) {
    data[i] = Math.random() < 0.002 ? (Math.random() * 2 - 1) * 0.5 : 0;
  }
  const crackle = ctx.createBufferSource();
  crackle.buffer = buffer;
  crackle.loop = true;
  const cg = ctx.createGain();
  cg.gain.value = 0.05;
  crackle.connect(cg).connect(out);
  crackle.start();

  return [
    {
      stop() {
        clearTimeout(timer);
        active.forEach((o) => {
          try {
            o.stop();
          } catch {
            /* done */
          }
        });
      },
      disconnect() {
        out.disconnect();
      },
    },
    crackle,
  ];
});
