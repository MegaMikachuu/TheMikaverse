// ============================================================
// THE CODEX — citizen census of the Mikaverse.
// Mikachu's rulings (Dec 21, 2026): "Different Mika
// variants will pop up in different places… like the
// citadel in Rick and Morty." · "the codex can have all
// the mika variants." · "we can just use what we have and
// add some we'll get crazy and they can be ????? until
// they are met and also as I come up. lets start with 29
// since thats my lucky number."
//
// Launch roster: 29 Mika variants (Citizen No. 001–029),
// numbered; the count is data-driven and grows as Mikachu
// names more. Unmet variants display as ????? with a
// cryptic hint; meeting one unseals her file.
//
// CANON GUARDRAILS:
// - Variants are distinct citizens, never merged.
// - OG Mikachu / Mikachu the Fifth / Mikachu the Eternal
//   are confirmed canon. Fifth & Eternal lines below are
//   PLACEHOLDER cryptic flavor (draftLines: true) until
//   Mikachu writes their scenes — their relation to OG
//   stays Mikachu's to rule.
// - Every other variant is a DRAFT (draftName: true):
//   Muse's placeholder cast, renameable by Mikachu at
//   will. Drafts are VISITING/cameo variants — they never
//   displace Mikachu's place characters (Ink runs the
//   Grudge; Reese runs the Debug Bar; Kat's shop, the Hex
//   shop staff, etc. stay hers).
// - Reese: PRIVACY — display name PENDING MIKACHU'S
//   RENAME RULING (namePendingRename). No replacement
//   invented.
// - Ink's entry uses Mikachu's Dec 21, 2026 canon;
//   dialogue is light flavor in her voice.
// - No real-person names. Luna/Romeo untouched (memorial).
//
// Adding a variant = one entry in CODEX_VARIANTS (+ a
// VARIANT_SLOTS assignment if she belongs to a place).
// ============================================================

const V = (v) => ({ section: "variant", kind: "variant", draftName: true, ...v });

