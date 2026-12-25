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
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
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
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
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
    blurb: "Mikachu's Cosmic Chaos Shop of Wonders — cosmic chaos, wonders included. mind the lightning; the storm cloud has opinions.",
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
    blurb: "the Codex holds what the Mikaverse knows — and politely refuses to say the rest out loud.",
  },
  {
    path: "/storyhub",
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
    label: "Storytelling HUB",
    title: "C:\\Mikaverse\\StoryHub.exe",
    glyph: "scroll",
    x: 33,
    y: 47,
    wx: 33,
    wy: 52,
    landmark: "stage",
    blurb: "the Storytelling Hub — everything here is part of your story. yes, even that part. especially that part.",
  },
  {
    path: "/lore",
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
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
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
    label: "Miko's Page",
    title: "C:\\Mikaverse\\Miko.exe",
    glyph: "paw",
    x: 16,
    y: 68,
    wx: 13,
    wy: 74,
    landmark: "cottage",
    blurb: "welcome to the Miko. small shiny things go missing here. no comment.",
  },
  {
    path: "/featureMe",
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
    label: "Feature Me",
    title: "C:\\Mikaverse\\FeatureMe.exe",
    glyph: "star",
    x: 84,
    y: 68,
    wx: 88,
    wy: 74,
    landmark: "telescope",
    blurb: "be featured in the Mikaverse. the spotlight is warm and slightly haunted.",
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
    blurb: "welcome to ADHD — resources for noisy minds, zero judgment. bring your whole brain; we have snacks for it.",
  },
  {
    path: "/about",
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
    label: "About Mikachu",
    title: "C:\\Mikaverse\\AboutMikachu.txt",
    glyph: "id",
    x: 62,
    y: 82,
    wx: 63,
    wy: 86,
    landmark: "house",
    blurb: "about MikaChu — the Glitch behind the Mikaverse. inventor, groomer, menace (affectionate).",
  },
  {
    path: "/contact",
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
    label: "Contact Us",
    title: "C:\\Mikaverse\\Contact.exe",
    glyph: "mail",
    x: 88,
    y: 86,
    wx: 90,
    wy: 92,
    landmark: "mailbox",
    blurb: "send a transmission. the mailbox hums back.",
  },
  {
    // Mikachu's school/library location (art sent Dec 17, 2026).
    // She is RE-choosing between two finalist looks (grudge1
    // plaza+purple portal / grudge222 cliff+blue portal — the
    // first pick was an accidental tap). Both looks are built;
    // the single config spot is GRUDGE_EXTERIOR in
    // src/data/scenes.js. When her pick's PNG is uploaded, set
    // `image` to "/art/grudge-library.png" and it drops in.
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
    blurb: "the Grudge Library — school, library, and portal doors in the Hexchange District. arrive outside, mind how you enter, and poke the shelves: they whisper back. Ink runs the place; mind the door that wasn't here yesterday.",
  },
  {
    path: "/hexchange",
    desktopHidden: true, // hidden from desktop Dec 24 declutter; route/data kept
    label: "Hexchange District",
    shortLabel: "Hexchange",
    title: "C:\\Mikaverse\\Hexchange.exe",
    glyph: "hex",
    landmark: "district",
    blurb:
      "Hexchange District — a shifting cobblestone shopping district with an emotional, supernatural atmosphere. Shops, unusual merchants, magical businesses, and strange discoveries. Mind your feelings; the cobblestones notice.",
    x: 46,
    y: 48,
    wx: 46,
    wy: 48,
  },
  {
    path: "/check-out",
    label: "The Check Out",
    shortLabel: "The Check Out",
    title: "C:\\Mikaverse\\TheCheckOut.exe",
    glyph: "store",
    landmark: "store",
    blurb:
      "The Check Out — a supernatural convenience store in the Hexchange District that simply appeared one day. The store is alive; its manager has never been seen. You can find anything inside The Check Out. Everything has a price.",
    x: 30,
    y: 40,
    wx: 30,
    wy: 40,
  },
  {
    // Memorium Grounds (Mikachu, Dec 22 2026): "a memorium or
    // a cemetary type shit on the grounds." Chica's garden,
    // with Luna, Romeo, and Pepe. Tender first, always.
    path: "/memorium",
    label: "Pepe's Garden",
    shortLabel: "Pepe's Garden",
    title: "C:\\Mikaverse\\MemoriumGrounds.exe",
    glyph: "candle",
    x: 70,
    y: 90,
    wx: 70,
    wy: 94,
    landmark: "garden",
    blurb:
      "Pepe's Garden — the Memorium Grounds. a moonlit garden for all the pets who have passed: Chica's mausoleum, Luna, Romeo, Pepe, and a stone for yours too. leave a flower, light a candle, sit a while. everybody here is still on the team.",
  },
];

