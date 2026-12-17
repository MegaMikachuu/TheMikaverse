// ============================================================
// THE Mikaverse location data — single source of truth.
// When Mikachu's real map art arrives, swap the map background
// image in MikaverseMap.jsx and adjust x/y percentages here.
// Nothing else needs to change.
//
// x / y: marker position on the map window, as percentages (0-100).
// wx / wy: landmark position in the explorable World scene
//          (src/pages/World.jsx), as percentages of the scene.
// landmark: which pixel-art landmark World.jsx draws for it.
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
    wx: 48,
    wy: 60,
    landmark: "portal",
    blurb: "welcome to the starscape. this is where every Glitch spawns in — a safe place to start.",
  },
  {
    // Canon name + branding from Mikachu's logo art (Dec 17, 2026):
    // "Mikachu's Cosmic Chaos Shop of Wonders" — storm cloud,
    // crescent moon + lightning bolt, pink pixel type.
    // `image` drops in once her PNG is uploaded (binary push is
    // text-only; see PortalsLogo/ChaosShopLogo SVG recreations).
    path: "/shop",
    label: "Mikachu's Cosmic Chaos Shop of Wonders",
    shortLabel: "Cosmic Chaos Shop",
    title: "C:\\Mikaverse\\CosmicChaosShop.exe",
    glyph: "storm",
    x: 79,
    y: 40,
    wx: 80,
    wy: 50,
    landmark: "shop",
    image: null, // ← "/art/chaos-shop-logo.png" once uploaded
    shopUrl: "https://mikachu29.gumroad.com",
    blurb: "Mikachu's Cosmic Chaos Shop of Wonders — cosmic chaos, wonders included. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/codex",
    label: "The Codex",
    title: "C:\\Mikaverse\\Codex.exe",
    glyph: "book",
    x: 20,
    y: 26,
    wx: 18,
    wy: 32,
    landmark: "tower",
    blurb: "the Codex holds what the Mikaverse knows. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/storyhub",
    label: "Storytelling HUB",
    title: "C:\\Mikaverse\\StoryHub.exe",
    glyph: "scroll",
    x: 33,
    y: 47,
    wx: 33,
    wy: 52,
    landmark: "stage",
    blurb: "the Storytelling Hub — everything here is part of your story. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/lore",
    label: "Lore & Characters",
    title: "C:\\Mikaverse\\Lore.exe",
    glyph: "moon",
    x: 55,
    y: 20,
    wx: 56,
    wy: 20,
    landmark: "arch",
    blurb: "welcome to the LORE. who you meet here depends on the choices you made getting here.",
  },
  {
    path: "/miko",
    label: "Miko's Page",
    title: "C:\\Mikaverse\\Miko.exe",
    glyph: "paw",
    x: 16,
    y: 68,
    wx: 13,
    wy: 74,
    landmark: "cottage",
    blurb: "welcome to the Miko. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/featureMe",
    label: "Feature Me",
    title: "C:\\Mikaverse\\FeatureMe.exe",
    glyph: "star",
    x: 84,
    y: 68,
    wx: 88,
    wy: 74,
    landmark: "telescope",
    blurb: "be featured in the Mikaverse. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/adhd",
    label: "ADHD Resource Hub",
    title: "C:\\Mikaverse\\ADHDHub.exe",
    glyph: "bulb",
    x: 30,
    y: 84,
    wx: 29,
    wy: 88,
    landmark: "lighthouse",
    blurb: "welcome to ADHD — resources for noisy minds, zero judgment. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/about",
    label: "About Mikachu",
    title: "C:\\Mikaverse\\AboutMikachu.txt",
    glyph: "id",
    x: 62,
    y: 82,
    wx: 63,
    wy: 86,
    landmark: "house",
    blurb: "about MikaChu — the Glitch behind the Mikaverse. story loading… Mikachu's still writing this one.",
  },
  {
    path: "/contact",
    label: "Contact Us",
    title: "C:\\Mikaverse\\Contact.exe",
    glyph: "mail",
    x: 88,
    y: 86,
    wx: 90,
    wy: 92,
    landmark: "mailbox",
    blurb: "send a transmission. story loading… Mikachu's still writing this one.",
  },
  {
    // Mikachu's school/library location (art sent Dec 17, 2026).
    // She is choosing between two finalist looks (grudge1 plaza /
    // grudge222 cliff city) — decision pending, do not pick for her.
    // When her pick is uploaded, set `image` to its public path
    // (e.g. "/art/grudge-library.png") and it drops into the page.
    path: "/grudge-library",
    label: "The Grudge Library",
    title: "C:\\Mikaverse\\GrudgeLibrary.exe",
    glyph: "castle",
    x: 40,
    y: 30,
    wx: 40,
    wy: 30,
    landmark: "library",
    image: null, // ← her art lands here once uploaded + picked
    blurb: "the Grudge Library — school, library, and portal doors. story loading… Mikachu's still writing this one.",
  },
];