export const CODEX_VARIANTS = [
  // ---------- confirmed canon ----------
  {
    id: "og-mikachu",
    citizenNo: 1,
    name: "OG Mikachu",
    section: "variant",
    kind: "variant",
    draftName: false,
    home: { placeId: "check-out-game", label: "The Check Out — Night Shift", path: "/apps/the-check-out", sceneId: null },
    dimension: "the timeline where she founded the store — and the one where she's coding it. both. at once.",
    look: { sigil: "✦", hair: "#241433", skin: "#8a5a3b", outfit: "#f3e5cf", accent: "#9b4dff", accessory: "none", outfitNote: "cream sweater, ripped jeans — the original shift fit" },
    personality: "your shift partner. founded this place across time, patches aisles mid-conversation, will warn you before a bad pick (sometimes).",
    hint: "last seen clocking in where the sign flickers…",
    lines: [
      "oh good, you're clocked in. i'm OG Mikachu — i built this place. technically i'm building it right now. don't think about it too hard.",
      "see that aisle? it wasn't there yesterday. i patched it in. you're welcome and also i'm sorry.",
      "rule one: trust Don. rule two: trust me more. rule three: if the cameras show you twice, wave at yourself politely.",
      "i founded this store in like four timelines and i STILL can't find the mop. time travel is a scam, Glitch.",
    ],
    replies: [
      { id: "founded", label: "wait, you FOUNDED it?", reaction: "founded, coded, currently haunting the break room. multitasking is my love language." },
      { id: "teach", label: "teach me your ways", reaction: "step one: drink water. step two: everything has a price, so read the price tags twice." },
    ],
    citizenFile: "Founder of The Check Out across multiple timelines; simultaneously coding the store from the real world. Serves as shift partner to Glitches on the night shift. How she relates to Mikachu the Fifth and Mikachu the Eternal is a sealed page — the file stays open, the page stays shut.",
    behavior: { trigger: "in-game", note: "shift partner inside The Check Out game — met on shift" },
  },
  {
    id: "mikachu-the-fifth",
    citizenNo: 5,
    name: "Mikachu the Fifth",
    section: "variant",
    kind: "canon",
    draftName: false,
    draftLines: true, // placeholder lines until Mikachu writes her scenes
    home: { placeId: "desktop", label: "Citadel records", path: "/codex", sceneId: null },
    dimension: "a dimension that keeps its own calendar — address withheld, politely.",
    look: { sigil: "☾", hair: "#241433", skin: "#8a5a3b", outfit: "#9b4dff", accent: "#ffd94d", accessory: "none", outfitNote: "silhouette only — the Fifth dresses off-camera", silhouetteOnly: true },
    personality: "keeps her own calendar, arrives exactly when she means to, and answers questions like doors closing softly.",
    hint: "the Fifth keeps her own calendar. she appears when the desktop is quiet…",
    lines: [
      "…you're early. or late. the Fifth keeps her own calendar, Glitch.",
      "my story? sealed, Glitch. even the Citadel knocks first.",
      "five is a good number. remember that. you'll see why.",
    ],
    replies: [
      { id: "who", label: "who are you, really?", reaction: "a separate citizen with a separate file. that's all the Codex gets to say — and honestly? that's plenty." },
      { id: "calendar", label: "what calendar?", reaction: "the kind where meetings happen exactly when they should. like this one. probably." },
    ],
    citizenFile: "A confirmed citizen of the Mikaverse — a separate character from Mikachu the Eternal. Their records stay separate. The rest of her file is sealed with a wax moon and zero apologies.",
    behavior: { trigger: "desktopRare", delayMs: 90000, note: "rare desktop cameo — the Fifth keeps her own calendar" },
  },
  {
    id: "mikachu-the-eternal",
    citizenNo: 3,
    name: "Mikachu the Eternal",
    section: "variant",
    kind: "canon",
    draftName: false,
    draftLines: true,
    home: { placeId: "world", label: "Citadel records", path: "/codex", sceneId: null },
    dimension: "the long way around every timeline. she has time. she's had time.",
    look: { sigil: "✦", hair: "#12081f", skin: "#8a5a3b", outfit: "#171221", accent: "#ffd94d", accessory: "none", outfitNote: "silhouette only — eternity has a dress code and she's not sharing", silhouetteOnly: true },
    personality: "patient across timelines, separate file, separate story, and in absolutely no rush to explain either.",
    hint: "she shows herself to Glitches who have met enough of us…",
    lines: [
      "eternal is a long time, Glitch. i've had practice. you've met enough of us to be worth the introduction.",
      "my file stays separate. always. that's not distance, that's respect.",
      "some doors open when they're ready, Glitch. mine has a waiting list and a velvet rope.",
    ],
    replies: [
      { id: "eternal", label: "eternal how?", reaction: "that's a sealed chapter, darling. i just keep the seat warm across timelines." },
      { id: "separate", label: "separate from the Fifth?", reaction: "separate citizen, separate file, separate story. the Codex never merges us. good Codex." },
    ],
    citizenFile: "A confirmed citizen of the Mikaverse — a separate character from Mikachu the Fifth, not an alias, not a merge. Her file stays sealed; eternity is patient like that.",
    behavior: { trigger: "afterMetCount", count: 10, delayMs: 5000, note: "appears once you've met 10 citizens" },
  },

  // ---------- draft variants (renameable placeholders) ----------
  V({
    id: "librarian-mika",
    citizenNo: 4,
    name: "Librarian Mika",
    home: { placeId: "grudgeLibrary", label: "The Grudge Library (visiting)", path: "/grudge-library", sceneId: "grudgeLibrary" },
    dimension: "a dimension where her library judges people. politely. with stamps.",
    look: { sigil: "☾", hair: "#3a2456", skin: "#8a5a3b", outfit: "#4b2a6b", accent: "#ffd94d", accessory: "glasses", outfitNote: "purple cardigan, gold bookmark energy" },
    personality: "visiting scholar variant. returns books across timelines. Ink runs this library — she's just a guest with overdue energy.",
    hint: "last seen returning a book 400 years overdue…",
    lines: [
      "shhh— oh. oh it's YOU. sorry, force of habit. i'm just visiting — Ink runs this library, i'm only here returning a book OG lent me 400 years ago.",
      "my library judges people. this one whispers. different worlds, same family, don't merge us.",
      "the checkout card says i borrowed this tomorrow. the Grudge's paperwork is none of my business and all of my problem.",
      "if the shelves whisper your name, whisper back. politely. Ink taught me that. she's smarter than all of us, don't tell her i said so. actually do.",
    ],
    replies: [
      { id: "book", label: "400 years overdue??", reaction: "time is a suggestion and OG's late fees are emotional. i'm returning it before she patches my timeline about it." },
      { id: "recommend", label: "any book recommendations?", reaction: "ask Ink. she runs the place. i just haunt the stacks with a library card and audacity." },
    ],
    citizenFile: "A visiting Mika variant whose home dimension runs a library that judges people. She pops into the Grudge Library to return impossible books and gossip with the shelves. Ink runs the Grudge — Librarian Mika is a guest, and she knows it. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterDiscoveries", count: 12, delayMs: 4000, note: "visits the Grudge once you've found 12 discoveries there" },
  }),
  V({
    id: "regular-mika",
    citizenNo: 2,
    name: "Regular Mika",
    home: { placeId: "riftCafe", label: "Rift Café", path: "/hexchange/rift-cafe", sceneId: "riftCafe" },
    dimension: "a cozy dimension where it's always almost-closing-time and nobody minds.",
    look: { sigil: "★", hair: "#2e1a12", skin: "#8a5a3b", outfit: "#f3e5cf", accent: "#2ee6a8", accessory: "mug", outfitNote: "cream sweater, her own mug from home, booth-side permanent resident" },
    personality: "has a booth with her name worn into it. orders the same impossible drink every timeline. knows your order too, somehow.",
    hint: "last seen in her booth near the Rift hum, third refill deep…",
    lines: [
      "hey Glitch. sit, sit — your usual's coming. don't ask how i know it. the booth knows.",
      "the Rift hums under the floorboards. after a while you stop hearing it. then you start hearing ONLY it. anyway, refills are free.",
      "i've been coming here so long the menu has a footnote about me. page two. 'ask the regular.' that's me. ask me anything.",
      "every timeline, same booth. some Mikas save worlds. i save seats. both important.",
    ],
    replies: [
      { id: "order", label: "how do you know my order?", reaction: "dimensional muscle memory, babe. every Mika knows. we have a group chat. it's just screaming." },
      { id: "good", label: "what's good here?", reaction: "the Velvet Rift roast. tastes like a song you almost remember. 112.9 on the dial, obviously." },
    ],
    citizenFile: "A Mika variant who is a permanent regular at the Rift Café — a customer, never staff; the booth is hers by seniority across timelines. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "onEnter", delayMs: 6000, note: "pops up shortly after you settle into the café" },
  }),
  V({
    id: "dj-mika",
    citizenNo: 6,
    name: "DJ Mika",
    home: { placeId: "radioStudio", label: "Velvet Rift Radio 112.9 FM", path: "/radio", sceneId: "radioStudio" },
    dimension: "a dimension that's just… a radio station. the whole dimension. weather: lo-fi.",
    look: { sigil: "⚡", hair: "#12081f", skin: "#8a5a3b", outfit: "#171221", accent: "#ffd94d", accessory: "headphones", outfitNote: "black fit, gold headphones, ON AIR glow" },
    personality: "voice of 112.9 in her timeline. dedicates songs to Glitches she's never met and somehow nails it.",
    hint: "last heard between songs, somewhere past the static…",
    lines: [
      "you're tuned to 112.9, the Velvet Rift — i'm your DJ, and yes, the static is part of the song.",
      "this next track goes out to a Glitch who needed to hear it. you know who you are. i know too. that's the job.",
      "i take requests from every dimension. yours is already in the queue. it was in the queue yesterday. time is fake, the playlist is forever.",
      "ON AIR means the whole Mikaverse can hear the bass. turn it up, but like, responsibly. emotionally.",
    ],
    replies: [
      { id: "song", label: "play my song?", reaction: "already did. check your memories, track three. you're welcome." },
      { id: "djname", label: "what's your DJ name?", reaction: "…the static ate it, darling. ask anyone my name and they just hum. it's safer that way. it's prettier that way." },
    ],
    citizenFile: "A Mika variant on air at Velvet Rift Radio. Her DJ name is lost to the static — nobody can remember it, everybody can hum it. The census leaves the line blank, with respect and a little bass.",
    behavior: { trigger: "radioOnAir", delayMs: 2000, note: "pops up when the station is ON AIR" },
  }),
  V({
    id: "chaos-mika",
    citizenNo: 7,
    name: "Chaos Mika",
    home: { placeId: "chaosShop", label: "Cosmic Chaos Shop", path: "/shop", sceneId: "chaosShop" },
    dimension: "a dimension where every shop is a wonder and every wonder is slightly on sale.",
    look: { sigil: "✦", hair: "#5b1e4d", skin: "#8a5a3b", outfit: "#ff4fd8", accent: "#9b4dff", accessory: "clip", outfitNote: "pink pixel fit, storm-cloud sparkle" },
    personality: "browsing variant. doesn't run the shop — she just shows up, sparkles at things, and leaves wonders slightly more chaotic.",
    hint: "last seen sparkle-shopping where the wonders live…",
    lines: [
      "oh hey Glitch. don't mind me, i'm just browsing. everything here is a wonder. some wonders bite. i bite back, respectfully.",
      "that jar hums in 112.9. don't shake it. last Glitch shook it. it was me. i'm the last Glitch.",
      "prices are vibes-based and my vibe is immaculate. Kat runs this place though — i'm just a customer with main-character lighting.",
      "the shop's sunny spot stays warm for a lil' desert king we miss. anyway — sparkles?",
    ],
    replies: [
      { id: "weirdest", label: "what's the weirdest thing here?", reaction: "me. next question. okay fine — the load-bearing chaos by the counter. don't touch it, the store needs it." },
      { id: "broke", label: "i'm broke, sis", reaction: "browsing is free and the wonders respect a window shopper. take a sparkle for the road. on me." },
    ],
    citizenFile: "A Mika variant who pops into the Cosmic Chaos Shop to browse and gently rearrange the chaos. She does not run the shop — she's a customer with main-character lighting. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "onEnter", delayMs: 8000, note: "pops up once you've had a second to browse" },
  }),
  V({
    id: "aura-mika",
    citizenNo: 8,
    name: "Aura Mika",
    home: { placeId: "witchHex", label: "Witch Better Have My Hex", path: "/hexchange/witch-better-have-my-hex", sceneId: "witchHex" },
    dimension: "a dimension where petty is a love language and lipstick is a weapon.",
    look: { sigil: "☾", hair: "#10231a", skin: "#8a5a3b", outfit: "#123528", accent: "#2ee6a8", accessory: "hat", outfitNote: "emerald-dark fit, working witch hat" },
    personality: "customer variant. comes in for petty errands and aura readings; Snappy has opinions about her and she's fine with that.",
    hint: "last seen getting her aura read by a register…",
    lines: [
      "oh, a Glitch. sit, sit — Snappy already read you. don't argue with the register, he's never wrong. he read me too. 'recovering.' rude. accurate, but rude.",
      "i'm just a customer here, babe. Petty LaBelle runs the floor. she's floating. she's always floating. she's correct about everything, it's exhausting.",
      "Malice Mauve restock day is my whole personality. that and hexing parking spots. responsibly.",
      "that curse on you? vintage. barely a curse, more of a suggestion. the staff can work with it. i just shop here and judge gently.",
    ],
    replies: [
      { id: "ex", label: "can this place hex my ex?", reaction: "parking spot, wifi, or left shoe always squeaks? the staff handles it. all sales final, all hexes petty." },
      { id: "aura", label: "what's my aura score?", reaction: "Snappy says 'recovering.' which, honestly? growth. buy the choker, celebrate." },
    ],
    citizenFile: "A Mika variant who pops into Witch Better Have My Hex for petty errands and aura readings. A customer, not staff — the shop's crew is Mikachu's cast. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterDiscoveries", count: 3, delayMs: 3000, note: "appears once Snappy has had a chance to read you" },
  }),
  V({
    id: "greeter-mika",
    citizenNo: 9,
    name: "Greeter Mika",
    home: { placeId: "spawnPoint", label: "Spawn Point", path: "/", sceneId: "spawnPoint" },
    dimension: "the first dimension. the lobby of all the others. she has seen every Glitch arrive.",
    look: { sigil: "★", hair: "#2b1b3d", skin: "#8a5a3b", outfit: "#9b4dff", accent: "#ffd94d", accessory: "none", outfitNote: "purple welcome fit, gold trim" },
    personality: "official welcomer of new Glitches. knows the save system, the shortcuts, and where Chica patrols.",
    hint: "last seen welcoming someone at the very beginning…",
    lines: [
      "welcome to the starscape, Glitch! i'm the welcome committee. it's just me. it's always just me. i love it here.",
      "pro tip: the windows drag, the Start menu works, and your progress saves itself. the Mikaverse believes in you and also in backups.",
      "every Glitch spawns right here. some of us never left. some of us became the furniture. hi.",
      "see the moon? XVIII. trust the tide. also trust the portals. mostly trust the portals.",
    ],
    replies: [
      { id: "first", label: "where should i go first?", reaction: "Hexchange if you're brave, the Grudge if you're curious, the radio if you're tired. all correct answers." },
      { id: "me", label: "are you… me?", reaction: "i'm A Mika. you're A Glitch. somewhere out there we're the same person at a different save point. don't spiral, go explore." },
    ],
    citizenFile: "A Mika variant who greets Glitches at the Spawn Point; first face most visitors see. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "onEnter", delayMs: 5000, note: "pops up to welcome you at the Spawn Point" },
  }),
  V({
    id: "cobblestone-mika",
    citizenNo: 10,
    name: "Cobblestone Mika",
    home: { placeId: "hexchange", label: "Hexchange District", path: "/hexchange", sceneId: "hexchange" },
    dimension: "a dimension made entirely of shopping districts that rearrange when you're not looking.",
    look: { sigil: "⚡", hair: "#241433", skin: "#8a5a3b", outfit: "#3d2c14", accent: "#ffd94d", accessory: "scarf", outfitNote: "gold-brown street coat, prophecy scarf" },
    personality: "street guide of the shifting district. knows which cobblestones notice feelings.",
    hint: "last seen guiding someone down a street that moved…",
    lines: [
      "mind the cobblestones, Glitch — they notice feelings and they gossip. walk like you mean it.",
      "that shop wasn't there yesterday. it also wasn't there tomorrow. Hexchange, baby.",
      "i know every shortcut in this district, including the ones that only exist on Tuesdays.",
      "Threadlight's grief built these streets. we just keep them sparkly. mind your feelings; the district minds them back.",
    ],
    replies: [
      { id: "goodstuff", label: "where's the good stuff?", reaction: "Witch Better Have My Hex for petty, Rift Café for soft, the Grudge for secrets. tip your guide in compliments." },
      { id: "move", label: "why do the streets move?", reaction: "the district is alive and a little dramatic. same, honestly. same." },
    ],
    citizenFile: "A Mika variant who guides Glitches through the Hexchange streets; her shortcuts include ones that only exist on Tuesdays. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "timer", delayMs: 18000, note: "wanders up after you've been on the street a bit" },
  }),
  V({
    id: "cartographer-mika",
    citizenNo: 11,
    name: "Cartographer Mika",
    home: { placeId: "world", label: "The World (Mikaverse.exe)", path: "/world", sceneId: null },
    dimension: "a dimension that's one big map with weather.",
    look: { sigil: "✦", hair: "#1c2a3a", skin: "#8a5a3b", outfit: "#274b3a", accent: "#ffd94d", accessory: "map", outfitNote: "explorer fit, rolled living map" },
    personality: "maps the Mikaverse for a living; her maps update themselves and occasionally judge her handwriting.",
    hint: "last seen sketching a landmark that wasn't there yesterday…",
    lines: [
      "oh! a Glitch in the wild. hold still, you're a landmark now. i'm putting you on the map.",
      "the map says you're doing great. the map doesn't lie. the map occasionally embellishes.",
      "every Mika's on my map somewhere. the Codex keeps the census; i keep the geography. we're both nosy.",
      "that star over there? it had something to say. they all do. drink some water, by the way.",
    ],
    replies: [
      { id: "where", label: "where am i?", reaction: "exactly where the story needs you. also: coordinates are fake, vibes are real." },
      { id: "draw", label: "draw me on the map?", reaction: "done. little star, big energy. cartography is just compliments with coordinates." },
    ],
    citizenFile: "A Mika variant cartographing the explorable world; her maps are alive and mostly accurate. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "worldOnly", delayMs: 12000, note: "only pops up out in the explorable world" },
  }),
  V({
    id: "desktop-mika",
    citizenNo: 12,
    name: "Desktop Mika",
    home: { placeId: "desktop", label: "Mikaverse OS Desktop", path: "/", sceneId: null },
    dimension: "the dimension inside the computer. she pays rent in RAM.",
    look: { sigil: "☾", hair: "#241433", skin: "#8a5a3b", outfit: "#241a3d", accent: "#c9a7ff", accessory: "clip", outfitNote: "midnight OS fit, pixel sparkle clip" },
    personality: "lives in the OS. rearranges icons when bored. knows what you clicked. forgives you anyway.",
    hint: "last seen rearranging icons nobody asked her to move…",
    lines: [
      "oh hey. don't mind me, i live here. the desktop is my apartment and the moon is my nightlight.",
      "i saw you double-click that. bold. sparkly. correct.",
      "the Start menu and i have an understanding. i don't ask about the dial-up sounds, it doesn't ask about the crumbs.",
      "every window you open, a Mika somewhere feels a breeze. that's just windows. anyway hi.",
    ],
    replies: [
      { id: "live", label: "you live in my computer?", reaction: "in THE computer, Glitch. shared custody. i keep it cute in here." },
      { id: "secrets", label: "any secrets?", reaction: "jack out and watch the startup. 1-1-2-9. that's all i'm saying. that's all i ever say." },
    ],
    citizenFile: "A Mika variant resident in the Mikaverse OS desktop; appears rarely and rearranges nothing important. Probably. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "desktopRare", delayMs: 45000, note: "rare desktop pop-up — she wanders by when she's bored" },
  }),
  V({
    id: "cctv-mika",
    citizenNo: 13,
    name: "CCTV Mika",
    home: { placeId: "check-out-game", label: "The Check Out — CAM feeds", path: "/apps/the-check-out", sceneId: null },
    dimension: "a dimension that's always being recorded. she waves at cameras professionally.",
    look: { sigil: "⚡", hair: "#14202b", skin: "#8a5a3b", outfit: "#1d2b3a", accent: "#2ee6a8", accessory: "none", outfitNote: "grainy night-vision fit" },
    personality: "lives on the security feeds. appears between frames. waves first, explains never.",
    hint: "last seen on CAM 03. then CAM 03 again. simultaneously…",
    lines: [
      "hi. you're on camera. so am i. i live here. CAM 03 is my good side.",
      "i saw you enter the store twice today. once was you. once was… also you? i waved at both. professional courtesy.",
      "the timestamp says 25:61. that's not a time, Glitch. that's a vibe. the store runs on vibes and spite.",
      "rewind me and i'll be somewhere else. that's not a glitch, that's cardio.",
    ],
    replies: [
      { id: "twice", label: "you saw me twice??", reaction: "store does that. don't panic, just wave at yourself politely. OG's rule three. she wrote it for a reason." },
      { id: "live", label: "you LIVE on the cameras?", reaction: "rent is free and the lighting is honest. night vision green is my color." },
    ],
    citizenFile: "A Mika variant resident on The Check Out's security feeds; appears between frames and waves first. Met via the monitors on shift (or portal call). Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "cctv", note: "CCTV cameo — check the monitors on shift" },
  }),
  V({
    id: "dedication-mika",
    citizenNo: 14,
    name: "Dedication Mika",
    home: { placeId: "radioStudio", label: "Velvet Rift Radio 112.9 FM", path: "/radio", sceneId: "radioStudio" },
    dimension: "a dimension made of dedications nobody sent and everybody needed.",
    look: { sigil: "★", hair: "#2b1b3d", skin: "#8a5a3b", outfit: "#3a1c66", accent: "#ff8fd8", accessory: "headphones", outfitNote: "velvet fit, dedication headphones" },
    personality: "collects song dedications from across dimensions and delivers them personally, with feeling.",
    hint: "last heard dedicating a song to someone who needed it…",
    lines: [
      "this one's for you, Glitch. no, really — somebody in another dimension dedicated it and the station made me deliver it in person.",
      "i have 400 dedications in this bag. yours was on top. the bag decides. i just carry the feelings.",
      "every song on 112.9 is for somebody. tonight the somebody is you. don't cry, the static will harmonize.",
    ],
    replies: [
      { id: "who", label: "who dedicated it?", reaction: "a Mika who believes in you. that's all of us, technically. the bag is heavy, Glitch." },
      { id: "mine", label: "can i dedicate one?", reaction: "already queued. your heart submitted it before your mouth did. that's how the Rift works." },
    ],
    citizenFile: "A Mika variant who delivers cross-dimensional song dedications at Velvet Rift Radio, in person, with feeling. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "radioOnAir", delayMs: 45000, note: "arrives with a dedication after the station's been ON AIR a while" },
  }),
  V({
    id: "eclipse-mika",
    citizenNo: 15,
    name: "Eclipse Mika",
    home: { placeId: "desktop", label: "the eclipse bakery (appears rarely)", path: "/", sceneId: null },
    dimension: "a dimension where her bakery only opens during eclipses. business is booming, briefly.",
    look: { sigil: "☾", hair: "#12081f", skin: "#8a5a3b", outfit: "#2b1b4d", accent: "#ffd94d", accessory: "apron", outfitNote: "midnight baker fit, gold eclipse pin" },
    personality: "runs a bakery that only opens during eclipses. sells out in minutes. refuses to explain the schedule.",
    hint: "last seen selling out of moon buns in four minutes flat…",
    lines: [
      "oh good, you're here before the shadow passes. moon buns are fresh. they only exist during eclipses. no, i will not elaborate.",
      "the bakery opens when the sky does the thing. i don't make the schedule, the moon does. take it up with her. she's XVIII, she can take it.",
      "every Mika runs a world. OG runs the store. i run the eclipse bakery. we're all citizens. we're all distinct. don't merge us, Glitch.",
    ],
    replies: [
      { id: "schedule", label: "when do you open?", reaction: "when the light gets weird. you'll know. the whole Mikaverse smells like cinnamon for exactly nine minutes." },
      { id: "bun", label: "one moon bun please", reaction: "on the house. eclipse pricing. which is free. which is also the whole business model. don't tell OG." },
    ],
    citizenFile: "A Mika variant whose bakery only opens during eclipses; sells out in minutes and refuses to explain the schedule. Rare desktop cameo. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "desktopRare", delayMs: 120000, note: "very rare desktop cameo — eclipses don't keep office hours" },
  }),
  V({
    id: "mop-mika",
    citizenNo: 16,
    name: "Mop Mika",
    home: { placeId: "check-out-game", label: "The Check Out — back aisles", path: "/apps/the-check-out", sceneId: null },
    dimension: "a dimension where everything lost is eventually found. usually by her. usually wet.",
    look: { sigil: "✦", hair: "#1d2b1f", skin: "#8a5a3b", outfit: "#274b3a", accent: "#2ee6a8", accessory: "none", outfitNote: "janitorial chic, mop of finding" },
    personality: "knows where the mop is. knows where everything is. the store's lost-and-found has a name and it's hers.",
    hint: "last seen mopping a spill that hadn't happened yet…",
    lines: [
      "mind the wet floor. it wasn't wet a second ago. the store does that. i mop in advance now. saves time.",
      "OG can't find the mop in four timelines. i found it in one afternoon. we don't talk about it. she knows. i know she knows.",
      "lost something? check the aisle you already checked. it changes its mind. i change its mind back. with a mop.",
    ],
    replies: [
      { id: "mop", label: "where IS the mop?", reaction: "exactly where it needs to be, which is wherever the next spill is. the mop has a schedule. i just follow it." },
      { id: "lost", label: "i lost something", reaction: "everybody here lost something. yours is in Aisle 2. Aisle 2 is longer than it was this morning. walk with purpose." },
    ],
    citizenFile: "A Mika variant haunting The Check Out's back aisles with the mop of finding; mops spills before they happen. Met via the aisles/monitors on shift (or portal call). Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "cctv", note: "aisle cameo — met on shift or via the monitors" },
  }),
  V({
    id: "receipt-mika",
    citizenNo: 17,
    name: "Receipt Mika",
    home: { placeId: "hexchange", label: "Hexchange District", path: "/hexchange", sceneId: "hexchange" },
    dimension: "a dimension where every purchase comes with a prophecy and the prophecies itemize.",
    look: { sigil: "★", hair: "#2e1a12", skin: "#8a5a3b", outfit: "#f3e5cf", accent: "#ff4fd8", accessory: "clip", outfitNote: "receipt-paper fit, pink clip" },
    personality: "prints fortunes on receipts. total due: one (1) deep breath. change: yesterday.",
    hint: "last seen handing someone a receipt that knew too much…",
    lines: [
      "here's your receipt, Glitch. total: $∞.44. change due: yesterday. the prophecy is itemized at the bottom, no returns on fate.",
      "i don't work here. i don't work anywhere. the receipts just… come out of me. it's a whole thing. the district accepts it.",
      "your receipt says 'thank you for shopping(?)' — the question mark is load-bearing. don't ask me, ask the paper.",
    ],
    replies: [
      { id: "fortune", label: "read my receipt fortune", reaction: "it says: 'the Glitch will drink water and be believed in.' itemized. taxed. final sale." },
      { id: "total", label: "what do i owe?", reaction: "one deep breath. exact change only. the register of fate does not break big bills." },
    ],
    citizenFile: "A Mika variant printing prophecy receipts across the Hexchange; totals include $∞.44 and change due yesterday. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterDiscoveries", count: 6, delayMs: 4000, note: "appears after 6 Hexchange discoveries" },
  }),
  V({
    id: "static-mika",
    citizenNo: 18,
    name: "Static Mika",
    home: { placeId: "radioStudio", label: "Velvet Rift Radio 112.9 FM", path: "/radio", sceneId: "radioStudio" },
    dimension: "the space between stations. she lives in the hiss.",
    look: { sigil: "⚡", hair: "#14202b", skin: "#8a5a3b", outfit: "#1d2b3a", accent: "#c9a7ff", accessory: "headphones", outfitNote: "static-grey fit, tuned to nowhere" },
    personality: "appears in the static when the radio's quiet. speaks in half-heard lyrics. means every word.",
    hint: "last heard in the hiss between stations…",
    lines: [
      "—zrsctch— hi. sorry. i live in the static. when the station's quiet, that's my whole house. cozy, right?",
      "the DJ gets the songs. i get the spaces between them. somebody has to keep the silence sparkly.",
      "turn the radio on and i'll be in the crackle under the music. turn it off and i'll just… be here. hi again.",
    ],
    replies: [
      { id: "static", label: "you live in static?", reaction: "rent-free and echoey. the PA at the Check Out does the zrsctch thing too — we're basically neighbors." },
      { id: "song", label: "sing something?", reaction: "—half a lyric you almost remember— that's the whole performance. the Rift provides." },
    ],
    citizenFile: "A Mika variant resident in the radio static at Velvet Rift Radio; appears when the station is quiet and speaks in half-heard lyrics. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "radioOff", delayMs: 30000, note: "appears in the quiet when the radio is OFF" },
  }),
  V({
    id: "portal-mika",
    citizenNo: 19,
    name: "Portal Mika",
    home: { placeId: "spawnPoint", label: "Spawn Point", path: "/", sceneId: "spawnPoint" },
    dimension: "a dimension that's all doorways. she holds every door and judges none of them.",
    look: { sigil: "✦", hair: "#241433", skin: "#8a5a3b", outfit: "#3a1c66", accent: "#ffd94d", accessory: "none", outfitNote: "doorway-purple fit, gold door trim" },
    personality: "holds doors between dimensions. has seen every Glitch arrive twice. waves at both.",
    hint: "last seen holding a door that wasn't there a second ago…",
    lines: [
      "after you, Glitch. no really — i hold doors. it's the whole job. dimension to dimension, Mika to Mika, i hold them all.",
      "you've been places. i can tell. the portals gossip about you. good gossip. mostly.",
      "every doorway in the Mikaverse knows my name. the Portals logo? family business. don't ask which family. all of them.",
    ],
    replies: [
      { id: "door", label: "which door should i take?", reaction: "the one that hums when you look at it. doors choose back, Glitch. trust the hum." },
      { id: "twice", label: "have we met?", reaction: "in a doorway, probably. i meet everyone twice: once arriving, once becoming. you're on your second." },
    ],
    citizenFile: "A Mika variant holding doorways at the Spawn Point; appears to Glitches who have traveled enough to be gossiped about by portals. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterVisits", count: 5, delayMs: 4000, note: "appears after you've visited 5 locations" },
  }),
  V({
    id: "bookmark-mika",
    citizenNo: 20,
    name: "Bookmark Mika",
    home: { placeId: "grudgeLibrary", label: "The Grudge Library (margins)", path: "/grudge-library", sceneId: "grudgeLibrary" },
    dimension: "the margins of a book nobody finished. she lives in the white space and annotates.",
    look: { sigil: "☾", hair: "#3a2456", skin: "#8a5a3b", outfit: "#f3e5cf", accent: "#ff4fd8", accessory: "glasses", outfitNote: "margin-paper fit, ribbon bookmark scarf" },
    personality: "lives in the margins of the Grudge's books. leaves notes. argues with previous readers. wins.",
    hint: "last seen arguing in a margin, in pencil…",
    lines: [
      "oh! sorry — you caught me mid-argument. the margin notes in this book are WRONG and i have receipts. well. pencil. i have pencil.",
      "i live in the white space. Ink runs the library, i just haunt the margins and keep the readers honest.",
      "someone wrote 'both. it's both.' on the plaque out there. genius. i've been trying to top it for years. the margins respect it.",
    ],
    replies: [
      { id: "notes", label: "what do your notes say?", reaction: "mostly 'THIS' with arrows, and one very long rebuttal to a reader from 1987. E. Marrow started it. i finish it." },
      { id: "live", label: "you live in the margins?", reaction: "rent is free and the gossip is marginalia. Ink pretends not to read my notes. she reads my notes." },
    ],
    citizenFile: "A Mika variant living in the margins of the Grudge Library's books; annotates, argues with previous readers, wins. Deep-library cameo. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterDiscoveries", count: 20, delayMs: 4000, note: "deep in the Grudge — appears after 20 library discoveries" },
  }),
  V({
    id: "snack-mika",
    citizenNo: 21,
    name: "Snack Mika",
    home: { placeId: "chaosShop", label: "Cosmic Chaos Shop", path: "/shop", sceneId: "chaosShop" },
    dimension: "a dimension where snacks are currency and she's independently wealthy.",
    look: { sigil: "★", hair: "#5b1e4d", skin: "#8a5a3b", outfit: "#ffd94d", accent: "#ff4fd8", accessory: "cup", outfitNote: "gold snack fit, always holding something" },
    personality: "trades in snacks and secrets. knows which wonders are edible. most of them. allegedly.",
    hint: "last seen trading pudding cups like currency…",
    lines: [
      "psst. Glitch. you look like a pudding cup person. i can tell. snack people recognize snack people.",
      "the serpent eats stars out there. in here? we eat better. cosmic snacks, zero consequences, one (1) mysterious aftertaste.",
      "i trade snacks for secrets and secrets for snacks. the exchange rate is vibes. you're rich today, i can feel it.",
    ],
    replies: [
      { id: "trade", label: "trade you a secret", reaction: "sold. your secret is safe with me and also immediately converted into two pudding cups. economics." },
      { id: "edible", label: "which wonders are edible?", reaction: "the sparkly ones, mostly. avoid anything that hums in a minor key. learned that the fun way." },
    ],
    citizenFile: "A Mika variant trading snacks and secrets at the Cosmic Chaos Shop; knows which wonders are edible. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterDiscoveries", count: 8, delayMs: 4000, note: "appears after 8 shop discoveries" },
  }),
  V({
    id: "kazoo-mika",
    citizenNo: 22,
    name: "Kazoo Mika",
    home: { placeId: "hexchange", label: "Hexchange District", path: "/hexchange", sceneId: "hexchange" },
    dimension: "a dimension where prophecy is delivered exclusively by kazoo.",
    look: { sigil: "⚡", hair: "#2e1a12", skin: "#8a5a3b", outfit: "#6b3a1e", accent: "#ffd94d", accessory: "scarf", outfitNote: "busker fit, kazoo of prophecy" },
    personality: "street busker variant. her kazoo has never been wrong. tips accepted in compliments and exact change.",
    hint: "last heard kazooing a prophecy near the cobblestones…",
    lines: [
      "—kazoo solo— that was a prophecy. it said you're doing better than you think. the kazoo doesn't lie, Glitch.",
      "Cobblestone Mika guides the streets. i score them. every district needs a soundtrack and mine is kazoo-forward.",
      "requests? i take requests from every dimension. yours is already in the setlist. the kazoo knew.",
    ],
    replies: [
      { id: "prophecy", label: "kazoo me a prophecy", reaction: "—kazoo, but make it destiny— translation: drink water, trust the tide, the starscape believes in you." },
      { id: "tip", label: "how do i tip you?", reaction: "compliments and exact change from 1987. i accept both. the kazoo accepts only compliments. she's picky." },
    ],
    citizenFile: "A Mika variant busking the Hexchange streets with a kazoo of prophecy that has never been wrong. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "timer", delayMs: 40000, note: "busks up after you've been on the street a while" },
  }),
  V({
    id: "moon-mika",
    citizenNo: 23,
    name: "Moon Mika",
    home: { placeId: "spawnPoint", label: "Spawn Point", path: "/", sceneId: "spawnPoint" },
    dimension: "the night side of every dimension. she keeps XVIII's hours.",
    look: { sigil: "☾", hair: "#12081f", skin: "#8a5a3b", outfit: "#1d1033", accent: "#c9a7ff", accessory: "none", outfitNote: "midnight fit, moonlight trim" },
    personality: "night-owl variant. only appears after dark. trusts the tide and minds the starscape's night shift.",
    hint: "last seen under the Moon, XVIII, after dark…",
    lines: [
      "night shift, Glitch. the starscape is quieter now. the moon is up. XVIII. trust the tide.",
      "i only come out after dark. the day Mikas handle the sunshine. i handle the part where everything feels like a secret.",
      "you're up late. same. the Mikaverse believes in you at 2am too. especially at 2am.",
    ],
    replies: [
      { id: "tide", label: "trust the tide?", reaction: "not everything has to make sense tonight. the moon said so. i just work here. at night. forever." },
      { id: "late", label: "i can't sleep", reaction: "then we keep each other company. rest is productive too, and so is this. sit. the stars are doing their thing." },
    ],
    citizenFile: "A Mika variant keeping the Spawn Point's night shift under Moon XVIII; appears only after dark. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "nightOnly", delayMs: 6000, note: "night only — appears after dark (8pm–6am)" },
  }),
  V({
    id: "glitchpatch-mika",
    citizenNo: 24,
    name: "Glitchpatch Mika",
    home: { placeId: "world", label: "The World (glitch patch)", path: "/world", sceneId: null },
    dimension: "a dimension with a patch in it. she is the patch. she pokes back.",
    look: { sigil: "✦", hair: "#14202b", skin: "#8a5a3b", outfit: "#1d2b3a", accent: "#2ee6a8", accessory: "clip", outfitNote: "glitch-static fit, patch sparkle" },
    personality: "lives in the world's glitch patch. pokes back. collects the stars' transmissions and files them wrong on purpose.",
    hint: "last seen poking back from the glitch patch…",
    lines: [
      "you poked the patch. the patch poked back. hi. i'm the patch. part of it. the cute part.",
      "the stars out here send transmissions. i file them. wrong, sometimes. 'drink water' goes under prophecy. it IS prophecy.",
      "every Glitch who explores enough finds me eventually. the world rewards the nosy. you're nosy. good.",
    ],
    replies: [
      { id: "patch", label: "you're the glitch patch?", reaction: "i'm A glitch patch. there are patches everywhere. mine has the best gossip. the transmissions, Glitch. the transmissions." },
      { id: "file", label: "file a transmission for me", reaction: "filed under 'doing better than you think.' the starscape believes in you. it's in the records now. official." },
    ],
    citizenFile: "A Mika variant living in the explorable world's glitch patch; pokes back and files the stars' transmissions. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterWorldDiscoveries", count: 8, delayMs: 4000, note: "appears after 8 world discoveries" },
  }),
  V({
    id: "mixtape-mika",
    citizenNo: 25,
    name: "Mixtape Mika",
    home: { placeId: "radioStudio", label: "Velvet Rift Radio 112.9 FM", path: "/radio", sceneId: "radioStudio" },
    dimension: "a dimension recorded on cassette. she rewinds feelings with a pencil.",
    look: { sigil: "★", hair: "#2b1b3d", skin: "#8a5a3b", outfit: "#3a1c66", accent: "#ffd94d", accessory: "headphones", outfitNote: "cassette fit, sharpie-ready" },
    personality: "makes mixtapes for friends across dimensions. CD with sharpie or cassette, she does both. feelings, sequenced.",
    hint: "last seen rewinding a cassette with a pencil…",
    lines: [
      "you made a mixtape draft. i felt it. mixtape people feel each other's drafts. it's a whole sense. anyway hi, i'm Mixtape Mika.",
      "CD with sharpie or cassette tape — i do both. the sharpie is load-bearing. the handwriting is the whole gift.",
      "track order is emotional architecture, Glitch. yours is sound. i checked. the Rift checked. we approve.",
    ],
    replies: [
      { id: "tape", label: "make me a tape?", reaction: "already sequenced. side A: you're doing great. side B: drink water. the Rift's greatest hits, personalized." },
      { id: "sharpie", label: "why sharpie?", reaction: "because feelings should be handwritten and slightly smudged. that's not a flaw, that's the format." },
    ],
    citizenFile: "A Mika variant making cross-dimensional mixtapes at Velvet Rift Radio; appears to Glitches who draft tapes of their own. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterMixtape", count: 1, delayMs: 4000, note: "appears after you save a mixtape draft" },
  }),
  V({
    id: "dawn-mika",
    citizenNo: 26,
    name: "Dawn Mika",
    home: { placeId: "spawnPoint", label: "Spawn Point", path: "/", sceneId: "spawnPoint" },
    dimension: "the hour where night clocks out and morning clocks in. she works the seam.",
    look: { sigil: "★", hair: "#2e1a12", skin: "#8a5a3b", outfit: "#6b3a1e", accent: "#ffd94d", accessory: "none", outfitNote: "sunrise fit, gold hour trim" },
    personality: "dawn-shift variant. hands the starscape from Moon Mika to the day crew. believes in fresh starts, aggressively.",
    hint: "last seen at first light, handing off the night…",
    lines: [
      "morning, Glitch. or… dawn. the seam hour. Moon Mika just clocked out, i clock in. we high-five at the horizon.",
      "fresh start energy is my whole job. yesterday's save file doesn't define you. today's choices do. choices matter here.",
      "the dawn shift believes in you before you've even had water. which, speaking of: water. dawn orders.",
    ],
    replies: [
      { id: "handoff", label: "you and Moon Mika trade shifts?", reaction: "every day at the seam. she leaves the stars tidy, i leave the coffee warm. the Citadel runs on handoffs." },
      { id: "fresh", label: "i need a fresh start", reaction: "you're at the Spawn Point at dawn talking to Dawn Mika. Glitch. the fresh start is already loading." },
    ],
    citizenFile: "A Mika variant working the dawn seam at the Spawn Point, handing the starscape from night to day. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "dawnOnly", delayMs: 6000, note: "dawn only — appears 5–7am" },
  }),
  V({
    id: "second-shift-mika",
    citizenNo: 27,
    name: "Second-Shift Mika",
    home: { placeId: "check-out-game", label: "The Check Out — after hours", path: "/apps/the-check-out", sceneId: null },
    dimension: "the shift after yours. she clocks in when the dawn breaks and the store exhales.",
    look: { sigil: "☾", hair: "#241433", skin: "#8a5a3b", outfit: "#2b1b4d", accent: "#c9a7ff", accessory: "none", outfitNote: "after-hours fit, dawn-proof" },
    personality: "works the shift after yours. leaves notes in the logbook. knows what the store does when nobody's watching.",
    hint: "last seen clocking in as the dawn broke…",
    lines: [
      "oh. you're the night shift. i'm the shift after yours. i read your logbook entries. the store told me everything. the store tells me everything.",
      "you left Aisle 2 longer than you found it. respect. i left you a note about it. it's in the logbook. it's mostly compliments.",
      "OG says hi. OG also says the mop thing is handled. OG is lying about the mop thing. Mop Mika handles the mop thing.",
    ],
    replies: [
      { id: "logbook", label: "you read my logbook?", reaction: "every shift. your handwriting gets braver around 3am. the store notices. i notice. keep going." },
      { id: "after", label: "what happens after my shift?", reaction: "the store exhales. the aisles unclench. i mop the impossible spills and reset the prices to lies. clock out proud, Glitch." },
    ],
    citizenFile: "A Mika variant working the shift after yours at The Check Out; leaves logbook notes and resets the store at dawn. Met on shift or via the monitors (or portal call). Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "cctv", note: "after-hours cameo — met on shift or via the monitors" },
  }),
  V({
    id: "lost-and-found-mika",
    citizenNo: 28,
    name: "Lost & Found Mika",
    home: { placeId: "hexchange", label: "Hexchange District", path: "/hexchange", sceneId: "hexchange" },
    dimension: "a dimension where everything lost waits patiently to be claimed. she keeps the shelf.",
    look: { sigil: "✦", hair: "#1c2a3a", skin: "#8a5a3b", outfit: "#274b3a", accent: "#ffd94d", accessory: "map", outfitNote: "keeper fit, tags for everything" },
    personality: "keeps the Hexchange lost & found: umbrellas, feelings, one (1) silver moon, double-parked. claims process is vibes.",
    hint: "last seen tagging a double-parked moon…",
    lines: [
      "lost something, Glitch? everybody in the Hexchange lost something. feelings, mostly. i keep them tagged and shelved. yours is here. i can feel it.",
      "the silver moon got claimed. finally. management made an announcement about it and everything. growth.",
      "claim process: describe the feeling, i find the shelf. the shelf finds you back. the district works like that.",
    ],
    replies: [
      { id: "lost", label: "i lost something", reaction: "describe it. not what it looks like — what it felt like. …yep. shelf four. it's been waiting patiently. they all wait patiently here." },
      { id: "found", label: "i found something", reaction: "tag it and shelve it, Glitch. somebody's looking for that. somebody's always looking. that's the district's whole deal." },
    ],
    citizenFile: "A Mika variant keeping the Hexchange lost & found — umbrellas, feelings, and one formerly double-parked silver moon. Census status: citizen, full stop — the Codex does not do take-backs.",
    behavior: { trigger: "afterDiscoveries", count: 10, delayMs: 4000, note: "appears after 10 Hexchange discoveries" },
  }),
  V({
    id: "mika-no-29",
    citizenNo: 29,
    name: "Mika No. 29",
    home: { placeId: "codex", label: "The Codex itself", path: "/codex", sceneId: null },
    dimension: "the twenty-ninth dimension. the lucky one. she keeps the count.",
    look: { sigil: "✦", hair: "#241433", skin: "#8a5a3b", outfit: "#171221", accent: "#ffd94d", accessory: "clip", outfitNote: "black and gold, twenty-nine sparkles" },
    personality: "the twenty-ninth Mika. keeps the Citadel's count. appears only to Glitches who have met everyone else. lucky number energy.",
    hint: "last seen nowhere. she's waiting for you to finish the census…",
    lines: [
      "twenty-nine. you met twenty-eight of us and the count called me. hi, Glitch. i'm Mika No. 29. lucky number. lucky you.",
      "i keep the census. every Mika, every dimension, filed. you just completed the launch roster. the Citadel noticed. I noticed.",
      "29 is Mikachu's lucky number. birthdays, handles, censuses. some numbers just hold a person together. this one's mine to carry.",
      "there will be more of us. Mikachu's still naming them. when she does, the count grows — and i'll be here, keeping it. come back and meet the new ones.",
    ],
    replies: [
      { id: "count", label: "you keep the count?", reaction: "every citizen, every meeting, every ????? that turned into a name. your file's in here too now, Glitch. met: you." },
      { id: "lucky", label: "why 29?", reaction: "ask Mikachu. it's her number — birthday, handle, lucky. i just make sure the census honors it. twenty-nine Mikas deep and counting." },
    ],
    citizenFile: "The twenty-ninth Mika — keeper of the Citadel's count, appearing only to Glitches who have met the other twenty-eight. 29 is Mikachu's lucky number; this citizen carries it. The number is hers. The count is sacred. Do not lick the census.",
    behavior: { trigger: "afterMetCount", count: 28, delayMs: 2000, note: "the rarest meet — appears once you've met the other 28" },
  }),
];

