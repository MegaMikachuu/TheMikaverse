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

// Whether a user gesture has woken the audio context yet.
// The startup front door uses this to prove the dial-up
// actually sounded (vs. being scheduled into a locked ctx).
export function isAudioUnlocked() {
  return unlocked;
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

const MASTER_GAIN = 0.85;

function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : MASTER_GAIN;
  master.connect(ctx.destination);
  // Browsers suspend audio in background tabs; wake it back up
  // whenever the Glitch returns to the tab.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && ctx && ctx.state === "suspended") ctx.resume();
  });
  return ctx;
}

const unlockListeners = new Set();
let unlockFired = false;

// Fires once, the first time audio actually unlocks.
export function onUnlock(fn) {
  if (unlockFired) {
    fn();
    return () => {};
  }
  unlockListeners.add(fn);
  return () => unlockListeners.delete(fn);
}

// Call from the first user gesture anywhere in the app.
export function unlockAudio() {
  const c = ensureCtx();
  if (!c) return;
  if (c.state === "suspended") c.resume();
  // Play a silent buffer — fully wakes the context on
  // Safari/iOS, where resume() alone can leave it half-asleep
  // and swallow the first real sound.
  try {
    const buffer = c.createBuffer(1, 1, c.sampleRate);
    const src = c.createBufferSource();
    src.buffer = buffer;
    src.connect(c.destination);
    src.start(0);
  } catch {
    /* silent unlock is best-effort */
  }
  unlocked = true;
  if (!unlockFired) {
    unlockFired = true;
    unlockListeners.forEach((fn) => fn());
    unlockListeners.clear();
  }
  // If the Glitch left 112.9 ON AIR (save), the signal starts
  // the moment audio wakes — autoplay rules respected.
  if (typeof startRadioLoopNow === "function") startRadioLoopNow();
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
  tone({ freq: 880, type: "square", dur: 0.16, vol: 0.14 });
}

export function diskBlip() {
  // Floppy/disk chatter: short filtered ticks.
  noiseBurst({ dur: 0.05, vol: 0.1, freq: 2600, q: 2 });
  tone({ freq: 180 + Math.random() * 120, type: "square", dur: 0.04, vol: 0.07, delay: 0.02 });
}

export function readyChime() {
  tone({ freq: 659, type: "triangle", dur: 0.12, vol: 0.13 });
  tone({ freq: 988, type: "triangle", dur: 0.18, vol: 0.13, delay: 0.09 });
}

export function modemHandshake() {
  if (!ready()) return false;
  // The full 56k journey: dial tone → DTMF dialing (1-1-2-9,
  // obviously) → ringback → handshake screech/warble → connect.
  // Playful, not painful: the screech stays short and filtered.
  // 1) Dial tone (350 + 440 Hz, the classic North American pair).
  tone({ freq: 350, type: "sine", dur: 0.45, vol: 0.07 });
  tone({ freq: 440, type: "sine", dur: 0.45, vol: 0.07 });
  // 2) DTMF digits: 1, 1, 2, 9 — VRFM's frequency, naturally.
  const DTMF = {
    1: [697, 1209],
    2: [697, 1336],
    9: [852, 1477],
  };
  [1, 1, 2, 9].forEach((d, i) => {
    const [lo, hi] = DTMF[d];
    tone({ freq: lo, type: "sine", dur: 0.11, vol: 0.09, delay: 0.55 + i * 0.16 });
    tone({ freq: hi, type: "sine", dur: 0.11, vol: 0.09, delay: 0.55 + i * 0.16 });
  });
  // 3) Ringback (440 + 480), one polite ring.
  tone({ freq: 440, type: "sine", dur: 0.5, vol: 0.05, delay: 1.3 });
  tone({ freq: 480, type: "sine", dur: 0.5, vol: 0.05, delay: 1.3 });
  // 4) Handshake: answer tone, then the negotiation warble —
  //    sweeping sawtooths under filtered static, ~1.4s.
  tone({ freq: 2100, type: "sine", dur: 0.35, vol: 0.06, delay: 1.95 });
  noiseBurst({ dur: 0.7, vol: 0.09, delay: 2.15, freq: 1800, q: 0.4 });
  tone({ freq: 2250, end: 1200, type: "sawtooth", dur: 0.45, vol: 0.045, delay: 2.2 });
  tone({ freq: 1100, end: 2400, type: "sawtooth", dur: 0.4, vol: 0.04, delay: 2.55 });
  noiseBurst({ dur: 0.45, vol: 0.07, delay: 2.85, freq: 2400, q: 0.6 });
  tone({ freq: 1800, end: 900, type: "sawtooth", dur: 0.3, vol: 0.035, delay: 2.95 });
  // 5) Connected. The happy chirp.
  tone({ freq: 1046, type: "triangle", dur: 0.1, vol: 0.12, delay: 3.3 });
  tone({ freq: 1568, type: "triangle", dur: 0.2, vol: 0.12, delay: 3.4 });
  return true;
}

// Short dial-up flavor for entering a place that "connects":
// a quick dial tone kiss + two DTMF beeps + connect chirp.
export function dialBlip() {
  if (!ready()) return;
  tone({ freq: 350, type: "sine", dur: 0.16, vol: 0.06 });
  tone({ freq: 440, type: "sine", dur: 0.16, vol: 0.06 });
  tone({ freq: 697, type: "sine", dur: 0.08, vol: 0.08, delay: 0.2 });
  tone({ freq: 1336, type: "sine", dur: 0.08, vol: 0.08, delay: 0.2 });
  noiseBurst({ dur: 0.18, vol: 0.06, delay: 0.32, freq: 2000, q: 0.5 });
  tone({ freq: 1318, type: "triangle", dur: 0.12, vol: 0.1, delay: 0.5 });
}

