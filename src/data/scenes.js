// ============================================================
// VISUAL LOCATION SCENES (Phase 5) — data for the places a
// Glitch can SEE and step into. Every line below is either
// quoted from Mikachu's lore files (Archive v2.1, the
// Hexchange + Check Out handoffs, her character files via
// locations.js) or clearly-marked placeholder flavor in her
// voice — hers to expand. No invented canon: where her lore
// stops, the text says "story loading."
//
// Hotspot shape:
//   id        unique per scene (discovery id = `scene:<scene>:<id>`)
//   label     short name shown on the hotspot chip
//   x, y      position in the scene, % of scene box (0-100)
//   heading   dialogue-card heading when poked
//   body      dialogue-card text (string) — or `lines` (array,
//             rotates one per poke) for characters
//   to        optional route to enter (renders an "enter" button)
//   href      optional external URL (renders an external button)
//   action    optional named interaction the page handles
//             (e.g. "snappy", "sit", "whisper", "tune", "mixtape")
//   discovery false = poking it doesn't count as a discovery
//             (default true)
//   glyph     PixelIcon glyph for the chip
// ============================================================

export const SCENES = {
  // ----------------------------------------------------------
  // HEXCHANGE DISTRICT — the cobblestone street.
  // ----------------------------------------------------------
  hexchange: {
    id: "hexchange",
    name: "Hexchange District",
    title: "C:\\Mikaverse\\Hexchange\\Street.exe",
    glyph: "hex",
    intro:
      "a shifting cobblestone street between dimensions. shops appear and disappear; the cobblestones notice your feelings. pick a door, Glitch.",
    backTo: { to: "/world", label: "← back to the world" },
    hotspots: [
      {
        id: "witch-hex",
        label: "Witch Better Have My Hex",
        glyph: "sparkle",
        x: 16,
        y: 52,
        heading: "Witch Better Have My Hex ✦",
        body: "a magical retail shop specializing in petty enchantments, emotional recovery, and supernatural beauty products. the sign is sparkling. somebody inside is being dramatic, correctly.",
        to: "/hexchange/witch-better-have-my-hex",
        toLabel: "step inside",
      },
      {
        id: "velvet-hexchange",
        label: "The Velvet Hexchange",
        glyph: "moon",
        x: 34,
        y: 46,
        heading: "The Velvet Hexchange ✦",
        body: "elegant, mysterious, romantic supernatural fashion. the window display is doing something with velvet and candlelight that feels personal. interior loading… Mikachu's still writing this one.",
      },
      {
        id: "rift-cafe",
        label: "Rift Café",
        glyph: "cup",
        x: 52,
        y: 54,
        heading: "Rift Café ✦",
        body: "a café on the Rift side of the district. warm light, warmer cups. story loading… Mikachu's still writing this one — but the chairs work.",
        to: "/hexchange/rift-cafe",
        toLabel: "step inside",
      },
      {
        id: "hex-dagger",
        label: "Hex & Dagger",
        glyph: "star",
        x: 68,
        y: 47,
        heading: "Hex & Dagger ✦",
        body: "a Hexchange storefront. the dagger in the sign looks decorative. probably. interior loading… Mikachu's still writing this one.",
      },
      {
        id: "curio-cradle",
        label: "Curio Cradle",
        glyph: "crystal",
        x: 82,
        y: 55,
        heading: "Curio Cradle ✦",
        body: "curios, cradled. something in the window is glowing in a way that suggests it chose you. interior loading… Mikachu's still writing this one.",
      },
      {
        id: "gallery-echoes",
        label: "Gallery of Echoes",
        glyph: "frame",
        x: 44,
        y: 34,
        heading: "Gallery of Echoes ✦",
        body: "a gallery where the echoes hang around. your footsteps come back a half-second late here, like the room is thinking it over. interior loading… Mikachu's still writing this one.",
      },
      {
        id: "the-stitch",
        label: "The Stitch…",
        glyph: "thread",
        x: 26,
        y: 32,
        heading: "The Stitch That Shouldn't Be Unraveled ✦",
        body: "some stitches hold more than fabric. Threadlight's grief is in the seams of this whole district — this shop just doesn't pretend otherwise. interior loading… Mikachu's still writing this one.",
      },
      {
        id: "linen-labyrinth",
        label: "The Linen Labyrinth",
        glyph: "maze",
        x: 62,
        y: 33,
        heading: "The Linen Labyrinth ✦",
        body: "two names sit in the archive — The Linen Labyrinth and the Labyrinth of Echoed Souls — and Mika hasn't decided how they relate yet. for now: a mysterious, unresolved place. wander carefully.",
      },
      {
        id: "grudge-library",
        label: "The Grudge Library",
        glyph: "castle",
        x: 50,
        y: 16,
        heading: "The Grudge Library ✦",
        body: "school, library, and portal doors, looming at the end of the street like it knows your reading history. mind how you enter, Glitch.",
        to: "/grudge-library",
        toLabel: "enter the library",
      },
      {
        id: "check-out",
        label: "The Check Out",
        glyph: "store",
        x: 91,
        y: 38,
        heading: "The Check Out ✦",
        body: "the neon corner. nobody knows where it came from — one day it simply appeared. you can find anything inside The Check Out. everything has a price.",
        to: "/check-out",
        toLabel: "go in (probably)",
      },
      {
        id: "mirror",
        label: "a shop-window mirror",
        glyph: "moon",
        x: 8,
        y: 36,
        heading: "the mirror ✦",
        body: "for a second, the reflection is wearing something you don't own — stitched from threads of futures somebody imagined once. Threadlight still exists somewhere in this district, appearing through mirrors, clothing, and mysterious occurrences. then it's just you again. probably.",
      },
      {
        id: "cobblestones",
        label: "the cobblestones",
        glyph: "sparkle",
        x: 50,
        y: 84,
        heading: "the cobblestones ✦",
        body: "the street shifts under your feet — gently, like it's making room. buildings shift here. shops appear and disappear. the district is alive, and it isn't evil. it's simply… off.",
      },
    ],
  },

  // ----------------------------------------------------------
  // WITCH BETTER HAVE MY HEX — interior.
  // Staff + products are her lore; dialogue is placeholder
  // flavor in her voice, hers to expand.
  // ----------------------------------------------------------
  witchHex: {
    id: "witch-hex",
    name: "Witch Better Have My Hex",
    title: "C:\\Mikaverse\\Hexchange\\WitchBetterHaveMyHex.exe",
    glyph: "sparkle",
    intro:
      "petty enchantments, emotional recovery, supernatural beauty. the air smells like lipstick and consequences.",
    backTo: { to: "/hexchange", label: "← back to the street" },
    hotspots: [
      {
        id: "petty",
        label: "Petty LaBelle",
        glyph: "star",
        x: 50,
        y: 34,
        heading: "Petty LaBelle ✦",
        lines: [
          "“Welcome in, darling. I'm Petty LaBelle — manager, floating skull, and perpetually correct. Mind the intern.”",
          "“That color you're wearing? A choice. A brave one. We have a hex for that.”",
          "“Everything in this shop is petty, enchanted, or both. Like me. I'm both.”",
          "“Snappy will read your aura at checkout. Don't argue with the register, darling. The register wins.”",
        ],
        note: "placeholder lines — Mikachu's still writing Petty's full script.",
      },
      {
        id: "hexa",
        label: "Hexa · Intern #17",
        glyph: "sparkle",
        x: 24,
        y: 58,
        heading: "Hexa — Intern #17 ✦",
        lines: [
          "“Hi! I'm Hexa, intern number seventeen! Please don't touch anything glowing, humming, or whispering your name.”",
          "“That shelf? I enchanted it by accident. It only falls over when someone lies near it now. Workplace incident number… I've lost count.”",
          "“Petty says I'm 'a magical workplace incident with great hair.' I choose to take that as a compliment.”",
        ],
        note: "placeholder lines — Mikachu's still writing Hexa's full script.",
      },
      {
        id: "snappy",
        label: "Snappy",
        glyph: "coin",
        x: 76,
        y: 62,
        heading: "Snappy ✦",
        action: "snappy",
        actionLabel: "get your aura credit score",
        body: "a sentient cash register. it reads customers' aura credit scores and gives unsolicited advice. it is already looking at you.",
        note: "placeholder readings — Mikachu's still writing Snappy's full script.",
      },
      {
        id: "malice-mauve",
        label: "Malice Mauve lipstick",
        glyph: "sparkle",
        x: 14,
        y: 40,
        heading: "Malice Mauve ✦",
        body: "lipstick, mauve, malicious. for saying the thing you were only thinking, beautifully. story loading… Mikachu's still writing the product lore.",
      },
      {
        id: "return-hoodie",
        label: "Return to Sender hoodie",
        glyph: "moon",
        x: 36,
        y: 40,
        heading: "Return to Sender hoodie ✦",
        body: "emotional recovery, wearable. whatever they sent you goes back — postage paid by karma. story loading… Mikachu's still writing the product lore.",
      },
      {
        id: "crybaby-choker",
        label: "Crybaby Choker",
        glyph: "star",
        x: 62,
        y: 40,
        heading: "Crybaby Choker ✦",
        body: "for crying pretty and meaning it. the gem changes color with your mood, which is rude of it, honestly. story loading… Mikachu's still writing the product lore.",
      },
      {
        id: "receipt-kit",
        label: "$4.44 Receipt Spell Kit",
        glyph: "coin",
        x: 86,
        y: 42,
        heading: "$4.44 Receipt Spell Kit ✦",
        body: "proof of purchase, proof of everything. keep the receipt, Glitch — in this district, receipts are evidence and sometimes spells. story loading… Mikachu's still writing the product lore.",
      },
      {
        id: "pentacle-nails",
        label: "Pentacle Press-On Nails",
        glyph: "sparkle",
        x: 50,
        y: 76,
        heading: "Pentacle Press-On Nails ✦",
        body: "supernatural beauty, press-on edition. five little pentacles, zero salon small talk. story loading… Mikachu's still writing the product lore.",
      },
    ],
    // Snappy's aura readings — placeholder flavor, hers to expand.
    snappyReadings: [
      { score: "✦✦✦✦☆ aura credit: 712", advice: "Snappy: “Solid aura. A little overdrawn on sleep, but who's counting. Me. I'm counting. Go to bed earlier, Glitch.”" },
      { score: "✦✦✦☆☆ aura credit: 638", advice: "Snappy: “You've been spending energy on people who don't tip. Budget your sparkle. That's financial advice and a threat.”" },
      { score: "✦✦✦✦✦ aura credit: 801", advice: "Snappy: “Immaculate. Whatever you're doing, do it louder. Also drink water — I can see the dehydration from here.”" },
      { score: "✦✦☆☆☆ aura credit: 529", advice: "Snappy: “Rough patch, huh. Your aura's been through it. Good news: it rebuilds. Bad news: I'm still charging you full price. Emotional recovery aisle is that way.”" },
      { score: "✦✦✦☆☆ aura credit: 664", advice: "Snappy: “A mysterious charge on your aura. Someone's been thinking about you. Hard. Check your mirrors, Glitch.”" },
    ],
  },

  // ----------------------------------------------------------
  // RIFT CAFÉ — interior. Lore is thin on purpose ("story
  // loading"); the scene is a cozy shell hers to fill.
  // ----------------------------------------------------------
  riftCafe: {
    id: "rift-cafe",
    name: "Rift Café",
    title: "C:\\Mikaverse\\Hexchange\\RiftCafe.exe",
    glyph: "cup",
    intro:
      "candlelight, warm cups, and the Rift humming somewhere under the floorboards. sit a while, Glitch.",
    backTo: { to: "/hexchange", label: "← back to the street" },
    hotspots: [
      {
        id: "menu",
        label: "the menu board",
        glyph: "scroll",
        x: 50,
        y: 24,
        heading: "the menu board ✦",
        body: "today's specials are written in chalk and something that might be starlight. the prices change depending on how the Rift feels about you. menu loading… Mikachu's still writing what's actually served here.",
      },
      {
        id: "window-seat",
        label: "the window seat",
        glyph: "frame",
        x: 16,
        y: 56,
        heading: "the window seat ✦",
        action: "sit",
        actionLabel: "sit a while",
        body: "the best seat in the district. Hexchange drifts past the glass — cobblestones, lamplight, somebody's grief still hanging in the air.",
        note: "placeholder moments — Mikachu's still writing the café's story.",
      },
      {
        id: "counter",
        label: "the counter",
        glyph: "cup",
        x: 82,
        y: 58,
        heading: "the counter ✦",
        body: "steam, candlelight, and cups that refill when you're not looking. who runs this place? story loading… Mikachu's still writing this one.",
      },
      {
        id: "rift-glow",
        label: "the glow under the floor",
        glyph: "sparkle",
        x: 50,
        y: 82,
        heading: "the Rift, humming ✦",
        body: "the floorboards glow faintly at the seams. the Velvet Rift runs close under this side of the district — you can feel 112.9 in your teeth if you stand still long enough.",
      },
      {
        id: "corner-booth",
        label: "the corner booth",
        glyph: "moon",
        x: 34,
        y: 70,
        heading: "the corner booth ✦",
        body: "somebody carved initials into this table, then somebody else carved a tiny moon over them. romance, comedy, mystery — the district does all three. story loading… Mikachu's still writing whose initials those are.",
      },
    ],
    sitMoments: [
      "you sit. the cup in front of you is exactly the temperature of being understood. outside, the cobblestones rearrange themselves into a slightly kinder street.",
      "you sit. a song you almost recognize drifts in from nowhere — 112.9, probably. the candle flames lean toward you like they're listening.",
      "you sit. for one whole minute, nothing in the Mikaverse needs anything from you. rest is productive too, Glitch.",
      "you sit. the window fogs, and in the fog, for a second, a thread of gold light — somebody's future, somebody's grief, stitched into the glass. then it's just steam again.",
    ],
  },

  // ----------------------------------------------------------
  // GRUDGE LIBRARY — interior.
  // ----------------------------------------------------------
  grudgeLibrary: {
    id: "grudge-library",
    name: "The Grudge Library",
    title: "C:\\Mikaverse\\GrudgeLibrary\\Inside.exe",
    glyph: "castle",
    intro:
      "school, library, and portal doors. the shelves are taller than the building. mind how you enter — choices matter here.",
    backTo: { to: "/hexchange", label: "← back to the street" },
    hotspots: [
      {
        id: "shelves",
        label: "the towering shelves",
        glyph: "book",
        x: 18,
        y: 44,
        heading: "the shelves ✦",
        body: "books stacked past the ceiling the building admits to having. every grudge ever held is catalogued somewhere in here — that's the rumor, anyway. story loading… Mikachu's still writing what's actually on these shelves.",
      },
      {
        id: "portal",
        label: "the purple portal",
        glyph: "portal",
        x: 50,
        y: 52,
        heading: "the portal door ✦",
        body: "it hums the color purple. portal doors are how this place connects to everywhere else — and why entering carelessly is a choice with consequences. story loading… Mikachu's still writing where this one leads.",
      },
      {
        id: "reading-table",
        label: "the reading table",
        glyph: "scroll",
        x: 76,
        y: 66,
        heading: "the reading table ✦",
        body: "one book lies open, face-down, mid-chapter — somebody left in a hurry, or somebody is still here. the candle hasn't burned down at all. story loading… Mikachu's still writing this one.",
      },
      {
        id: "whisper",
        label: "the quiet between shelves",
        glyph: "moon",
        x: 50,
        y: 80,
        heading: "shhh… ✦",
        action: "whisper",
        actionLabel: "whisper something",
        body: "the library is listening the way libraries do — which is to say, completely. whisper something and see what it gives back.",
        note: "placeholder whispers — Mikachu's still writing the library's voice.",
      },
      {
        id: "window",
        label: "the tall window",
        glyph: "frame",
        x: 84,
        y: 30,
        heading: "the tall window ✦",
        body: "Hexchange below, the Velvet Rift beyond, and the radio tower blinking somewhere past the rooftops. from up here the whole district looks stitched together — because it was.",
      },
    ],
    whispers: [
      "the shelves whisper back: “you're doing better than you think, Glitch.”",
      "a page turns itself, somewhere far above you. the sound is almost a word. almost.",
      "the library whispers: “every grudge you put down makes room for a story. choose carefully what you carry.”",
      "dust falls in a shape like a tiny crescent moon. the library approves of you, probably.",
      "the whisper comes back in your own voice, half a second late: “…keep going.”",
    ],
  },

  // ----------------------------------------------------------
  // COSMIC CHAOS SHOP — interior.
  // ----------------------------------------------------------
  chaosShop: {
    id: "chaos-shop",
    name: "Mikachu's Cosmic Chaos Shop of Wonders",
    title: "C:\\Mikaverse\\CosmicChaosShop\\Inside.exe",
    glyph: "storm",
    intro:
      "cosmic chaos, wonders included. mind the lightning — the storm cloud over the counter is load-bearing.",
    backTo: { to: "/world", label: "← back to the world" },
    hotspots: [
      {
        id: "kat",
        label: "Kat, the shopkeeper",
        glyph: "coin",
        x: 50,
        y: 40,
        heading: "Katrinka “Kat” — The Money Witch ✦",
        lines: [
          "“Don't touch my scissors, my dog, or my schedule.”",
          "“Get up, you're too powerful to spiral today.”",
          "Kat makes her own coin, makes her own butter, and will respectfully drag you into success. Every butter, juice, or tail-trim is laced with a protective prayer.",
        ],
        note: "Kat's lines are from Mikachu's character file; her full story is still loading.",
      },
      {
        id: "zion",
        label: "Zion",
        glyph: "paw",
        x: 30,
        y: 66,
        heading: "Zion ✦",
        body: "German Shepherd, aura reader — barks only when someone's intentions ain't right. he has not barked at you. that's a compliment, Glitch.",
      },
      {
        id: "romeo",
        label: "Romeo",
        glyph: "star",
        x: 70,
        y: 66,
        heading: "Romeo ✦",
        body: "bearded dragon, lil' desert king — beloved, and missed. in the Mikaverse his sunny spot by the counter stays his, warm light and all. some presences don't leave just because they crossed over.",
      },
      {
        id: "shelves",
        label: "the wonder shelves",
        glyph: "sparkle",
        x: 14,
        y: 42,
        heading: "the wonder shelves ✦",
        body: "wonders, loading in. the real shelves live on Gumroad — transmissions, wallpapers, tarot, mixtape kits, and whatever Mikachu cooks up next. some are still drafts brewing; the shop doesn't fake a listing.",
        href: "https://mikachu29.gumroad.com",
        hrefLabel: "browse the real shelves on Gumroad",
      },
      {
        id: "book-corner",
        label: "the book corner",
        glyph: "book",
        x: 86,
        y: 42,
        heading: "silly little feelings ✦",
        body: "silly little thoughts, poems, and realizations — for the girls who cry quietly in their car and still laugh out loud later. by Kai Silomar, from the book corner.",
        href: "https://mikachu29.gumroad.com/l/dwcfo",
        hrefLabel: "read it on Gumroad",
      },
      {
        id: "storm-cloud",
        label: "the storm cloud",
        glyph: "storm",
        x: 50,
        y: 16,
        heading: "the storm cloud ✦",
        body: "pixel storm cloud, crescent moon, lightning bolt — the shop's whole personality, floating over the counter. the storm cloud is real though. mind the lightning.",
      },
    ],
  },

  // ----------------------------------------------------------
  // VELVET RIFT RADIO 112.9 — the studio.
  // ----------------------------------------------------------
  radioStudio: {
    id: "radio-studio",
    name: "Velvet Rift Radio 112.9 FM",
    title: "C:\\Mikaverse\\VelvetRiftRadio\\Studio.exe",
    glyph: "radio",
    intro:
      "the Velvet Rift Radio Station — listen to radio from around the Mikaverse, or make a friend an old-school mixtape. the signal is imaginary but immaculate.",
    backTo: { to: "/world", label: "← back to the world" },
    hotspots: [
      {
        id: "mic",
        label: "the microphone",
        glyph: "signal",
        x: 50,
        y: 44,
        heading: "the mic ✦",
        body: "the DJ's chair is empty and the mic is warm. whose voice runs 112.9? story loading… Mikachu's still writing this one — the name's in her files somewhere.",
      },
      {
        id: "on-air",
        label: "the ON AIR sign",
        glyph: "star",
        x: 50,
        y: 18,
        heading: "ON AIR ✦",
        action: "tune",
        actionLabel: "tune in / pause",
        body: "112.9 FM — VRFM, The Velvet Rift / The Void. dawn-fm daydreams and glitch pop for night owls.",
      },
      {
        id: "turntable",
        label: "the turntable",
        glyph: "coin",
        x: 22,
        y: 64,
        heading: "the turntable ✦",
        action: "tune",
        actionLabel: "tune in / pause",
        body: "vinyl crackle, lo-fi chords, static & stardust. side B is where the truths live.",
      },
      {
        id: "mixtape-desk",
        label: "the mixtape desk",
        glyph: "scroll",
        x: 78,
        y: 64,
        heading: "the mixtape desk ✦",
        action: "mixtape",
        actionLabel: "make a mixtape",
        body: "CDs, cassettes, a sharpie with opinions. make a friend an old-school mixtape — everything customizable, everything sendable.",
        href: "https://mikachu29.gumroad.com/l/qihrbl",
        hrefLabel: "get the Mixtape Kit",
      },
      {
        id: "window",
        label: "the studio window",
        glyph: "frame",
        x: 84,
        y: 30,
        heading: "the studio window ✦",
        body: "the whole Mikaverse, lit up and listening. somewhere out there, a Glitch is hearing exactly the song they needed. that's the job.",
      },
      {
        id: "tower",
        label: "the tower light",
        glyph: "signal",
        x: 14,
        y: 30,
        heading: "the tower ✦",
        body: "the tower blinks over the rooftops — 112.9, always. the hidden dial out in the world tunes to the same signal.",
      },
    ],
  },

  // ----------------------------------------------------------
  // SPAWN POINT — the arrival plaza.
  // ----------------------------------------------------------
  spawnPoint: {
    id: "spawn-point",
    name: "Spawn Point",
    title: "C:\\Mikaverse\\SpawnPoint\\Plaza.exe",
    glyph: "portal",
    intro:
      "welcome to the starscape. this is where every Glitch spawns in — a safe place to start.",
    backTo: { to: "/world", label: "enter the world →" },
    hotspots: [
      {
        id: "portal",
        label: "the Portals doorway",
        glyph: "portal",
        x: 50,
        y: 42,
        heading: "the doorway ✦",
        body: "gold crescent, purple script, a door made of light. every Glitch arrives through some version of this door — yours is still warm. the desktop is just the beginning; the world is through Mikaverse.exe.",
        to: "/world",
        toLabel: "run Mikaverse.exe",
      },
      {
        id: "orb",
        label: "the transmission orb",
        glyph: "signal",
        x: 24,
        y: 34,
        heading: "incoming transmission ✦",
        action: "transmission",
        actionLabel: "catch another",
        body: "transmission: you're doing better than you think, Glitch.",
        note: "transmissions rotate — Mikachu's still writing more.",
      },
      {
        id: "chica",
        label: "Chica on patrol",
        glyph: "paw",
        x: 76,
        y: 62,
        heading: "Chica ✦",
        body: "tiny pegasus unicorn, professional sidekick, currently on patrol. her real story is loading… Mikachu's still writing this one.",
      },
      {
        id: "signpost",
        label: "the signpost",
        glyph: "scroll",
        x: 82,
        y: 36,
        heading: "the signpost ✦",
        body: "arrows point everywhere: Hexchange District, the Grudge Library, Velvet Rift Radio, the Chaos Shop. choices matter here — who you meet depends on the way you go.",
      },
      {
        id: "stars",
        label: "the starscape",
        glyph: "star",
        x: 14,
        y: 66,
        heading: "the starscape ✦",
        body: "black, purple, gold, and sparkle — the Mikaverse sky. rest is productive too. the starscape will wait.",
      },
      {
        // Memorial (Dec 17, 2026): Luna and Romeo both passed
        // within the past year. Their in-world presence is
        // honoring in tone — Luna keeps her badge and her
        // judgment (confirmed canon, with love); Romeo keeps
        // his sunny spot with Kat.
        id: "memorial",
        label: "for Luna & Romeo",
        glyph: "moon",
        x: 36,
        y: 74,
        heading: "for Luna & Romeo ✦",
        body: "two small candles that never quite burn down, and a gold badge-star hung where the light catches it. Luna — detective, judgy, loyal, smarter than all of us — and Romeo, lil' desert king. they will be missed, and in the Mikaverse they are never really gone: the badge stays on duty, the sunny spot stays warm. rest easy, babies. ✦",
      },
      {
        // Coming-soon hook (Dec 17, 2026): Mikachu's kids'
        // mystery-dogs crew with powers, led by Luna. Details
        // (including a new dog) are hers to give later — this
        // notice board is just the door left ajar.
        id: "puppy-patrol",
        label: "the notice board",
        glyph: "paw",
        x: 64,
        y: 76,
        heading: "the notice board ✦",
        body: "a corkboard by the plaza path, pinned with paw-print flyers: “MYSTERY DOGS — CASES WANTED. powers welcome. snacks provided.” the crew is still assembling, and their leader's badge is already polished. coming soon — Mikachu's still writing this one.",
      },
    ],
  },
};

export const SCENE_LIST = Object.values(SCENES);