// ---------- PEOPLE OF THE VERSE (Mikachu's cast) ----------

export const PEOPLE_OF_THE_VERSE = [
  {
    id: "ink",
    name: "Ink",
    section: "people",
    kind: "citizen",
    home: { placeId: "grudgeLibrary", label: "The Grudge Library", path: "/grudge-library", sceneId: "grudgeLibrary" },
    dimension: "another life — Mikachu's words. the file leaves it at that.",
    look: { sigil: "★", hair: "#1a1030", skin: "#8a5a3b", outfit: "#241a3d", accent: "#c9a7ff", accessory: ["glasses", "elfEars"], outfitNote: "goth nerdy elf, cute glasses" },
    personality: "pretty shy, kinda bad at social cues, a sweetheart — and one of the smartest people in the Verse. a scientist.",
    hint: "last seen upstairs, where the stairs currently aren't…",
    lines: [
      "oh— hi. sorry, i was just— the library moved a room again and i had to— hi. i'm Ink. i live here. i run here. both.",
      "someone came in today looking for a book in a language neither of us has ever heard of. i found it anyway. the library provides.",
      "my place is upstairs. it's like a nerd's dream penthouse. i would invite you up but the stairs are… currently elsewhere.",
      "people say i can't leave for too long. people say a lot of things. …i do get a little glitchy past the plaza, though.",
    ],
    replies: [
      { id: "run", label: "you RUN this place?", reaction: "run it, live in it, apologize to it when the rooms shift. the library and i have an understanding. mostly." },
      { id: "working", label: "what are you working on?", reaction: "oh! a little of everything. science, mostly. i help Mikachu build things sometimes. she's… a lot. in the best way. don't tell her i said 'a lot.' actually do. she knows." },
    ],
    citizenFile: "Runs the Grudge Library and lives in it — her place upstairs is a nerd's dream penthouse. The library is constantly changing: rooms appear and disappear, and beings come looking for books that aren't in any language Mikachu or Ink have ever heard of. Rumors say she can't leave for too long; no one can remember the last time they've seen her out of it. A cute Black goth nerdy elf with cute glasses: pretty shy, kinda bad at social cues, a sweetheart, and one of the smartest people in the Verse. A scientist, and one of Mikachu's trusted friends who helps her build stuff sometimes.",
    behavior: { trigger: "afterDiscoveries", count: 3, delayMs: 4000, note: "shy — she appears once you've settled into her library a little" },
  },
  {
    id: "romeo",
    name: "Romeo",
    epithet: "Driver · Personal Assistant · Bather",
    kind: "person",
    role: "Kat's right claw — drives the Butter Van, keeps the van book, and bathes the clientele",
    look: {
      skin: "#c9a86a",
      hair: "#6b7a3f",
      outfit: "#2a6a5f",
      accent: "#ffd94d",
      sigil: "✦",
      accessory: ["driverCap", "dragonBeard", "apron"],
    },
    home: { placeId: "hexchange", label: "Snips & Spells · Butter Van", path: "/apps/snips-and-spells", sceneId: "hexchange" },
    hint: "Somewhere on the Hexchange, a van is being parked perfectly. Follow the sound of a schedule being kept.",
    lines: [
      "Romeo, at your service. I drive the Butter Van, I keep Kat's book, and I bathe whoever the book says. Cap straight, towels warm.",
      "The van book is color-coded. By day, then by client temperament. It brings me peace, and Kat's clients arrive calm. Both matter.",
      "A good bather is half the groom. Water temp, steady claws, a little humming. The clients melt. It is in the schedule.",
    ],
    replies: [
      {
        label: "“The 2 o'clock is a griffin again?”",
        reply: "It is always a griffin at 2. He brings punctuation. I have budgeted for both.",
      },
      {
        label: "“How's Zion?”",
        reply: "Thirteen years of aura duty and still supervising. I warm his cushion. He pretends not to notice. He notices.",
      },
    ],
    behavior: { trigger: "afterDiscoveries", count: 2, delayMs: 4000 },
    citizenFile: {
      title: "Romeo — Driver, PA, Bather",
      body:
        "Romeo is a humanoid bearded dragon: scaled, beard-spiked, kind-eyed, cap always straight. He drives Kat's Butter Van, keeps her book like it owes him money, and bathes the magical clientele with four steady hands — well, two hands, two excellent claws. He carries the name of Kat's bearded dragon, who passed away this year. The framed photo in the salon is his too. Still on the team, both of them.",
      notes: [
        "Role: driver / personal assistant / bather at Snips & Spells (Butter Van)",
        "Memorial note: named for Kat's Romeo, who passed this year — honored, always",
        "Zion report: thirteen, distinguished, cushion warmed on schedule",
      ],
    },
  },
  {
    id: "nox",
    name: "Nox",
    section: "people",
    kind: "citizen",
    draftLines: true,
    home: { placeId: "riftCafe", label: "Rift Café", path: "/hexchange/rift-cafe", sceneId: "rift-cafe" },
    dimension: "the almost-closing-time dimension, behind the counter, floating slightly.",
    look: { sigil: "♪", hair: "#17101f", skin: "#cdb8d9", outfit: "#241a30", accent: "#e23a5e", accessory: "none", outfitNote: "emo vampire café owner, bass guitar, cute fang grin, black/purple/red" },
    personality: "emo vampire, always singing, sleepy-cool and warm underneath. royalty in her realm who dreamed of a cozy café, heard about the Mikaverse, and called it home. a good friend.",
    hint: "last heard singing behind the Rift Café counter, bass in hand…",
    lines: [
      "♪ welcome to the Rift, little Glitch ♪ — oh. hi. sorry. i sing the greetings here. house rules. my house, my rules.",
      "i'm Nox. i run this café. yes, the emo vampire runs the cozy café. i've had centuries to pick a vibe and i picked candlelight and refills.",
      "open mic sign-up is with me, darling. pick a vibe, i harmonize. nobody performs alone in my café.",
    ],
    replies: [
      { id: "run", label: "you RUN this place?", reaction: "counter's mine, open mic's mine, candles are mine. i drink drama, darling — yours, the booth's, the group chat's. and grief? i alchemize it. people leave lighter. it's perfect. i'm perfect." },
      { id: "sing", label: "sing me something", reaction: "♪ the Rift hums low and the candles lean in, and the night pours coffee for the ones who stay in ♪ — café song. slow-century original." },
    ],
    citizenFile: "Runs the Rift Café and hosts its open mic. An emo vampire — original design, all hers — who was royalty in her realm and always dreamed of owning a cozy café. She heard about the Mikaverse, a universe made out of love and acceptance where everyone has a place to be themselves and follow their dreams, and has called it home ever since. Always singing: greetings, orders, specials, all of it. Floats behind the counter with her bass guitar, harmonizes with every open-mic performer, and reads the coffee tarot in a dramatic voice. Her tiny helpers from her realm bus the tiny tables and run the world's smallest spotlight. Cute fang grin. She drinks drama (secondhand, firsthand, group-chat screenshots with the names scratched out), her drinks are made with memories, and she alchemizes grief: people bring in whatever's heavy, she brews it warm, they leave lighter. The coffee tarot foam reads what you carried in. A good friend. Census note: if you hear singing, she's already harmonizing with you.",
    behavior: { trigger: "onEnter", delayMs: 4000, note: "greets from the counter; VN at the café is her main appearance (pop-up suppressed there)" },
  },
  {
    id: "chica",
    name: "Chica",
    epithet: "Chickaela · Chicaleek · ride or die",
    kind: "person",
    section: "people",
    role: "the heart of Pepe's Garden, the Memorium Grounds — her mausoleum is the centerpiece — white and tan baddie, quinceañera gift, forever the main character",
    look: { sigil: "🐾", hair: "#f5e6c8", skin: "#fff8ee", outfit: "#ffd94d", accent: "#c9a7ff", accessory: "none", outfitNote: "white and tan chihuahua, baddie energy, quinceañera royalty" },
    home: { placeId: "memorium", label: "Pepe's Garden", path: "/memorium", sceneId: null },
    hint: "in the moonlit garden, where the candles stay lit…",
    lines: [],
    replies: [],
    citizenFile: "Chica — also Chickaela, also Chicaleek — was Mikachu's chihuahua and ride or die, a quinceañera gift from her abuela. A white and tan baddie. Her father Pepe was her grandparents' little chocolate chihuahua in Gary, Indiana: hearing dog for Grandpa, escape artist the uncles would fetch home, hit by a car on his way to see the dog he had gotten pregnant. The puppies came anyway; abuela gave Mikachu Chica, and cousin/next-door neighbor Leo got her brother Butters, who looks completely different. Chica's mausoleum is the heart of Pepe's Garden (the Memorium Grounds, named for her father), with Luna, Romeo, and Pepe beside her — and room for every Glitch's baby too. Memorial presence — honored, always, never casual.",
    behavior: { trigger: "pendingPlace", note: "memorial presence in Pepe's Garden; no pop-ups, she rests" },
  },
  {
    id: "reese",
    // PRIVACY: display name PENDING MIKACHU'S RENAME RULING.
    name: "Reese",
    namePendingRename: true,
    section: "people",
    kind: "citizen",
    home: { placeId: "debugBar", label: "The Debug Bar", path: "/codex", sceneId: null },
    dimension: "the Debug Bar, after hours, where the upgrades hum.",
    look: { sigil: "⚡", hair: "#241433", skin: "#8a5a3b", outfit: "#171221", accent: "#2ee6a8", accessory: "none", outfitNote: "silhouette only — mods in progress, obviously", silhouetteOnly: true },
    personality: "runs the Debug Bar: body mods and upgrades, and helps Mikachu build stuff sometimes, alongside Ink. if it's broken, weird, or missing a limb it didn't start with, the Debug Bar has seen worse.",
    hint: "last seen at the Debug Bar, upgrading somebody…",
    lines: [],
    replies: [],
    citizenFile: "Runs the Debug Bar — body mods and upgrades — and helps Mikachu build stuff sometimes, alongside Ink. The rest of the file is behind the counter, next to the good tools. Nobody touches the good tools.",
    behavior: { trigger: "pendingPlace", note: "pop-ups wait on the Debug Bar opening its doors" },
  },
];

