// ============================================================
// THE Mikaverse location data — single source of truth.
// When Mikachu's real map art arrives, swap the map background
// image in MikaverseMap.jsx and adjust x/y percentages here.
// Nothing else needs to change.
//
// x / y: marker position on the map, as percentages (0-100).
// blurb: the story panel shown at the top of each location
//        window. Existing page copy is quoted where it exists;
//        otherwise it's a placeholder — Mikachu's lore files
//        will fill these in. No invented lore.
// ============================================================

export const LOCATIONS = [
  {
    path: "/",
    label: "Spawn Point",
    title: "C:\\Mikaverse\\SpawnPoint.exe",
    glyph: "portal",
    x: 50,
    y: 62,
    blurb: "welcome to the starscape. this is where every glitch spawns in — a safe place to start.",
  },
  {
    path: "/shop",
    label: "Cosmic Shop",
    title: "C:\\Mikaverse\\CosmicShop.exe",
    glyph: "cart",
    x: 79,
    y: 40,
    blurb: "welcome to the Cosmic Shop. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/codex",
    label: "The Codex",
    title: "C:\\Mikaverse\\Codex.exe",
    glyph: "book",
    x: 20,
    y: 26,
    blurb: "the Codex holds what the Mikaverse knows. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/storyhub",
    label: "Storytelling HUB",
    title: "C:\\Mikaverse\\StoryHub.exe",
    glyph: "scroll",
    x: 33,
    y: 47,
    blurb: "the Storytelling Hub — everything here is part of your story. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/lore",
    label: "Lore & Characters",
    title: "C:\\Mikaverse\\Lore.exe",
    glyph: "moon",
    x: 55,
    y: 20,
    blurb: "welcome to the LORE. who you meet here depends on the choices you made getting here.",
  },
  {
    path: "/miko",
    label: "Miko's Page",
    title: "C:\\Mikaverse\\Miko.exe",
    glyph: "paw",
    x: 16,
    y: 68,
    blurb: "welcome to the Miko. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/featureMe",
    label: "Feature Me",
    title: "C:\\Mikaverse\\FeatureMe.exe",
    glyph: "star",
    x: 84,
    y: 68,
    blurb: "be featured in the Mikaverse. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/adhd",
    label: "ADHD Resource Hub",
    title: "C:\\Mikaverse\\ADHDHub.exe",
    glyph: "bulb",
    x: 30,
    y: 84,
    blurb: "welcome to ADHD — resources for noisy minds, zero judgment. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/about",
    label: "About Mikachu",
    title: "C:\\Mikaverse\\AboutMikachu.txt",
    glyph: "id",
    x: 62,
    y: 82,
    blurb: "about MikaChu — the glitch behind the Mikaverse. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/contact",
    label: "Contact Us",
    title: "C:\\Mikaverse\\Contact.exe",
    glyph: "mail",
    x: 88,
    y: 86,
    blurb: "send a transmission. story loading… Mikachu's still writing this one.",
  },
];

export const RADIO = {
  label: "Velvet Rift Radio",
  sublabel: "112.9 FM",
  title: "C:\\Mikaverse\\VelvetRiftRadio.exe",
  glyph: "radio",
  x: 70,
  y: 14,
  blurb:
    "the Velvet Rift Radio Station, 112.9 FM — listen to radio from around the Mikaverse, or make a friend an old-school mixtape.",
  kitUrl: "https://mikachu29.gumroad.com/l/qihrbl",
};

export const MAP = {
  label: "Mikaverse Map",
  title: "C:\\Mikaverse\\Map.exe",
  glyph: "portal",
};

export function locationForPath(pathname) {
  return (
    LOCATIONS.find((loc) => loc.path === pathname) ||
    LOCATIONS.find((loc) => loc.path.toLowerCase() === pathname.toLowerCase()) ||
    LOCATIONS[0]
  );
}