// ---------- UI ----------

// The mechanical mouse click: a high snap + a low body thock.
// This is THE desktop sound — wired globally on pointerdown
// for every interactive element (see App.jsx).
export function mouseClick() {
  noiseBurst({ dur: 0.03, vol: 0.22, freq: 3400, q: 0.7, type: "highpass" });
  tone({ freq: 190, end: 110, type: "sine", dur: 0.05, vol: 0.16 });
  noiseBurst({ dur: 0.025, vol: 0.1, delay: 0.012, freq: 900, q: 1 });
}

// Double-click: two clicks, second one a touch brighter —
// the sound of running a .exe.
export function doubleClick() {
  mouseClick();
  noiseBurst({ dur: 0.03, vol: 0.22, delay: 0.11, freq: 3800, q: 0.7, type: "highpass" });
  tone({ freq: 220, end: 130, type: "sine", dur: 0.05, vol: 0.16, delay: 0.11 });
}

// Chunky retro button press for window controls: deeper,
// springier than a mouse click.
export function chunkyPress() {
  noiseBurst({ dur: 0.04, vol: 0.18, freq: 1600, q: 1 });
  tone({ freq: 320, end: 180, type: "square", dur: 0.07, vol: 0.12 });
  tone({ freq: 640, type: "square", dur: 0.04, vol: 0.07, delay: 0.045 });
}

export function uiClick() {
  mouseClick();
  tone({ freq: 1200, type: "square", dur: 0.04, vol: 0.08, delay: 0.015 });
}

export function windowOpen() {
  tone({ freq: 520, end: 880, type: "triangle", dur: 0.1, vol: 0.13 });
  noiseBurst({ dur: 0.04, vol: 0.06, delay: 0.02, freq: 2200, q: 1 });
}

export function windowClose() {
  tone({ freq: 700, end: 320, type: "triangle", dur: 0.1, vol: 0.12 });
  noiseBurst({ dur: 0.04, vol: 0.06, delay: 0.02, freq: 1400, q: 1 });
}

export function startPop() {
  mouseClick();
  tone({ freq: 440, type: "square", dur: 0.05, vol: 0.1, delay: 0.02 });
  tone({ freq: 660, type: "square", dur: 0.07, vol: 0.1, delay: 0.07 });
}

export function iconBlip() {
  tone({ freq: 988, type: "square", dur: 0.05, vol: 0.1 });
  tone({ freq: 1318, type: "square", dur: 0.06, vol: 0.09, delay: 0.05 });
}

export function taskPress() {
  chunkyPress();
}

let lastTick = 0;
export function hoverTick() {
  const now = performance.now();
  if (now - lastTick < 400) return; // throttle — hovers fire a lot
  lastTick = now;
  tone({ freq: 1560, type: "sine", dur: 0.03, vol: 0.028 });
}

export function discoveryChime() {
  [1046, 1318, 1568, 2093].forEach((f, i) =>
    tone({ freq: f, type: "triangle", dur: 0.22, vol: 0.09, delay: i * 0.07 })
  );
}

// Desktop double-click sparkle burst: a quick rising twinkle.
export function sparkle() {
  [1568, 2093, 2637, 3136].forEach((f, i) =>
    tone({ freq: f, type: "sine", dur: 0.16, vol: 0.06, delay: i * 0.045 })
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

// ---------- The Check Out: creepy music + PA voice ----------
// Mikachu asked (Dec 17, 2026) for a PA sound and creepy
// music in the game. All synthesized, no files: a detuned
// music box over a sub drone that frays as sanity drops,
// and a ceiling-speaker murmur for the unseen manager.

const MUSIC_BOX_SCALE = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 659.25]; // A minor-ish
let checkoutStage = 0; // 0 stable … 4 shattered
let checkoutMusicNodes = null;
let checkoutMusicTimer = null;
let checkoutMusicOut = null;
let checkoutDroneOscs = [];
let checkoutNextNoteAt = 0;
let checkoutMelodyIdx = 3;
let checkoutNextBellAt = 0;
let checkoutNextCreakAt = 0;
let checkoutNextWhisperAt = 0;
let checkoutNextBeatAt = 0;

export function setCheckoutMusicStage(stageIdx) {
  checkoutStage = Math.max(0, Math.min(4, Math.floor(stageIdx) || 0));
  // The drone's detune widens as sanity frays — the room
  // itself goes slightly out of tune.
  if (checkoutMusicNodes && ctx) {
    const spread = 4 + checkoutStage * 9; // cents
    checkoutDroneOscs.forEach((osc, i) => {
      osc.detune.setTargetAtTime((i === 0 ? -1 : 1) * spread, ctx.currentTime, 1.2);
    });
  }
}

function musicBoxNote(freq, t0) {
  const detuneCents = (Math.random() * 2 - 1) * (6 + checkoutStage * 14);
  // At Fractured+, the box occasionally lands a semitone wrong.
  const wrong = checkoutStage >= 2 && Math.random() < 0.12 + checkoutStage * 0.05;
  const f = wrong ? freq * Math.pow(2, 1 / 12) : freq;
  [
    { mul: 1, vol: 0.16 },
    { mul: 3.01, vol: 0.05 },
    { mul: 5.4, vol: 0.018 },
  ].forEach(({ mul, vol }) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f * mul;
    osc.detune.value = detuneCents;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.6);
    osc.connect(g).connect(checkoutMusicOut);
    osc.start(t0);
    osc.stop(t0 + 1.7);
  });
}