export const RADIO = {
  label: "Velvet Rift Radio",
  sublabel: "112.9 FM",
  callsign: "VRFM", // station call sign from Mikachu's art: "VRFM 112.9 — The Velvet Rift"
  title: "C:\\Mikaverse\\VelvetRiftRadio.exe",
  glyph: "radio",
  x: 70,
  y: 14,
  wx: 72,
  wy: 24,
  landmark: "radiotower",
  blurb:
    "the Velvet Rift Radio Station, 112.9 FM — listen to radio from around the Mikaverse, or make a friend an old-school mixtape.",
  kitUrl: "https://mikachu29.gumroad.com/l/qihrbl",
};

export const MAP = {
  label: "Mikaverse Map",
  title: "C:\\Mikaverse\\Map.exe",
  glyph: "portal",
};

// Mikaverse.exe — the door from the desktop into the world.
export const EXE = {
  label: "Mikaverse.exe",
  sublabel: "enter the world",
  title: "C:\\Mikaverse\\Mikaverse.exe",
  glyph: "exe",
  path: "/world",
};

// Mikachu's "Mikaverse PORTALS" logo (candidate brand art,
// Dec 17, 2026). The PNG can't ride the text-only push, so the
// site renders an SVG recreation (PortalsLogo.jsx). When the
// real file is uploaded, set `image` and it swaps in.
export const LOGO = {
  image: null, // ← "/art/mikaverse-portals-logo.png" once uploaded
  alt: "Mikaverse Portals",
};

// ============================================================
// The explorable World (Phase 2). Scene is a big scrollable
// canvas; landmarks sit at wx/wy percentages above. Easter
// eggs are discoverable hotspots — encouragement transmissions
// and placeholders only, no invented lore. Mikachu's real map
// art + lore files swap in here later.
// ============================================================

export const WORLD = {
  sceneWidth: 2400,
  sceneHeight: 1500,
  // Rotating transmissions from the floating orb near Spawn Point.
  transmissions: [
    "transmission: you're doing better than you think, Glitch.",
    "transmission: drink some water. yes, you.",
    "transmission: the starscape believes in you.",
    "transmission: rest is productive too.",
    "transmission: your story isn't over. keep clicking.",
  ],
  easterEggs: [
    {
      id: "chica",
      kind: "chica",
      title: "C:\\Mikaverse\\Chica.exe",
      heading: "you found Chica! ✦",
      body: "tiny pegasus unicorn, professional sidekick, currently on patrol. her real story is loading… Mikachu's still writing this one.",
    },
    {
      id: "star1",
      kind: "star",
      wx: 8,
      wy: 12,
      title: "C:\\Mikaverse\\Transmission.txt",
      heading: "a star had something to say",
      body: "transmission: you're doing better than you think, Glitch. keep going.",
    },
    {
      id: "star2",
      kind: "star",
      wx: 42,
      wy: 8,
      title: "C:\\Mikaverse\\Transmission.txt",
      heading: "a star had something to say",
      body: "transmission: drink some water. yes, you. the Mikaverse runs on hydrated Glitches.",
    },
    {
      id: "star3",
      kind: "star",
      wx: 95,
      wy: 38,
      title: "C:\\Mikaverse\\Transmission.txt",
      heading: "a star had something to say",
      body: "transmission: rest is productive too. the starscape will wait.",
    },
    {
      id: "dial",
      kind: "dial",
      wx: 76.5,
      wy: 31,
      title: "C:\\Mikaverse\\VelvetRiftRadio.exe",
      heading: "you found the hidden dial",
      body: "112.9, always. the signal is imaginary but immaculate — tune in from the radio tower anytime.",
      opensRadio: true,
    },
    {
      id: "moon",
      kind: "moon",
      wx: 88,
      wy: 10,
      title: "C:\\Mikaverse\\Moon.txt",
      heading: "the Moon, XVIII",
      body: "trust the tide, Glitch. not everything has to make sense tonight.",
    },
    {
      id: "glitchpatch",
      kind: "glitchpatch",
      wx: 58,
      wy: 68,
      title: "C:\\Mikaverse\\glitch_patch.dat",
      heading: "you poked the glitch patch",
      body: "it poked back. story loading… Mikachu's still writing this one.",
    },
  ],
};

