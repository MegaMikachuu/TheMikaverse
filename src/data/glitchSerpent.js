// ============================================================
// GLITCH SERPENT — "Cosmic Serpent: Snack Run"
// Mikachu asked for "a cosmic snake kinda game simple but
// w a mika twist" (Dec 17, 2026). You are a little cosmic
// Glitch-serpent snacking your way across the starfield:
// stars, pudding cups, moons, and — if you're lucky —
// Luna's gold badge. The edges of the board are portals
// (this IS the Mikaverse); the dangers are your own tail
// and the void rifts that open as you tier up.
//
// Everything tunable lives here — speeds, scores, tiers,
// and the lines the game speaks in. Hers to tweak.
// ============================================================

export const SERPENT_SAVE_KEY = "mikaverse-glitch-serpent-v1";

// Discovery ids recorded in the profile save.
export const SERPENT_DISCOVERIES = {
  firstRun: "app:glitch-serpent:first-run",
  bloodlight: "app:glitch-serpent:bloodlight",
  oblivion: "app:glitch-serpent:oblivion",
};

export const BOARD = {
  cols: 20,
  rows: 20,
  cell: 20, // canvas px per cell (400×400 board)
};

// Tick speed: starts gentle, tightens a little with every
// snack, floors out so it never becomes unfair.
export const SPEED = {
  startMs: 170,
  stepMs: 4, // ms shaved per snack eaten
  minMs: 72,
  moonSlowFactor: 1.9, // Moon XVIII stretches the tick
  moonSlowMs: 4200, // …for this long
};

// Tiers borrow The Check Out's ladder — the serpent levels
// the same way a night shift does.
export const TIERS = [
  { id: "whisper", label: "Whisper", at: 0, rifts: 0, color: "#c9a7ff" },
  { id: "bloodlight", label: "Bloodlight", at: 10, rifts: 3, color: "#ff4fd8" },
  { id: "oblivion", label: "Oblivion", at: 25, rifts: 6, color: "#ffd94d" },
];

export function tierForScore(score) {
  let current = TIERS[0];
  for (const tier of TIERS) {
    if (score >= tier.at) current = tier;
  }
  return current;
}

// The snack table. `every` = spawn cadence in snacks eaten;
// null = the always-on staple.
export const SNACKS = {
  star: {
    id: "star",
    label: "star",
    points: 1,
    grow: 1,
    every: null,
  },
  pudding: {
    id: "pudding",
    label: "pudding cup",
    points: 2,
    grow: 2,
    every: 4, // every 4th snack slot is a pudding cup
  },
  moon: {
    id: "moon",
    label: "Moon XVIII",
    points: 3,
    grow: 1,
    every: 6, // appears after every 6 snacks…
    lastsMs: 9000, // …and drifts off if ignored
  },
  badge: {
    id: "badge",
    label: "Luna's badge",
    points: 5,
    grow: 0,
    every: 9, // rare. Luna does not hand these out lightly.
    lastsMs: 8000,
  },
};

// The game's voice — Mikachu's register, hers to tweak.
export const LINES = {
  title: "GLITCH SERPENT",
  subtitle: "cosmic serpent: snack run",
  intro:
    "you are a tiny cosmic Glitch with a long tail and a longer appetite. eat the stars. mind the rifts. Luna is watching.",
  start: "▶ start the snack run",
  resume: "▶ keep snacking",
  restart: "run it back",
  paused: "paused — the stars wait, Glitch",
  eatStar: ["+1 ✦ sparkle acquired", "+1 ✦ tasty little star", "+1 ✦ the serpent glows"],
  eatPudding: ["+2 🍮 pudding cup secured", "+2 🍮 elite snack choice", "+2 🍮 the serpent is FED"],
  eatMoon: "☾ Moon XVIII — time slows down for you, Glitch",
  eatBadge: "🐾 Luna approves. +5 — she does not say that often",
  tierUp: (tier) => `✦ ${tier.label} tier — the rifts are opening…`,
  gameOver: "the serpent has seen things. run it back?",
  gameOverRift: "the void rift said no. run it back?",
  newBest: "✦ NEW BEST, GLITCH ✦",
  controls:
    "arrows / WASD to slither · space to pause · swipe or the d-pad on touch · the edges are portals, the tail is not",
};

export function pickLine(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
}