export const RADIO = {
  label: "Velvet Rift Radio",
  sublabel: "112.9 FM",
  callsign: "VRFM", // station call sign from Mikachu's art: "VRFM 112.9 — The Velvet Rift"
  title: "C:\\Mikaverse\\VelvetRiftRadio.exe",
  glyph: "radio",
  path: "/radio", // Phase 5 studio scene (mini radio window remains for quick tuning)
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
  // Dec 24, 2026 (Mikachu): the 3D map is the ONLY map.
  path: "/world3d",
};

// Mikaverse.exe — the door from the desktop into the world.
// Dec 24, 2026: exe opens the 3D night world, the only map;
// flat /world redirects there (flat code dormant, not deleted).
export const EXE = {
  label: "Mikaverse.exe",
  sublabel: "enter the world",
  title: "C:\\Mikaverse\\Mikaverse.exe",
  glyph: "exe",
  path: "/world3d",
};

// The 3D night world (Mikachu, Dec 23–24, 2026): walkable
// tiny-planet Hexchange under a starry sky + Moon XVIII.
// Dec 24: this is the only map — every flat-map location
// lives here as a building or minor spot.
export const WORLD3D = {
  label: "Hexchange 3D",
  sublabel: "walk the night world ☾",
  title: "C:\\Mikaverse\\Hexchange3D.exe",
  glyph: "planet",
  path: "/world3d",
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
      body: "tiny pegasus unicorn, professional sidekick, currently on patrol. sidekick duties include morale, sparkle, and being extremely small about it.",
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
      body: "it poked back. rude. iconic. poke again and it files a complaint with the stars.",
    },
  ],
};

