// ============================================================
// RIFT CAFÉ — ordering + collection (Dec 22, 2026).
// Mikachu: "order these drinks… cute little sound of coffee
// shit… cute image of the drink… try all the drinks and
// the pastries and they can change every week or whatever."
//
// Core menu always on; 3 specials rotate weekly (date-seeded,
// same for every Glitch that week). Everything you try lands
// in your collection — tried N/M, foam-grimoire style.
// Theme: Nox alchemizes grief, brews memories, drinks drama.
// House style: absurd + witty. Prices are feelings, mostly.
// ============================================================

import { CAFE_MENU, loadCafeSave, writeCafeSave } from "./riftCafe.js";

// Art direction per core drink (vessel + liquid + accent).
// Glyph comes from the drink's existing `art` field.
const CORE_ART = {
  "velvet-rift-roast": { vessel: "mug", liquid: "#3a1f3f", foam: "#cdbcf0", accent: "#7b2ff7" },
  "almost-closing-time-latte": { vessel: "glass", liquid: "#b07a45", foam: "#f7ead2", accent: "#ffd94d" },
  "booth-no-2-mocha": { vessel: "mug", liquid: "#4a2c17", foam: "#e8d3ae", accent: "#ff8fb5" },
  "decaf-of-destiny": { vessel: "teacup", liquid: "#2b1a4a", foam: "#9be7ff", accent: "#2ee6a8" },
  "third-refill-espresso": { vessel: "espresso", liquid: "#2a1608", foam: "#c98a4b", accent: "#ffd94d" },
  "cobblestone-cappuccino": { vessel: "mug", liquid: "#6b3f22", foam: "#f3e5cf", accent: "#2ee6a8" },
  "footnote-frappe": { vessel: "frappe", liquid: "#8a5aa8", foam: "#fff6e3", accent: "#ff8fb5" },
  "grief-alchemized": { vessel: "mug", liquid: "#241433", foam: "#ffd94d", accent: "#ffd94d" },
  "steamed-memory-latte": { vessel: "glass", liquid: "#c98a6b", foam: "#fff0f6", accent: "#ff8fb5" },
  "secondhand-drama-soda": { vessel: "soda", liquid: "#ff5d8f", foam: "#ffe3ee", accent: "#2ee6a8" },
  "grudge-library-tea": { vessel: "teapot", liquid: "#7a4a21", foam: "#e8d3ae", accent: "#7b2ff7" },
};

const GLYPHS = {
  moon: "☾", star: "★", heart: "♥", eye: "◉", bolt: "⚡",
  portal: "◎", book: "✎", key: "⚷",
};

// Nox's taste notes, sung or said over the counter.
const CORE_TASTE = {
  "velvet-rift-roast": "♪ first sip tastes like static clearing. second sip, the song starts. that's 112.9, darling.",
  "almost-closing-time-latte": "warm, unbothered, legally distinct from bedtime. nobody's rushing you out. ever.",
  "booth-no-2-mocha": "my seat, your mocha. don't tell the regulars I let you. …there are no regulars. there's you.",
  "decaf-of-destiny": "prophecy without the palpitations. your fate, small. sip responsibly.",
  "third-refill-espresso": "you didn't order it. it arrived anyway. that's not service, that's destiny with crema.",
  "cobblestone-cappuccino": "see the foam street? it rearranged into a kinder one. drink the kinder street.",
  "footnote-frappe": "page two, blended. yes, the footnote is about me. no, I won't stop singing it.",
  "grief-alchemized": "there. heavy in, warm out. grief, steeped right, tastes like love that stayed. leave lighter.",
  "steamed-memory-latte": "somebody's kitchen, first laugh, last summer — steamed. careful, it's tender.",
  "secondhand-drama-soda": "fizzy, cathartic, slightly petty. I drank the worst of it. you're welcome.",
  "grudge-library-tea": "Ink said return the grudge on time. the tea remembers. the tea always remembers.",
};

export const CORE_DRINKS = CAFE_MENU.map((d) => ({
  ...d,
  kind: "drink",
  special: false,
  taste: CORE_TASTE[d.id] || "♪ Nox hums. it must be good.",
  artSpec: { ...CORE_ART[d.id], glyph: GLYPHS[d.art] || "✦" },
}));