function distantBell(t0) {
  [523.25, 523.25 * 2.76, 523.25 * 5.4].forEach((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    osc.detune.value = (Math.random() * 2 - 1) * 8;
    const g = ctx.createGain();
    const vol = [0.05, 0.022, 0.008][i];
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.2);
    osc.connect(g).connect(checkoutMusicOut);
    osc.start(t0);
    osc.stop(t0 + 3.3);
  });
}

function storeCreak(t0) {
  const osc = ctx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(95 + Math.random() * 30, t0);
  osc.frequency.exponentialRampToValueAtTime(58, t0 + 0.45);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 420;
  bp.Q.value = 9;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.045, t0 + 0.12);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
  osc.connect(bp).connect(g).connect(checkoutMusicOut);
  osc.start(t0);
  osc.stop(t0 + 0.55);
}

function whisperSwell(t0) {
  // Filtered noise shaped like a voice just out of earshot —
  // the store mumbling to itself at low sanity.
  const dur = 1.6 + Math.random() * 1.1;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 2.4;
  bp.frequency.setValueAtTime(700, t0);
  bp.frequency.exponentialRampToValueAtTime(1500, t0 + dur * 0.45);
  bp.frequency.exponentialRampToValueAtTime(800, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.05, t0 + dur * 0.4);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(bp).connect(g).connect(checkoutMusicOut);
  src.start(t0);
  src.stop(t0 + dur + 0.05);
}

function heartbeat(t0, vol) {
  [0, 0.24].forEach((d, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(58, t0 + d);
    osc.frequency.exponentialRampToValueAtTime(38, t0 + d + 0.13);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0 + d);
    g.gain.exponentialRampToValueAtTime(i === 0 ? vol : vol * 0.65, t0 + d + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.16);
    osc.connect(g).connect(checkoutMusicOut);
    osc.start(t0 + d);
    osc.stop(t0 + d + 0.2);
  });
}

function checkoutMusicScheduler() {
  if (!checkoutMusicNodes || !ctx) return;
  const now = ctx.currentTime;
  const horizon = now + 0.6;
  // Music box: sparse random-walk melody; gaps widen when calm,
  // notes crowd and sour as sanity drops.
  while (checkoutNextNoteAt < horizon) {
    const t = Math.max(checkoutNextNoteAt, now + 0.03);
    if (Math.random() > 0.18) {
      const step = [0, 1, 1, -1, -1, 2, -2][Math.floor(Math.random() * 7)];
      checkoutMelodyIdx = Math.max(0, Math.min(MUSIC_BOX_SCALE.length - 1, checkoutMelodyIdx + step));
      musicBoxNote(MUSIC_BOX_SCALE[checkoutMelodyIdx], t);
      // Fractured+: an occasional dissonant shadow note a
      // semitone under the melody, like the box remembering wrong.
      if (checkoutStage >= 2 && Math.random() < 0.22) {
        musicBoxNote(MUSIC_BOX_SCALE[checkoutMelodyIdx] * Math.pow(2, -1 / 12), t + 0.02);
      }
    }
    const gap = checkoutStage <= 1 ? 1.1 + Math.random() * 1.3 : 0.75 + Math.random() * 0.9;
    checkoutNextNoteAt = t + gap;
  }
  if (now >= checkoutNextBellAt) {
    distantBell(now + 0.05);
    checkoutNextBellAt = now + 16 + Math.random() * 22;
  }
  if (now >= checkoutNextCreakAt) {
    if (checkoutStage >= 1) storeCreak(now + 0.05);
    checkoutNextCreakAt = now + 9 + Math.random() * 16;
  }
  if (checkoutStage >= 3) {
    if (now >= checkoutNextWhisperAt) {
      whisperSwell(now + 0.05);
      checkoutNextWhisperAt = now + 7 + Math.random() * 12;
    }
    while (checkoutNextBeatAt < horizon) {
      const t = Math.max(checkoutNextBeatAt, now + 0.03);
      heartbeat(t, checkoutStage >= 4 ? 0.34 : 0.24);
      checkoutNextBeatAt = t + (checkoutStage >= 4 ? 0.92 : 1.12);
    }
  } else {
    checkoutNextBeatAt = now + 1;
  }
  checkoutMusicTimer = setTimeout(checkoutMusicScheduler, 180);
}