// ============================================================
// Phase 5 visual-location routes. These are real places with
// scenes, reached from the Hexchange street, the world map,
// and desktop icons. They aren't top-level LOCATIONS (no
// extra desktop icons), but the window chrome still needs a
// title/glyph/blurb for them — locationForPath checks here.
// ============================================================
export const SCENE_ROUTES = [
  {
    path: "/hexchange/witch-better-have-my-hex",
    label: "Witch Better Have My Hex",
    title: "C:\\Mikaverse\\Hexchange\\WitchBetterHaveMyHex.exe",
    glyph: "sparkle",
    blurb:
      "Witch Better Have My Hex — petty enchantments, emotional recovery, supernatural beauty. Petty LaBelle is floating. Snappy is judging your aura.",
  },
  {
    path: "/hexchange/rift-cafe",
    label: "Rift Café",
    title: "C:\\Mikaverse\\Hexchange\\RiftCafe.exe",
    glyph: "cup",
    blurb:
      "Rift Café — candlelight, warm cups, and the Rift humming under the floorboards. Sit a while, Glitch.",
  },
  {
    path: "/apps/the-check-out",
    label: "The Check Out — Night Shift",
    title: "C:\\Mikaverse\\Apps\\TheCheckOutGame.exe",
    glyph: "store",
    blurb:
      "The Check Out: a night shift visual novel. Clock in at 22:00, mind Don's three rules, check the sketchy mail, and earn the dawn. You can find anything inside The Check Out. Everything has a price.",
  },
  {
    path: "/radio",
    label: "Velvet Rift Radio 112.9 FM",
    title: "C:\\Mikaverse\\VelvetRiftRadio\\Studio.exe",
    glyph: "radio",
    blurb:
      "the Velvet Rift Radio Station, 112.9 FM — listen to radio from around the Mikaverse, or make a friend an old-school mixtape.",
  },
  {
    // Mikachu's "BOOK VIBE CHECK" (LIT VIBES), rebuilt from
    // her Sekai app (Dec 17, 2026). In-world home: the Vibe
    // Check desk in the Grudge Library's Reading Room.
    path: "/apps/book-vibe-check",
    label: "Book Vibe Check — LIT VIBES",
    title: "C:\\Mikaverse\\Apps\\BookVibeCheck.exe",
    glyph: "book",
    blurb:
      "LIT VIBES — find your next read. books by Black authors only, always. pick your vibes, answer five questions, and let the Grudge Library read you like a book.",
  },
  {
    // Mikachu's cosmic snake (Dec 17, 2026): "a cosmic snake
    // kinda game simple but w a mika twist lol." In-world
    // home: the serpent shrine in the Cosmic Chaos Shop.
    path: "/apps/glitch-serpent",
    label: "Glitch Serpent — Snack Run",
    title: "C:\\Mikaverse\\Apps\\GlitchSerpent.exe",
    glyph: "serpent",
    blurb:
      "GLITCH SERPENT: cosmic serpent snack run. eat stars and pudding cups, borrow time from Moon XVIII, and don't bite your own tail. Luna's badge is out there. she's judging the run.",
  },
  {
    // Snips & Spells magical grooming (Dec 21, 2026): Ri runs
    // the salon floor, Kat takes the Butter Van on house
    // calls. In-world home: the Hexchange storefront.
    path: "/apps/snips-and-spells",
    label: "Snips & Spells — Magical Grooming",
    title: "C:\\Mikaverse\\Apps\\SnipsAndSpells.exe",
    glyph: "paw",
    blurb:
      "Snips & Spells — magical grooming, done right. Ri runs the salon floor, Kat takes the Butter Van on house calls. Read the card. Respect the warnings. Zion has already read your aura.",
  },
];

// The Book Vibe Check desktop icon (its in-world home is
// the Vibe Check desk in the Grudge Library Reading Room).
export const BOOK_VIBE = {
  label: "Book Vibe Check",
  sublabel: "LIT VIBES",
  title: "C:\\Mikaverse\\Apps\\BookVibeCheck.exe",
  glyph: "book",
  path: "/apps/book-vibe-check",
};

// The Glitch Serpent desktop icon (its in-world home is
// the serpent shrine in the Cosmic Chaos Shop).
export const GLITCH_SERPENT = {
  label: "Glitch Serpent",
  sublabel: "Snack Run",
  title: "C:\\Mikaverse\\Apps\\GlitchSerpent.exe",
  glyph: "serpent",
  path: "/apps/glitch-serpent",
};

// The Snips & Spells desktop icon (its in-world home is the
// Snips & Spells salon storefront in the Hexchange District).
export const SNIPS_SPELLS = {
  label: "Snips & Spells",
  sublabel: "Magical Grooming",
  title: "C:\\Mikaverse\\Apps\\SnipsAndSpells.exe",
  glyph: "paw",
  path: "/apps/snips-and-spells",
};

// The Check Out game desktop icon (its in-world door is the
// "clock in" sign inside /check-out).
export const CHECKOUT_GAME = {
  label: "The Check Out",
  sublabel: "Night Shift",
  title: "C:\\Mikaverse\\Apps\\TheCheckOutGame.exe",
  glyph: "store",
  path: "/apps/the-check-out",
};

export function locationForPath(pathname) {
  return (
    LOCATIONS.find((loc) => loc.path === pathname) ||
    LOCATIONS.find((loc) => loc.path.toLowerCase() === pathname.toLowerCase()) ||
    SCENE_ROUTES.find((loc) => loc.path === pathname) ||
    SCENE_ROUTES.find((loc) => loc.path.toLowerCase() === pathname.toLowerCase()) ||
    LOCATIONS[0]
  );
}