export function locationForPath(pathname) {
  return (
    LOCATIONS.find((loc) => loc.path === pathname) ||
    LOCATIONS.find((loc) => loc.path.toLowerCase() === pathname.toLowerCase()) ||
    LOCATIONS[0]
  );
}

// ============================================================
// Canon characters (from Mikachu's files, Dec 17, 2026).
// Only verified facts + her exact lines live here; deeper
// story slots stay "story loading" until her lore bible lands.
// Placements are pending Mikachu's confirm.
// ============================================================

export const CHARACTERS = [
  {
    id: "kat",
    name: "Katrinka",
    aka: "Kat · Goddess Kat · “The Money Witch”",
    glyph: "coin",
    home: "/shop",
    homeLabel: "Mikachu's Cosmic Chaos Shop of Wonders",
    wx: 85,
    wy: 43,
    placementNote: "shopkeeper placement pending Mikachu's confirm",
    quote: "Don't touch my scissors, my dog, or my schedule.",
    lines: [
      "Makes her own coin. Makes her own butter. Will respectfully drag you into success.",
      "Business baddie, nurturing realist, lovingly blunt motivator, homemade hustle priestess.",
      "Spiritual power: can turn a hustle into a ritual. Every butter, juice, or tail-trim is laced with a protective prayer.",
      "“Get up, you're too powerful to spiral today.”",
    ],
    familiars: [
      {
        name: "Zion",
        blurb: "German Shepherd, aura reader — barks only when someone's intentions ain't right.",
      },
      {
        name: "Romeo",
        blurb: "Bearded dragon, lil' desert king. Slow-burn truth detection: if Romeo blinks, you lied.",
      },
    ],
    storyNote: "deeper story loading… Mikachu's still writing this one.",
  },
  {
    id: "sho",
    name: "Detective Shoshannah",
    aka: "Sho · “Don't Talk To Me Unless It's Urgently Foul-Play Related”",
    glyph: "magnifier",
    home: "/lore",
    homeLabel: "The Midnight Thread (detective's nook)",
    wx: 61,
    wy: 28,
    placementNote: "detective's nook placement pending Mikachu's confirm",
    quote: "She didn't like you at first and now she'd hex a city for you.",
    lines: [
      "Sagittarius sun, RBF moon, ride-or-die rising.",
      "Tough exterior, loyal AF interior; soft for her dog, spooky décor, and true crime.",
      "Runs The Midnight Thread, an occult detective agency down an alley where the lamps flicker even when it's not windy.",
      "Reads vibes like they're case files. Pulls memory echoes from cigarette smoke.",
      "Rumors say she once solved a murder before the victim finished dying.",
    ],
    familiars: [
      {
        name: "Luna",
        blurb: "Dachshund mix. Judgy. Loyal. Smarter than all of us. Probably has her own detective badge.",
      },
    ],
    storyNote: "deeper story loading… Mikachu's still writing this one.",
  },
];