export const checkoutMusic = {
  start() {
    if (checkoutMusicNodes || !ready()) return;
    checkoutMusicOut = ctx.createGain();
    checkoutMusicOut.gain.setValueAtTime(0.0001, ctx.currentTime);
    checkoutMusicOut.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 2.2);
    checkoutMusicOut.connect(master);
    // Sub drone: two sines a breath apart, slow swell LFO.
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.16;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain).connect(droneGain.gain);
    checkoutDroneOscs = [55, 55].map((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;
      osc.detune.value = (i === 0 ? -1 : 1) * (4 + checkoutStage * 9);
      osc.connect(droneGain);
      osc.start();
      return osc;
    });
    droneGain.connect(checkoutMusicOut);
    lfo.start();
    const now = ctx.currentTime;
    checkoutNextNoteAt = now + 0.4;
    checkoutNextBellAt = now + 12 + Math.random() * 10;
    checkoutNextCreakAt = now + 6 + Math.random() * 8;
    checkoutNextWhisperAt = now + 5;
    checkoutNextBeatAt = now + 1;
    checkoutMusicNodes = { droneGain, lfo };
    checkoutMusicScheduler();
  },
  stop() {
    if (!checkoutMusicNodes) return;
    clearTimeout(checkoutMusicTimer);
    checkoutMusicTimer = null;
    const nodes = checkoutMusicNodes;
    checkoutMusicNodes = null;
    const out = checkoutMusicOut;
    checkoutMusicOut = null;
    try {
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    } catch {
      /* already gone */
    }
    const oscs = checkoutDroneOscs;
    checkoutDroneOscs = [];
    setTimeout(() => {
      oscs.forEach((o) => {
        try { o.stop(); } catch { /* done */ }
        try { o.disconnect(); } catch { /* done */ }
      });
      try { nodes.lfo.stop(); } catch { /* done */ }
      try { out.disconnect(); } catch { /* done */ }
    }, 900);
  },
  get playing() {
    return Boolean(checkoutMusicNodes);
  },
};

// Dip the music under a PA announcement, then let it back up.
function duckCheckoutMusic(seconds) {
  if (!checkoutMusicNodes || !checkoutMusicOut || !ctx) return;
  const t = ctx.currentTime;
  const g = checkoutMusicOut.gain;
  g.cancelScheduledValues(t);
  g.setTargetAtTime(0.16, t, 0.12);
  g.setTargetAtTime(0.5, t + seconds, 0.5);
}