// ---------- VARIANT SLOTS (place → primary variant) ----------

export const VARIANT_SLOTS = [
  { placeId: "spawnPoint", placeLabel: "Spawn Point", path: "/", variantId: "greeter-mika", note: "a greeter welcomes here; others visit by portal, moon, and dawn" },
  { placeId: "hexchange", placeLabel: "Hexchange District", path: "/hexchange", variantId: "cobblestone-mika", note: "a guide works the street; receipts, kazoos & lost things follow" },
  { placeId: "witchHex", placeLabel: "Witch Better Have My Hex", path: "/hexchange/witch-better-have-my-hex", variantId: "aura-mika", note: "a customer variant shops here — staff is Mikachu's cast" },
  { placeId: "riftCafe", placeLabel: "Rift Café", path: "/hexchange/rift-cafe", variantId: "regular-mika", note: "Nox runs the café (People); Regular Mika not cast in yet — Mikachu Dec 22" },
  { placeId: "radioStudio", placeLabel: "Velvet Rift Radio 112.9 FM", path: "/radio", variantId: "dj-mika", note: "a DJ is on air — name withheld by the static itself; dedications, static & mixtapes share the frequency" },
  { placeId: "chaosShop", placeLabel: "Cosmic Chaos Shop", path: "/shop", variantId: "chaos-mika", note: "browsing variants drift through — the shop is Mikachu's cast's" },
  { placeId: "grudgeLibrary", placeLabel: "The Grudge Library", path: "/grudge-library", variantId: "librarian-mika", note: "Ink runs the library; visiting variants haunt the stacks and margins" },
  { placeId: "check-out-game", placeLabel: "The Check Out — Night Shift", path: "/apps/the-check-out", variantId: "og-mikachu", note: "the founder is on shift; camera cameos reported" },
  { placeId: "world", placeLabel: "The World (Mikaverse.exe)", path: "/world", variantId: "cartographer-mika", note: "a cartographer roams; the Eternal watches" },
  { placeId: "desktop", placeLabel: "Mikaverse OS Desktop", path: "/", variantId: "desktop-mika", note: "a resident lives here; rare visitors pass through" },
  { placeId: "debugBar", placeLabel: "The Debug Bar", path: null, variantId: null, note: "the Debug Bar hums behind a door that hasn't introduced itself yet — Reese filed under People" },
  { placeId: "codex", placeLabel: "The Codex", path: "/codex", variantId: "mika-no-29", note: "the twenty-ninth keeps the count here" },
];

