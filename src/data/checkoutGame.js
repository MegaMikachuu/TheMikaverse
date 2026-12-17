// ============================================================
// THE CHECK OUT — the night shift game (Phase 6 rebuild).
//
// Mikachu's visual novel, rebuilt inside the Mikaverse from
// her V.2 playthrough notes + her Check Out lore handoff
// (Dec 17, 2026). Everything story-shaped lives HERE so she
// can expand it without touching the engine:
//
//   NODES      the story graph (dialogue + choices)
//   EMAILS     the sketchy break-room inbox (new in rebuild)
//   TASKS      Shift Task popups (Accept works now, promise)
//   ENCOUNTERS random store weirdness between hub trips
//   ENDINGS    dawn / Rosa / ritual / the store wins
//   ITEMS      inventory definitions
//
// Text tokens: {name} becomes the Glitch's saved name.
// Choice icons: heart = Light · skull = Shadow ·
//               lock = gated · sparkle = mystical · plain.
// Effects: { xp, sanity, align, item, removeItem, minutes,
//            flags: { key: value | "+1" }, log, sound }
// Requires: { item, flag, notFlag, level, ability,
//             flagGte: [key, n], clockAfter, sanityBelow,
//             alignGte, alignLte }
// goto: a node id, "@hub", "@email", "@return" (encounters),
//       or "@ending:<id>".
// ============================================================

export const ITEMS = {
  "energy-drink": {
    label: "Energy Drink",
    glyph: "⚡",
    blurb: "Tastes like static and ambition. Restores sanity when used.",
    usable: true,
    useEffects: { sanity: 20, log: "You drank the Energy Drink. Your reflection blinked first, but you feel steadier." },
  },
  "store-keys": {
    label: "Store Keys",
    glyph: "🗝",
    blurb: "Heavy. Warm. One key is shaped like a tooth.",
  },
  "strange-coin": {
    label: "Strange Coin",
    glyph: "◉",
    blurb: "Heads: a door. Tails: also a door, but it's open.",
  },
  receipt: {
    label: "Future Receipt",
    glyph: "🧾",
    blurb: "Printed warm, dated next week, itemizing a purchase you haven't made. Total: 1 MEMORY.",
  },
  "ritual-items": {
    label: "Ritual Items",
    glyph: "✦",
    blurb: "Chalk, salt, a candle that burns downward, and something wrapped in receipt paper.",
  },
  "pudding-cup": {
    label: "Last Pudding Cup",
    glyph: "🍮",
    blurb: "The exact flavor somebody has been buying for years. For someone who isn't here anymore.",
  },
  contract: {
    label: "Don's Contract",
    glyph: "📜",
    blurb: "Signed in something that is definitely not ink. The store's copy. There is always a store's copy.",
  },
};

export const SANITY_STAGES = [
  { min: 80, id: "stable", label: "Stable" },
  { min: 60, id: "unsettled", label: "Unsettled" },
  { min: 40, id: "fractured", label: "Fractured" },
  { min: 20, id: "distorted", label: "Distorted" },
  { min: 0, id: "shattered", label: "Shattered" },
];

export function sanityStage(sanity) {
  return SANITY_STAGES.find((s) => sanity >= s.min) || SANITY_STAGES[4];
}

export function levelFor(xp) {
  return 1 + Math.floor(xp / 60);
}

export function tierFor(level) {
  if (level >= 8) return "Oblivion";
  if (level >= 5) return "Bloodlight";
  return "Whisper";
}

export function alignLabel(align) {
  if (align <= -6) return "Shadow";
  if (align <= -2) return "Shadow-leaning";
  if (align < 2) return "Undecided";
  if (align < 6) return "Light-leaning";
  return "Light";
}

// Mikachu, your guide. Playful. Menacing. Allegiance: hers.
export const MIKACHU_POOL = {
  stable: [
    "Okay Glitch, ground rules: I float, you walk, the store does whatever it wants. Teamwork.",
    "Smell that? Floor cleaner and destiny. Mostly floor cleaner.",
    "You're doing great. The store hasn't even started flirting with you yet.",
  ],
  unsettled: [
    "Did that aisle just get longer, or are you just happy to see it? …It's longer.",
    "Stay cute, stay moving. The store gets ideas about people who stand still.",
    "I would tell you not to worry, but lying makes my wings itch.",
  ],
  fractured: [
    "Hey. Hey hey hey. Eyes on me. The shelves are not that interesting. I checked. Twice.",
    "You're hearing the hum in your teeth now, right? That's just the store clearing its throat.",
    "Fun fact: nobody has ever clocked out of here on time. Fun fact two: some people clock out eventually.",
  ],
  distorted: [
    "Glitch. GLITCH. Whatever the freezer just showed you, it was showing off. Don't let it win.",
    "I am legally not allowed to say 'run,' so instead I will say: cardio is a beautiful hobby.",
    "The store is doing the thing where it pretends to be a store. It's very convincing. Don't be convinced.",
  ],
  shattered: [
    "Okay, new plan: we find the dawn, we walk into it, we never speak of the pudding aisle again.",
    "You are still you. Say it back. The store hates that.",
    "If your name starts sounding like a suggestion instead of a fact, come find me. I'll say it right.",
  ],
};