export const CORE_PASTRIES = [
  {
    id: "moon-croissant",
    name: "Moon XVIII Croissant",
    kind: "pastry",
    special: false,
    price: "✦✦",
    blurb: "27 layers, one for every timeline where you chose pastry. crescent-shaped, obviously.",
    taste: "flaky in the good way. the moon approves. XVIII, darling, we don't do small moons here.",
    artSpec: { vessel: "croissant", liquid: "#d99a4e", foam: "#f3d9ae", accent: "#7b2ff7", glyph: "☾" },
  },
  {
    id: "grief-bun",
    name: "Grief Bun (alchemized)",
    kind: "pastry",
    special: false,
    price: "whatever you're carrying",
    blurb: "a cinnamon bun that absorbs the heavy stuff and gives back warm. Nox's other house specialty.",
    taste: "soft center, warm spice. whatever you carried in, it's lighter now. eat the evidence.",
    artSpec: { vessel: "bun", liquid: "#a8642e", foam: "#fff6e3", accent: "#ffd94d", glyph: "♥" },
  },
  {
    id: "memory-madeleine",
    name: "Memory Madeleine",
    kind: "pastry",
    special: false,
    price: "✦",
    blurb: "one bite and you're eight years old somewhere safe. side effects include smiling at nothing.",
    taste: "careful — that one's somebody's grandmother's kitchen. she says hi. she says eat more.",
    artSpec: { vessel: "cookie", liquid: "#e0aa5e", foam: "#f7ead2", accent: "#ff8fb5", glyph: "✦" },
  },
  {
    id: "drama-donut",
    name: "Secondhand Drama Donut",
    kind: "pastry",
    special: false,
    price: "one (1) screenshot, names scratched out",
    blurb: "glazed with gossip Nox already drank for you. all the flavor, none of the fallout.",
    taste: "petty-sweet. the group chat can't hurt you here. I checked. I drank it.",
    artSpec: { vessel: "donut", liquid: "#ff8fb5", foam: "#ffe3ee", accent: "#2ee6a8", glyph: "⚡" },
  },
  {
    id: "footnote-tart",
    name: "Footnote Tart (page two)",
    kind: "pastry",
    special: false,
    price: "ask Nox",
    blurb: "the footnote, but make it pastry. tiny print, huge flavor. she will sing the ingredients.",
    taste: "♪ page two, page two — the tart knows things about me. eat it before it talks.",
    artSpec: { vessel: "tart", liquid: "#7b2ff7", foam: "#f3e5cf", accent: "#ffd94d", glyph: "✎" },
  },
];