// The full PA moment: speaker key-up static ("zrsctchchhc")
// → two-tone chime → the unseen manager's muffled murmur
// through ceiling speakers, with tiny crackles under it →
// static tail + click-off. Returns the total duration in ms
// so the banner's speaker icon can pulse while the voice is
// "speaking".
export function paAnnouncement() {
  const totalMs = 4200;
  if (!ready()) return totalMs;
  duckCheckoutMusic(totalMs / 1000);
  const t0 = ctx.currentTime;
  // A little room: short feedback delay as the store's echo.
  const echo = ctx.createDelay(0.6);
  echo.delayTime.value = 0.16;
  const echoGain = ctx.createGain();
  echoGain.gain.value = 0.22;
  const echoFilter = ctx.createBiquadFilter();
  echoFilter.type = "lowpass";
  echoFilter.frequency.value = 1400;
  echo.connect(echoFilter).connect(echoGain).connect(echo);
  echoGain.connect(master);
  const paOut = ctx.createGain();
  paOut.gain.value = 1;
  paOut.connect(master);
  paOut.connect(echo);

  // Speaker static: broadband noise with random crackle pops
  // and sputter dropouts, squeezed through cheap-speaker
  // filters. This is the squelch burst when the PA keys up —
  // Mikachu's "zrsctchchhc" — plus the shorter tail when it
  // keys off and tiny pops under the murmur.
  const paStatic = (start, dur, vol, { tail = false } = {}) => {
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let pop = 0;
    for (let i = 0; i < len; i++) {
      if (Math.random() < 0.012) pop = 0.7 + Math.random() * 0.8;
      pop *= 0.82;
      const sputter = Math.random() < 0.08 ? 0.25 : 1;
      data[i] = (Math.random() * 2 - 1) * (0.35 + pop) * sputter;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1700;
    bp.Q.value = 0.65;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 2600;
    const g = ctx.createGain();
    const attack = Math.min(0.012, dur * 0.3);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + attack);
    if (tail) {
      g.gain.setTargetAtTime(vol * 0.45, start + dur * 0.45, 0.03);
    } else {
      g.gain.setValueAtTime(vol, start + dur * 0.55);
    }
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    src.connect(bp).connect(g);
    src.connect(hp).connect(g);
    g.connect(paOut);
    src.start(start);
    src.stop(start + dur + 0.03);
  };

  // 1) Key-up static: the speaker wakes with a squelch burst
  //    before the chime, like a walkie-talkie keying open.
  const keyUpDur = 0.38;
  paStatic(t0, keyUpDur, 0.11);

  // 2) Two-tone chime (bing-bong), slightly detuned pair —
  //    ceiling speakers are never quite in tune.
  const chimeStart = t0 + keyUpDur;
  [659.25, 523.25].forEach((f, i) => {
    [0, 5].forEach((cents) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;
      osc.detune.value = cents;
      const g = ctx.createGain();
      const start = chimeStart + i * 0.24;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(0.085, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      osc.connect(g).connect(paOut);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  });

  // 3) The murmur: a sawtooth "voice" at speaking pitch,
  //    squeezed through two sweeping formant bandpasses and a
  //    muffling lowpass, chopped into syllable-ish bursts.
  //    Unintelligible on purpose — the manager is just out of
  //    earshot, and somehow that is worse.
  const voiceStart = t0 + 1.08;
  const voiceDur = 2.42;
  const voice = ctx.createOscillator();
  voice.type = "sawtooth";
  voice.frequency.setValueAtTime(118, voiceStart);
  const formant1 = ctx.createBiquadFilter();
  formant1.type = "bandpass";
  formant1.Q.value = 3.2;
  const formant2 = ctx.createBiquadFilter();
  formant2.type = "bandpass";
  formant2.Q.value = 4.5;
  const muffle = ctx.createBiquadFilter();
  muffle.type = "lowpass";
  muffle.frequency.value = 900;
  const voiceGain = ctx.createGain();
  voiceGain.gain.setValueAtTime(0.0001, voiceStart);
  // Syllable envelope: little bursts with breath gaps.
  let t = voiceStart;
  const syllables = 9 + Math.floor(Math.random() * 4);
  for (let s = 0; s < syllables; s++) {
    const len = 0.12 + Math.random() * 0.14;
    const pitch = 104 + Math.random() * 34;
    voice.frequency.setValueAtTime(pitch, t);
    voice.frequency.exponentialRampToValueAtTime(pitch * (0.92 + Math.random() * 0.12), t + len);
    formant1.frequency.setValueAtTime(420 + Math.random() * 320, t);
    formant2.frequency.setValueAtTime(1050 + Math.random() * 650, t);
    voiceGain.gain.setValueAtTime(0.0001, t);
    voiceGain.gain.exponentialRampToValueAtTime(0.16, t + 0.03);
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    t += len + 0.05 + Math.random() * 0.09;
    if (t > voiceStart + voiceDur) break;
  }
  voice.connect(formant1).connect(muffle);
  voice.connect(formant2).connect(muffle);
  muffle.connect(voiceGain).connect(paOut);
  voice.start(voiceStart);
  voice.stop(voiceStart + voiceDur + 0.1);
  // Speaker hiss under the voice, plus tiny crackle pops —
  // the ceiling speaker is old, haunted, and doing its best.
  noiseBurst({ dur: voiceDur, vol: 0.012, delay: voiceStart - t0, freq: 3200, q: 0.4, type: "highpass" });
  for (let i = 0; i < 7; i++) {
    const at = voiceStart + 0.18 + Math.random() * Math.max(0.1, voiceDur - 0.3);
    paStatic(at, 0.018 + Math.random() * 0.025, 0.018 + Math.random() * 0.014);
  }

  // 4) Key-off: a shorter static tail, then the relay click.
  const tailAt = voiceStart + voiceDur + 0.04;
  paStatic(tailAt, 0.16, 0.07, { tail: true });
  const clickAt = tailAt + 0.18;
  noiseBurst({ dur: 0.03, vol: 0.14, delay: clickAt - t0, freq: 2400, q: 1 });
  tone({ freq: 210, end: 120, type: "sine", dur: 0.06, vol: 0.08, delay: clickAt - t0 });
  return totalMs;
}

export function freezerThunk() {
  tone({ freq: 140, end: 70, type: "sine", dur: 0.18, vol: 0.14 });
  noiseBurst({ dur: 0.1, vol: 0.06, freq: 300, q: 1 });
}

export function glitchZap() {
  tone({ freq: 2400, end: 300, type: "sawtooth", dur: 0.12, vol: 0.05 });
  noiseBurst({ dur: 0.08, vol: 0.06, delay: 0.03, freq: 3200, q: 0.5 });
}

// The Grudge Library's humming book — a soft two-note hum,
// like a spine remembering a song.
export function bookHum() {
  tone({ freq: 174.6, type: "sine", dur: 0.9, vol: 0.09, curve: "lin" });
  tone({ freq: 261.6, type: "sine", dur: 0.9, vol: 0.06, delay: 0.08, curve: "lin" });
  tone({ freq: 349.2, type: "triangle", dur: 0.7, vol: 0.04, delay: 0.3, curve: "lin" });
}

// ---------- Grudge Library music (Dec 22, 2026) ----------
// Mikachu: "the grudge needs music obviously." Soft, dusty,
// music-box/piano-ish lo-fi for a shifting library: slow
// warm chord pads, a sparse music-box melody wandering a
// pentatonic, dust-mote noise, an occasional page turning
// itself. Gentle volume; fades in/out.
// Radio interplay: if Velvet Rift Radio is ON AIR, the
// library music DUCKS to near-silence (112.9 wins — it's
// her station) and swells back when the radio goes off.
// Sound mute is the master gain, as everywhere.

const GRUDGE_CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [146.83, 220.0, 261.63, 349.23], // Dm9-ish
  [196.0, 246.94, 329.63, 392.0], // G6-ish
];
const GRUDGE_MELODY = [349.23, 392.0, 440.0, 523.25, 587.33, 698.46];
const GRUDGE_LEVEL = 0.3;
const GRUDGE_DUCKED = 0.045;

let grudgeNodes = null;
let grudgeOut = null;
let grudgeTimer = null;
let grudgeChordIdx = 0;
let grudgeNextChordAt = 0;
let grudgeNextNoteAt = 0;
let grudgeNextPageAt = 0;
let grudgeMelodyIdx = 2;
let grudgeRadioOff = null;

function grudgeTargetLevel() {
  return isRadioOnAir() ? GRUDGE_DUCKED : GRUDGE_LEVEL;
}

function grudgePad(freqs, t0, dur) {
  freqs.forEach((f, i) => {
    [0, i % 2 ? 4 : -4].forEach((cents) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      osc.detune.value = cents;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(i === 0 ? 0.09 : 0.05, t0 + dur * 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(grudgeOut);
      osc.start(t0);
      osc.stop(t0 + dur + 0.1);
    });
  });
}

function grudgeMusicBox(freq, t0) {
  // Piano-ish plink: fundamental + soft octave, long decay,
  // through the dusty lowpass on the bus.
  [[freq, 0.11], [freq * 2, 0.035]].forEach(([f, vol]) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.6);
    osc.connect(g).connect(grudgeOut);
    osc.start(t0);
    osc.stop(t0 + 2.7);
  });
}