// ============================================================
// Canon characters (from Mikachu's files, Dec 17, 2026).
// Only verified facts + her exact lines live here; deeper
// story slots stay sealed/in-world until her lore bible lands.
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
    placementNote: "usually found at the shop, minding the chaos",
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
        blurb: "Bearded dragon, lil' desert king — beloved, and missed. In the Mikaverse his sunny spot stays warm.",
      },
    ],
    storyNote: "the rest of Kat's file is behind the counter, guarded by Zion's aura readings and Romeo's sunny spot.",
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
    placementNote: "usually found in the detective's nook, judging the evidence",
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
        blurb: "Dachshund mix. Judgy. Loyal. Smarter than all of us. Definitely has her own detective badge. Definitely judging you — beloved, and missed; the badge stays on duty in the Mikaverse.",
      },
    ],
    storyNote: "the rest of Sho's file is classified, cigarette-smoke-scented, and none of your business (affectionate).",
  },
  {
    id: "miko",
    name: "Miko'd the Kleptoflame Fox",
    aka: "Miko the klepto fox wisp",
    glyph: "fox",
    home: "/miko",
    homeLabel: "Miko's Page",
    wx: 35,
    wy: 81,
    placementNote: "usually found near Miko's Page, near the shiny things",
    quote: "Miko the klepto fox wisp and Miko'd the Kleptoflame Fox are the same being.",
    lines: [
      "A klepto fox wisp. If something small and shiny goes missing around here… no comment.",
      "Miko's Page is his corner of the Mikaverse.",
    ],
    familiars: [],
    storyNote: "the rest of Miko's file went missing. small, shiny, no comment.",
  },
];

// ============================================================
// Luna — Detective Sho's dachshund mix, badge confirmed.
// Canon (Mikachu, Dec 17, 2026): she DEFINITELY has her own
// detective badge and is DEFINITELY judging you. From Sho's
// file: "Can sense lies. Barks in different tones for
// different truths." Verdicts below are placeholder flavor
// in Mikachu's voice — hers to expand.
// ============================================================

export const LUNA = {
  id: "luna",
  name: "Luna",
  wx: 64,
  wy: 31,
  verdicts: [
    "Luna sizes you up. One bark — you're telling the truth. Probably.",
    "Luna stares. The badge glints. Verdict: suspicious, but in a cute way.",
    "Two short barks. Luna knows what you did. She's deciding whether it matters.",
    "Luna sighs like a tiny disappointed detective. Case… pending.",
    "Luna's tail thumps once. That's basically a compliment. Take it.",
  ],
  note: "Luna's verdicts are final. appeals may be filed with treats.",
};

// ============================================================
// HEXCHANGE DISTRICT — Official Canon (Archive v2.1).
// A shifting cobblestone shopping district with an emotional,
// supernatural atmosphere, connected to Threadlight's grief
// and the district's origin. Sub-locations and storefronts
// below are archive-recorded; their deeper stories stay
// sealed/in-world until Mikachu writes them.
// ============================================================