// Rotating specials pool — 3 a week, date-seeded. Come back
// next week, try the rest. Collection counts them all.
export const SPECIALS_POOL = [
  {
    id: "royal-tea-service",
    name: "Royal Tea Service (for one)",
    kind: "drink", special: true,
    price: "a curtsy (optional, appreciated)",
    blurb: "Nox was royalty, remember. tiny helpers carry the pot. the pot is normal-sized. the helpers are not.",
    taste: "my realm's blend. I gave up a throne for this café and I'd do it again before the kettle boils.",
    artSpec: { vessel: "teapot", liquid: "#5a2a6e", foam: "#e8d3ae", accent: "#ffd94d", glyph: "♛" },
  },
  {
    id: "open-mic-mocha",
    name: "Open Mic Mocha",
    kind: "drink", special: true,
    price: "✦✦ + one (1) brave little song",
    blurb: "foam arranged like a microphone. drinking it counts as a soundcheck.",
    taste: "♪ mic check, one two — that's you now. sign-up sheet's by the stage, darling.",
    artSpec: { vessel: "mug", liquid: "#3d2314", foam: "#f7ead2", accent: "#ff5d8f", glyph: "♪" },
  },
  {
    id: "tiny-helper-espresso",
    name: "Tiny Helper Espresso",
    kind: "drink", special: true,
    price: "✦ (they insist)",
    blurb: "pulled by the world's smallest baristas. they take it VERY seriously. applaud quietly.",
    taste: "the helpers made that. look at them. look at their tiny aprons. I could cry into the crema.",
    artSpec: { vessel: "espresso", liquid: "#241108", foam: "#d99a4e", accent: "#2ee6a8", glyph: "✦" },
  },
  {
    id: "midnight-bass-cold-brew",
    name: "Midnight Bass Cold Brew",
    kind: "drink", special: true,
    price: "✦✦✦",
    blurb: "steeped overnight to a bassline only Nox can hear. low, smooth, slightly haunted.",
    taste: "♪ that's my register. drink it slow, it harmonizes.",
    artSpec: { vessel: "glass", liquid: "#1c1030", foam: "#9be7ff", accent: "#7b2ff7", glyph: "♪" },
  },
  {
    id: "almost-home-hot-chocolate",
    name: "Almost-Home Hot Chocolate",
    kind: "drink", special: true,
    price: "✦✦",
    blurb: "for everyone who heard about the Mikaverse and called it home. marshmallow moon included.",
    taste: "you're not almost home, darling. you ARE home. the chocolate's just catching up.",
    artSpec: { vessel: "mug", liquid: "#4a2410", foam: "#fff6e3", accent: "#ff8fb5", glyph: "⌂" },
  },
  {
    id: "compliment-soda",
    name: "Compliment Soda",
    kind: "drink", special: true,
    price: "tip her in compliments (this counts)",
    blurb: "fizzy affirmations. the bubbles say nice things about your outfit. they're correct.",
    taste: "hear that? the bubbles think you're gorgeous. I taught them that. they're right.",
    artSpec: { vessel: "soda", liquid: "#2ee6a8", foam: "#eafff5", accent: "#ffd94d", glyph: "★" },
  },
  {
    id: "throne-room-scone",
    name: "Throne Room Scone",
    kind: "pastry", special: true,
    price: "✦✦",
    blurb: "served on the good plate. the helpers bow. Nox pretends not to love it. she loves it.",
    taste: "royalty, but make it cozy. jam's a memory. clotted cream's a rumor. both excellent.",
    artSpec: { vessel: "bun", liquid: "#c98a4b", foam: "#fff0f6", accent: "#7b2ff7", glyph: "♛" },
  },
  {
    id: "encore-eclair",
    name: "Encore Éclair",
    kind: "pastry", special: true,
    price: "✦✦ + applause",
    blurb: "only appears after open mic. the helpers demand an encore. the éclair IS the encore.",
    taste: "♪ encore, encore — fine, one more. you earned it. so did the éclair.",
    artSpec: { vessel: "eclair", liquid: "#3a1f3f", foam: "#ff8fb5", accent: "#ffd94d", glyph: "♪" },
  },
  {
    id: "starlight-shortbread",
    name: "Starlight Shortbread",
    kind: "pastry", special: true,
    price: "✦",
    blurb: "baked under the Rift. sparkles are edible here. everything's edible here, that's the point.",
    taste: "butter, starlight, acceptance. the three food groups of the Mikaverse.",
    artSpec: { vessel: "cookie", liquid: "#e8c98a", foam: "#fff6e3", accent: "#9be7ff", glyph: "★" },
  },
];

export const ALL_ITEMS = [...CORE_DRINKS, ...CORE_PASTRIES, ...SPECIALS_POOL];
export const itemById = (id) => ALL_ITEMS.find((i) => i.id === id) || null;

// ISO week key, e.g. "2026-W52" — specials rotate on Mondays.
export function weekKey(d = new Date()) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

// This week's 3 specials: 2 drinks + 1 pastry, seeded by the
// week so every Glitch sees the same board.
export function weeklySpecials(d = new Date()) {
  const wk = weekKey(d);
  const drinks = SPECIALS_POOL.filter((i) => i.kind === "drink");
  const pastries = SPECIALS_POOL.filter((i) => i.kind === "pastry");
  const pick = (pool, n, salt) => {
    const start = hashSeed(`${wk}|${salt}`) % pool.length;
    return Array.from({ length: n }, (_, i) => pool[(start + i) % pool.length]);
  };
  return [...pick(drinks, 2, "drinks"), ...pick(pastries, 1, "pastry")];
}

// ---------- collection persistence (additive in cafe save) ----------

export function loadTried() {
  const save = loadCafeSave();
  return save.tried && typeof save.tried === "object" ? save.tried : {};
}

// Records a try; returns { tried, isNew, count }.
export function recordTry(itemId) {
  const save = loadCafeSave();
  const tried = { ...(save.tried || {}) };
  const isNew = !tried[itemId];
  tried[itemId] = (tried[itemId] || 0) + 1;
  writeCafeSave({ ...save, tried, orders: (save.orders || 0) + 1 });
  return { tried, isNew, count: Object.keys(tried).length };
}