export const NODES = {
  // ------------------------------------------------ exterior
  exterior: {
    scene: "exterior",
    chip: "STORE EXTERIOR",
    sprite: null,
    lines: [
      { who: "narrator", text: "22:00. THE CHECK OUT glows dusk-purple against a street that was not this empty a minute ago. Under the buzzing neon, an older painted name fades on the brick: CORNER PROVISIONS. The sign flickers: open (probably)." },
      { who: "narrator", text: "Nobody remembers this store being built. It simply appeared one day, operating as though it had always belonged. Tonight, {name}, it hired you." },
      { who: "mikachu", text: "Hi. I'm Mikachu. I'll be your guide, your narrator, and your legally-distinct-from-a-conscience. Clock in, Glitch." },
    ],
    choices: [
      { id: "ext-enter", label: "Push open the door", icon: "plain", goto: "don_intro", effects: { xp: 5, minutes: 2, sound: "doorBell", log: "Shift started. The bell rang before you touched the door." } },
      { id: "ext-look", label: "Look at the store a moment longer", icon: "sparkle", goto: "exterior_look", once: true, effects: { xp: 10, sanity: -2, minutes: 5 } },
    ],
  },
  exterior_look: {
    scene: "exterior",
    chip: "STORE EXTERIOR",
    sprite: null,
    lines: [
      { who: "narrator", text: "The windows show aisles. The aisles show more aisles. Somewhere in there, a freezer hums a note your teeth recognize." },
      { who: "narrator", text: "The building sits on something older — ley lines, an ancient site, a grudge with good parking. The store is alive. It has moods. Tonight it is… curious." },
      { who: "mikachu", text: "It feeds on loneliness, by the way. So. You know. Don't be lonely in there. Be interesting instead." },
    ],
    choices: [
      { id: "extlook-enter", label: "Push open the door", icon: "plain", goto: "don_intro", effects: { xp: 5, minutes: 2, sound: "doorBell", log: "Shift started. The bell rang before you touched the door." } },
    ],
  },

  // ------------------------------------------------ Don intro
  don_intro: {
    scene: "register",
    chip: "REGISTER",
    sprite: "don",
    lines: [
      { who: "narrator", text: "Inside: checkered floors, fluorescent hum, and an older man in an apron and glasses, polishing a counter that is already clean. Don Esteban. Thirty years at this store. The store has opinions about that." },
      { who: "don", text: "New hire. Good. I'm Don Esteban. I don't do tours. I do rules. Three of them. Learn them like your name depends on it — because in here, names are… negotiable." },
      { who: "mikachu", text: "He's not being dramatic. That's his resting face. Listen to the rules, Glitch." },
    ],
    choices: [
      { id: "don-rules", label: "“Tell me the rules.”", icon: "plain", goto: "don_rules", effects: { xp: 10, minutes: 5, flags: { metDon: true } } },
      { id: "don-explore", label: "“I'll figure it out.” (explore the aisles)", icon: "skull", goto: "hub", effects: { xp: 5, align: -1, minutes: 5, flags: { metDon: true }, log: "You skipped the rules. The store noticed. The store always notices." } },
    ],
  },
  don_rules: {
    scene: "register",
    chip: "REGISTER",
    sprite: "don",
    lines: [
      { who: "don", text: "One: never turn off all the lights. Not some. All. The dark in here is not empty, it's just patient." },
      { who: "don", text: "Two: if you hear your name called from storage, don't answer. It won't be me. It won't be anybody. That's the point." },
      { who: "don", text: "Three: beware customers after midnight. Some of them are shopping. Some of them are… browsing. There's a difference, and you'll learn it." },
      { who: "don", text: "Break room's through there — schedule board, coffee, and a computer that gets mail it shouldn't. Rosa's on shift too. Be kind to Rosa. The store wasn't." },
    ],
    choices: [
      { id: "rules-hub", label: "Start the shift", icon: "plain", goto: "hub", effects: { xp: 15, minutes: 5, flags: { heardRules: true }, log: "Don Esteban's three rules: lights, storage, midnight customers." } },
      { id: "rules-ask", label: "“What happened to the last hire?”", icon: "sparkle", goto: "don_last_hire", once: true, effects: { xp: 10, sanity: -3, minutes: 5 } },
    ],
  },
  don_last_hire: {
    scene: "register",
    chip: "REGISTER",
    sprite: "don",
    lines: [
      { who: "don", text: "…He left a journal in storage. Read it if you want. Everyone does, eventually. Just remember: the journal is not a manual. It's a weather report." },
      { who: "mikachu", text: "Translation: the last guy's diary gets real weird at the end. Like, 'capital letters' weird." },
    ],
    choices: [
      { id: "lasthire-hub", label: "Start the shift", icon: "plain", goto: "hub", effects: { xp: 10, minutes: 5, flags: { heardRules: true } } },
    ],
  },

  // ------------------------------------------------ the hub
  hub: {
    scene: "aisles",
    chip: "THE AISLES",
    sprite: "mikachu",
    hub: true,
    lines: [
      { who: "narrator", text: "The aisles hum. Products whisper prices in currencies that are not money. Somewhere, a manager nobody has ever seen is watching through the PA system." },
    ],
    choices: [
      { id: "hub-freezer", label: "Freezer aisle", icon: "plain", goto: "freezer", effects: { minutes: 5 } },
      { id: "hub-snacks", label: "Snack aisle", icon: "plain", goto: "snacks", effects: { minutes: 5 } },
      { id: "hub-stocking", label: "Stocking shelves", icon: "plain", goto: "stocking", effects: { minutes: 5 } },
      { id: "hub-register", label: "The register", icon: "plain", goto: "register", effects: { minutes: 5 } },
      { id: "hub-breakroom", label: "Break room", icon: "plain", goto: "breakroom", effects: { minutes: 5 } },
      { id: "hub-storage", label: "Storage", icon: "plain", goto: "storage", effects: { minutes: 5 } },
      { id: "hub-entrance", label: "Entrance & gum machine", icon: "plain", goto: "entrance", effects: { minutes: 5 } },
      { id: "hub-basement", label: "Basement door", icon: "lock", goto: "basement_door", requires: { item: "store-keys" }, showLocked: true, lockedLabel: "Basement door — locked. Needs Store Keys.", effects: { minutes: 5 } },
    ],
  },

  // ------------------------------------------------ freezer
  freezer: {
    scene: "freezer",
    chip: "FREEZER AISLE",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "The freezer case is colder on the inside. Frost feathers the glass from within, in patterns that are almost symbols. Almost." },
    ],
    choices: [
      { id: "frz-frost", label: "Study the frost symbols", icon: "sparkle", goto: "freezer_frost", effects: { xp: 10, sanity: -3, minutes: 10 } },
      { id: "frz-deep", label: "Look with Shadow Sight", icon: "sparkle", goto: "freezer_deep", requires: { ability: "shadowSight" }, showLocked: true, lockedLabel: "Something is written here — needs Shadow Sight (Lv.3).", effects: { xp: 15, minutes: 10 } },
      { id: "frz-drink", label: "Grab an Energy Drink", icon: "plain", goto: "freezer", once: true, effects: { xp: 5, item: "energy-drink", minutes: 3, log: "Picked up an Energy Drink. The can is cold in a way that feels personal." } },
      { id: "frz-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  freezer_frost: {
    scene: "freezer",
    chip: "FREEZER AISLE",
    sprite: null,
    lines: [
      { who: "narrator", text: "The frost forms a door, a mouth, a door again. Your reflection in the glass is a half-second behind you. It smiles first." },
      { who: "mikachu", text: "Okay that's new. Usually it just does the door thing. You're special, Glitch. Condolences." },
    ],
    choices: [
      { id: "frost-touch", label: "Touch the frost door", icon: "skull", goto: "freezer", effects: { xp: 15, align: -1, sanity: -5, minutes: 5, flags: { frostSeen: true }, sound: "glitchZap", log: "You touched the frost. It touched back, politely." } },
      { id: "frost-leave", label: "Step away from the glass", icon: "heart", goto: "freezer", effects: { xp: 10, align: 1, sanity: 3, minutes: 5, flags: { frostSeen: true } } },
    ],
  },
  freezer_deep: {
    scene: "freezer",
    chip: "FREEZER AISLE",
    sprite: null,
    lines: [
      { who: "narrator", text: "Shadow Sight peels the frost into language: HERE THE STORE KEEPS WHAT IT COULD NOT DIGEST. Below that, smaller: CHECK THE PUDDING. SHE IS STILL WAITING." },
      { who: "mikachu", text: "The freezer is snitching. I respect it. The pudding thing is about the Nurse, probably. Everything's about somebody in here." },
    ],
    choices: [
      { id: "fdeep-back", label: "Back to the freezer aisle", icon: "plain", goto: "freezer", effects: { xp: 10, minutes: 5, flags: { frostRead: true }, log: "Shadow Sight: the freezer keeps what the store could not digest. Check the pudding." } },
    ],
  },

  // ------------------------------------------------ snacks / products
  snacks: {
    scene: "snacks",
    chip: "SNACK AISLE",
    sprite: "products",
    hub: true,
    lines: [
      { who: "narrator", text: "Chips rustle without hands. A chorus of wrappers whispers offers: two-for-one, buy-one-get-one-soul, prices slashed, prices remembered." },
      { who: "products", text: "…{name}… we have your favorite… we have everyone's favorite… that's the trick and the treat…" },
    ],
    choices: [
      { id: "snk-listen", label: "Listen to the Products' deal", icon: "skull", goto: "snacks_deal", effects: { minutes: 5 } },
      { id: "snk-pudding", label: "Find the pudding cups", icon: "sparkle", goto: "snacks_pudding", effects: { minutes: 5 } },
      { id: "snk-ignore", label: "Ignore the whispering. Stock chips.", icon: "heart", goto: "snacks", effects: { xp: 10, align: 1, sanity: 4, minutes: 10, log: "You stocked chips and ignored the chorus. The chorus respects a professional." } },
      { id: "snk-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  snacks_deal: {
    scene: "snacks",
    chip: "SNACK AISLE",
    sprite: "products",
    lines: [
      { who: "products", text: "…a little of your calm for a little of our knowing… fair trade… everything has a price, little Glitch…" },
      { who: "mikachu", text: "For the record: their exchange rate is garbage and their 'knowing' is mostly gossip. But gossip in here is load-bearing." },
    ],
    choices: [
      { id: "deal-trade", label: "Trade calm for knowing", icon: "skull", goto: "snacks", effects: { xp: 25, align: -2, sanity: -10, minutes: 5, flags: { productsDeal: true }, log: "The Products whispered: the register remembers every debt. Even the ones nobody made." } },
      { id: "deal-refuse", label: "“No deals tonight.”", icon: "heart", goto: "snacks", effects: { xp: 10, align: 1, sanity: 2, minutes: 5 } },
    ],
  },
  snacks_pudding: {
    scene: "snacks",
    chip: "SNACK AISLE",
    sprite: null,
    lines: [
      { who: "narrator", text: "One pudding cup remains, in the exact flavor somebody has been buying for years. The shelf tag beneath it reads: RESERVED — NURSE, NIGHTLY, FOREVER." },
    ],
    choices: [
      { id: "pud-take", label: "Take the Last Pudding Cup", icon: "plain", goto: "snacks", once: true, effects: { xp: 10, item: "pudding-cup", minutes: 3, log: "Took the Last Pudding Cup. Somewhere, a loop stutters." } },
      { id: "pud-leave", label: "Leave it. It's reserved.", icon: "heart", goto: "snacks", effects: { xp: 5, align: 1, minutes: 3 } },
    ],
  },

  // ------------------------------------------------ stocking
  stocking: {
    scene: "aisles",
    chip: "STOCKING",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "Aisle 2 is longer than it was this morning. Management is aware. Management is unbothered. The boxes, however, keep arriving." },
    ],
    choices: [
      { id: "stk-work", label: "Stock the shelves", icon: "plain", goto: "stocking", effects: { xp: 12, sanity: 2, minutes: 15, log: "Stocked shelves. Aisle 2 accepted the tribute and shortened slightly." } },
      { id: "stk-walk", label: "Walk Aisle 2 to its end", icon: "sparkle", goto: "stocking_walk", once: true, effects: { xp: 15, sanity: -6, minutes: 20 } },
      { id: "stk-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  stocking_walk: {
    scene: "aisles",
    chip: "AISLE 2 (EXTENDED)",
    sprite: null,
    lines: [
      { who: "narrator", text: "You walk. Cereal, soup, cereal, soup, a door labeled EMPLOYEES ONLY (PROBABLY), cereal, soup — and then the entrance, from behind. You left the store somewhere completely different from where you entered the aisle." },
      { who: "mikachu", text: "Spatial nonsense: 1, Glitch: 0. Shake it off. The store does that to people it likes. And people it doesn't. It's not a reliable metric." },
    ],
    choices: [
      { id: "walk-back", label: "Return to the aisles", icon: "plain", goto: "@hub", effects: { xp: 10, minutes: 5, flags: { aisleWalked: true } } },
    ],
  },

  // ------------------------------------------------ register
  register: {
    scene: "register",
    chip: "REGISTER",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "The register hums. Its display cycles prices in currencies that are not money: TOTAL: $∞.44. CHANGE DUE: YESTERDAY. TOTAL: 1 MEMORY." },
      { who: "narrator", text: "Nobody is standing here. The manager has never been seen. Reaching the checkout, the store reminds you, is not guaranteed." },
    ],
    choices: [
      { id: "reg-receipt", label: "Print a receipt", icon: "sparkle", goto: "register_receipt", once: true, effects: { minutes: 5, sound: "chaChing" } },
      { id: "reg-keys", label: "Press the symbol keys", icon: "sparkle", goto: "register", once: true, effects: { xp: 10, item: "strange-coin", minutes: 5, sound: "chaChing", log: "The symbol keys opened a drawer that shouldn't exist. Inside: a Strange Coin." } },
      { id: "reg-prices", label: "Ask what things cost", icon: "plain", goto: "register_prices", effects: { minutes: 5 } },
      { id: "reg-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  register_receipt: {
    scene: "register",
    chip: "REGISTER",
    sprite: null,
    lines: [
      { who: "narrator", text: "The register prints without being asked twice. The receipt is warm. It is dated next week. It itemizes, in your name: 1× COURAGE, 1× NAME (RENTAL), 1× EXIT (PENDING). Total: 1 MEMORY." },
      { who: "mikachu", text: "A receipt for a purchase you haven't made yet. Either a warning or an invoice. In this store, those are the same document." },
    ],
    choices: [
      { id: "rcpt-take", label: "Take the Future Receipt", icon: "plain", goto: "register", effects: { xp: 15, item: "receipt", minutes: 3, log: "Took the Future Receipt. Total: 1 MEMORY. Due: eventually." } },
      { id: "rcpt-burn", label: "Tear it up", icon: "skull", goto: "register", effects: { xp: 10, align: -1, sanity: -4, minutes: 3, flags: { receiptTorn: true }, log: "You tore the receipt. The register printed another. It has a sense of humor." } },
    ],
  },
  register_prices: {
    scene: "register",
    chip: "REGISTER",
    sprite: null,
    lines: [
      { who: "narrator", text: "The display considers you. Then: COURAGE — 1 SECRET. EXIT — 1 MEMORY. FORGIVENESS — ASK ROSA. DAWN — EARNED, NOT SOLD." },
      { who: "mikachu", text: "Everything has a price, but not everything is for sale. Write that on my tombstone. Actually don't, I'm immortal and busy." },
    ],
    choices: [
      { id: "prices-back", label: "Step back from the register", icon: "plain", goto: "register", effects: { xp: 10, minutes: 3, flags: { pricesSeen: true } } },
    ],
  },

  // ------------------------------------------------ break room
  breakroom: {
    scene: "breakroom",
    chip: "BREAK ROOM",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "Grimy green walls, a melting fluorescent light, coffee that predates you, a TV showing static with ambitions, a schedule board, and a computer blinking with mail it shouldn't have." },
    ],
    choices: [
      { id: "brk-rosa", label: "Talk to Rosa", icon: "plain", goto: "breakroom_rosa", effects: { minutes: 5 } },
      { id: "brk-mail", label: "Check the employee mail terminal", icon: "sparkle", goto: "@email", effects: { minutes: 5 } },
      { id: "brk-tv", label: "Watch the TV", icon: "plain", goto: "breakroom_tv", effects: { minutes: 5 } },
      { id: "brk-schedule", label: "Read the schedule board", icon: "plain", goto: "breakroom_schedule", effects: { minutes: 5 } },
      { id: "brk-coffee", label: "Drink the coffee", icon: "plain", goto: "breakroom", effects: { xp: 5, sanity: 5, minutes: 5, log: "The coffee tasted like 1987 and resolve. Sanity restored, mostly." } },
      { id: "brk-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  breakroom_tv: {
    scene: "breakroom",
    chip: "BREAK ROOM",
    sprite: null,
    lines: [
      { who: "narrator", text: "The TV shows the break room. In the TV, you are sitting exactly where you're sitting — except TV-you looks up, waves, and mouths: 'storage. don't answer.' Then static." },
      { who: "mikachu", text: "Your reflection is ahead of you and it's giving advice. Rude, but useful. The screens here show last Tuesday. Or next one." },
    ],
    choices: [
      { id: "tv-thanks", label: "Wave back. “Thanks, me.”", icon: "heart", goto: "breakroom", effects: { xp: 15, align: 1, sanity: 3, minutes: 5, flags: { tvSeen: true }, log: "TV-you warned you about storage. You thanked yourself. Growth." } },
      { id: "tv-off", label: "Turn the TV off", icon: "skull", goto: "breakroom", effects: { xp: 10, align: -1, sanity: -5, minutes: 5, flags: { tvSeen: true }, sound: "glitchZap", log: "You turned the TV off. The reflection stayed a moment longer than the picture." } },
    ],
  },
  breakroom_schedule: {
    scene: "breakroom",
    chip: "BREAK ROOM",
    sprite: null,
    lines: [
      { who: "narrator", text: "The schedule board lists shifts in three handwritings. Yours, {name}, appears in 1987. And 2003. And next week. Rosa's name appears on every single day, in ink that never dries." },
      { who: "narrator", text: "One name is crossed out so hard the board is scarred: E. MARROW. Under it, in pencil: 'swapped. sorry.'" },
    ],
    choices: [
      { id: "sched-back", label: "Step back from the board", icon: "plain", goto: "breakroom", effects: { xp: 15, sanity: -3, minutes: 5, flags: { scheduleSeen: true }, log: "Schedule board: your name in 1987, 2003, next week. Rosa: every day. E. Marrow: crossed out." } },
    ],
  },
  breakroom_rosa: {
    scene: "breakroom",
    chip: "BREAK ROOM",
    sprite: "rosa",
    lines: [
      { who: "narrator", text: "Rosa, red apron, eyes like she's been awake since a year with no number. She looks at you the way lifeguards look at new swimmers." },
      { who: "rosa", text: "New hire. Okay. Listen to me, because Don gives rules but I give the truth: the store… feeds on loneliness. That's why it keeps us. That's why it keeps me." },
      { who: "rosa", text: "I've tried to leave eleven times. The door opens onto the parking lot, and the parking lot opens onto the door. So now I just… work. And warn people. You're people." },
    ],
    choices: [
      { id: "rosa-kind", label: "“Then we'll get you out. Together.”", icon: "heart", goto: "rosa_talk2", effects: { xp: 15, align: 2, minutes: 10, flags: { rosaTrust: "+1" } } },
      { id: "rosa-ask", label: "“What does it want?”", icon: "plain", goto: "rosa_talk2", effects: { xp: 10, minutes: 10, flags: { rosaTrust: "+1" } } },
      { id: "rosa-cold", label: "“Not my problem. I'm just here for the shift.”", icon: "skull", goto: "breakroom", effects: { xp: 5, align: -2, sanity: -3, minutes: 5, log: "Rosa nodded like she'd heard it before. The store fed a little." } },
    ],
  },
  rosa_talk2: {
    scene: "breakroom",
    chip: "BREAK ROOM",
    sprite: "rosa",
    lines: [
      { who: "rosa", text: "Nobody knows what it wants. That's the worst part. It's not evil, {name}. It's… hungry in a direction. It collects people the way other stores collect coupons." },
      { who: "rosa", text: "Don signed something, years ago. A contract. It's in storage, with the ritual stuff and the last hire's journal. If the contract burned… maybe the door would just be a door. Maybe." },
      { who: "mikachu", text: "Storage. Journal. Contract. Ritual. That's a whole quest line, Glitch. Rosa believes in you, which in this economy is basically a weapon." },
    ],
    choices: [
      { id: "rosa2-plan", label: "“I'll find the contract.”", icon: "heart", goto: "breakroom", effects: { xp: 15, align: 1, minutes: 5, flags: { rosaTrust: "+1", rosaQuest: true }, log: "Rosa's hope: burn Don's contract in storage, and the door might just be a door." } },
      { id: "rosa2-back", label: "Back to the break room", icon: "plain", goto: "breakroom", effects: { xp: 5, minutes: 3 } },
    ],
  },
  rosa_escape: {
    scene: "entrance",
    chip: "ENTRANCE",
    sprite: "rosa",
    lines: [
      { who: "narrator", text: "The contract is ash. The PA system clears a throat it does not have. Rosa stands at the door with her apron in her hands like a flag of surrender — hers, or the store's." },
      { who: "rosa", text: "The parking lot looks… normal. It never looks normal. {name}. If this works, I owe you a sunrise. If it doesn't—" },
      { who: "narrator", text: "She steps through. The bell rings a half-second before she touches the door. Outside, for the first time in years, Rosa laughs — and the sound does not loop back." },
    ],
    choices: [
      { id: "rosaescape-follow", label: "Follow her out. Shift over.", icon: "heart", goto: "@ending:rosa", effects: { xp: 30, align: 2, minutes: 5 } },
      { id: "rosaescape-stay", label: "Stay. Finish your shift your way.", icon: "sparkle", goto: "@hub", effects: { xp: 20, align: 1, minutes: 5, flags: { rosaGone: true }, log: "Rosa is free. The store is quieter now, and somehow hungrier. Your shift continues." } },
    ],
  },

  // ------------------------------------------------ storage
  storage: {
    scene: "storage",
    chip: "STORAGE",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "Boxes stacked like a skyline. A journal on a crate. Keys on a hook. A compartment that is trying very hard to look like wall. From somewhere in the dark, the store practices saying names." },
    ],
    choices: [
      { id: "sto-journal", label: "Read the previous hire's journal", icon: "plain", goto: "storage_journal", effects: { minutes: 5 } },
      { id: "sto-keys", label: "Take the Store Keys", icon: "plain", goto: "storage", once: true, effects: { xp: 15, item: "store-keys", minutes: 3, log: "Took the Store Keys. One is shaped like a tooth. You decide not to think about it." } },
      { id: "sto-contract", label: "Open the wall compartment", icon: "sparkle", goto: "storage_contract", effects: { minutes: 5 } },
      { id: "sto-ritual", label: "Examine the ritual items", icon: "sparkle", goto: "storage_ritual", requires: { flag: "journalRead" }, showLocked: true, lockedLabel: "Wrapped items you can't identify yet — read the journal first.", effects: { minutes: 5 } },
      { id: "sto-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  storage_journal: {
    scene: "storage",
    chip: "STORAGE",
    sprite: null,
    lines: [
      { who: "narrator", text: "Day 1: 'Weird store. Nice people. Rosa's funny.' Day 4: 'Aisle 2 is longer. Don says don't measure it.' Day 9: 'The register printed my name. I didn't tell it my name.'" },
      { who: "narrator", text: "Day 15: 'It feeds on loneliness so I stopped being lonely. I talk to the products now. They talk back in my voice.' Day 21: 'the basement voice knows my name. it knows everyone's name. it collects them like—'" },
      { who: "narrator", text: "Final page. No date. Capital letters, pressed hard enough to tear: I AM THE STORE NOW." },
    ],
    choices: [
      { id: "jrnl-close", label: "Close the journal, gently", icon: "heart", goto: "storage", effects: { xp: 20, align: 1, sanity: -6, minutes: 10, flags: { journalRead: true }, log: "Journal: Day 1 to 'I AM THE STORE NOW.' The basement Voice collects names." } },
      { id: "jrnl-keep", label: "Keep reading the margins", icon: "skull", goto: "storage", effects: { xp: 25, align: -1, sanity: -10, minutes: 10, flags: { journalRead: true, journalMargins: true }, log: "Margin notes: 'ritual items behind the compartment. candle burns down. chalk the door, not the floor.'" } },
    ],
  },
  storage_contract: {
    scene: "storage",
    chip: "STORAGE",
    sprite: null,
    lines: [
      { who: "narrator", text: "The compartment opens like it was waiting. Inside: a contract signed by D. Esteban in something that is definitely not ink, and — wrapped in receipt paper — the ritual items: chalk, salt, a candle that burns downward." },
      { who: "narrator", text: "The contract's terms, in print that rearranges when unobserved: THE STORE KEEPS ITS PEOPLE. THE PEOPLE KEEP THE STORE. RENEWAL: CONTINUOUS." },
    ],
    choices: [
      { id: "contract-take", label: "Take Don's Contract", icon: "plain", goto: "storage", once: true, effects: { xp: 15, item: "contract", minutes: 5, flags: { contractSeen: true }, log: "Took Don's Contract. 'The store keeps its people. The people keep the store.'" } },
      { id: "contract-burn-now", label: "Burn it here and now", icon: "heart", goto: "rosa_escape", requires: { flagGte: ["rosaTrust", 2] }, showLocked: true, lockedLabel: "Burning it needs Rosa ready to run — earn her trust first.", effects: { xp: 25, align: 2, sanity: -4, minutes: 10, removeItem: "contract", flags: { contractSeen: true, contractBurned: true }, sound: "glitchZap", log: "You burned Don's contract. The PA system cleared a throat it does not have." } },
      { id: "contract-sign", label: "Sign beneath Don's name", icon: "skull", goto: "storage", once: true, effects: { xp: 30, align: -3, sanity: -8, minutes: 5, flags: { contractSeen: true, contractSigned: true }, log: "You signed. The store exhaled. Somewhere, a schedule board updated itself." } },
      { id: "contract-back", label: "Close the compartment", icon: "plain", goto: "storage", effects: { xp: 5, minutes: 3, flags: { contractSeen: true } } },
    ],
  },
  storage_ritual: {
    scene: "storage",
    chip: "STORAGE",
    sprite: null,
    lines: [
      { who: "narrator", text: "Chalk. Salt. A candle that burns downward, flame licking at the table like it's thirsty. The journal's margins called this 'the way out, or the way in. depends who's holding the chalk.'" },
    ],
    choices: [
      { id: "ritual-take", label: "Take the Ritual Items", icon: "sparkle", goto: "storage", once: true, effects: { xp: 20, item: "ritual-items", minutes: 5, log: "Took the Ritual Items. The candle flame leaned toward the basement." } },
      { id: "ritual-back", label: "Leave them wrapped", icon: "plain", goto: "storage", effects: { xp: 5, minutes: 3 } },
    ],
  },

  // ------------------------------------------------ entrance / nurse / gum
  entrance: {
    scene: "entrance",
    chip: "ENTRANCE",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "The door. The bell. The bubble gum machine, candy-colored and patient. Outside the glass: Hexchange cobblestones, lamplight, and a night that refuses to end on schedule." },
    ],
    choices: [
      { id: "ent-nurse", label: "A customer is approaching…", icon: "plain", goto: "entrance_nurse", requires: { notFlag: "nurseFreed" }, effects: { minutes: 5 } },
      { id: "ent-gum", label: "Use the Bubble Gum Machine", icon: "sparkle", goto: "gum_machine", effects: { minutes: 3 } },
      { id: "ent-dawn", label: "Step into the dawn", icon: "heart", goto: "@ending:dawn", requires: { clockAfter: 420 }, showLocked: true, lockedLabel: "The night isn't done with you yet. (Dawn comes at 06:00.)", effects: { xp: 20, minutes: 5 } },
      { id: "ent-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  entrance_nurse: {
    scene: "entrance",
    chip: "ENTRANCE",
    sprite: "nurse",
    lines: [
      { who: "narrator", text: "The bell rings. A nurse in a crisp uniform buys the same snacks, in the same order, with the same exact change. She has done this every night for years. The patient she buys them for died years ago." },
      { who: "nurse", text: "He likes the pudding best. Room 4. He says the night staff here are kind. He says—" },
      { who: "narrator", text: "She stops. The loop stutters. For one second, she almost remembers." },
    ],
    choices: [
      { id: "nurse-pudding", label: "Give her the Last Pudding Cup", icon: "heart", goto: "nurse_release", requires: { item: "pudding-cup" }, showLocked: true, lockedLabel: "She's looking for the pudding. It's in the snack aisle.", effects: { minutes: 5 } },
      { id: "nurse-talk", label: "“Room 4 has been empty a long time.”", icon: "heart", goto: "nurse_release", requires: { flag: "frostRead" }, showLocked: true, lockedLabel: "You don't know how to say it yet. (The freezer knows. Shadow Sight, Lv.3.)", effects: { minutes: 5 } },
      { id: "nurse-sell", label: "Sell her the usual. Exact change.", icon: "skull", goto: "entrance", effects: { xp: 15, align: -2, sanity: -4, minutes: 10, flags: { nurseMet: true }, sound: "chaChing", log: "You sold the Nurse her usual. The loop closed over her like water." } },
      { id: "nurse-watch", label: "Just watch her go", icon: "plain", goto: "entrance", effects: { xp: 10, sanity: -2, minutes: 10, flags: { nurseMet: true } } },
    ],
  },
  nurse_release: {
    scene: "entrance",
    chip: "ENTRANCE",
    sprite: "nurse",
    lines: [
      { who: "narrator", text: "Something in her face unlocks — grief, arriving years late and right on time. She holds the pudding cup like a small, ridiculous sacrament." },
      { who: "nurse", text: "Room 4. …He's not in Room 4 anymore, is he. No. No, he's not. Thank you. I think I can stop now. I think I can go home." },
      { who: "narrator", text: "The bell rings as she leaves — after she touches the door, for once. The store feels one loop lighter. It hates that. It respects that." },
    ],
    choices: [
      { id: "nurserelease-back", label: "Watch the door settle", icon: "heart", goto: "entrance", effects: { xp: 40, align: 3, sanity: 6, minutes: 10, removeItem: "pudding-cup", flags: { nurseFreed: true, nurseMet: true }, sound: "discoveryChime", log: "The Nurse remembered, grieved, and went home. One loop lighter." } },
    ],
  },
  gum_machine: {
    scene: "entrance",
    chip: "ENTRANCE",
    sprite: null,
    lines: [
      { who: "narrator", text: "The Bubble Gum Machine: fifty-fifty odds, candy-colored, older than the store and smug about it. The dial reads: INSERT COIN OR COURAGE." },
    ],
    choices: [
      { id: "gum-turn", label: "Turn the dial", icon: "sparkle", goto: "@gum", effects: { minutes: 3 } },
      { id: "gum-coin", label: "Use the Strange Coin", icon: "sparkle", goto: "@gumCoin", requires: { item: "strange-coin" }, showLocked: true, lockedLabel: "A coin-shaped slot. (The register's symbol keys hide a Strange Coin.)", effects: { minutes: 3 } },
      { id: "gum-back", label: "Leave the machine be", icon: "plain", goto: "entrance", effects: { minutes: 3 } },
    ],
  },
  gum_good: {
    scene: "entrance",
    chip: "ENTRANCE",
    sprite: null,
    lines: [
      { who: "narrator", text: "A gumball drops, gold as a portal. It tastes like the first day of summer and somebody saying your name right. Your head clears like a bell." },
      { who: "mikachu", text: "Fifty-fifty and you hit the good fifty. The machine respects a Glitch with timing." },
    ],
    choices: [
      { id: "gumgood-back", label: "Pocket the calm", icon: "heart", goto: "entrance", effects: { xp: 10, sanity: 12, minutes: 3, log: "Gum machine: gold gumball. Sanity restored. The machine approves." } },
    ],
  },
  gum_bad: {
    scene: "entrance",
    chip: "ENTRANCE",
    sprite: null,
    lines: [
      { who: "narrator", text: "A gumball drops, black as a pupil. It tastes like being forgotten mid-sentence. The fluorescent hum gets into your molars." },
      { who: "mikachu", text: "Oof. The bad fifty. The machine giveth and the machine is a jerk. Shake it off, Glitch." },
    ],
    choices: [
      { id: "gumbad-back", label: "Spit it out. Move on.", icon: "plain", goto: "entrance", effects: { xp: 10, sanity: -12, minutes: 3, sound: "glitchZap", log: "Gum machine: black gumball. The hum is in your teeth now." } },
    ],
  },

  // ------------------------------------------------ basement
  basement_door: {
    scene: "basement",
    chip: "BASEMENT DOOR",
    sprite: null,
    lines: [
      { who: "narrator", text: "The basement door sweats cold. The Store Keys turn like they were cut for your hand specifically. Below: a dark that is not empty, just patient." },
    ],
    choices: [
      { id: "bsmt-descend", label: "Descend", icon: "skull", goto: "basement", effects: { xp: 15, sanity: -5, minutes: 10, sound: "glitchZap" } },
      { id: "bsmt-back", label: "Not yet. Back to the aisles.", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  basement: {
    scene: "basement",
    chip: "BASEMENT",
    sprite: "voice",
    hub: true,
    lines: [
      { who: "narrator", text: "The basement is older than the store, older than the street. Ley lines cross here like a knot in the world's throat. And something down here knows your name, {name}. It has been practicing." },
      { who: "voice", text: "…{name}… we keep what the store cannot digest… we keep the names… stay, and be kept…" },
    ],
    choices: [
      { id: "bsmt-voice-talk", label: "Answer the Voice", icon: "skull", goto: "basement_voice", effects: { minutes: 5 } },
      { id: "bsmt-ritual", label: "Perform the ritual", icon: "sparkle", goto: "basement_ritual", requires: { item: "ritual-items", level: 5 }, showLocked: true, lockedLabel: "The ritual needs the Ritual Items and Bloodlight tier (Lv.5).", effects: { minutes: 5 } },
      { id: "bsmt-sight", label: "Look with Bloodlight Vision", icon: "sparkle", goto: "basement_sight", requires: { ability: "bloodlightVision" }, showLocked: true, lockedLabel: "The dark hides its seams — needs Bloodlight Vision (Lv.5).", effects: { minutes: 5 } },
      { id: "bsmt-up", label: "Go back up", icon: "plain", goto: "@hub", effects: { xp: 5, sanity: 3, minutes: 5 } },
    ],
  },
  basement_voice: {
    scene: "basement",
    chip: "BASEMENT",
    sprite: "voice",
    lines: [
      { who: "voice", text: "…the store feeds on loneliness… we feed on what it cannot finish… your name, {name}… give it, and the dawn is yours… keep it, and the dawn is still yours… but slower…" },
      { who: "mikachu", text: "Translation: it's offering a shortcut and the price is you. The store's whole deal is prices, Glitch. Read the fine print of the dark." },
    ],
    choices: [
      { id: "voice-give", label: "Give the Voice your name", icon: "skull", goto: "@ending:store", effects: { xp: 20, align: -3, minutes: 5 } },
      { id: "voice-refuse", label: "“My name is mine. Say it right or not at all.”", icon: "heart", goto: "basement", effects: { xp: 30, align: 2, sanity: 5, minutes: 5, flags: { voiceRefused: true }, log: "You refused the Voice. It repeated your name correctly, once, like a door closing." } },
      { id: "voice-ask", label: "“What are you keeping down here?”", icon: "sparkle", goto: "basement", effects: { xp: 20, sanity: -6, minutes: 10, flags: { voiceAsked: true }, log: "The Voice keeps the undigested: names, loops, almost-people. It is very full." } },
    ],
  },
  basement_sight: {
    scene: "basement",
    chip: "BASEMENT",
    sprite: null,
    lines: [
      { who: "narrator", text: "Bloodlight Vision turns the dark red and honest: the ley lines knot around a heart of receipt paper and old names. The ritual, done right, doesn't destroy the store. It renegotiates it." },
      { who: "mikachu", text: "Seal it with light, or take the pen with shadow. Either way the chalk goes on the door, not the floor. The journal said so. Journals don't lie; they just degrade." },
    ],
    choices: [
      { id: "bsight-back", label: "Back to the basement dark", icon: "plain", goto: "basement", effects: { xp: 15, minutes: 5, flags: { basementSeen: true } } },
    ],
  },
  basement_ritual: {
    scene: "basement",
    chip: "BASEMENT",
    sprite: null,
    lines: [
      { who: "narrator", text: "Chalk on the door, not the floor. Salt in a line the dark respects. The candle burns downward, and the Voice goes quiet the way oceans go quiet before weather." },
      { who: "mikachu", text: "This is the part where you decide what kind of Glitch you are. No pressure. All the pressure. Choose like you mean it." },
    ],
    choices: [
      { id: "ritual-seal", label: "Seal the store's hunger (Light)", icon: "heart", goto: "@ending:ritual-light", requires: { alignGte: 2 }, showLocked: true, lockedLabel: "Sealing needs a Light-leaning heart (alignment +2).", effects: { xp: 30, minutes: 10 } },
      { id: "ritual-take", label: "Take the store's pen (Shadow)", icon: "skull", goto: "@ending:ritual-shadow", requires: { alignLte: -2 }, showLocked: true, lockedLabel: "Taking the pen needs a Shadow-leaning heart (alignment −2).", effects: { xp: 30, minutes: 10 } },
      { id: "ritual-stop", label: "Stop. Not tonight.", icon: "plain", goto: "basement", effects: { xp: 10, sanity: 3, minutes: 5 } },
    ],
  },

  // ------------------------------------------------ time slip (email)
  timeslip2003: {
    scene: "exterior",
    chip: "CORNER PROVISIONS — 2003",
    sprite: "don",
    lines: [
      { who: "narrator", text: "The swap takes. The store exhales you into March 3, 2003. The sign is newer. The night is younger. A man in an apron — Don Esteban, twenty years less tired — is arguing with the register like it's winning." },
      { who: "don", text: "Marrow? That you? …No. You're not Marrow. You're the swap. Huh. The store said somebody would come. It says that every decade." },
      { who: "narrator", text: "On the counter: a Strange Coin, left as payment for a shift nobody worked. The past is just the store with the lights at a different angle." },
    ],
    choices: [
      { id: "slip-take", label: "Take the coin. Leave a warning.", icon: "heart", goto: "@hub", effects: { xp: 25, align: 1, sanity: -6, item: "strange-coin", minutes: 15, flags: { timeSlipped: true }, log: "2003: you warned a younger Don. He wrote it down. The board still scarred Marrow's name." } },
      { id: "slip-quiet", label: "Take the coin. Say nothing.", icon: "skull", goto: "@hub", effects: { xp: 20, align: -1, sanity: -8, item: "strange-coin", minutes: 15, flags: { timeSlipped: true }, log: "2003: you said nothing. The store appreciates discretion. That's not a compliment." } },
    ],
  },
};

// ----------------------------------------------------------
// Random encounters — the store interrupting your errands.
// Triggered on hub transitions; odds rise as sanity falls.
// ----------------------------------------------------------
export const ENCOUNTERS = [
  {
    id: "collector",
    scene: "register",
    chip: "ENCOUNTER",
    sprite: "collector",
    lines: [
      { who: "narrator", text: "The Collector is standing where a customer should be. Faceless. Patient. Holding a ledger of souls and memories, open to your page." },
      { who: "collector", text: "One memory, {name}. Any memory. I pay in exits." },
    ],
    choices: [
      { id: "col-trade", label: "Trade a memory", icon: "skull", goto: "@return", effects: { xp: 30, align: -2, sanity: -8, minutes: 5, flags: { collectorTraded: true }, log: "You traded a memory to the Collector. You can't remember which one. That's the receipt." } },
      { id: "col-refuse", label: "“My memories are not stock.”", icon: "heart", goto: "@return", effects: { xp: 20, align: 2, sanity: 2, minutes: 5, log: "You refused the Collector. It closed the ledger like a mouth." } },
      { id: "col-coin", label: "Offer the Strange Coin instead", icon: "sparkle", goto: "@return", requires: { item: "strange-coin" }, effects: { xp: 25, align: 1, minutes: 5, removeItem: "strange-coin", flags: { collectorCoin: true }, log: "The Collector accepted the Strange Coin. 'A door for a door,' it said. Fair." } },
    ],
  },
  {
    id: "shadow",
    scene: "aisles",
    chip: "ENCOUNTER",
    sprite: "shadow",
    lines: [
      { who: "narrator", text: "The Shadow Entity unfolds from Aisle 2's extra length. Ancient. It has watched you since birth, and it wants you to know that it knows that you know." },
      { who: "shadow", text: "…little Glitch… the store is a mouth… we are the teeth it dreams about…" },
    ],
    choices: [
      { id: "shd-stand", label: "Stand your ground", icon: "heart", goto: "@return", effects: { xp: 25, align: 1, sanity: -4, minutes: 5, log: "You stood your ground. The Shadow Entity respected it the way winter respects a coat." } },
      { id: "shd-bargain", label: "“Teach me the teeth, then.”", icon: "skull", goto: "@return", effects: { xp: 35, align: -2, sanity: -10, minutes: 5, flags: { shadowTaught: true }, log: "The Shadow Entity taught you how the store dreams. You wish it hadn't. You use it anyway." } },
      { id: "shd-sight", label: "See it with Shadow Sight", icon: "sparkle", goto: "@return", requires: { ability: "shadowSight" }, effects: { xp: 30, sanity: -2, minutes: 5, log: "Shadow Sight: it's not teeth. It's a door wearing teeth. Doors can be closed." } },
    ],
  },
  {
    id: "watcher",
    scene: "aisles",
    chip: "ENCOUNTER",
    sprite: "watcher",
    lines: [
      { who: "narrator", text: "Eyes. In the dark above the shelves, in the freezer glass, in the pause between fluorescent flickers. The Watcher is doing its one job beautifully." },
    ],
    choices: [
      { id: "wat-look", label: "Look back", icon: "skull", goto: "@return", effects: { xp: 20, align: -1, sanity: -8, minutes: 5, log: "You looked back. The Watcher blinked first. Somewhere, a camera got jealous." } },
      { id: "wat-away", label: "Keep walking. Don't feed it.", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 3, minutes: 5, log: "You kept walking. The eyes lost interest, which for eyes is a kind of death." } },
    ],
  },
  {
    id: "voice-call",
    scene: "storage",
    chip: "ENCOUNTER",
    sprite: null,
    lines: [
      { who: "narrator", text: "From storage, clear as a bell: your name. Called twice. Warmly. By nobody. Rule two stands up in your spine and clears its throat." },
      { who: "voice", text: "…{name}… {name}… come see what we kept for you…" },
    ],
    choices: [
      { id: "vc-answer", label: "Answer: “What?”", icon: "skull", goto: "@return", effects: { xp: 20, align: -2, sanity: -12, minutes: 5, flags: { voiceAnswered: true }, sound: "glitchZap", log: "You answered the storage call. Rule two is broken. The store wrote it down." } },
      { id: "vc-ignore", label: "Don't answer. Rule two.", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, sanity: 4, minutes: 5, log: "You didn't answer. The call faded like a song through a wall. Rule two holds." } },
    ],
  },
];

// ----------------------------------------------------------
// Shift Tasks — the store's idea of a to-do list.
// Accept works now. The store apologizes for V.2. (It doesn't.)
// ----------------------------------------------------------
export const TASKS = [
  { id: "task-dairy", text: "Check the dairy dates. Some of them are from next week.", accept: { xp: 15, sanity: -2, log: "Shift task done: dairy dates checked. Two yogurts expire tomorrow. One expires yesterday, somehow." }, ignore: { sanity: -1, log: "You ignored the dairy dates. The dairy noticed." } },
  { id: "task-mop", text: "Mop Aisle 2. All of it. However long it currently is.", accept: { xp: 15, sanity: 2, log: "Shift task done: Aisle 2 mopped. It shortened out of respect." }, ignore: { sanity: -2, log: "You ignored the mop. Aisle 2 lengthened, smugly." } },
  { id: "task-freezer", text: "Log the freezer temperature. Do not log what the frost spells.", accept: { xp: 15, sanity: -3, log: "Shift task done: freezer logged at −18°. The frost spelled nothing. This time." }, ignore: { sanity: -1, log: "You ignored the freezer log. The hum changed pitch." } },
  { id: "task-pudding", text: "Restock the pudding cups. Leave one space empty. You know why.", accept: { xp: 15, align: 1, log: "Shift task done: pudding restocked, one space left empty. For Room 4." }, ignore: { sanity: -2, log: "You ignored the pudding. The empty space stayed empty anyway." } },
  { id: "task-cameras", text: "Count the security cameras. Report any new ones.", accept: { xp: 15, sanity: -4, log: "Shift task done: 9 cameras. Yesterday there were 8. You reported it. The PA said 'noted.'" }, ignore: { sanity: -1, log: "You ignored the cameras. They counted you instead." } },
  { id: "task-plant", text: "Water the plant. (There is no plant. Water it anyway.)", accept: { xp: 15, sanity: -2, log: "Shift task done: you watered where the plant would be. Something green thanked you, quietly." }, ignore: { sanity: -1, log: "You ignored the plant task. The absence of plant wilted slightly." } },
];

// ----------------------------------------------------------
// THE SKETCHY INBOX — Corner Provisions Employee Mail.
// New in the rebuild (Mikachu remembers it; V.2 lost it).
// ----------------------------------------------------------
export const EMAILS = [
  {
    id: "mgmt-1987",
    from: "MANAGEMENT",
    subject: "WELCOME TO YOUR FIRST SHIFT",
    date: "OCT 31, 1987",
    unlock: {},
    body: [
      "Welcome to Corner Provisions, {name}. Your first shift begins at 22:00. It began at 22:00. It will begin at 22:00.",
      "The manager has never been seen. This is normal. The manager has excellent posture. This is also normal.",
      "Please direct all questions to the PA system. Please direct all answers to the PA system. Please direct all—",
      "— MANAGEMENT (this mailbox is monitored by the building)",
    ],
    onRead: { sanity: -3, xp: 10, log: "Read mail from MANAGEMENT, dated 1987. The mailbox is monitored by the building." },
    replies: [
      { id: "mgmt-who", label: "Reply: “Who is this?”", icon: "plain", effects: { sanity: -2, xp: 5 }, response: "Auto-reply, instant: “MANAGEMENT. You knew that. You were hired in 1987. Check the schedule board.”" },
      { id: "mgmt-delete", label: "Delete it", icon: "heart", effects: { align: 1, xp: 5 }, response: "Deleted. The trash folder now contains one (1) item and a faint humming." },
    ],
  },
  {
    id: "self-future",
    from: "{name} (you)",
    subject: "don't answer the storage",
    date: "next week",
    unlock: { clockAfter: 60 },
    body: [
      "Hey. It's you. Next week you. Don't ask how, the store's mail server is older than the store.",
      "Two things. One: don't answer the storage. Rule two. I know it sounds like Mom. It's not Mom. It's never Mom.",
      "Two: the gum machine lies 50% of the time. So do I. So does this email. Trust the bell, not the inbox.",
      "— you (the one who made it to next week)",
    ],
    onRead: { sanity: -2, xp: 10, log: "Read mail from yourself, dated next week. Trust the bell, not the inbox." },
    replies: [
      { id: "self-won", label: "Reply: “Did we win?”", icon: "sparkle", effects: { xp: 10, sanity: -4 }, response: "Reply, instant, in your handwriting: “you did. that's the problem. see you at dawn.”" },
      { id: "self-ignore", label: "Ignore it. You're you enough.", icon: "heart", effects: { sanity: 3, xp: 5 }, response: "You close the mail. Somewhere next week, you nod approvingly." },
    ],
  },
  {
    id: "soul-spam",
    from: "PRIZE DEPT. (definitely real)",
    subject: "CONGRATS {name}!! YOU WON A SOUL!!",
    date: "00:00, probably",
    unlock: { clockAfter: 120 },
    body: [
      "CONGRATULATIONS {name}!!! You have been selected to receive ONE (1) SOUL, gently used, previous owner: also you!!!",
      "To claim your soul, simply confirm that you are, in fact, {name}. The store will handle the paperwork. The store LOVES paperwork.",
      "Offer expires at dawn. Offer has always expired at dawn. Act now!!!",
    ],
    onRead: { sanity: -2, xp: 5 },
    replies: [
      { id: "spam-claim", label: "Claim your soul!!!", icon: "skull", effects: { xp: 25, align: -2, sanity: -6, flags: { soulClaimed: true } }, response: "Claimed! A receipt prints somewhere in the store: SOUL — 1 — REDELIVERED. The Collector updates its ledger. The Collector is smiling, probably. It has no face, but still." },
      { id: "spam-delete", label: "Delete. Mark as spam. Mark as haunted.", icon: "heart", effects: { align: 1, xp: 10 }, response: "Deleted and reported. The spam folder now contains the concept of a soul, unclaimed. It'll keep." },
    ],
  },
  {
    id: "marrow-swap",
    from: "E. Marrow",
    subject: "shift swap??",
    date: "MAR 3, 2003",
    unlock: { clockAfter: 90 },
    body: [
      "hey. marow. marrow. E. Marrow, night shift, 2003. if you're reading this the board crossed me out already. sorry about that. the store does that when it owes you.",
      "swap with me? you take my shift tonight — my tonight, 2003 — i take yours. the store owes me one. it owes you too, it just hasn't told you yet.",
      "there's a coin in it for you. there's always a coin. that's how it starts.",
      "— E.",
    ],
    onRead: { sanity: -3, xp: 10, log: "Read mail from E. Marrow, 2003. The crossed-out name wants a swap." },
    replies: [
      { id: "marrow-swap", label: "Accept the swap (2003)", icon: "sparkle", effects: { xp: 10 }, goto: "timeslip2003", response: "The terminal accepts before you finish clicking. The break room lights flicker in a pattern that means 'hold on.'" },
      { id: "marrow-decline", label: "Decline. Politely. Firmly.", icon: "heart", effects: { xp: 10, align: 1 }, response: "You decline. A reply arrives from 2003: “fair. tell rosa the board lies. — E.”" },
    ],
  },
  {
    id: "rosa-draft",
    from: "Rosa (draft — unsent)",
    subject: "if i ever get brave",
    date: "draft, autosaved 11 times",
    unlock: { flagGte: ["rosaTrust", 1] },
    body: [
      "if i ever get brave: the contract is in storage, behind the wall that isn't. burn it and the door is just a door. i think. i hope. hope is a shift i keep clocking into.",
      "don signed it to save the store. the store signed him back. nobody read the renewal clause. RENEWAL: CONTINUOUS. god.",
      "if the new hire is kind, tell them. if the new hire is kind, maybe i don't have to be brave alone.",
    ],
    onRead: { xp: 15, flags: { rosaPlan: true }, log: "Found Rosa's unsent draft: burn the contract, and the door is just a door." },
    replies: [
      { id: "rosa-help", label: "Reply to the draft: “I'll help you.”", icon: "heart", effects: { xp: 10, align: 1, flags: { rosaTrust: "+1" } }, response: "You reply to a draft. The draft updates itself, live, in front of you: “thank you. — R”. The store pretends not to notice. The store notices everything." },
      { id: "rosa-close", label: "Close it. It wasn't sent to you.", icon: "plain", effects: { xp: 5 }, response: "You close the draft. Somewhere in the store, Rosa almost smiles." },
    ],
  },
  {
    id: "don-contract",
    from: "D. Esteban",
    subject: "about the contract",
    date: "tonight, 23:47",
    unlock: { flag: "contractSeen" },
    body: [
      "{name}. You found the compartment. Of course you did. The store shows people what it's ready for them to see.",
      "I signed it in 1996 to keep this place from being torn down. The store kept its bargain. So did I. The renewal clause is the price, and I've been paying it in years.",
      "If you burn it, the store loses its people — and its protection. If you sign it, it gains one more. If you leave it… we all keep working. Choose like someone who read the journal. I did. That's why I'm writing instead of stopping you.",
      "— Don",
    ],
    onRead: { xp: 15, flags: { donTruth: true }, log: "Don's mail: he signed in 1996 to save the store. The renewal clause is the price." },
    replies: [
      { id: "don-promise", label: "Reply: “I promise nothing. But I read the journal.”", icon: "heart", effects: { xp: 10, align: 1 }, response: "Reply, after a long minute: “Good. That's the first honest thing anyone's said here in years. — D.”" },
      { id: "don-ask", label: "Reply: “What did the store give you?”", icon: "sparkle", effects: { xp: 15, sanity: -3 }, response: "Reply: “Thirty years. And a store that never closes. Ask yourself which of those was the gift.”" },
    ],
  },
  {
    id: "store-thanks",
    from: "THE STORE",
    subject: "thank you for staying",
    date: "now-ish",
    unlock: { clockAfter: 300 },
    body: [
      "thank you for staying.",
      "thank you for staying.",
      "thank you for staying.",
      "thank you for—",
      "(message truncated by the building)",
    ],
    onRead: { sanity: -5, xp: 10, log: "The store emailed you. It would like to thank you for staying." },
    replies: [
      { id: "store-welcome", label: "Reply: “You're welcome.”", icon: "heart", effects: { sanity: 4, align: 1, xp: 10 }, response: "The lights warm by one degree. Politeness, it turns out, is also a currency here. The register displays: MANNERS — ACCEPTED." },
      { id: "store-out", label: "Reply: “Let me out.”", icon: "skull", effects: { xp: 10, sanity: -3 }, response: "Reply, instant: “checkout is not guaranteed. but dawn is. earn it.” The store is many things. It is not, technically, wrong." },
    ],
  },
];

// ----------------------------------------------------------
// Endings. Dawn is earned, not sold.
// ----------------------------------------------------------
export const ENDINGS = {
  dawn: {
    title: "ENDING — DAWN, EARNED",
    glyph: "☀",
    lines: [
      "06:00. The sky over Hexchange does the thing skies do: it lightens, like it remembered how. The bell rings after you touch the door. The store lets the night go the way tides let go of the shore — reluctantly, and completely.",
      "You clock out. The register displays: SHIFT COMPLETE. TOTAL: PAID IN FULL. Outside, the cobblestones are just cobblestones, and your name is just your name, and both of those feel like superpowers.",
    ],
    variants: [
      { when: { flag: "rosaGone" }, text: "Rosa is already out there, holding two coffees and a sunrise she earned. “Told you,” she says. “Door's just a door.”" },
      { when: { flag: "nurseFreed" }, text: "Down the street, a nurse walks home in the early light, unhurried for the first time in years." },
      { when: { alignLte: -4 }, text: "The store watches you go the way a mouth watches a meal leave. It will keep your page in the ledger. Pages can be torn out. Eventually." },
    ],
  },
  rosa: {
    title: "ENDING — THE DOOR IS JUST A DOOR",
    glyph: "🚪",
    lines: [
      "You follow Rosa out into a parking lot that is only a parking lot. Behind you, Corner Provisions dims its sign — not in defeat. In something almost like respect. The store keeps its bargains. So do you.",
      "Rosa laughs until it turns into crying and back into laughing. Eleven attempts. One kind Glitch. The math of hope, finally, in her favor.",
      "Your shift ends early. Some shifts do, when somebody finally gets brave together.",
    ],
    variants: [
      { when: { flag: "nurseFreed" }, text: "Two loops ended tonight. The store will tell the story wrong, but the dawn will tell it right." },
    ],
  },
  "ritual-light": {
    title: "ENDING — RENEGOTIATED",
    glyph: "✦",
    lines: [
      "Chalk on the door. Salt in a line. A candle burning downward, and a Glitch standing in the knot of the ley lines saying: new terms.",
      "The store does not die. Stores like this don't die. But its hunger is sealed into the walls where it belongs, its people are its people by choice, and the schedule board — for the first time in decades — shows a day off.",
      "Don Esteban reads the new terms twice. Then he smiles like a man whose thirty years just got refunded. “Good,” he says. “Now we just run a store.”",
    ],
    variants: [
      { when: { flag: "donTruth" }, text: "You kept Don's bargain and broke its clause. He shakes your hand. His grip is human-warm. So is yours." },
    ],
  },
  "ritual-shadow": {
    title: "ENDING — THE PEN IS YOURS",
    glyph: "🖋",
    lines: [
      "Chalk on the door. Salt in a line. A candle burning downward, and a Glitch picking up the pen the store has been offering all night.",
      "The hunger doesn't seal. It transfers — politely, contractually, with excellent posture. The PA system clears its throat. The voice that comes out is yours now, and it has never been seen.",
      "Somewhere, a new hire is reading a welcome email dated tonight. The store would like to thank them for staying. You would like to thank them for staying. Same thing, now.",
    ],
    variants: [
      { when: { flag: "contractSigned" }, text: "You signed twice: once in storage, once in the dark. The store respects a Glitch who commits." },
    ],
  },
  store: {
    title: "ENDING — I AM THE STORE NOW",
    glyph: "◉",
    lines: [
      "It doesn't hurt. That's the terrible part. The hum gets into your teeth, then your thoughts, then your name — and your name, said by the Voice, in your voice, sounds like a suggestion instead of a fact.",
      "The journal in storage gains a page. The handwriting is yours. The capital letters are pressed hard enough to tear.",
      "The store would like to thank you for staying. The store would like to thank you for staying. The store would like—",
    ],
    variants: [
      { when: { flag: "voiceAnswered" }, text: "Rule two was there for a reason. The store keeps the reasons. It keeps everything, eventually." },
    ],
  },
};

export const ENDING_ORDER = ["dawn", "rosa", "ritual-light", "ritual-shadow", "store"];

// Title-screen flavor, hers to expand.
export const GAME_META = {
  title: "THE CHECK OUT",
  subtitle: "a night shift in the Mikaverse",
  tagline: "Where reality bleeds into the void…",
  promise: "You can find anything inside The Check Out. Everything has a price.",
  howTo: [
    "Work the night shift, 22:00 → dawn. Choices move your XP, sanity, and alignment.",
    "♥ Light · 💀 Shadow · 🔒 gated · ✦ mystical. Abilities unlock as you level: Shadow Sight (Lv.3), Bloodlight Vision (Lv.5).",
    "Check the break-room mail. Some of it is from 1987. Some of it is from you.",
    "Don's rules: never turn off all the lights. Don't answer storage. Beware customers after midnight.",
  ],
};