export const HEXCHANGE = {
  name: "Hexchange District",
  status: "Official Canon",
  blurb:
    "A supernatural shopping district tucked between dimensions — haunted shopping arcade meets dark academia meets retail therapy and supernatural nonsense. The district is alive in its own way: buildings shift, shops appear and disappear, objects have personalities. It isn't inherently evil. It's simply… off. There is a manager, but nobody has actually seen them.",
  origin:
    "Threadlight, the Seamwalker — a genderfluid astral tailor who once created garments for gods, nightmares, and celestial beings — fell in love with Velrix, a mysterious dream-thief. Threadlight wove a cloak from the threads of every possible future they had imagined together. Velrix disappeared with the cloak. Threadlight's grief split dimensions — and that split became the Hexchange District. Threadlight still exists somewhere within the district, sometimes appearing through mirrors, clothing, and mysterious occurrences. Velrix's whereabouts remain unknown.",
  aesthetic:
    "deep purple, black, antique gold, emerald, candlelight, velvet, old architecture, neon magical signage, vintage oddities, pixel-art fantasy",
  storyNote: "Threadlight still drifts through mirrors and seams; Velrix and the cloak remain the district's favorite unsolved heartbreak.",
  spots: [
    {
      id: "rift-cafe",
      name: "Rift Café",
      glyph: "cup",
      wx: 34,
      wy: 22,
      status: "Established Record",
      path: "/hexchange/rift-cafe", // Phase 5 interior scene
      blurb: "A café on the Rift side of the district. Nox runs it — she alchemizes grief into warm drinks, the cups refill themselves, and somebody is always singing.",
    },
    {
      id: "curio-cradle",
      name: "Curio Cradle",
      glyph: "crystal",
      wx: 46,
      wy: 24,
      status: "Established Record",
      blurb: "Curios, cradled. Everything in the window is glowing like it chose you first.",
    },
    {
      id: "gallery-of-echoes",
      name: "Gallery of Echoes",
      glyph: "frame",
      wx: 48,
      wy: 36,
      status: "Established Record",
      blurb: "A gallery where the echoes hang around. Your footsteps come back a half-second late, like the room is thinking it over.",
    },
    {
      id: "the-stitch",
      name: "The Stitch That Shouldn't Be Unraveled",
      shortName: "The Stitch…",
      glyph: "thread",
      wx: 36,
      wy: 45,
      status: "Established Record",
      blurb: "Some stitches hold more than fabric. Pull one and the whole district feels it in its seams.",
    },
    {
      id: "linen-labyrinth",
      name: "The Linen Labyrinth",
      glyph: "maze",
      wx: 26,
      wy: 27,
      status: "Under Review",
      blurb:
        "Two names hang over one doorway — The Linen Labyrinth and the Labyrinth of Echoed Souls — and the archive argues about it nightly. Wander carefully; the linen remembers.",
    },
  ],
  storefronts: [
    {
      id: "witch-better-have-my-hex",
      name: "Witch Better Have My Hex",
      glyph: "sparkle",
      wx: 44,
      wy: 15,
      status: "Established Record",
      path: "/hexchange/witch-better-have-my-hex", // Phase 5 interior scene
      blurb:
        "A magical retail shop specializing in petty enchantments, emotional recovery, and supernatural beauty products.",
      staff: [
        {
          name: "Petty LaBelle",
          role: "Floating skull manager. Dramatic, hilarious, and perpetually correct.",
        },
        {
          name: "Hexa / Intern #17",
          role: "Accident-prone witch intern who constantly causes magical workplace incidents.",
        },
        {
          name: "Snappy",
          role: "Sentient cash register that reads customers' aura credit scores and gives unsolicited advice.",
        },
      ],
      products: [
        "Malice Mauve lipstick",
        "Return to Sender hoodie",
        "Crybaby Choker",
        "$4.44 Receipt Spell Kit",
        "Pentacle Press-On Nails",
      ],
    },
    {
      id: "velvet-hexchange",
      name: "The Velvet Hexchange",
      glyph: "moon",
      wx: 53,
      wy: 30,
      status: "Established Record",
      blurb: "Elegant, mysterious, romantic supernatural fashion. The velvet knows your measurements and your secrets.",
    },
    {
      id: "hex-and-dagger",
      name: "Hex & Dagger",
      glyph: "star",
      wx: 28,
      wy: 49,
      status: "Established Record",
      blurb: "A Hexchange storefront. The dagger in the sign looks decorative. Probably.",
    },
    {
      // PRIVACY RENAME PENDING (Dec 17, 2026): the Blade Witch
      // is based on a real friend of Mikachu's, so her real
      // name does NOT appear on the public site. "The Blade
      // Witch" is the placeholder title until Mikachu picks
      // the character's new name. Do not restore the real name.
      id: "snips-and-spells",
      name: "Snips & Spells",
      glyph: "sparkle",
      wx: 40,
      wy: 58,
      status: "Established Record",
      blurb:
        "A salon where the trims tell the truth. Sit down; your hair is about to confess.",
      staff: [
        {
          name: "The Blade Witch",
          role: "Head Stylist of Snips & Spells; her “Truth Trim” sees through lies.",
        },
      ],
    },
  ],
};