function grudgePageTurn(t0) {
  // A page turning itself somewhere in the Stacks.
  const dur = 0.55;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 0.9;
  bp.frequency.setValueAtTime(900, t0);
  bp.frequency.exponentialRampToValueAtTime(2600, t0 + dur * 0.6);
  bp.frequency.exponentialRampToValueAtTime(1200, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.028, t0 + dur * 0.45);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(bp).connect(g).connect(grudgeOut);
  src.start(t0);
}

function grudgeScheduler() {
  if (!grudgeNodes || !ctx) return;
  const now = ctx.currentTime;
  const horizon = now + 0.8;
  while (grudgeNextChordAt < horizon) {
    const t = Math.max(grudgeNextChordAt, now + 0.03);
    const dur = 9.5;
    grudgePad(GRUDGE_CHORDS[grudgeChordIdx % GRUDGE_CHORDS.length], t, dur + 2.5);
    grudgeChordIdx += 1;
    grudgeNextChordAt = t + dur;
  }
  while (grudgeNextNoteAt < horizon) {
    const t = Math.max(grudgeNextNoteAt, now + 0.03);
    if (Math.random() > 0.3) {
      const step = [0, 1, 1, -1, -1, 2, -2][Math.floor(Math.random() * 7)];
      grudgeMelodyIdx = Math.max(
        0,
        Math.min(GRUDGE_MELODY.length - 1, grudgeMelodyIdx + step)
      );
      grudgeMusicBox(GRUDGE_MELODY[grudgeMelodyIdx], t);
      // Occasional soft harmony a third below, like the
      // shelves humming along.
      if (Math.random() < 0.25 && grudgeMelodyIdx >= 2) {
        grudgeMusicBox(GRUDGE_MELODY[grudgeMelodyIdx - 2], t + 0.04);
      }
    }
    grudgeNextNoteAt = t + 1.6 + Math.random() * 2.2;
  }
  if (now >= grudgeNextPageAt) {
    grudgePageTurn(now + 0.05);
    grudgeNextPageAt = now + 14 + Math.random() * 20;
  }
  grudgeTimer = setTimeout(grudgeScheduler, 220);
}

export const grudgeMusic = {
  start() {
    if (grudgeNodes || !ready()) return;
    const dustFilter = ctx.createBiquadFilter();
    dustFilter.type = "lowpass";
    dustFilter.frequency.value = 2400;
    grudgeOut = ctx.createGain();
    grudgeOut.gain.setValueAtTime(0.0001, ctx.currentTime);
    grudgeOut.gain.exponentialRampToValueAtTime(
      grudgeTargetLevel(),
      ctx.currentTime + 2.4
    );
    grudgeOut.connect(dustFilter).connect(master);
    // Dust-mote room tone: looped soft noise, barely there.
    const len = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02; // brown-ish
      data[i] = last * 3.2;
    }
    const dust = ctx.createBufferSource();
    dust.buffer = buffer;
    dust.loop = true;
    const dustGain = ctx.createGain();
    dustGain.gain.value = 0.05;
    dust.connect(dustGain).connect(grudgeOut);
    dust.start();
    const now = ctx.currentTime;
    grudgeNextChordAt = now + 0.1;
    grudgeNextNoteAt = now + 1.2;
    grudgeNextPageAt = now + 9 + Math.random() * 8;
    grudgeNodes = { dust, dustFilter };
    // Duck under Velvet Rift Radio whenever it flips ON AIR.
    grudgeRadioOff = onRadioChange(() => {
      if (!grudgeOut || !ctx) return;
      grudgeOut.gain.cancelScheduledValues(ctx.currentTime);
      grudgeOut.gain.setTargetAtTime(grudgeTargetLevel(), ctx.currentTime, 0.6);
    });
    grudgeScheduler();
  },
  stop() {
    if (!grudgeNodes) return;
    clearTimeout(grudgeTimer);
    grudgeTimer = null;
    grudgeRadioOff?.();
    grudgeRadioOff = null;
    const nodes = grudgeNodes;
    grudgeNodes = null;
    const out = grudgeOut;
    grudgeOut = null;
    try {
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3);
    } catch {
      /* already gone */
    }
    setTimeout(() => {
      try { nodes.dust.stop(); } catch { /* done */ }
      try { out.disconnect(); } catch { /* done */ }
      try { nodes.dustFilter.disconnect(); } catch { /* done */ }
    }, 1000);
  },
  get playing() {
    return Boolean(grudgeNodes);
  },
};

// ---------- character voice blips (Dec 22, 2026) ----------
// Animal Crossing-style talking sounds: a soft blip per
// revealed syllable-ish chunk while typewriter text runs.
// Per-character pitch/timbre registry — Ink now, framework
// for OG / Reese / Shoshana / café staff when their dialogue
// lands. Respects mute (master gain + explicit check);
// callers stop blipping when text completes or is skipped,
// and reduced-motion (no typewriter) means no blips.