// ---------- helpers ----------

export const ALL_CITIZENS = [...CODEX_VARIANTS, ...PEOPLE_OF_THE_VERSE];

export function citizenById(id) {
  return ALL_CITIZENS.find((c) => c.id === id) || null;
}

const NON_POPUP_TRIGGERS = new Set(["in-game", "registryOnly", "pendingPlace", "cctv"]);

// Citizens who can pop up at a place via the scene host.
// (CCTV / in-game cameos are wired by the game; the Codex
// portal call can still meet them.)
export function popupsForPlace(placeId) {
  const slot = VARIANT_SLOTS.find((s) => s.placeId === placeId);
  return ALL_CITIZENS.filter((c) => {
    if (!c.lines?.length) return false;
    if (NON_POPUP_TRIGGERS.has(c.behavior.trigger)) return false;
    return c.home.placeId === placeId || slot?.variantId === c.id;
  });
}

export const MEETABLE_CITIZENS = ALL_CITIZENS.filter((c) => c.lines?.length > 0);
export const MEETABLE_VARIANTS = CODEX_VARIANTS.filter((c) => c.lines?.length > 0);

export const CODEX = {
  label: "The Codex",
  title: "C:\\Mikaverse\\Codex.exe",
  path: "/codex",
  glyph: "book",
  blurb:
    "the Codex holds what the Mikaverse knows — every Mika variant, every citizen of the Verse, filed. variants pop up in their home places; meet them out there, Glitch.",
};