// ============================================================
// THE CHECK OUT — Official Location, Hexchange District.
// A haunted, liminal corner store. Mikachu's favorite place
// she's built. Its layout, rules, staff, and inventory are
// OPEN for her documentation — the spots below are an
// explorable shell with placeholder discoveries, clearly
// marked as hers to write. Her real lore drops into `body`.
// ============================================================

export const CHECKOUT = {
  name: "The Check Out",
  status: "Official Location · Hexchange District",
  // Foundational lore (Mikachu's Check Out handoff, Dec 17, 2026):
  // a supernatural convenience store that simply appeared one day.
  // The store is alive and runs itself; its unseen manager is known
  // only through overhead announcements. Not evil — strange,
  // unpredictable, and not aligned with reality.
  promise: "You can find anything inside The Check Out. Everything has a price.",
  intro:
    "Nobody knows where it came from. One day it simply appeared — no construction, no announcement, no explanation — operating as though it had always belonged. The store is alive. It runs itself. Somewhere overhead, a manager nobody has ever seen is watching the aisles. Stay a while, Glitch. It gets stranger the longer you stay.",
  note: "layout, rules, staff, and inventory are the store's business — the store keeps its own counsel.",
  // The unseen manager speaks only through the PA system.
  // Announcement texts are placeholder flavor in Mikachu's voice —
  // hers to expand. Per her lore they rotate strange / unsettling /
  // nonsensical / unexpectedly useful, and grow more bizarre the
  // longer a Glitch stays inside (see distortion stages).
  announcements: [
    { kind: "strange", text: "Attention, shoppers: Aisle 2 is longer than it was this morning. Management is aware. Management is unbothered." },
    { kind: "useful", text: "Reminder: the freezer case is colder on the inside. Mind your fingers, and your reflections." },
    { kind: "nonsensical", text: "Would the owner of a silver moon please report to the counter. Your moon is double-parked." },
    { kind: "unsettling", text: "The store would like to thank you for staying. The store would like to thank you for staying. The store would like—" },
    { kind: "useful", text: "If you cannot find what you came for, check the aisle you already checked. It changes its mind." },
    { kind: "strange", text: "Today's special: everything. Everything has a price. The price is also a special." },
    { kind: "nonsensical", text: "Please do not feed the security cameras. They are on a strict diet of almost-events." },
    { kind: "unsettling", text: "Checkout is not guaranteed. But then again, neither is leaving the way you came in." },
    { kind: "useful", text: "Lost Glitches may follow the sound of the door bell. It rings before you touch it. It knows." },
    { kind: "strange", text: "Management has never been seen. Management has excellent posture. That is all." },
  ],
  // Reality distortion (her lore): the longer someone remains
  // inside, the stranger things become — screens distort, displays
  // show impossible information, aisles change, exits relocate.
  // Stages are playful and never trap the Glitch: the Hexchange
  // exit always works; only the "out to the world" door gets ideas.
  distortion: {
    stages: [
      { at: 0, id: "calm", label: "the store is behaving. mostly." },
      {
        at: 45,
        id: "stirring",
        label: "the security screen is… doing something",
        announcement: "Please disregard the security monitor. It is showing last Tuesday. Or next one.",
      },
      {
        at: 90,
        id: "warping",
        label: "the aisles have opinions now",
        announcement: "Aisle signage has been updated for your convenience. Your convenience was not consulted.",
      },
      {
        at: 150,
        id: "unstable",
        label: "time and space are being casual about it",
        announcement: "Exits may now deposit shoppers elsewhere in the Mikaverse. Management calls this a feature.",
      },
    ],
    // At the "unstable" stage, the world exit routes somewhere
    // completely different from where the Glitch entered.
    exitRoutes: ["/grudge-library", "/shop", "/lore", "/miko", "/adhd", "/codex"],
    registerDisplays: ["TOTAL: $∞.44", "CHANGE DUE: YESTERDAY", "TOTAL: 1 MEMORY", "THANK YOU FOR SHOPPING(?)"],
    clockDisplays: ["25:61", "13:13", "∞:00", "NOW-ISH"],
  },
  spots: [
    {
      id: "door-bell",
      label: "the bell over the door",
      glyph: "signal",
      x: 50,
      y: 10,
      heading: "ding. ✦",
      body: "The bell rings a half-second before you touch the door. It knows your name. It learned it before you arrived.",
    },
    {
      id: "aisle-1",
      label: "Aisle 1",
      glyph: "sparkle",
      x: 18,
      y: 38,
      heading: "Aisle 1 ✦",
      body: "Shelves of… something. Labels in a language that reads you back.",
    },
    {
      id: "aisle-2",
      label: "Aisle 2",
      glyph: "moon",
      x: 38,
      y: 44,
      heading: "Aisle 2 ✦",
      body: "This aisle feels longer than the store. It is. The store is showing off.",
    },
    {
      id: "aisle-3",
      label: "Aisle 3",
      glyph: "star",
      x: 58,
      y: 38,
      heading: "Aisle 3 ✦",
      body: "You don't remember walking past Aisle 2. Aisle 2 remembers you, though.",
    },
    {
      id: "freezer",
      label: "the freezer case",
      glyph: "crystal",
      x: 82,
      y: 42,
      heading: "the freezer case ✦",
      body: "Something in here is frosted over from the inside, and the hum changes pitch when you lean closer. The store contains things that should not exist in an ordinary convenience store. Whatever's in there is dreaming in frost.",
    },
    {
      id: "counter",
      label: "the counter",
      glyph: "coin",
      x: 78,
      y: 72,
      heading: "the counter ✦",
      body: "The register hums. Nobody is standing here — the manager has never been seen; their presence is only ever the voice overhead. Reaching the checkout, the store reminds you, is not guaranteed. The register rings you up itself and keeps the change in memories.",
    },
    {
      id: "back-door",
      label: "the back door",
      glyph: "key",
      x: 12,
      y: 74,
      heading: "the back door ✦",
      body: "Employees only? The sign is… unclear. Customers have left this store somewhere completely different from where they entered. The back door is employees only; the store decides who's an employee.",
    },
    {
      id: "window",
      label: "the front window",
      glyph: "frame",
      x: 30,
      y: 78,
      heading: "the front window ✦",
      body: "Hexchange District, through the glass — cobblestones, lamplight, somebody's grief still hanging in the air. The glass fogs from the other side.",
    },
  ],
};

// ============================================================
// Canon records (Archive v2.1) — character continuity.
// Never merge characters; undecided stays undecided;
// Mika is the final authority.
// ============================================================

export const CANON_RECORDS = [
  {
    id: "mikachu-the-fifth",
    name: "Mikachu the Fifth",
    status: "Confirmed Character",
    note: "A separate character from Mikachu the Eternal. Their records stay separate. Her file is sealed with a wax moon.",
  },
  {
    id: "mikachu-the-eternal",
    name: "Mikachu the Eternal",
    status: "Confirmed Character",
    note: "A separate character from Mikachu the Fifth — not an alias, not a merge. Her file stays sealed; eternity is patient like that.",
  },
  {
    id: "saint-spite",
    name: "Saint Spite",
    status: "Undecided",
    note: "Relationship to Mikachu: the Codex refuses to file this one. The folder is warm. Nobody opens it twice.",
  },
  {
    id: "miko-record",
    name: "Miko'd the Kleptoflame Fox",
    status: "Confirmed Identity",
    note: "Miko the klepto fox wisp — the same being, one record. His corner of the Mikaverse is Miko's Page.",
    link: "/miko",
    linkLabel: "visit Miko's Page",
  },
];