export const CHARACTER_VOICES = {
  ink: { base: 920, type: "sine", vol: 0.045, wobble: 0.09 }, // soft, high
  og: { base: 540, type: "triangle", vol: 0.05, wobble: 0.07 },
  reese: { base: 660, type: "triangle", vol: 0.045, wobble: 0.08 },
  shoshana: { base: 780, type: "sine", vol: 0.045, wobble: 0.08 },
  "rift-cafe-staff": { base: 720, type: "sine", vol: 0.04, wobble: 0.08 },
  narration: { base: 420, type: "sine", vol: 0.028, wobble: 0.04 },
  default: { base: 700, type: "sine", vol: 0.04, wobble: 0.08 },
};

let lastBlipAt = 0;

// Blip for one revealed chunk. `ch` is the newest character:
// vowels sing a touch higher, punctuation/space stay silent
// (the little pauses are what make it sound like speech).
export function voiceBlip(characterId = "default", ch = "") {
  if (muted || !ready()) return;
  if (!/[a-z0-9]/i.test(ch)) return;
  const now = performance.now();
  if (now - lastBlipAt < 42) return; // throttle: syllables, not machine gun
  lastBlipAt = now;
  const voice = CHARACTER_VOICES[characterId] || CHARACTER_VOICES.default;
  const vowel = /[aeiou]/i.test(ch);
  const jitter = 1 + (Math.random() * 2 - 1) * voice.wobble;
  const freq = voice.base * jitter * (vowel ? 1.12 : 0.96);
  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = voice.type;
  osc.frequency.setValueAtTime(freq, t0);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.82, t0 + 0.055);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(voice.vol, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.06);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + 0.07);
}

// ---------- Glitch Serpent ----------

export function serpentEat(pudding = false) {
  // Sparkle arpeggio; pudding cups get a rounder, snackier one.
  const notes = pudding ? [784, 988, 1175, 1568] : [1318, 1568, 2093];
  notes.forEach((f, i) =>
    tone({ freq: f, type: "triangle", dur: 0.14, vol: 0.08, delay: i * 0.05 })
  );
  if (pudding) tone({ freq: 392, type: "sine", dur: 0.18, vol: 0.06, delay: 0.16 });
}

export function serpentMoon() {
  // Moon XVIII: a soft two-note chime, time stretching.
  tone({ freq: 880, type: "sine", dur: 0.5, vol: 0.08 });
  tone({ freq: 659, type: "sine", dur: 0.7, vol: 0.07, delay: 0.18 });
  tone({ freq: 1318, type: "triangle", dur: 0.4, vol: 0.04, delay: 0.3 });
}

export function serpentTier() {
  // Tier up: rising glitch arpeggio as the rifts open.
  [523, 784, 1046, 1568].forEach((f, i) =>
    tone({ freq: f, type: "square", dur: 0.12, vol: 0.05, delay: i * 0.06 })
  );
  noiseBurst({ dur: 0.15, vol: 0.04, delay: 0.2, freq: 2600, q: 0.6 });
}

export function serpentOver() {
  // Descending glitch — the serpent has seen things.
  tone({ freq: 1046, end: 196, type: "sawtooth", dur: 0.55, vol: 0.07 });
  tone({ freq: 784, end: 147, type: "square", dur: 0.5, vol: 0.045, delay: 0.08 });
  noiseBurst({ dur: 0.3, vol: 0.06, delay: 0.1, freq: 900, q: 0.4 });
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

// Velvet Rift Radio — lo-fi loop, Dawn FM at 3am.
// Am7 → Fmaj7 → Cmaj7 → G6 pads through a lowpass, a warm
// sub-bass line walking the roots, a soft kick/hat pattern
// with lo-fi swing, and a whisper of vinyl crackle.
// (Phase 8: Mikachu asked for bass in the lo-fi.)
export const RADIO_TRACKS = [
  "static & stardust",
  "dawn-fm daydreams",
  "mixtape static, side B",
  "moonlight over the rift",
  "glitch pop for night owls",
];

const RADIO_CHORDS = [
  { pad: [220, 261.6, 329.6, 392], root: 55 }, // Am7 — A1
  { pad: [174.6, 220, 261.6, 329.6], root: 43.65 }, // Fmaj7 — F1
  { pad: [261.6, 329.6, 392, 493.9], root: 65.4 }, // Cmaj7 — C2
  { pad: [196, 246.9, 293.7, 329.6], root: 49 }, // G6 — G1
];
// One chord = 2 bars at 72 BPM (8 beats ≈ 6.67s). The
// sequencer schedules 16th steps with a lookahead timer so
// the groove stays steady without hogging the main thread.
const RADIO_BPM = 72;
const STEP_S = 60 / RADIO_BPM / 4; // 16th note
const STEPS_PER_CHORD = 32; // 2 bars
const SWING = 0.14; // odd 16ths land this fraction late

export const radioLoop = makeLoop(() => {
  const out = ctx.createGain();
  out.gain.value = 0.17;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1500;
  out.connect(filter).connect(master);

  // Bass gets its own warm lane: sub sine + a little triangle
  // body through a lowpass, so it thumps without muddying pads.
  const bassOut = ctx.createGain();
  bassOut.gain.value = 0.9;
  const bassFilter = ctx.createBiquadFilter();
  bassFilter.type = "lowpass";
  bassFilter.frequency.value = 320;
  bassOut.connect(bassFilter).connect(master);

  const active = [];
  let step = 0;
  let nextStepTime = ctx.currentTime + 0.08;
  let timer = null;

  function padChord(chord, t0) {
    const dur = STEP_S * STEPS_PER_CHORD;
    chord.pad.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = f;
      osc.detune.value = (i - 1.5) * 3;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.13, t0 + 0.5);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.3);
      osc.connect(g).connect(out);
      osc.start(t0);
      osc.stop(t0 + dur + 0.4);
      active.push(osc);
    });
  }

  function bassNote(freq, t0, dur, vol = 0.5) {
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.value = freq;
    const body = ctx.createOscillator();
    body.type = "triangle";
    body.frequency.value = freq * 2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    const bg = ctx.createGain();
    bg.gain.value = 0.35;
    sub.connect(g);
    body.connect(bg).connect(g);
    g.connect(bassOut);
    sub.start(t0);
    body.start(t0);
    sub.stop(t0 + dur + 0.05);
    body.stop(t0 + dur + 0.05);
    active.push(sub, body);
  }

  function kick(t0, vol = 0.5) {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118, t0);
    osc.frequency.exponentialRampToValueAtTime(44, t0 + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
    osc.connect(g).connect(bassOut);
    osc.start(t0);
    osc.stop(t0 + 0.2);
    active.push(osc);
  }

  function hat(t0, vol = 0.06) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * 0.04));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 7000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.04);
    src.connect(hp).connect(g).connect(out);
    src.start(t0);
    active.push(src);
  }

  // Bass pattern per 2-bar chord (16th steps): root walks
  // 1 … 1 … 5 … 8va, with a little approach note at the end.
  const BASS_STEPS = [
    { s: 0, mul: 1, len: 6 },
    { s: 7, mul: 1, len: 3 },
    { s: 10, mul: 1.5, len: 4 },
    { s: 16, mul: 1, len: 6 },
    { s: 23, mul: 2, len: 3 },
    { s: 26, mul: 1.5, len: 3 },
    { s: 30, mul: 1.189, len: 2 }, // chromatic approach into next root
  ];

  function scheduleStep(s, t0) {
    const chord = RADIO_CHORDS[Math.floor(s / STEPS_PER_CHORD) % RADIO_CHORDS.length];
    const inChord = s % STEPS_PER_CHORD;
    const swing = inChord % 2 === 1 ? STEP_S * SWING : 0;
    const t = t0 + swing;
    if (inChord === 0) padChord(chord, t0);
    // kick on 1 and the "and" of 3, soft ghost on bar 2's 4
    if (inChord === 0 || inChord === 16) kick(t, 0.5);
    if (inChord === 10) kick(t, 0.34);
    if (inChord === 28) kick(t, 0.22);
    // hats: offbeat 8ths, swung, plus a whisper on 16ths
    if (inChord % 4 === 2) hat(t, 0.07);
    else if (inChord % 2 === 1) hat(t, 0.028);
    const bassHit = BASS_STEPS.find((b) => b.s === inChord);
    if (bassHit) {
      bassNote(chord.root * bassHit.mul, t, STEP_S * bassHit.len, bassHit.s === 0 || bassHit.s === 16 ? 0.55 : 0.42);
    }
  }

  function scheduler() {
    while (nextStepTime < ctx.currentTime + 0.35) {
      scheduleStep(step, nextStepTime);
      step += 1;
      nextStepTime += STEP_S;
    }
    timer = setTimeout(scheduler, 120);
  }
  scheduler();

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
  cg.gain.value = 0.045;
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
        bassOut.disconnect();
      },
    },
    crackle,
  ];
});

// ---------- Velvet Rift Radio ON AIR controller ----------
// Phase 8: the ON AIR sign is a site-wide switch. Flip it on
// in the studio (or the mini radio) and 112.9 keeps playing
// while the Glitch explores everywhere — desktop, world,
// scenes, The Check Out — until they flip it off. State lives
// here (module singleton, survives route changes) and is
// mirrored into the Phase 4 save by SaveContext.

const radioListeners = new Set();
let radioOnAir = false;
let radioTrack = 0;
let radioTrackTimer = null;
let radioStartTimer = null;

function emitRadio() {
  const state = { onAir: radioOnAir, track: radioTrack };
  radioListeners.forEach((fn) => fn(state));
}

export function getRadioState() {
  return { onAir: radioOnAir, track: radioTrack };
}

export function isRadioOnAir() {
  return radioOnAir;
}

export function onRadioChange(fn) {
  radioListeners.add(fn);
  return () => radioListeners.delete(fn);
}

function startRadioLoopNow() {
  if (!radioOnAir) return;
  if (!unlocked) return; // unlockAudio() retries once audio wakes
  radioLoop.start();
  if (!radioTrackTimer) {
    radioTrackTimer = setInterval(() => {
      radioTrack = (radioTrack + 1) % RADIO_TRACKS.length;
      emitRadio();
    }, 4000);
  }
}

export function setRadioOnAir(on, { staticFirst = true } = {}) {
  const next = Boolean(on);
  if (next === radioOnAir) {
    if (next) startRadioLoopNow();
    return;
  }
  radioOnAir = next;
  clearTimeout(radioStartTimer);
  if (next) {
    if (staticFirst) {
      staticBurst();
      radioStartTimer = setTimeout(startRadioLoopNow, 450);
    } else {
      startRadioLoopNow();
    }
  } else {
    radioLoop.stop();
    clearInterval(radioTrackTimer);
    radioTrackTimer = null;
  }
  emitRadio();
}

export function setRadioTrack(track) {
  const next = ((Math.floor(track) % RADIO_TRACKS.length) + RADIO_TRACKS.length) % RADIO_TRACKS.length;
  if (next === radioTrack) return;
  radioTrack = next;
  emitRadio();
}
