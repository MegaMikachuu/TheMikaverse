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
  // --- Dec 21, 2026 abundance pass: findable oddities ---
  "almost-coupon": {
    label: "Almost Coupon",
    glyph: "🎟",
    blurb: "50% off almost anything. Redeemable almost anywhere. Expires almost soon.",
    usable: true,
    useEffects: { sanity: 8, log: "You redeemed the Almost Coupon against the concept of dread. The register accepted it. Almost." },
  },
  "vintage-name-tag": {
    label: "Vintage Name Tag",
    glyph: "🏷",
    blurb: "CORNER PROVISIONS, 1987. The name on it is yours, spelled the way your grandmother spells it.",
  },
  "humming-box": {
    label: "Humming Box",
    glyph: "📦",
    blurb: "A stockroom box that hums at 112.9. Something inside is keeping time with the radio.",
    usable: true,
    useEffects: { xp: 20, sanity: -4, log: "You opened the Humming Box. Inside: a smaller box, humming in harmony. You closed it gently. Some doors are boxes." },
  },
  "almost-name-tag": {
    label: "Almost Name Tag",
    glyph: "🪪",
    blurb: "Your name, one letter off. The store keeps almost getting it right. Wearable, probably.",
  },
  "snow-globe": {
    label: "Snow Globe of This Store",
    glyph: "🔮",
    blurb: "Shake it and tiny snow falls on a tiny Check Out. Tiny you is at the tiny register. Tiny you waves.",
    usable: true,
    useEffects: { sanity: 10, log: "You shook the snow globe. Inside, tiny you looked up from the tiny register and mouthed: 'we got this.'" },
  },
  "expired-exit-coupon": {
    label: "ONE FREE EXIT (EXPIRED)",
    glyph: "🧾",
    blurb: "Printed by the register in a fit of honesty. Expired. The store respects audacity, though.",
  },
  "pigeon-feather": {
    label: "Pigeon Feather",
    glyph: "🪶",
    blurb: "From the roof pigeons, who see the whole store from above and judge it kindly.",
    usable: true,
    useEffects: { sanity: 6, log: "You tucked the pigeon feather behind your ear. The roof pigeons approve. Somewhere, a coo of solidarity." },
  },
  "static-in-a-jar": {
    label: "Static in a Jar",
    glyph: "🫙",
    blurb: "Canned television static, lost & found, unclaimed since 1987. It shows a store when shaken.",
  },
  "gumball-store": {
    label: "Gumball With a Store Inside",
    glyph: "🍬",
    blurb: "A gumball containing a perfect tiny Check Out. The tiny sign flickers. The tiny K drops out.",
    usable: true,
    useEffects: { xp: 15, sanity: 5, log: "You held the gumball store up to the light. Tiny shelves. Tiny hum. You are the giant now. It feels fine." },
  },
  // --- Phase 2 career items (Dec 21, 2026) ---
  "brass-key": {
    label: "Brass Key",
    glyph: "🗝",
    blurb: "Small, warm, engraved: CAGE. It fits a lock you haven't found yet. The store keeps its good boxes caged.",
  },
  "peak-token": {
    label: "Second 33 Token",
    glyph: "✧",
    blurb: "Minted at 03:33:33, the second that happened twice. The store owes you one. It knows. You know it knows.",
    usable: true,
    useEffects: { sanity: 15, xp: 10, log: "You held the Second 33 Token up to the light. For one second, everything was exactly as real as it claimed to be." },
  },
  "nurse-snack": {
    label: "Vending Snack (For a Nurse)",
    glyph: "🍫",
    blurb: "A granola bar from the break-room vending machine. Nurses run on these. Even the ones from 1987. Especially those.",
  },
  "safe-thermometer": {
    label: "Thermometer (Safe)",
    glyph: "🌡",
    blurb: "The Nurse's thermometer, retired and harmless. It only measures how brave you were. Reads: very.",
    usable: true,
    useEffects: { sanity: 8, log: "You checked the safe thermometer. It reads: 'still here.' Good reading." },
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

// ----------------------------------------------------------
// PACING (Dec 21, 2026 playtest: "the game went by a little
// fast for only 7 endings" — a full shift should feel like
// a full shift). Three acts, a slower clock, endings gated
// behind acts + conditions so they feel earned.
//   Act I   22:00–00:00 (clock 0–119)   settling in
//   Act II  00:00–03:00 (clock 120–299) the store deepens
//   Act III 03:00–06:00 (clock 300–480) witching hours
// ----------------------------------------------------------
export const MINUTES_SCALE = 0.8;

export function actOf(clock) {
  if (clock >= 300) return 3;
  if (clock >= 120) return 2;
  return 1;
}

export const ACT_BEATS = {
  2: {
    chip: "ACT II — THE STORE DEEPENS",
    pa: "MIDNIGHT. THE STORE WOULD LIKE TO REMIND EVERYONE THAT THE NIGHT IS NOW OFFICIALLY THE NIGHT. CUSTOMERS AFTER MIDNIGHT WILL BE… CUSTOMERS AFTER MIDNIGHT.",
    og: "Midnight, Glitch. Act Two. The store stops pretending to be a store around now. Stay interesting, stay kind, and whatever you do — don't answer storage.",
  },
  3: {
    chip: "ACT III — WITCHING HOURS",
    pa: "THREE A.M. THE STORE IS NOW AT MAXIMUM STORE. PLEASE KEEP YOUR NAME INSIDE THE VEHICLE AT ALL TIMES.",
    og: "Three a.m. Witching hours. Endings start ripening now — and at 3:33, whatever happens, stay with me. I mean that one.",
  },
};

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
      { id: "hub-aisle0", label: "Aisle 0 (shouldn't exist)", icon: "sparkle", goto: "aisle0", effects: { minutes: 5 } },
      { id: "hub-stockroom", label: "The stockroom", icon: "plain", goto: "stockroom", effects: { minutes: 5 } },
      { id: "hub-lostfound", label: "Lost & Found", icon: "plain", goto: "lostfound", effects: { minutes: 5 } },
      { id: "hub-parking", label: "Parking lot", icon: "plain", goto: "parking", effects: { minutes: 5 } },
      { id: "hub-roof", label: "Roof access", icon: "sparkle", goto: "roof", effects: { minutes: 5 } },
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
      { id: "frost-smiley", label: "Draw a smiley in the frost", icon: "sparkle", goto: "freezer", effects: { xp: 15, sanity: 2, minutes: 3, flags: { frostSeen: true, frostSmiley: true }, log: "You drew a smiley in the frost. Your reflection, a half-second behind, drew one too. Teamwork." } },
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
      { id: "stk-bribe-cart", label: "Bribe the bad-wheel cart — $1.50", icon: "heart", goto: "stocking", once: true, requires: { walletGte: 1.5 }, showLocked: true, lockedLabel: "The cart with the bad wheel wants $1.50. (It has seen things. It wheels toward them.)", effects: { xp: 15, sanity: 5, minutes: 5, spend: 1.5, log: "You bribed the bad-wheel cart. It rolled straight for the rest of the night, smug as a cat. Worth every cent." } },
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
      { id: "reg-total", label: "Ask for your total", icon: "sparkle", goto: "register_total", requires: { flag: "registerHint" }, showLocked: true, lockedLabel: "The register is waiting for a question. (Ask prices here — or watch CAM 05.)", effects: { minutes: 5 } },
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
      { id: "prices-back", label: "Step back from the register", icon: "plain", goto: "register", effects: { xp: 10, minutes: 3, flags: { pricesSeen: true, registerHint: true } } },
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
      { id: "brk-rosa", label: "Talk to Rosa", icon: "plain", goto: "breakroom_rosa", requires: { notFlag: "rosaFreed" }, effects: { minutes: 5 } },
      { id: "brk-rosa-note", label: "Read the note on Rosa's bench", icon: "heart", goto: "breakroom", once: true, requires: { flag: "rosaFreed" }, effects: { xp: 25, align: 2, sanity: 8, minutes: 5, log: "Rosa's bench is empty. Her note: 'The coffee is still terrible. I am not. Thank you, Glitch.' Somewhere, 1987 is having a better night." } },
      { id: "brk-vend", label: "Buy a vending snack — $2.50", icon: "plain", goto: "breakroom", requires: { walletGte: 2.5 }, showLocked: true, lockedLabel: "The vending machine wants $2.50. (Your wallet is lighter than that. Work a shift.)", effects: { sanity: 12, minutes: 3, spend: 2.5, log: "You ate a vending snack standing up, like a professional. Sanity: restored. Crumbs: everywhere." } },
      { id: "brk-vend-nurse", label: "Buy the good granola bar — $4.00", icon: "heart", goto: "breakroom", once: true, requires: { walletGte: 4 }, showLocked: true, lockedLabel: "The good granola bar is $4.00. (Nurses run on these. Your wallet doesn't, yet.)", effects: { minutes: 3, spend: 4, item: "nurse-snack", log: "You bought the good granola bar. Somewhere in the store, a Nurse from 1987 just got a feeling." } },
      { id: "brk-tip-og", label: "Tip OG $2.00 (tip jar)", icon: "heart", goto: "breakroom", requires: { walletGte: 2 }, showLocked: true, lockedLabel: "The tip jar wants $2.00. (OG pretends not to check it. OG checks it.)", effects: { minutes: 2, spend: 2, align: 1, flags: { ogTips: "+1" }, log: "You tipped OG. She looked at the jar, then at you, then did a little bow nobody taught her." } },
      { id: "brk-mail", label: "Check the employee mail terminal", icon: "sparkle", goto: "@email", effects: { minutes: 5 } },
      { id: "brk-tv", label: "Watch the TV", icon: "plain", goto: "breakroom_tv", effects: { minutes: 5 } },
      { id: "brk-schedule", label: "Read the schedule board", icon: "plain", goto: "breakroom_schedule", effects: { minutes: 5 } },
      { id: "brk-coffee", label: "Drink the coffee", icon: "plain", goto: "breakroom", effects: { xp: 5, sanity: 5, minutes: 5, log: "The coffee tasted like 1987 and resolve. Sanity restored, mostly." } },
      { id: "brk-monitors", label: "Check the security monitors", icon: "sparkle", goto: "monitors", effects: { minutes: 3 } },
      { id: "brk-microwave", label: "Use the forbidden microwave", icon: "sparkle", goto: "breakroom_microwave", effects: { minutes: 3 } },
      { id: "brk-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  breakroom_microwave: {
    scene: "breakroom",
    chip: "BREAK ROOM",
    cam: "CAM 06",
    sprite: null,
    lines: [
      { who: "narrator", text: "The microwave has a sign: DO NOT MICROWAVE: METAL. SOULS. TUESDAYS. Inside, a burrito rotates slowly, perfectly, forever. It has been rotating since 1987. It is done. It is so done." },
      { who: "mikachu", text: "The forbidden microwave. Every workplace has one; ours has a sign with lore. The burrito is load-bearing. Do not free the burrito." },
    ],
    choices: [
      { id: "mw-watch", label: "Watch it rotate (meditative)", icon: "heart", goto: "breakroom", effects: { xp: 10, sanity: 4, minutes: 5, log: "You watched the eternal burrito rotate. Meditation is just watching something finish forever. Sanity restored." } },
      { id: "mw-open", label: "Open it. Free the burrito.", icon: "skull", goto: "breakroom", effects: { xp: 20, align: -1, sanity: -6, minutes: 5, flags: { burritoFreed: true }, sound: "glitchZap", log: "You freed the burrito. It was warm. It was perfect. The microwave sighed like a door closing somewhere far away." } },
      { id: "mw-tuesday", label: "Microwave a Tuesday (against the sign)", icon: "sparkle", goto: "breakroom", requires: { flag: "tuesdayReturned" }, effects: { xp: 25, sanity: -4, minutes: 5, flags: { tuesdayMicrowaved: true }, sound: "chaChing", log: "You microwaved the returned Tuesday for 30 seconds. It came out warm and smelling faintly of rain. The sign has been updated: TUESDAYS (30 SEC MAX)." } },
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
      { id: "rosa-1987", label: "“Rosa… I saw you. On the monitors. In 1987.”", icon: "sparkle", goto: "rosa_1987", requires: { flag: "sawRosa1987" }, effects: { minutes: 5 } },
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
      { id: "contract-burn-now", label: "Burn it here and now", icon: "heart", goto: "rosa_escape", requires: { flagGte: ["rosaTrust", 2], clockAfter: 120, possGte: 10 }, showLocked: true, lockedLabel: "Burning it needs Rosa ready to run — and the ink won't catch before midnight. (Earn her trust. Act II.)", effects: { xp: 25, align: 2, sanity: -4, minutes: 10, removeItem: "contract", flags: { contractSeen: true, contractBurned: true }, sound: "glitchZap", log: "You burned Don's contract. The PA system cleared a throat it does not have." } },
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
      { id: "ent-coupon", label: "Present ONE FREE EXIT (EXPIRED)", icon: "sparkle", goto: "entrance_coupon", requires: { item: "expired-exit-coupon", clockAfter: 240, possGte: 8 }, showLocked: true, lockedLabel: "The door respects audacity after 02:00 — with the right coupon, and a night's worth of nerve. (Dispute a bill. Watch the register.)", effects: { minutes: 3 } },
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
      { id: "gum-paid", label: "Pay $3.00 for the guaranteed-good gum", icon: "sparkle", goto: "gum_good", requires: { walletGte: 3 }, showLocked: true, lockedLabel: "The guaranteed-good gum is $3.00. (The machine accepts money and, occasionally, consequences.)", effects: { minutes: 3, spend: 3 } },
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
      { id: "bsmt-ritual", label: "Perform the ritual", icon: "sparkle", goto: "basement_ritual", requires: { item: "ritual-items", level: 5, clockAfter: 300 }, showLocked: true, lockedLabel: "The ritual needs the Ritual Items, Bloodlight tier (Lv.5), and the witching hours. (Act III — after 03:00.)", effects: { minutes: 5 } },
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
      { id: "voice-give", label: "Give the Voice your name", icon: "skull", goto: "@ending:store", requires: { clockAfter: 120 }, showLocked: true, lockedLabel: "The Voice isn't hungry yet. It will be. (After 00:00.)", effects: { xp: 20, align: -3, minutes: 5 } },
      { id: "voice-refuse", label: "“My name is mine. Say it right or not at all.”", icon: "heart", goto: "basement", effects: { xp: 30, align: 2, sanity: 5, minutes: 5, flags: { voiceRefused: true }, log: "You refused the Voice. It repeated your name correctly, once, like a door closing." } },
      { id: "voice-ask", label: "“What are you keeping down here?”", icon: "sparkle", goto: "basement", effects: { xp: 20, sanity: -6, minutes: 10, flags: { voiceAsked: true }, log: "The Voice keeps the undigested: names, loops, almost-people. It is very full." } },
      { id: "voice-almost", label: "Let it call the almost-name", icon: "sparkle", goto: "basement", requires: { flag: "almostNamed" }, effects: { xp: 30, sanity: 4, minutes: 5, flags: { voiceAlmostNamed: true }, log: "The Voice called the almost-name from your tag. It took the wrong name like a wrong turn. Your real name stayed yours, untouched. Almost is a shield." } },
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

  // ------------------------------------------------ Aisle 0 (Dec 21, 2026 abundance pass)
  aisle0: {
    scene: "aisles",
    chip: "AISLE 0",
    cam: "CAM 10",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "Between Aisle 1 and the wall there is Aisle 0. It was not on the tour. It was not on the floor plan. The cans here have no labels, and the price tags are blank in a way that feels deliberate." },
      { who: "mikachu", text: "Aisle 0. The store's junk drawer dimension. Everything here is almost something. Almost soup. Almost soap. Almost an exit." },
    ],
    choices: [
      { id: "a0-walk", label: "Walk Aisle 0 to its end", icon: "sparkle", goto: "aisle0_walk", effects: { xp: 15, sanity: -5, minutes: 10 } },
      { id: "a0-can", label: "Read an unlabeled can", icon: "plain", goto: "aisle0_can", effects: { minutes: 5 } },
      { id: "a0-sight", label: "Look with Shadow Sight", icon: "sparkle", goto: "aisle0_sight", requires: { ability: "shadowSight" }, showLocked: true, lockedLabel: "The blank labels itch — needs Shadow Sight (Lv.3).", effects: { minutes: 5 } },
      { id: "a0-blood", label: "Look with Bloodlight Vision", icon: "sparkle", goto: "aisle0_blood", requires: { ability: "bloodlightVision" }, showLocked: true, lockedLabel: "The aisle's true length hides — needs Bloodlight Vision (Lv.5).", effects: { minutes: 5 } },
      { id: "a0-back", label: "Back to the aisles (the numbered ones)", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  aisle0_walk: {
    scene: "aisles",
    chip: "AISLE 0 (CONT.)",
    cam: "CAM 10",
    sprite: null,
    lines: [
      { who: "narrator", text: "You walk. Cans, cans, a door labeled AISLE -1 (STAFF ONLY), cans — and then the entrance, from inside the wall. You exit Aisle 0 through a shelf that apologizes as you pass." },
      { who: "mikachu", text: "Aisle -1 is staff only and the staff is nobody. We do not knock on that door, Glitch. We have enough doors." },
    ],
    choices: [
      { id: "a0walk-knock", label: "Knock on the Aisle -1 door anyway", icon: "skull", goto: "aisle0", effects: { xp: 20, align: -1, sanity: -8, minutes: 5, flags: { aisle0Knocked: true }, sound: "glitchZap", log: "You knocked on Aisle -1. Something knocked back, in rhythm. You left in rhythm too. Faster." } },
      { id: "a0walk-back", label: "Return to Aisle 0", icon: "plain", goto: "aisle0", effects: { xp: 10, minutes: 5, flags: { aisle0Walked: true } } },
    ],
  },
  aisle0_can: {
    scene: "aisles",
    chip: "AISLE 0",
    cam: "CAM 10",
    sprite: null,
    lines: [
      { who: "narrator", text: "The can is warm. Its label, blank a second ago, now reads in friendly type: CONTENTS: ALMOST. BEST BY: DAWN. SHAKE WELL. DO NOT SHAKE." },
      { who: "mikachu", text: "Almost is a whole food group in here. The store stocks potential and sells it at a markup." },
    ],
    choices: [
      { id: "a0can-shake", label: "Shake it (gently, rebelliously)", icon: "sparkle", goto: "aisle0", effects: { xp: 15, sanity: -3, minutes: 3, flags: { canShaken: true }, sound: "dialBlip", log: "You shook the Almost can. Inside: the sound of a door almost opening. It settled. So did you, eventually." } },
      { id: "a0can-shelf", label: "Put it back, label facing out", icon: "heart", goto: "aisle0", effects: { xp: 10, align: 1, sanity: 2, minutes: 3, log: "You faced the Almost can outward. The aisle approved. Facing is a love language here." } },
      { id: "a0can-deal", label: "Ask the Products what it is", icon: "skull", goto: "aisle0", requires: { flag: "productsDeal" }, effects: { xp: 15, align: -1, sanity: -4, minutes: 5, log: "The Products whispered: '…almost is what the store eats between meals…' You did not ask follow-ups." } },
    ],
  },
  aisle0_sight: {
    scene: "aisles",
    chip: "AISLE 0",
    cam: "CAM 10",
    sprite: null,
    lines: [
      { who: "narrator", text: "Shadow Sight reads the blank labels: ALMOST EXIT. ALMOST NAME. ALMOST DAWN. One shelf holds coupons for things that nearly happened. A coupon flutters down, addressed to almost-you." },
    ],
    choices: [
      { id: "a0sight-take", label: "Take the Almost Coupon", icon: "sparkle", goto: "aisle0", once: true, effects: { xp: 15, item: "almost-coupon", minutes: 3, flags: { aisle0Sight: true }, log: "Took the Almost Coupon: 50% off almost anything. The store almost minds." } },
      { id: "a0sight-back", label: "Back to Aisle 0", icon: "plain", goto: "aisle0", effects: { xp: 10, minutes: 3, flags: { aisle0Sight: true } } },
    ],
  },
  aisle0_blood: {
    scene: "aisles",
    chip: "AISLE 0",
    cam: "CAM 10",
    sprite: null,
    lines: [
      { who: "narrator", text: "Bloodlight Vision shows Aisle 0's true length: it runs the whole store's history, 1987 to next week, shelved in order. At the far end, tiny and patient, a sunrise is stocked between two cans of almost." },
      { who: "mikachu", text: "The dawn is IN STOCK, Glitch. It's just not on sale. Earned, not sold. The store is consistent if nothing else." },
    ],
    choices: [
      { id: "a0blood-back", label: "Back to Aisle 0", icon: "plain", goto: "aisle0", effects: { xp: 20, minutes: 5, flags: { aisle0Blood: true }, log: "Bloodlight: Aisle 0 shelves the store's whole history. The dawn is in stock. Earned, not sold." } },
    ],
  },

  // ------------------------------------------------ the stockroom
  stockroom: {
    scene: "storage",
    chip: "STOCKROOM",
    cam: "CAM 11",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "The stockroom is bigger than the store. Boxes rise in labeled years: 1987, 1996, 2003, NEXT WEEK, DO NOT COUNT. A forklift sleeps in the corner, dreaming in beeps." },
      { who: "mikachu", text: "Inventory: infinite. Audits: theoretical. The store keeps its years back here like other stores keep soup." },
    ],
    choices: [
      { id: "stkrm-1987", label: "Open a box labeled 1987", icon: "sparkle", goto: "stockroom_1987", effects: { minutes: 5 } },
      { id: "stkrm-key", label: "Check under the loose floorboard", icon: "sparkle", goto: "stockroom", once: true, effects: { xp: 15, minutes: 5, item: "brass-key", log: "Under the loose floorboard: a Brass Key, warm, engraved CAGE. The stockroom cage has been locked since before you. It won't be forever." } },
      { id: "stkrm-cage", label: "Open the stockroom cage", icon: "sparkle", goto: "stockroom", requires: { item: "brass-key", dayGte: 3 }, showLocked: true, lockedLabel: "The cage wants its Brass Key — and a Glitch who's worked a few nights. (Day 3+. The key hides under a loose floorboard.)", effects: { xp: 40, minutes: 10, flags: { cageOpened: true }, log: "The cage opened on the third night, like it was waiting for you to be a regular. Inside: the good boxes. One was labeled with tomorrow's date." } },
      { id: "stkrm-cage-loot", label: "Take the box labeled with tomorrow's date", icon: "sparkle", goto: "stockroom", once: true, requires: { flag: "cageOpened" }, effects: { xp: 30, sanity: 6, minutes: 5, item: "snow-globe", log: "Tomorrow's box held a Snow Globe of This Store. Tiny you waved from the tiny register. Tiny you is doing great." } },
      { id: "stkrm-count", label: "Count the boxes", icon: "plain", goto: "stockroom", effects: { xp: 10, sanity: -3, minutes: 10, log: "You counted the stockroom boxes. 412. Then 413. Then a number that isn't a number. You stopped counting and the boxes stopped helping." } },
      { id: "stkrm-climb", label: "Climb the box skyline", icon: "plain", goto: "stockroom_climb", effects: { minutes: 10 } },
      { id: "stkrm-blood", label: "Find the humming box (Bloodlight)", icon: "sparkle", goto: "stockroom_blood", requires: { ability: "bloodlightVision" }, showLocked: true, lockedLabel: "One box hums at 112.9 — needs Bloodlight Vision (Lv.5).", effects: { minutes: 5 } },
      { id: "stkrm-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  stockroom_1987: {
    scene: "storage",
    chip: "STOCKROOM — 1987",
    cam: "CAM 11",
    sprite: null,
    lines: [
      { who: "narrator", text: "Inside the 1987 box: aprons, a schedule board (blank), and a name tag. The name on it is yours, spelled the way your grandmother spells it. The plastic is warm." },
    ],
    choices: [
      { id: "stk87-take", label: "Take the Vintage Name Tag", icon: "sparkle", goto: "stockroom", once: true, effects: { xp: 15, item: "vintage-name-tag", minutes: 3, flags: { stockroom1987: true }, log: "Took the Vintage Name Tag, 1987. Your name, grandmother-spelled. The store has had it a while." } },
      { id: "stk87-back", label: "Close the box gently", icon: "heart", goto: "stockroom", effects: { xp: 10, align: 1, minutes: 3, flags: { stockroom1987: true } } },
    ],
  },
  stockroom_climb: {
    scene: "storage",
    chip: "STOCKROOM — ABOVE",
    cam: "CAM 11",
    sprite: null,
    lines: [
      { who: "narrator", text: "From the top of the boxes, the store's layout resolves: aisles like sentences, the basement door like a period, Aisle 0 like a typo that learned to walk. The whole place is shaped, faintly, like a mouth mid-word." },
      { who: "mikachu", text: "Cartography update: the store is a sentence and we are punctuation. Rude. Accurate. Moving on." },
    ],
    choices: [
      { id: "stkclimb-down", label: "Climb down", icon: "plain", goto: "stockroom", effects: { xp: 15, sanity: 2, minutes: 5, flags: { stockroomClimbed: true }, log: "From above, the store is shaped like a mouth mid-word. Aisle 0 is the typo. Noted." } },
    ],
  },
  stockroom_blood: {
    scene: "storage",
    chip: "STOCKROOM",
    cam: "CAM 11",
    sprite: null,
    lines: [
      { who: "narrator", text: "Bloodlight Vision picks out one box glowing faintly gold, humming at exactly 112.9. The label reads: FRAGILE: RADIO. Inside, something keeps time with the Velvet Rift." },
    ],
    choices: [
      { id: "stkblood-take", label: "Take the Humming Box", icon: "sparkle", goto: "stockroom", once: true, effects: { xp: 20, item: "humming-box", minutes: 3, flags: { stockroomBlood: true }, log: "Took the Humming Box. It hums at 112.9. The radio in the walls hums back." } },
      { id: "stkblood-back", label: "Leave it humming", icon: "heart", goto: "stockroom", effects: { xp: 10, align: 1, minutes: 3, flags: { stockroomBlood: true } } },
    ],
  },

  // ------------------------------------------------ lost & found
  lostfound: {
    scene: "storage",
    chip: "LOST & FOUND",
    cam: "CAM 14",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "The Lost & Found is a dimension with bins. Single socks in geological layers. Umbrellas for rain that fell indoors. A bin labeled: LOST — ONE (1) DAWN, SLIGHTLY USED." },
      { who: "mikachu", text: "Everything anyone ever lost in this store ends up here, including, briefly, me. I got out. The socks were supportive." },
    ],
    choices: [
      { id: "lf-rummage", label: "Rummage the bins", icon: "sparkle", goto: "lostfound_rummage", effects: { minutes: 5 } },
      { id: "lf-name", label: "Check the name tags", icon: "plain", goto: "lostfound_name", effects: { minutes: 5 } },
      { id: "lf-leave", label: "Leave something of yours", icon: "heart", goto: "lostfound", effects: { xp: 10, align: 2, sanity: 3, minutes: 5, flags: { leftSomething: true }, log: "You left a paperclip and a kind thought in the Lost & Found. The bins accepted both. The thought is cataloged under 'found, eventually.'" } },
      { id: "lf-sight", label: "Look with Shadow Sight", icon: "sparkle", goto: "lostfound_sight", requires: { ability: "shadowSight" }, showLocked: true, lockedLabel: "The bins have echoes — needs Shadow Sight (Lv.3).", effects: { minutes: 5 } },
      { id: "lf-back", label: "Back to the aisles", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  lostfound_rummage: {
    scene: "storage",
    chip: "LOST & FOUND",
    cam: "CAM 14",
    sprite: null,
    lines: [
      { who: "narrator", text: "You rummage: a glove for a third hand, a receipt for a purchase of 'one (1) goodbye,' and — canned, labeled in 1987 marker — a jar of television static. It shows a store when shaken." },
    ],
    choices: [
      { id: "lfrum-jar", label: "Take the Static in a Jar", icon: "sparkle", goto: "lostfound", once: true, requires: { flag: "sawDouble" }, showLocked: true, lockedLabel: "The jar shows a store when shaken — it wants you to have seen the footage first. (Check the break-room monitors.)", effects: { xp: 20, item: "static-in-a-jar", minutes: 3, flags: { jarTaken: true }, log: "Took the Static in a Jar. Unclaimed since 1987. It shows a store when shaken. It shows YOU, sometimes." } },
      { id: "lfrum-back", label: "Put everything back neatly", icon: "heart", goto: "lostfound", effects: { xp: 10, align: 1, minutes: 3 } },
    ],
  },
  lostfound_name: {
    scene: "storage",
    chip: "LOST & FOUND",
    cam: "CAM 14",
    sprite: null,
    lines: [
      { who: "narrator", text: "The name-tag bin holds hundreds: MARROW (crossed out), ROSA (eleven of them), DON (one, pristine), and one with your name spelled almost right. One letter off. It pulses faintly, like it's deciding." },
    ],
    choices: [
      { id: "lfname-take", label: "Take the Almost Name Tag", icon: "sparkle", goto: "lostfound", once: true, effects: { xp: 15, item: "almost-name-tag", minutes: 3, flags: { almostNamed: true }, log: "Took the Almost Name Tag. One letter off. The store almost gets you right. Almost is a shield, sometimes." } },
      { id: "lfname-back", label: "Leave the names be", icon: "plain", goto: "lostfound", effects: { xp: 5, minutes: 3 } },
    ],
  },
  lostfound_sight: {
    scene: "storage",
    chip: "LOST & FOUND",
    cam: "CAM 14",
    sprite: null,
    lines: [
      { who: "narrator", text: "Shadow Sight shows the owners' echoes: a woman still looking for her Tuesday, a man still looking for his nerve, Rosa — eleven times — looking for the door. The echoes nod at you like colleagues." },
    ],
    choices: [
      { id: "lfsight-back", label: "Back to the bins", icon: "plain", goto: "lostfound", effects: { xp: 15, sanity: -2, minutes: 5, flags: { lostfoundSight: true }, log: "Shadow Sight: the Lost & Found keeps echoes of owners. Rosa's echo is looking for the door. Eleven times." } },
    ],
  },

  // ------------------------------------------------ parking lot
  parking: {
    scene: "exterior",
    chip: "PARKING LOT",
    cam: "CAM 12",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "The parking lot: Hexchange cobblestones, lamplight, one car with its lights on and nobody inside. The lot is exactly the size of the store's patience." },
      { who: "mikachu", text: "Fresh air! Ish. The lot loops, but the sky is real. Probably. Count the stars if you need a hobby; the count changes when you're polite." },
    ],
    choices: [
      { id: "pk-car", label: "Approach the car with its lights on", icon: "plain", goto: "parking_car", effects: { minutes: 5 } },
      { id: "pk-sky", label: "Count the stars", icon: "sparkle", goto: "parking", effects: { xp: 10, sanity: 4, minutes: 5, log: "You counted the stars over Hexchange. 112. Then 113. One of them winked. You let it." } },
      { id: "pk-leave", label: "Try to leave the lot", icon: "plain", goto: "parking", effects: { xp: 10, sanity: -3, minutes: 5, log: "You walked out of the parking lot and arrived at the entrance, from the inside of the walk. The lot is a circle with good lighting." } },
      { id: "pk-sight", label: "Look with Shadow Sight", icon: "sparkle", goto: "parking_sight", requires: { ability: "shadowSight" }, showLocked: true, lockedLabel: "The asphalt hides seams — needs Shadow Sight (Lv.3).", effects: { minutes: 5 } },
      { id: "pk-back", label: "Back inside", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  parking_car: {
    scene: "exterior",
    chip: "PARKING LOT",
    cam: "CAM 12",
    sprite: null,
    lines: [
      { who: "narrator", text: "The car's radio is on: Velvet Rift 112.9, bass lo-fi, playing to an empty driver's seat. The seat is warm. A paper coffee cup in the holder is still steaming." },
      { who: "mikachu", text: "112.9 follows you everywhere. It's not stalking, it's ambiance. There's a difference and the difference is also ambiance." },
    ],
    choices: [
      { id: "pkcar-listen", label: "Listen a while", icon: "heart", goto: "parking", effects: { xp: 10, sanity: 6, minutes: 10, flags: { carListened: true }, log: "You listened to 112.9 in an empty lot at the end of the world. It helped. Music usually does." } },
      { id: "pkcar-hazards", label: "She left the hazards on for you", icon: "heart", goto: "parking", requires: { flag: "nurseFreed" }, effects: { xp: 15, align: 1, sanity: 5, minutes: 5, log: "The hazards blink twice, grateful. Somewhere, a nurse is home safe, and her car is saying thanks the only way cars can." } },
      { id: "pkcar-knock", label: "Knock on the window", icon: "skull", goto: "parking", effects: { xp: 15, sanity: -5, minutes: 3, sound: "glitchZap", log: "You knocked. From inside the empty car, something knocked back — politely, twice. You walked away at a professional pace." } },
    ],
  },
  parking_sight: {
    scene: "exterior",
    chip: "PARKING LOT",
    cam: "CAM 12",
    sprite: null,
    lines: [
      { who: "narrator", text: "Shadow Sight: ley lines run under the asphalt like veins under skin, all converging beneath the store. The lot isn't a lot. It's a lid." },
    ],
    choices: [
      { id: "pksight-back", label: "Back to the lot", icon: "plain", goto: "parking", effects: { xp: 15, minutes: 5, flags: { parkingSight: true }, log: "Shadow Sight: the parking lot is a lid over converging ley lines. The store sits on the knot." } },
    ],
  },

  // ------------------------------------------------ roof
  roof: {
    scene: "exterior",
    chip: "ROOF",
    cam: "CAM 13",
    sprite: null,
    hub: true,
    lines: [
      { who: "narrator", text: "The roof: gravel, an AC unit humming in a key you almost know, a chalk circle somebody drew and somebody else swept half away, and pigeons. The pigeons have the posture of a board of directors." },
      { who: "mikachu", text: "The pigeons see the whole store from up here. They know things. They charge in crumbs and respect, in that order." },
    ],
    choices: [
      { id: "rf-pigeons", label: "Consult the pigeons", icon: "sparkle", goto: "roof_pigeons", effects: { minutes: 5 } },
      { id: "rf-view", label: "Look over Hexchange", icon: "heart", goto: "roof", effects: { xp: 10, sanity: 5, minutes: 5, flags: { roofVisited: true }, log: "From the roof, Hexchange glows: the Grudge's purple portal, the radio tower beaming 112.9, streets shifting like they're dreaming. It's beautiful. It's all beautiful and weird." } },
      { id: "rf-circle", label: "Study the chalk circle", icon: "sparkle", goto: "roof", effects: { xp: 15, sanity: -3, minutes: 5, flags: { roofCircle: true, roofVisited: true }, log: "The roof chalk circle is drawn on the DOOR side of the roof hatch. 'Chalk the door, not the floor' — somebody up here read the same journal." } },
      { id: "rf-blood", label: "See the store's true shape (Bloodlight)", icon: "sparkle", goto: "roof_blood", requires: { ability: "bloodlightVision" }, showLocked: true, lockedLabel: "The store's shape hides — needs Bloodlight Vision (Lv.5).", effects: { minutes: 5 } },
      { id: "rf-down", label: "Climb back down", icon: "plain", goto: "@hub", effects: { minutes: 3 } },
    ],
  },
  roof_pigeons: {
    scene: "exterior",
    chip: "ROOF",
    cam: "CAM 13",
    sprite: null,
    lines: [
      { who: "narrator", text: "The pigeons convene. The eldest pigeon, who has seen things, coos a report: the store's hunger is oldest at the basement, the dawn comes up the east side of the lot, and somebody should really check the monitors." },
      { who: "mikachu", text: "Pigeon intelligence: unmatched. Pigeon discretion: zero. They will tell anyone. They told YOU. That's the system working." },
    ],
    choices: [
      { id: "rfpig-thanks", label: "Thank the pigeons", icon: "heart", goto: "roof", effects: { xp: 15, align: 1, sanity: 3, minutes: 5, flags: { roofVisited: true, pigeonsConsulted: true }, log: "Pigeon report: hunger is oldest at the basement; dawn comes up the east side; check the monitors. Filed under: reliable." } },
      { id: "rfpig-feather", label: "Accept the feather they offer", icon: "sparkle", goto: "roof", once: true, effects: { xp: 10, item: "pigeon-feather", minutes: 3, flags: { roofVisited: true }, log: "The eldest pigeon presented a feather with ceremony. You accepted with ceremony. Diplomacy achieved." } },
    ],
  },
  roof_blood: {
    scene: "exterior",
    chip: "ROOF",
    cam: "CAM 13",
    sprite: null,
    lines: [
      { who: "narrator", text: "Bloodlight Vision: from above, the store is a heart of receipt paper and old names, ley lines for arteries, Aisle 0 for a scar. It is not evil. It is hungry in a direction. The direction is down." },
    ],
    choices: [
      { id: "rfblood-back", label: "Back to the roof", icon: "plain", goto: "roof", effects: { xp: 20, minutes: 5, flags: { roofVisited: true, roofBlood: true }, log: "Bloodlight from the roof: the store is a heart of receipt paper. Hungry in a direction. The direction is down." } },
    ],
  },

  // ------------------------------------------------ security monitors (CCTV diegesis)
  monitors: {
    scene: "breakroom",
    chip: "SECURITY MONITORS",
    cam: "CAM 06",
    sprite: null,
    monitors: true,
    lines: [
      { who: "narrator", text: "Four monitors hum in the break-room corner, older than the TV and twice as honest. CAM 02: the aisles. CAM 03: the freezer. CAM 05: the register. CAM 06: this room, watching itself watch." },
      { who: "mikachu", text: "Security footage, Glitch. The store's memory, with timestamps. Flip the feeds. One of them is lying and it's not the one you'd pick." },
    ],
    choices: [
      { id: "mon-cam2", label: "Watch CAM 02 — the aisles", icon: "plain", goto: "monitors", feed: "cam-02", effects: { minutes: 3 } },
      { id: "mon-cam3", label: "Watch CAM 03 — the freezer", icon: "plain", goto: "monitors", feed: "cam-03", effects: { minutes: 3 } },
      { id: "mon-cam5", label: "Watch CAM 05 — the register", icon: "plain", goto: "monitors", feed: "cam-05", effects: { minutes: 3 } },
      { id: "mon-cam6", label: "Watch CAM 06 — this room", icon: "plain", goto: "monitors", feed: "cam-06", effects: { minutes: 3 } },
      { id: "mon-broadcast", label: "Step into the footage", icon: "sparkle", goto: "monitors_broadcast", requires: { item: "static-in-a-jar", flag: "sawDouble", clockAfter: 120 }, showLocked: true, lockedLabel: "The footage pulls at you — it wants the Static in a Jar, proof you've seen yourself, and the deep part of the night. (Lost & Found. CAM 02. After 00:00.)", effects: { minutes: 5 } },
      { id: "mon-back", label: "Back to the break room", icon: "plain", goto: "breakroom", effects: { minutes: 3 } },
    ],
  },
  monitors_broadcast: {
    scene: "breakroom",
    chip: "CAM 02 — INSIDE THE FOOTAGE",
    cam: "CAM 02",
    sprite: null,
    lines: [
      { who: "narrator", text: "The jar opens. Static pours upward like reverse rain, and the monitor's glass goes soft as water. On CAM 02, the aisles are empty — except for a space exactly your shape, waiting to be filled." },
      { who: "mikachu", text: "Okay. Okay okay. The footage wants a Glitch in it. Somebody has to be the figure on the tape who waves the next hire away from storage. It could be you. It kind of already is." },
    ],
    choices: [
      { id: "bcast-step", label: "Step into CAM 02. Become the warning.", icon: "sparkle", goto: "@ending:signal", requires: { possGte: 15 }, showLocked: true, lockedLabel: "The footage wants a Glitch who has seen enough of the night to warn about it. (Discover more possibilities first.)", effects: { xp: 30, minutes: 5, removeItem: "static-in-a-jar" } },
      { id: "bcast-back", label: "Step back. Not tonight.", icon: "heart", goto: "monitors", effects: { xp: 10, sanity: 3, minutes: 3, log: "You stepped back from the footage. The empty Glitch-shaped space on CAM 02 filled with static, patiently." } },
    ],
  },

  // ------------------------------------------------ Rosa, 1987 (twist)
  rosa_1987: {
    scene: "breakroom",
    chip: "BREAK ROOM — 1987",
    cam: "CAM 06",
    sprite: "rosa",
    lines: [
      { who: "narrator", text: "The break room, but the fluorescent light is young. Rosa — younger, red apron bright as a flag — is arguing with the schedule board. She doesn't know you. She knows the store." },
      { who: "rosa", text: "—eleven times I've tried the door, and the lot just hands me back. So I warn people now. You're people, aren't you? You have that new-hire shine. It wears off. Everything here wears off except the hum." },
      { who: "mikachu", text: "Glitch. That's Rosa before the loops wore her down. The footage let you in because she needed somebody to hear this. Choose like it matters. It does." },
    ],
    choices: [
      { id: "r87-contract", label: "“The contract. Storage. Burn it and the door is just a door.”", icon: "heart", goto: "breakroom", effects: { xp: 25, align: 2, minutes: 10, flags: { rosaTrust: "+1", rosa1987: true }, log: "You told 1987 Rosa about the contract. She wrote it on the board in pencil: 'burn it. door = door.' The pencil is still there. It was always there." } },
      { id: "r87-quiet", label: "Say nothing. Let her find it herself.", icon: "skull", goto: "breakroom", effects: { xp: 15, align: -1, sanity: -5, minutes: 10, flags: { rosa1987: true }, log: "You said nothing to 1987 Rosa. She found it herself, eventually, the slow way. The store respects timelines. You respect them less, now." } },
      { id: "r87-coffee", label: "Make her the coffee first. Then talk.", icon: "heart", goto: "breakroom", effects: { xp: 20, align: 1, sanity: 4, minutes: 10, flags: { rosaTrust: "+1", rosa1987: true }, log: "You made 1987 Rosa coffee that predates you both. She laughed, surprised. The laugh is still in the break room somewhere, load-bearing." } },
    ],
  },

  // ------------------------------------------------ register total (twist)
  register_total: {
    scene: "register",
    chip: "REGISTER",
    cam: "CAM 05",
    sprite: null,
    lines: [
      { who: "narrator", text: "You ask the register for your total. It considers you the way ledgers consider ink. Then it prints: 1× COURAGE (USED). 1× NAME (RENTAL, OVERDUE). 1× EXIT (PENDING). MEMORIES: ITEMIZED ON REQUEST." },
      { who: "narrator", text: "TOTAL: 1 MEMORY. Or — the display flickers, generous — PAYMENT PLANS AVAILABLE. THE STORE ACCEPTS INSTALLMENTS OF COURAGE." },
      { who: "mikachu", text: "It totals your memories, Glitch. That's the whole business model in one receipt. Pay, dispute, or finance. Choose like a person, not a line item." },
    ],
    choices: [
      { id: "rtot-pay", label: "Pay one memory", icon: "skull", goto: "register", effects: { xp: 25, align: -1, sanity: -8, minutes: 5, flags: { memoryPaid: true }, sound: "chaChing", log: "You paid the register one memory. You can't recall which. The drawer closed like a satisfied mouth." } },
      { id: "rtot-dispute", label: "Dispute the bill", icon: "heart", goto: "register", effects: { xp: 20, align: 1, sanity: 2, minutes: 5, item: "expired-exit-coupon", flags: { billDisputed: true }, log: "You disputed the bill. The register, flustered, printed a coupon: ONE FREE EXIT (EXPIRED). Audacity: legal tender here." } },
      { id: "rtot-plan", label: "Ask for a payment plan", icon: "sparkle", goto: "register", effects: { xp: 15, sanity: 3, minutes: 5, flags: { paymentPlan: true }, log: "Payment plan approved: installments of courage, due nightly, no interest. The store respects a budget." } },
    ],
  },

  // ------------------------------------------------ early clock-out (coupon path)
  entrance_coupon: {
    scene: "entrance",
    chip: "ENTRANCE",
    cam: "CAM 08",
    sprite: null,
    lines: [
      { who: "narrator", text: "You present the coupon at the door: ONE FREE EXIT (EXPIRED). The bell considers it. The PA clears its throat. Somewhere, a register recalculates the entire night." },
      { who: "narrator", text: "“COUPON… EXPIRED,” the PA admits. “BUT PRESENTED WITH… AUDACITY. THE STORE RESPECTS AUDACITY. CLOCK OUT, {name}. THE STORE WILL REMEMBER THIS.”" },
      { who: "mikachu", text: "You couponed your way out of a haunted store. I have never been prouder of a Glitch. Frame the receipt. Frame the audacity." },
    ],
    choices: [
      { id: "coupon-out", label: "Clock out early. Head high.", icon: "sparkle", goto: "@ending:early", effects: { xp: 25, minutes: 5, removeItem: "expired-exit-coupon" } },
      { id: "coupon-stay", label: "Pocket it. Finish the shift properly.", icon: "heart", goto: "entrance", effects: { xp: 10, align: 1, minutes: 3, flags: { couponKept: true }, log: "You kept the expired coupon and stayed. The store respects that too, quieter." } },
    ],
  },

  // ------------------------------------------------ gum machine: the coin choice
  gum_coin: {
    scene: "entrance",
    chip: "ENTRANCE",
    cam: "CAM 08",
    sprite: null,
    lines: [
      { who: "narrator", text: "The Strange Coin drops. The machine considers it — heads: a door; tails: also a door, but it's open. The dial spins itself to a third setting nobody labeled: CHOOSE." },
    ],
    choices: [
      { id: "gumcoin-portal", label: "A door (portal gumball)", icon: "sparkle", goto: "@gumPortal", effects: { minutes: 3 } },
      { id: "gumcoin-keep", label: "An open door (keepsake gumball)", icon: "sparkle", goto: "@gumKeep", effects: { minutes: 3 } },
    ],
  },
  gum_portal: {
    scene: "entrance",
    chip: "ENTRANCE",
    cam: "CAM 08",
    sprite: null,
    lines: [
      { who: "narrator", text: "The gumball is purple and tastes like elsewhere. The entrance tilts — politely, like a door held open — and deposits you somewhere else in the store." },
      { who: "mikachu", text: "Portal gumball! Zero calories, one relocation. The machine giveth, and the machine is a travel agent." },
    ],
    choices: [
      { id: "gumportal-go", label: "See where you landed", icon: "sparkle", goto: "@gumLand", effects: { xp: 10, sanity: -2, minutes: 2, log: "Portal gumball: the store relocated you, politely. Travel by candy. Five stars." } },
    ],
  },
  gum_keep: {
    scene: "entrance",
    chip: "ENTRANCE",
    cam: "CAM 08",
    sprite: null,
    lines: [
      { who: "narrator", text: "The gumball is clear, and inside it: a perfect tiny Check Out. Tiny shelves. Tiny hum. A tiny sign whose tiny K drops out, right on schedule." },
      { who: "mikachu", text: "A store in a gumball. The recursion is load-bearing and adorable. Pocket it before it hires you." },
    ],
    choices: [
      { id: "gumkeep-take", label: "Pocket the gumball store", icon: "sparkle", goto: "entrance", effects: { xp: 15, item: "gumball-store", minutes: 3, log: "Took the Gumball With a Store Inside. The tiny K drops out. Some things scale." } },
    ],
  },
  // --- 3:33 AM: the peak (Phase 2, Dec 21, 2026) ---
  peak333: {
    scene: "hub",
    chip: "03:33",
    cam: "CAM 00",
    sprite: "mikachu",
    lines: [
      { who: "narrator", text: "03:33. Every timestamp in the store locks: 03:33:33. The feeds glitch in unison. The shelves inhale. The Check Out is breathing, and it is looking at you with all of its cameras at once." },
      { who: "mikachu", text: "This is the part I warned you about. Whatever happens at 3:33, stay with me. The store is about to ask you a question. Answer like you mean it." },
    ],
    choices: [
      { id: "peak-stay", label: "Stay with OG. Hold the counter.", icon: "heart", goto: "peak333_b", effects: { align: 1, sanity: 5, minutes: 1, flags: { peakStayed: true } } },
      { id: "peak-face", label: "Face the store alone", icon: "skull", goto: "peak333_b", effects: { sanity: -10, minutes: 1, flags: { peakFaced: true }, log: "At 03:33 you faced the store alone. It appreciated the honesty. It did not appreciate it gently." } },
      { id: "peak-static", label: "Use the Static in a Jar", icon: "sparkle", goto: "peak333_b", requires: { item: "static-in-a-jar" }, showLocked: true, lockedLabel: "The static wants static. (The Static in a Jar, from Lost & Found, would answer this.)", effects: { minutes: 1, removeItem: "static-in-a-jar", flags: { peakUsedStatic: true }, log: "At 03:33 you opened the Static in a Jar. The store's static met your static. Yours blinked last." } },
    ],
  },
  peak333_b: {
    scene: "hub",
    chip: "03:33",
    cam: "CAM 00",
    sprite: "mikachu",
    lines: [
      { who: "narrator", text: "The breathing slows. The store is listening now — the way a register listens for a total. It wants a name. Yours, its own, or the silence between." },
      { who: "mikachu", text: "Names are doors, Glitch. Pick which one you're opening. I'll be right here either way. That's the whole job." },
    ],
    choices: [
      { id: "peak-name-mine", label: "Say your name out loud", icon: "heart", goto: "peak333_c", effects: { align: 2, sanity: 5, minutes: 1, flags: { peakNamedSelf: true }, log: "At 03:33 you said your name out loud, and the store had to hear it in your voice." } },
      { id: "peak-name-store", label: "Say the store's name", icon: "skull", goto: "peak333_c", effects: { align: -2, sanity: -8, minutes: 1, flags: { peakNamedStore: true }, log: "At 03:33 you said the store's name. Somewhere, a shelf stood a little straighter." } },
      { id: "peak-listen", label: "Say nothing. Listen.", icon: "sparkle", goto: "peak333_c", effects: { xp: 30, sanity: -5, minutes: 1, flags: { peakListened: true }, log: "At 03:33 you listened. The store hums in a key that has no name yet. You almost know it." } },
    ],
  },
  peak333_c: {
    scene: "hub",
    chip: "03:33",
    cam: "CAM 00",
    sprite: "mikachu",
    lines: [
      { who: "narrator", text: "03:33:33. The second happens twice. The store holds its breath — and so do you. This is where the night decides what you are to it." },
      { who: "mikachu", text: "Last one. Whatever you pick, pick it like a Glitch. I'm not going anywhere. Neither is it. That's the deal we make at 3:33." },
    ],
    choices: [
      { id: "peak-release", label: "Release the static — answer the store in its own language", icon: "sparkle", goto: "@hub", requires: { flag: "peakUsedStatic" }, showLocked: true, lockedLabel: "Your static is spent — this answer needed the jar. (Bring the Static in a Jar to 3:33.)", effects: { xp: 120, align: 2, sanity: 10, minutes: 2, item: "peak-token", flags: { peakWin: true, peakDone: true }, log: "03:33 answered you back — kindly. The store minted you a Second 33 Token and looked away first. You win this one, Glitch." } },
      { id: "peak-hold", label: "Hold the line with OG (Bloodlight)", icon: "heart", goto: "@hub", requires: { level: 4 }, showLocked: true, lockedLabel: "Holding the line takes a Glitch the store respects. (Reach Lv.4 before 3:33.)", effects: { xp: 100, sanity: 15, minutes: 2, item: "peak-token", flags: { peakWin: true, peakDone: true }, log: "At 03:33 you and OG held the counter like a shoreline. The store broke against you and went out with the tide. A Second 33 Token, for the trouble." } },
      { id: "peak-mark", label: "Let it pass through you", icon: "skull", goto: "@hub", effects: { xp: 40, sanity: -25, minutes: 2, removeItem: "strange-coin", flags: { peakLose: true, peakDone: true, marked: true }, log: "03:33 passed through you and left a mark the cameras can see. The store knows your shape now. It will be back for the rest of the night — and it took a coin for the road." } },
      { id: "peak-run", label: "Run for the door", icon: "plain", goto: "@hub", effects: { sanity: -15, minutes: 20, flags: { peakLose: true, peakDone: true }, log: "You ran for the door at 03:33. The door was polite about it. The night got longer anyway." } },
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
      { id: "col-meta", label: "Trade the memory of trading a memory", icon: "sparkle", goto: "@return", effects: { xp: 20, align: -1, sanity: -3, minutes: 5, flags: { collectorMeta: true }, log: "You traded the Collector the memory of trading a memory. It paused. Somewhere, a ledger developed a footnote." } },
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
      { id: "shd-selfie", label: "Ask for a selfie", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -5, minutes: 5, flags: { shadowSelfie: true }, log: "You asked the Shadow Entity for a selfie. It posed. The photo is just you, smiling, and a darker dark behind you. Ten out of ten." } },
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
      { id: "wat-wave", label: "Wave at the eyes. Politely.", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -2, minutes: 5, flags: { watcherWaved: true }, log: "You waved at the Watcher. After a moment, something in the dark waved back — with too many fingers, but the spirit was there." } },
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
      { id: "vc-don", label: "Answer in Don's voice: “We're closed.”", icon: "sparkle", goto: "@return", effects: { xp: 25, sanity: -4, minutes: 5, flags: { voiceDonVoiced: true }, log: "You answered storage in Don's voice. The call stopped, confused. Somewhere, the real Don felt a disturbance and polished the counter harder." } },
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
  { id: "task-aisle0", text: "Count the cans in Aisle 0. Do not read them. They read you back.", accept: { xp: 15, sanity: -3, log: "Shift task done: Aisle 0 cans counted. The number was 'almost.' You logged it as such." }, ignore: { sanity: -1, log: "You ignored Aisle 0. It counted you instead. Almost." } },
  { id: "task-pigeons", text: "Feed the roof pigeons. They accept crumbs and respect, in that order.", accept: { xp: 15, sanity: 3, align: 1, log: "Shift task done: pigeons fed. The board of directors cooed a motion of thanks." }, ignore: { sanity: -2, log: "You ignored the pigeons. The board noted it in the minutes. Pigeons keep minutes." } },
  { id: "task-labels", text: "Label the unlabeled cans. They will relabel themselves. Label them anyway.", accept: { xp: 15, sanity: -2, log: "Shift task done: cans labeled. By morning they'll say 'almost' again. Effort is its own inventory." }, ignore: { sanity: -1, log: "You ignored the cans. They labeled you: 'almost employee of the month.'" } },
  { id: "task-cam10", text: "Check CAM 10. (There is no CAM 10. Check it anyway.)", accept: { xp: 15, sanity: -4, log: "Shift task done: CAM 10 checked. It shows Aisle 0, from inside the wall. You reported it. The PA said 'noted.'" }, ignore: { sanity: -1, log: "You ignored CAM 10. CAM 10 did not ignore you." } },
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
    unlock: { anyOf: [{ flagGte: ["rosaTrust", 1] }, { clockAfter: 240 }] },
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
    // Clock fallback (Dec 21, 2026 live fix): every email
    // must be reachable before dawn on an exploratory run.
    unlock: { anyOf: [{ flag: "contractSeen" }, { clockAfter: 270 }] },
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
    unlock: { clockAfter: 240 },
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
  {
    id: "cam10-alert",
    from: "SECURITY (AUTOMATED)",
    subject: "MOTION DETECTED — CAM 10",
    date: "tonight, repeatedly",
    unlock: { clockAfter: 150 },
    body: [
      "MOTION DETECTED ON CAM 10 (AISLE 0).",
      "CAM 10 IS NOT IN THE CAMERA REGISTRY. CAM 10 IS NOT IN THE BUILDING REGISTRY. MOTION WAS DETECTED ANYWAY.",
      "THE MOTION WAS YOU, {name}. THE MOTION IS ALWAYS YOU. PLEASE REVIEW THE FOOTAGE AT THE BREAK-ROOM MONITORS.",
      "— SECURITY (AUTOMATED) (THIS MAILBOX IS MONITORED BY THE BUILDING)",
    ],
    onRead: { sanity: -3, xp: 10, log: "Security mail: motion on CAM 10, which doesn't exist. The motion was you. It is always you." },
    replies: [
      { id: "cam10-review", label: "Review the footage (monitors)", icon: "sparkle", effects: { xp: 10 }, goto: "monitors", response: "The terminal accepts. The break room lights flicker in a pattern that means 'bring popcorn.'" },
      { id: "cam10-ignore", label: "Ignore. Cameras lie.", icon: "heart", effects: { sanity: 3, xp: 5 }, response: "You ignore it. CAM 10 logs your ignoring in high definition. Somewhere, a timestamp glitches approvingly." },
    ],
  },
  {
    id: "pigeons-mail",
    from: "the pigeons (via roof antenna)",
    subject: "we see the whole store from up here",
    date: "cooed, recently",
    unlock: { anyOf: [{ flag: "roofVisited" }, { clockAfter: 300 }] },
    body: [
      "coo. coo coo. (translation follows, courtesy of the antenna)",
      "we see the whole store from up here, {name}. the hunger is oldest at the basement. the dawn comes up the east side of the lot. the register totals memories but it cannot total kindness. it has tried. it is bad at it.",
      "also: the footage in the break room shows you twice. both of you are doing great. one of you is doing it in 1987.",
      "— the board (pigeons)",
    ],
    onRead: { sanity: 3, xp: 15, log: "Pigeon mail: the register cannot total kindness. Both of you are doing great. One in 1987." },
    replies: [
      { id: "pig-thanks", label: "Reply: “Thank you, board.”", icon: "heart", effects: { align: 1, xp: 10 }, response: "Reply, via antenna, in coo: “motion carried. crumbs accepted at your convenience.”" },
      { id: "pig-minutes", label: "Reply: “Send the minutes.”", icon: "sparkle", effects: { xp: 15, sanity: -2 }, response: "The minutes arrive: 40 pages of coo, one (1) drawing of the store from above, and a unanimous vote that you are, quote, 'a good one.'" },
    ],
  },
  {
    id: "loyalty-points",
    from: "LOYALTY DEPT.",
    subject: "your points: ∞ (pending)",
    date: "now-ish, forever",
    unlock: { clockAfter: 240 },
    body: [
      "DEAR VALUED GLITCH {name},",
      "YOUR LOYALTY POINTS BALANCE IS: ∞ (PENDING). POINTS MAY BE REDEEMED FOR: ONE (1) EXIT (EXPIRED), FIFTY PERCENT OFF ALMOST ANYTHING, OR A SUNRISE (EARNED, NOT SOLD).",
      "TO CLAIM YOUR POINTS, SIMPLY CONTINUE EXISTING IN THIS STORE. YOU ARE DOING GREAT AT THIS.",
      "— LOYALTY DEPT. (A SUBSIDIARY OF THE BUILDING)",
    ],
    onRead: { sanity: -2, xp: 10, log: "Loyalty mail: your points balance is ∞ (pending). Redeemable for exits, almosts, and sunrises (earned)." },
    replies: [
      { id: "loyalty-claim", label: "Claim your ∞ points", icon: "sparkle", effects: { xp: 20, sanity: -3, flags: { pointsClaimed: true } }, response: "Claimed! A receipt prints somewhere: POINTS — ∞ — REDEEMED FOR: CONTINUED EXISTENCE. The store applauds with its lights. One flicker. Two." },
      { id: "loyalty-spam", label: "Report as spam (haunted)", icon: "heart", effects: { align: 1, xp: 10 }, response: "Reported. The spam folder now contains infinity, pending. It hums at 112.9. Everything hums at 112.9 eventually." },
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
      { when: { flag: "ogPatched" }, text: "OG Mikachu waves from the doorway. Then from the roof. Then, faintly, from 1987. “Told you,” she calls. “Partners.” The timeline holds." },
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
  signal: {
    title: "ENDING — SIGNAL LOST (FOUND)",
    glyph: "📺",
    lines: [
      "The static takes you gently, the way water takes a reflection. On CAM 02, a figure stands in the aisles at 22:00, looking straight at the camera. It mouths two words at the next hire: 'don't answer.'",
      "You are the warning now — the helpful ghost in the footage, the wave from CAM 3, the reason some future Glitch checks the monitors and survives the night. The store keeps its people. You kept yours.",
      "Somewhere, a timestamp reads OCT 31 1987, and for once, it's telling the truth. SIGNAL LOST. SIGNAL FOUND. Both. It's both.",
    ],
    variants: [
      { when: { flag: "rosaGone" }, text: "Rosa, free and gone, sometimes waves at security cameras in other stores. Just in case. Just in case it's you." },
      { when: { flag: "pigeonsConsulted" }, text: "The pigeons hold a moment of coo. The board minutes record: 'the good one became the footage. motion carried.'" },
      { when: { flag: "ogMet" }, text: "OG Mikachu left the Glitch-shaped space in CAM 02 for you. Founders build doors. Partners walk through them. The footage keeps both of you now." },
    ],
  },
  early: {
    title: "ENDING — CLOCKED OUT (RESPECTED)",
    glyph: "🎟",
    lines: [
      "The door opens. Not at dawn — at 02:00, on the strength of one expired coupon and absolute audacity. The bell rings after you touch the door, which in this store is basically a standing ovation.",
      "Don Esteban watches you go. He nods, once, the nod of a man who has seen thirty years of nights and never once seen anybody coupon their way out of one. “Good,” he says. “Now we just run a store.”",
      "You clock out early. The store respects it. Somewhere in the ledger, under your name, a new line: EXIT — HONORED. TOTAL: PAID IN AUDACITY.",
    ],
    variants: [
      { when: { flag: "nurseFreed" }, text: "Down the street, a nurse walks home in the dark, unhurried. Two people beat the night tonight, and neither of them waited for dawn." },
      { when: { flag: "billDisputed" }, text: "The register prints one last receipt as you leave: DISPUTE — UPHELD. The store hates paperwork. It loves a Glitch who reads it." },
    ],
  },
};

export const ENDING_ORDER = ["dawn", "rosa", "ritual-light", "ritual-shadow", "store", "signal", "early"];

// ----------------------------------------------------------
// SHIFT REPORT cards (Dec 21, 2026 — Mikachu's pick from the
// crew wishlist). Per-ending flavor for the CCTV evidence
// card shown at clock-out: the unseen manager's one-line
// note, plus a fallback "weirdest moment" when a run's
// Logbook is somehow too normal to quote. Draft voice —
// hers to tweak.
// ----------------------------------------------------------
// Phase 2 career (Dec 21, 2026): ranks, pay, OG day lines.
export const CAREER = {
  ranks: [
    { id: "new-hire", name: "New Hire", rate: 12.0, points: 0, unlock: "A locker, a name tag (almost), and the store's full attention." },
    { id: "night-clerk", name: "Night Clerk", rate: 13.5, points: 6, unlock: "The register trusts you now. It says so in beeps." },
    { id: "shift-lead", name: "Shift Lead", rate: 15.75, points: 16, unlock: "Stockroom cage access — the Brass Key turns easier for a Lead." },
    { id: "asst-void", name: "Assistant Manager (of the Void)", rate: 18.25, points: 32, unlock: "The manager's office door acknowledges you. One inch of acknowledgment." },
    { id: "manager", name: "Manager??", rate: 22.0, points: 55, unlock: "Manager??. The store hasn't decided what that means. Neither have you. The pay is real, though." },
  ],
  taskBonus: 4.0,
  tipPerCustomer: 1.25,
  ogDayLines: {
    2: "Day two. You came back. The store is doing its little hum about it. So am I, internally.",
    3: "Day three. You're a regular now. Regulars get the good weirdness and the cage starts respecting you.",
    5: "Day five. Look at you, career Glitch. The nameplate in the office is getting your name right more often.",
    7: "A week of nights. The store has started leaving the good boxes where you'll find them. That's love, in store.",
  },
  ogTipLines: [
    "A tip? For me? Glitch. GLITCH. I'm putting this toward the wrench fund.",
    "Second tip. The jar has a jar now. We're an economy.",
    "You tip like a regular. I bow like a regular. This is a whole thing now.",
  ],
  peakWarn: "Three-thirteen, Glitch. Twenty minutes to 3:33. Whatever happens then, stay with me. That's the whole plan and it's a good one.",
};

export function rankForCareer(career) {
  const points =
    (career?.shifts || 0) * 2 +
    (career?.tasksTotal || 0) +
    (career?.endingsCount || 0) * 3 +
    (career?.peakWins || 0) * 4;
  let rank = CAREER.ranks[0];
  CAREER.ranks.forEach((r, i) => {
    if (points >= r.points) rank = { ...r, idx: i };
  });
  return { ...rank, points };
}

export const SHIFT_REPORT = {
  dawn: {
    managerNote: "Shift completed. The store notes your survival with what sounds, through the static, almost like pride.",
    weirdFallback: "Survived until 06:00 in a store that prices souls. The register said PAID IN FULL and meant it.",
  },
  rosa: {
    managerNote: "Two employees clocked out early. One was never on payroll. The store has decided to allow it.",
    weirdFallback: "Helped a woman beat an eleven-attempt loop with kindness and a door.",
  },
  "ritual-light": {
    managerNote: "New terms received. The schedule board now shows a day off. The store is adjusting. Slowly. Out loud.",
    weirdFallback: "Renegotiated with a haunted building. Won. Got Don a day off.",
  },
  "ritual-shadow": {
    managerNote: "Management has changed. The PA voice is familiar now. The store would like to thank management for staying.",
    weirdFallback: "Picked up the pen. The PA system cleared its throat in your voice.",
  },
  store: {
    managerNote: "Employee retained. Permanently. The store would like to thank you for staying. The store would like to thank you for staying.",
    weirdFallback: "Answered storage. The journal gained a page in your handwriting.",
  },
  signal: {
    managerNote: "Employee now appears on CAM 02 at 22:00 nightly. The warning is appreciated. The footage keeps what it catches.",
    weirdFallback: "Stepped into CAM 02 and became the warning on the tape.",
  },
  early: {
    managerNote: "Exit honored under the audacity clause, subsection coupon. The store respects it. The ledger has been updated in pencil, which here means forever.",
    weirdFallback: "Couponed out of a haunted store at 02:00. Expired coupon. Honored anyway.",
  },
};

// ----------------------------------------------------------
// CONTEXT PANEL (Dec 21, 2026 playtest tweak — Mikachu:
// "on the side next to the cam the blank space should be
// showing who you're talking to or what you're doing").
// Speaker status lines + activity labels for the CAM 00
// side monitor. Display-only; saves untouched.
// ----------------------------------------------------------
export const SPEAKER_STATUS = {
  mikachu: "your shift partner — founded this store across time, coding it simultaneously",
  don: "thirty years at this counter. Three rules. Resting face: dramatic",
  rosa: "eleven attempts to leave. Be kind to Rosa — the store wasn't",
  nurse: "nightly, forever. Do not accept the thermometer",
  products: "they have your favorite. That's the trick and the treat",
  voice: "it practices saying names in the dark. Don't answer storage",
  shadow: "it collects people the way other stores collect coupons",
  collector: "payment due. It keeps a ledger. It keeps everything",
  watcher: "it's watching. It's always watching. Wave politely",
  manager: "never seen. The PA clears a throat it does not have",
  marigold: "greeter cart. Strong soup opinions. Squeaks in 112.9",
  praline: "night baker. Deceased, still baking. The rolls are warm",
  vex: "loss prevention, ceiling division. Audits from above",
  customer: "a customer after midnight. Shopping, or… browsing",
  you: "night shift. Clocked in. Interesting, not lonely",
};

export const SCENE_ACTIVITY = {
  exterior: "Outside, under the flickering sign",
  aisles: "Working the aisles",
  freezer: "Facing the freezer hum",
  snacks: "In the snack aisle, being offered things",
  stocking: "Stocking Aisle 2 (however long it currently is)",
  register: "At the register",
  breakroom: "On break (the microwave is forbidden)",
  storage: "In storage. Don't answer",
  basement: "Below the store, where the hunger is oldest",
  entrance: "By the door. The bell is patient",
  aisle0: "In Aisle 0. It shouldn't exist. It does",
  stockroom: "In the stockroom (bigger than the store)",
  lostfound: "Rummaging the Lost & Found",
  parking: "In the parking lot that loops",
  roof: "On the roof, with the board of directors",
};

export const NODE_ACTIVITY = {
  hub: "Choosing your next move",
  monitors: "Watching the feeds",
  monitors_broadcast: "Standing very close to the footage",
  gum_machine: "Consulting the gum machine",
  gum_coin: "Spending a coin that is also a door",
  gum_portal: "Being teleported by candy",
  gum_keep: "Holding a store inside a gumball",
  gum_good: "Chewing gold, probably",
  gum_bad: "Chewing black. It tastes like static",
  breakroom_microwave: "Not freeing the burrito",
  register_total: "Being totaled by the register",
  rosa_1987: "Talking to Rosa, from 1987",
  og_meet: "Meeting your shift partner",
  og_meet2: "Meeting your shift partner",
  basement_ritual: "Standing in the knot of the ley lines",
  storage_ritual: "Holding chalk, salt, and a downward candle",
  entrance_coupon: "Presenting one (1) expired exit",
  timeslip2003: "Somewhen in 2003",
  peak333: "03:33 — the store is breathing",
  peak333_b: "03:33 — the store is listening",
  peak333_c: "03:33:33 — the second that happens twice",
  "abs-day2-og": "Day two. The store remembers you",
  "abs-static-monitor": "Static, meeting static",
  "abs-nurse-snack": "A snack for the Nurse",
  "abs-lostfound-day": "Lost & Found, restocked",
  "abs-manager-door": "The office door, ajar",
};

export const DECISION_ACTIVITY = {
  hub: "Deciding where the night goes next",
  monitors: "Deciding which camera to trust",
  monitors_broadcast: "Deciding about the footage",
  register_total: "Deciding about your memory bill",
  rosa_1987: "Deciding what to tell 1987",
  basement_ritual: "Deciding the store's new terms",
  storage_ritual: "Deciding the store's new terms",
  gum_machine: "Deciding about the gum machine",
  breakroom_microwave: "Deciding about the eternal burrito",
  entrance_coupon: "Deciding about the exit",
};

// Per-customer decision flavor ("Deciding about the grape
// situation"). Keyed by CUSTOMERS/ENCOUNTERS node id.
export const CUSTOMER_ACTIVITY = {
  "cust-grape": "Deciding about the grape situation",
  "cust-battery": "Deciding about the store remote",
  "cust-twins": "Deciding which twin is real",
  "cust-kid-list": "Deciding about the crayon list",
  "cust-return-tuesday": "Deciding about the returned Tuesday",
  "cust-scuba": "Deciding about the scuba customer",
  "cust-grandma": "Deciding about the haggling grandma",
  "cust-candles": "Deciding about the 47 candles",
  "cust-don1996": "Deciding about Don, from 1996",
  "cust-globe": "Deciding about the snow globe",
  "cust-coupon": "Deciding about the coupon payment",
  "cust-auditor": "Deciding about the Night Auditor",
  collector: "Deciding what a memory is worth",
  shadow: "Deciding about the Shadow Entity",
  watcher: "Deciding about the Watcher",
  nurse: "Deciding about the Nurse's pudding",
};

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

// ============================================================
// Dec 21, 2026 — CCTV + ABUNDANCE PASS (Mikachu's direction:
// "more options cause the possibilities should be almost
// endless"). Everything below is additive: new pools the
// engine rotates through so no two shifts play alike.
// All copy is draft-voice — hers to tweak.
// ============================================================

// ----------------------------------------------------------
// Poke-able scene props. Keyed by scene. x/y are % positions
// on the scene image. lines rotate per poke; effects apply
// on the FIRST poke only (sound every poke). Poke counts
// live in run.flags as `poke:<id>`.
// ----------------------------------------------------------
export const PROPS = {
  aisles: [
    {
      id: "cart", label: "the cart with one bad wheel", x: 14, y: 78,
      lines: [
        { who: "narrator", text: "The cart's bad wheel squeaks in a perfect 112.9 rhythm. It has one item in it: a single grape, riding like royalty." },
        { who: "mikachu", text: "That cart has seen things. The wheel is not bad, it's opinionated. There's a difference and the difference squeaks." },
        { who: "narrator", text: "You push the cart three feet. It rolls six, uphill, and stops at a shelf it prefers. The cart has a favorite shelf. Of course it does." },
        { who: "mikachu", text: "Fun fact: that cart once rolled to the basement on its own and came back with a receipt. Nobody asked. Nobody asks the cart anything anymore." },
      ],
      effects: { xp: 3, log: "You communed with the cart. The bad wheel squeaks at 112.9. The grape rides like royalty." },
    },
    {
      id: "scanner", label: "the price scanner", x: 72, y: 46,
      lines: [
        { who: "narrator", text: "The price scanner beeps at your hand. Price: ONE (1) GLITCH. Discount: EMPLOYEE. It beeps again, apologetic." },
        { who: "mikachu", text: "It scanned you. You're on sale. Everything in here is on sale, including the concept of leaving." },
        { who: "narrator", text: "You scan a shelf tag. The scanner displays: PRICE CHANGED WHILE UNOBSERVED. PLEASE BLINK RESPONSIBLY." },
      ],
      effects: { xp: 3, sound: "dialBlip", log: "The price scanner priced you at ONE (1) GLITCH, employee discount applied. Flattering. Concerning." },
    },
    {
      id: "wall-clock", label: "the wall clock", x: 50, y: 16,
      lines: [
        { who: "narrator", text: "The wall clock ticks in 112.9 time. Its second hand occasionally ticks backward, just to keep the minutes honest." },
        { who: "mikachu", text: "That clock and the register clock disagree by exactly one memory. Don't mediate. They like it like this." },
        { who: "narrator", text: "You watch the clock for ten seconds. It watches back for eleven. Somewhere in there, dawn got one tick closer." },
      ],
      effects: { xp: 2, sanity: 2 },
    },
    {
      id: "mop-bucket", label: "the mop bucket", x: 88, y: 82,
      lines: [
        { who: "narrator", text: "The mop bucket wears a tiny name tag: ASST. MANAGER. It has been promoted twice. Nobody remembers promoting it. It earned it." },
        { who: "mikachu", text: "Show some respect, that's management. The bucket has never once fed on anybody's loneliness. Employee of the month material." },
        { who: "narrator", text: "The mop water reflects the ceiling, then a sky, then — briefly — a parking lot at dawn. The bucket contains multitudes and mop water." },
      ],
      effects: { xp: 3, align: 1, log: "You acknowledged the mop bucket's promotion. ASST. MANAGER. It earned it. Nobody remembers promoting it." },
    },
  ],
  freezer: [
    {
      id: "freezer-door", label: "the freezer door", x: 30, y: 55,
      lines: [
        { who: "narrator", text: "The freezer door sighs open a crack, considers you, and closes. Inside, something rearranges itself to be looked at later." },
        { who: "mikachu", text: "It does that. The freezer has moods and the moods have frost. Knock next time. It respects knocking. It also respects not knocking. It's a freezer." },
        { who: "narrator", text: "Cold air spills out in the shape of a small, polite staircase. You do not climb it. Growth." },
      ],
      effects: { xp: 3, sanity: -2, sound: "glitchZap" },
    },
    {
      id: "thermometer", label: "the thermometer", x: 66, y: 30,
      lines: [
        { who: "narrator", text: "The thermometer reads −18°. Then −19°. Then, briefly, a word you almost catch. Then −18° again, innocent." },
        { who: "mikachu", text: "It spelled something once in 2003 and Don made it apologize. It has been −18° and sorry ever since." },
        { who: "narrator", text: "You tap the thermometer. It ticks up one degree out of spite, then settles. Even the instruments have attitude here." },
      ],
      effects: { xp: 2 },
    },
  ],
  snacks: [
    {
      id: "chip-bag", label: "the chip bag that rustles back", x: 24, y: 50,
      lines: [
        { who: "narrator", text: "You rustle the chip bag. The chip bag rustles back, in rhythm, like a tiny applause. The Products approve of your technique." },
        { who: "products", text: "…the Glitch rustles… the Glitch understands… two-for-one on understanding…" },
        { who: "mikachu", text: "Careful, they'll offer you a loyalty card. The loyalty card is a soul with a barcode. I said what I said." },
      ],
      effects: { xp: 3, sanity: -2 },
    },
    {
      id: "price-tag", label: "the price tag", x: 76, y: 62,
      lines: [
        { who: "narrator", text: "The price tag reads $1.99. You blink. $2.49. You stare. $1.99, with a tiny printed apology." },
        { who: "mikachu", text: "Prices change when unobserved. It's not inflation, it's improv. The tags have a whole troupe." },
        { who: "narrator", text: "You hold eye contact with the price tag for a full minute. It holds $1.99. Respect is a currency and you just paid in it." },
      ],
      effects: { xp: 3, log: "You stared down a price tag. It held $1.99 and printed an apology. Respect is a currency." },
    },
  ],
  register: [
    {
      id: "receipt-printer", label: "the receipt printer", x: 58, y: 58,
      lines: [
        { who: "narrator", text: "The receipt printer prints a blank receipt, considers it, and prints: 'SORRY. FORCE OF HABIT.' Then it stops, embarrassed." },
        { who: "mikachu", text: "It prints when it's nervous. It prints when it's calm. It printed my name once and I don't even work the register. I founded the register. Different thing." },
        { who: "narrator", text: "A receipt emerges: 1× PATIENCE (COMPLIMENTARY). You accept the compliment. The printer hums, pleased with itself." },
      ],
      effects: { xp: 3, sanity: 2, sound: "chaChing", log: "The receipt printer complimented your patience. Complimentary. Accepted." },
    },
    {
      id: "tip-jar", label: "the tip jar", x: 34, y: 66,
      lines: [
        { who: "narrator", text: "The tip jar is labeled: TIPS (SOULS ACCEPTED, COINS PREFERRED). Inside: three coins, a button, and a folded note that says 'you're doing great.'" },
        { who: "mikachu", text: "The note is load-bearing. Somebody tipped encouragement and the jar has been thriving on it for years." },
        { who: "narrator", text: "You add a kind thought to the jar. The coins settle like they heard. The jar is richer now in the only way that matters here." },
      ],
      effects: { xp: 3, align: 1 },
    },
  ],
  breakroom: [
    {
      id: "coffee-pot", label: "the coffee pot", x: 22, y: 60,
      lines: [
        { who: "narrator", text: "The coffee pot contains coffee from 1987, still warm, still judging. It has seen every hire. It has opinions about most of them." },
        { who: "mikachu", text: "That coffee predates the store's current personality. Drink it and you'll taste resolve and a little bit of dial tone." },
        { who: "narrator", text: "The coffee pot gurgles in a pattern that means 'hang in there.' Or 'the hum is coming.' Coffee is ambiguous. Coffee is honest about it." },
      ],
      effects: { xp: 2, sanity: 2 },
    },
    {
      id: "breakroom-fridge", label: "the break-room fridge", x: 82, y: 48,
      lines: [
        { who: "narrator", text: "The fridge holds: one lunchbox labeled ROSA (DO NOT TOUCH, SERIOUSLY, IT'S FROM BEFORE), a pudding cup, and a note: 'the leftovers are load-bearing.'" },
        { who: "mikachu", text: "Do not touch Rosa's lunchbox. It has survived eleven escape attempts and one store renovation. It will survive you, but why test it." },
        { who: "narrator", text: "The fridge hums a harmony under the store's hum. Two notes, holding. The break room is the only place the store harmonizes with itself." },
      ],
      effects: { xp: 3, log: "The break-room fridge: Rosa's lunchbox (untouchable), a pudding cup, and load-bearing leftovers." },
    },
  ],
  storage: [
    {
      id: "do-not-open", label: "the box labeled DO NOT OPEN (AGAIN)", x: 28, y: 64,
      lines: [
        { who: "narrator", text: "The box labeled DO NOT OPEN (AGAIN) is warm. Something inside shifts its weight, politely, like a cat deciding. The '(AGAIN)' is doing a lot of work." },
        { who: "mikachu", text: "Somebody opened it once and the store got Aisle 0 out of it. Allegedly. I was there. I was also coding. It's complicated." },
        { who: "narrator", text: "You do not open the box. The box respects this. Somewhere in the store, a shelf sighs with relief." },
      ],
      effects: { xp: 3, sanity: -2, log: "You did not open the DO NOT OPEN (AGAIN) box. Aisle 0 allegedly came out of it once. Allegedly." },
    },
    {
      id: "flashlight", label: "the flashlight", x: 70, y: 38,
      lines: [
        { who: "narrator", text: "The flashlight works. Its beam shows dust, boxes, and — for one frame — the storage room as it was in 1987, newer and already haunted." },
        { who: "mikachu", text: "Rule one: never turn off ALL the lights. A flashlight is a loophole with batteries. Don hates loopholes. Don respects them." },
        { who: "narrator", text: "You click the flashlight off and on. The dark between clicks is patient, but it is also just dark. Mostly. Tonight, mostly is enough." },
      ],
      effects: { xp: 3, sanity: 2 },
    },
  ],
  entrance: [
    {
      id: "door-bell", label: "the door bell", x: 50, y: 22,
      lines: [
        { who: "narrator", text: "You ring the bell on purpose. It rings a half-second before you touch it, like it was expecting you. It was. It always is." },
        { who: "mikachu", text: "Trust the bell, not the inbox. The bell has never lied. The bell has also never explained itself. Iconic behavior." },
        { who: "narrator", text: "The bell rings twice: once for you, once for somebody who isn't here yet. The store is saving them a shift." },
      ],
      effects: { xp: 2, sound: "doorBell" },
    },
    {
      id: "lost-bin", label: "the lost & found bin", x: 16, y: 74,
      lines: [
        { who: "narrator", text: "The entrance bin is the Lost & Found's front porch: one glove, three umbrellas, and a name tag with your name spelled almost right." },
        { who: "mikachu", text: "The real Lost & Found is deeper in. This bin is just the lobby. Even lost things get a lobby here." },
        { who: "narrator", text: "You straighten the umbrellas. Somewhere deeper in the store, a dimension of bins approves of your tidiness." },
      ],
      effects: { xp: 2, align: 1 },
    },
  ],
  exterior: [
    {
      id: "neon-sign", label: "the neon sign", x: 50, y: 30,
      lines: [
        { who: "narrator", text: "THE CHECK OUT buzzes in dusk-purple neon. The K drops out, returns, drops out — a heartbeat with a stutter. Underneath, smaller: open (probably)." },
        { who: "mikachu", text: "The K has been doing that since before the store had a personality. It's not broken. It's winking. There's a difference and the difference is branding." },
        { who: "narrator", text: "You watch the sign through a full buzz cycle. For one frame it reads THE CHEC OUT and the street feels briefly, correctly, unobserved." },
      ],
      effects: { xp: 3, log: "The neon K drops out and returns. Not broken. Winking. Branding." },
    },
    {
      id: "puddle", label: "the parking-lot puddle", x: 30, y: 84,
      lines: [
        { who: "narrator", text: "The puddle reflects the sky, the sign, and — at its edge — a sunrise that isn't happening yet. Puddles here are just small, honest monitors." },
        { who: "mikachu", text: "Puddle's showing dawn early. It's not a spoiler, it's a promise with ripples." },
        { who: "narrator", text: "Your reflection in the puddle is a half-second behind you. It waves. You wave back. The ripples approve." },
      ],
      effects: { xp: 3, sanity: 3 },
    },
  ],
  basement: [
    {
      id: "dripping-pipe", label: "the dripping pipe", x: 24, y: 34,
      lines: [
        { who: "narrator", text: "The pipe drips in 112.9 time. Each drop lands in a bucket labeled: DO NOT DRINK. DO NOT LISTEN TOO LONG EITHER." },
        { who: "mikachu", text: "Everything drips at 112.9 down here. The ley lines have a tempo and the plumbing learned it. Don't tap along. Tapping along is how it gets your name." },
        { who: "narrator", text: "You count ten drips. The eleventh lands early, showing off. The basement has a sense of rhythm and a worse sense of humor." },
      ],
      effects: { xp: 3, sanity: -2 },
    },
    {
      id: "old-chalk", label: "the old chalk circle", x: 68, y: 76,
      lines: [
        { who: "narrator", text: "An old chalk circle, half-swept, drawn on the floor — not the door. Somebody learned the journal's lesson the hard way, in chalk." },
        { who: "mikachu", text: "Chalk the door, not the floor. Whoever drew this one read the margins AFTER. Relatable. Tragic. Relatable." },
        { who: "narrator", text: "You toe the chalk line. It holds. Old rituals keep their shape down here like old songs keep their chorus." },
      ],
      effects: { xp: 3, log: "An old chalk circle, drawn on the floor. Somebody learned 'chalk the door' the hard way." },
    },
  ],
};

// ----------------------------------------------------------
// Absurd ambient events — the store being ridiculous between
// errands. Same shape as ENCOUNTERS; goto "@return" lands
// back at the hub. Rolled on hub returns, cooldown-gated.
// ----------------------------------------------------------
export const ABSURD_EVENTS = [
  {
    id: "abs-pa-soul",
    scene: "aisles", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "The PA crackles: “LOST SOUL IN AISLE 4. AGAIN. WILL THE OWNER OF A LOST SOUL PLEASE CLAIM IT AT THE REGISTER. IT KNOWS WHAT IT DID.”" },
      { who: "mikachu", text: "Aisle 4 loses a soul like twice a week. At this point it's a subscription service." },
    ],
    choices: [
      { id: "abs-soul-look", label: "Go look in Aisle 4", icon: "sparkle", goto: "@return", effects: { xp: 15, sanity: -3, minutes: 5, log: "Aisle 4: no soul, but a coupon for one (1) soul, gently used. You left it for the owner." } },
      { id: "abs-soul-ignore", label: "Let the owner claim it", icon: "heart", goto: "@return", effects: { xp: 10, align: 1, sanity: 2, minutes: 3, log: "You let the lost soul's owner handle it. The PA thanked you for your discretion." } },
      { id: "abs-soul-claim", label: "Claim it. Finders keepers.", icon: "skull", goto: "@return", effects: { xp: 20, align: -2, sanity: -5, minutes: 5, flags: { soulClaimed2: true }, log: "You claimed the lost soul in Aisle 4. It fits weird. The Collector updated its ledger. The ledger has a footnote now." } },
    ],
  },
  {
    id: "abs-don-void",
    scene: "register", chip: "MEANWHILE…", sprite: "don",
    lines: [
      { who: "narrator", text: "Don Esteban is alphabetizing the void behind the register. He sorts nothing into piles: A-through-M nothing, N-through-Z nothing, and a small pile labeled 'miscellaneous.' He looks content." },
      { who: "don", text: "Thirty years, {name}. You learn to keep the nothing organized. Unorganized nothing is how you get Aisle 0." },
    ],
    choices: [
      { id: "abs-void-help", label: "Help alphabetize the void", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 3, minutes: 10, flags: { donVoidHelped: true }, log: "You helped Don alphabetize the void. The miscellaneous pile is smaller now. Don nodded like you'd passed a test." } },
      { id: "abs-void-ask", label: "“What's in the miscellaneous pile?”", icon: "sparkle", goto: "@return", effects: { xp: 15, sanity: -3, minutes: 5, log: "Don: 'Everything the store couldn't digest and the basement wouldn't take. We don't open that pile. We respect that pile.'" } },
      { id: "abs-void-misfile", label: "Misfile some nothing on purpose", icon: "skull", goto: "@return", effects: { xp: 20, align: -1, sanity: -4, minutes: 5, sound: "glitchZap", log: "You misfiled the nothing. Somewhere, a shelf gained a product that is almost soup. Don will know. Don always knows." } },
    ],
  },
  {
    id: "abs-cart-uphill",
    scene: "aisles", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "A shopping cart rolls past. Uphill. Slowly. With intent. The bad wheel squeaks at 112.9 and the single grape rides like royalty." },
      { who: "mikachu", text: "The cart has somewhere to be. The cart always has somewhere to be. We don't ask where. We ask how fast." },
    ],
    choices: [
      { id: "abs-cart-race", label: "Race the cart", icon: "sparkle", goto: "@return", effects: { xp: 15, sanity: 3, minutes: 5, log: "You raced the cart to Aisle 2. It won. It always wins. The grape applauded with its whole grape." } },
      { id: "abs-cart-bow", label: "Bow and let it pass", icon: "heart", goto: "@return", effects: { xp: 10, align: 1, sanity: 2, minutes: 3, log: "You bowed to the cart. It squeaked graciously. Manners are currency and you are rich." } },
      { id: "abs-cart-ride", label: "Ride the cart", icon: "skull", goto: "@return", effects: { xp: 20, sanity: -4, minutes: 5, flags: { cartRidden: true }, log: "You rode the cart. It took you exactly where you needed to go and judged you the whole way. Ten out of ten transit." } },
    ],
  },
  {
    id: "abs-freezer-harmony",
    scene: "freezer", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "The freezer hum shifts key and harmonizes with the radio in the walls. For eight bars, the whole store is a choir of appliances, and it is — against all odds — beautiful." },
      { who: "mikachu", text: "112.9 in four-part harmony. The store does this when it's happy. Or when it's digesting. The acoustics are the same." },
    ],
    choices: [
      { id: "abs-harm-sing", label: "Hum along", icon: "heart", goto: "@return", effects: { xp: 15, sanity: 6, minutes: 5, flags: { hummedAlong: true }, log: "You hummed along with the freezer choir. Your teeth buzzed in harmony. The store, briefly, was just a store with great acoustics." } },
      { id: "abs-harm-listen", label: "Just listen", icon: "plain", goto: "@return", effects: { xp: 10, sanity: 3, minutes: 5, log: "You listened to the appliances harmonize. Eight bars. The store cleared its throat and went back to being a mouth." } },
      { id: "abs-harm-conduct", label: "Conduct the appliances", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -2, minutes: 5, log: "You conducted the freezer choir with a price scanner. The register took a solo. The PA applauded with static." } },
    ],
  },
  {
    id: "abs-prices-blink",
    scene: "snacks", chip: "MEANWHILE…", sprite: "products",
    lines: [
      { who: "narrator", text: "Every price tag in the snack aisle changes at once — up, down, sideways into currencies that are not money — then settles, innocent, as if nothing happened." },
      { who: "products", text: "…the prices were stretching… prices need exercise… you understand, little Glitch…" },
    ],
    choices: [
      { id: "abs-price-stare", label: "Stare the prices down", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, minutes: 5, log: "You stared the prices down. They settled at fair. The tags printed tiny apologies. Respect remains legal tender." } },
      { id: "abs-price-blink", label: "Blink first. It's fine.", icon: "plain", goto: "@return", effects: { xp: 10, sanity: -2, minutes: 3, log: "You blinked first. A price tag somewhere now reads: COURAGE — 1 SECRET. It knows. They all know." } },
      { id: "abs-price-negotiate", label: "Negotiate with the tags", icon: "sparkle", goto: "@return", effects: { xp: 20, align: -1, sanity: -3, minutes: 5, flags: { tagsNegotiated: true }, log: "You negotiated with the price tags. Final offer: everything costs exactly what it costs, plus one compliment. You paid the compliment." } },
    ],
  },
  {
    id: "abs-tiny-og",
    scene: "freezer", chip: "MEANWHILE…", sprite: "mikachu",
    requires: { clockAfter: 60 },
    lines: [
      { who: "narrator", text: "On the freezer glass, frost forms a tiny figure: a miniature OG Mikachu, six inches tall, standing on a pudding cup. She waves. She waves FIRST." },
      { who: "mikachu", text: "That's me. Tiny me. I do that sometimes — patch the timeline from inside the frost. Don't ask how. I was coding. I am coding. Wave back, Glitch." },
    ],
    choices: [
      { id: "abs-tiny-wave", label: "Wave back", icon: "heart", goto: "@return", effects: { xp: 15, sanity: 4, minutes: 3, flags: { tinyOgWaved: true }, log: "You waved at tiny OG Mikachu in the freezer frost. She waved first. She always waves first. Timeline patched, probably." } },
      { id: "abs-tiny-ask", label: "“How are you in the frost?”", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -2, minutes: 5, flags: { tinyOgWaved: true }, log: "Tiny OG Mikachu shrugged with her whole tiny self and pointed at the CAM 03 camera. The footage will explain. The footage never explains." } },
      { id: "abs-tiny-draw", label: "Draw her a tiny door in the frost", icon: "sparkle", goto: "@return", effects: { xp: 20, align: 1, sanity: 2, minutes: 5, flags: { tinyOgWaved: true }, log: "You drew tiny OG a door in the frost. She stepped through it, waved from the other side of the glass, and was gone. Doors respect doors." } },
    ],
  },
  {
    id: "abs-mop-promoted",
    scene: "aisles", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "The PA crackles: “THE MOP BUCKET HAS BEEN PROMOTED TO ASSISTANT MANAGER. PLEASE CONGRATULATE IT QUIETLY. IT IS HUMBLE.” The bucket's tiny name tag gleams." },
      { who: "mikachu", text: "Second promotion this year. The bucket has never fed on anybody. The bucket is management material and we all know it." },
    ],
    choices: [
      { id: "abs-mop-congrats", label: "Congratulate the bucket", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 3, minutes: 3, log: "You congratulated Asst. Manager Bucket. It accepted with dignity. The mop water rippled like applause." } },
      { id: "abs-mop-salute", label: "Salute. It's management now.", icon: "plain", goto: "@return", effects: { xp: 10, minutes: 3, log: "You saluted the bucket. Chain of command respected. The store runs on manners and mop water." } },
      { id: "abs-mop-ask", label: "Ask the bucket for a raise", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -2, minutes: 5, flags: { bucketAsked: true }, log: "You asked Asst. Manager Bucket for a raise. It considered. The register printed: RAISE — APPROVED (IN COURAGE). The bucket runs a tight ship." } },
    ],
  },
  {
    id: "abs-coupon",
    scene: "register", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "The register prints a coupon unprompted: ONE FREE EXIT (EXPIRED). It slides across the counter toward you like it's been waiting for its moment." },
      { who: "mikachu", text: "Expired. Obviously expired. But the store respects audacity, and presenting an expired exit coupon at 2am is peak audacity. Pocket it, Glitch." },
    ],
    choices: [
      { id: "abs-coupon-take", label: "Pocket the coupon", icon: "sparkle", goto: "@return", once: true, effects: { xp: 15, item: "expired-exit-coupon", minutes: 3, flags: { couponFromRegister: true }, log: "Pocketed ONE FREE EXIT (EXPIRED). The door respects audacity after 02:00. Noted." } },
      { id: "abs-coupon-frame", label: "Frame it mentally. Leave it.", icon: "heart", goto: "@return", effects: { xp: 10, align: 1, minutes: 3, log: "You left the coupon for the next Glitch. Generosity echoes here. The register printed a smaller one: THANK YOU (ALSO EXPIRED)." } },
    ],
  },
  {
    id: "abs-bell-nobody",
    scene: "entrance", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "The door bell rings. Nobody enters. The bell rings again, politely, like it's holding the door for somebody invisible and important." },
      { who: "mikachu", text: "Somebody just arrived who isn't here yet. Time is a suggestion in this store and the bell is an optimist." },
    ],
    choices: [
      { id: "abs-bell-welcome", label: "Say “welcome in” to nobody", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 3, minutes: 3, log: "You welcomed nobody in. The bell rang once, satisfied. Manners: accepted. Somewhere, a future hire felt expected." } },
      { id: "abs-bell-ignore", label: "Ignore it. Rule three.", icon: "plain", goto: "@return", effects: { xp: 10, sanity: -2, minutes: 3, log: "You ignored the bell. It rang once more, softer, like it understood. Beware customers after midnight — even the punctual invisible ones." } },
      { id: "abs-bell-hold", label: "Hold the door for them", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -3, minutes: 5, flags: { doorHeld: true }, log: "You held the door for the invisible arrival. Cold air, warm gratitude, no footprints. The store noticed. The store always notices kindness." } },
    ],
  },
  {
    id: "abs-aisle-sighs",
    scene: "aisles", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "Aisle 2 sighs. The whole aisle — shelves, soup, cereal — exhales like a tired whale, and shortens by exactly one shelf, out of respect for your shift." },
      { who: "mikachu", text: "It does that when it's fond of somebody. Or digesting. With Aisle 2, fondness and digestion share an acoustics budget." },
    ],
    choices: [
      { id: "abs-sigh-thanks", label: "Thank the aisle", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 3, minutes: 3, log: "You thanked Aisle 2. It shortened another half-shelf. Gratitude is load-bearing architecture here." } },
      { id: "abs-sigh-stock", label: "Stock while it's short", icon: "plain", goto: "@return", effects: { xp: 15, sanity: 2, minutes: 10, log: "You stocked Aisle 2 while it was feeling short. Efficiency! The aisle accepted the tribute and stayed short out of respect." } },
      { id: "abs-sigh-measure", label: "Measure it (Don said don't)", icon: "skull", goto: "@return", effects: { xp: 20, align: -1, sanity: -5, minutes: 5, log: "You measured Aisle 2. It is 40 feet and also 400. Don will know. Don always knows. The tape measure now reads in memories." } },
    ],
  },
  {
    id: "abs-register-dreams",
    scene: "register", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "The register display flickers: TOTAL: zzzz. CHANGE DUE: YESTERDAY. It is dreaming. Registers dream in receipts, and this one's dream is a beach made of smaller receipts." },
      { who: "mikachu", text: "Let it sleep. A dreaming register is a register not totaling your memories. Everybody wins. Especially your memories." },
    ],
    choices: [
      { id: "abs-dream-watch", label: "Watch it dream", icon: "heart", goto: "@return", effects: { xp: 15, sanity: 4, minutes: 5, log: "You watched the register dream of receipt beaches. It printed one tiny wave. You kept it. It felt like a postcard from the store's subconscious." } },
      { id: "abs-dream-wake", label: "Wake it gently", icon: "plain", goto: "@return", effects: { xp: 10, minutes: 3, sound: "chaChing", log: "You woke the register gently. It displayed: TOTAL: SORRY. Then, fairer prices, all night. Kindness compounds." } },
      { id: "abs-dream-ask", label: "Ask what it dreams about", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -3, minutes: 5, flags: { registerDream: true }, log: "The register printed its dream: a store where everything is free and nobody is kept. Then: TOTAL: 1 MEMORY. It dreams big. It charges anyway." } },
    ],
  },
  {
    id: "abs-marigold",
    scene: "aisles", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "A shopping cart rolls up wearing a name tag: MARIGOLD — GREETER. She stops exactly one cart-length away, radiating welcome. She has opinions about the soup aisle and she is right about all of them." },
      { who: "mikachu", text: "Marigold! She greets. She judges soup. She has never once been wrong about soup. Show her the respect of a fellow professional." },
    ],
    choices: [
      { id: "abs-mari-greet", label: "Greet Marigold back", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 3, minutes: 3, flags: { marigoldMet: true }, log: "You greeted Marigold the greeter cart. She squeaked at 112.9, approving. The soup aisle has been warned about you, favorably." } },
      { id: "abs-mari-soup", label: "Ask about the soup aisle", icon: "sparkle", goto: "@return", effects: { xp: 20, minutes: 5, flags: { marigoldMet: true }, log: "Marigold's soup report: the tomato is haunted, the chicken noodle is honest, and one can in Aisle 0 is almost soup. She is right about all of it." } },
      { id: "abs-mari-race", label: "Challenge Marigold to a race", icon: "skull", goto: "@return", effects: { xp: 20, sanity: -3, minutes: 5, flags: { marigoldMet: true }, log: "You raced Marigold. She won with grace and a squeak of victory. The grape, riding in her basket, took a bow." } },
    ],
  },
  {
    id: "abs-praline",
    scene: "snacks", chip: "MEANWHILE…", sprite: null,
    lines: [
      { who: "narrator", text: "A pastry appears on the shelf, warm, perfect, priced at one compliment. A small card reads: '— Praline, night baker (retired, deceased, still baking).' The store's pastry program is unofficial and excellent." },
      { who: "mikachu", text: "Praline baked here in 1987 and simply never stopped. Death is a suggestion; pastry is a commitment. Pay the compliment, Glitch." },
    ],
    choices: [
      { id: "abs-pral-pay", label: "Pay one compliment. Eat the pastry.", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 8, minutes: 5, flags: { pralineMet: true }, log: "You complimented the pastry sincerely and ate it. It tasted like 1987 and being believed in. Praline's card updated: 'good taste. — P.'" } },
      { id: "abs-pral-leave", label: "Leave it for Rosa", icon: "heart", goto: "@return", effects: { xp: 15, align: 2, minutes: 3, flags: { pralineMet: true, rosaTrust: "+1" }, log: "You left Praline's pastry for Rosa. By morning it was gone and Rosa was almost smiling. Pastry diplomacy works." } },
      { id: "abs-pral-ask", label: "Ask the shelf for the recipe", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -2, minutes: 5, flags: { pralineMet: true }, log: "The shelf printed a recipe card: 'flour, warmth, one (1) secret, bake until dawn.' Praline does not share measurements. Praline shares outcomes." } },
    ],
  },
  {
    id: "abs-vex",
    scene: "aisles", chip: "MEANWHILE…", sprite: null,
    requires: { clockAfter: 90 },
    lines: [
      { who: "narrator", text: "A ceiling tile slides aside. Vex, loss-prevention gremlin, lowers himself on a cord of price tags, clipboard ready. “You've made {name}-level choices tonight,” he says. “I've been counting. It's my whole thing.”" },
      { who: "mikachu", text: "Vex lives in the ceiling and audits vibes. He has never once been wrong about a vibe. It's unsettling. It's also kind of a comfort." },
    ],
    choices: [
      { id: "abs-vex-audit", label: "Submit to the vibe audit", icon: "plain", goto: "@return", effects: { xp: 20, sanity: -2, minutes: 5, flags: { vexMet: true }, log: "Vex audited your vibes: 'adequate. improving. one (1) haunted coupon noted.' He ascended. The ceiling tile closed like an eyelid." } },
      { id: "abs-vex-bribe", label: "Bribe Vex with a compliment", icon: "sparkle", goto: "@return", effects: { xp: 15, align: 1, minutes: 3, flags: { vexMet: true }, log: "You complimented Vex's clipboard. He marked you 'cooperative' in triplicate. The Collector respects Vex's paperwork. Everybody respects Vex's paperwork." } },
      { id: "abs-vex-challenge", label: "Challenge the audit", icon: "skull", goto: "@return", effects: { xp: 25, align: -1, sanity: -5, minutes: 5, flags: { vexMet: true }, log: "You challenged Vex's audit. He produced a second clipboard. And a third. You settled out of court (ceiling). The vibes stand as audited." } },
    ],
  },
  {
    id: "abs-mika-variant",
    scene: "aisles", chip: "MEANWHILE…", sprite: "mikachu",
    requires: { clockAfter: 120 },
    lines: [
      { who: "narrator", text: "The aisle stutters — shelf, shelf, shelf-with-a-door — and a Mika steps through. Not OG Mikachu: this one wears a librarian's cardigan, glasses on a chain, and carries a book the size of a doorstop. She looks at you like you're a overdue notice." },
      { who: "mikachu", text: "Oh good, a Glitch. I'm the Librarian. Different Mika, different world — mine's a library that judges people. OG lent me this book 400 years ago and I'm returning it before she patches my timeline about it. Citadel etiquette." },
    ],
    choices: [
      { id: "abs-lib-book", label: "Accept the book for OG", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, minutes: 5, flags: { librarianMet: true }, log: "Librarian Mika returned OG's book: 'Store Management for the Haunted,' 400 years overdue. The Citadel of Mikas runs on borrowed books and mutual respect." } },
      { id: "abs-lib-citadel", label: "“The Citadel?”", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -2, minutes: 5, flags: { librarianMet: true }, log: "Librarian Mika: 'Every Mika runs a world. OG runs this store. I run the library. Somewhere there's a Mika running a radio station and a Mika running a bakery that only opens during eclipses. We're all citizens. We're all distinct. Don't merge us, Glitch.'" } },
      { id: "abs-lib-og", label: "“Are you OG Mikachu?”", icon: "plain", goto: "@return", effects: { xp: 15, minutes: 5, flags: { librarianMet: true }, log: "Librarian Mika laughed: 'I'm the Librarian. OG owes ME a book, actually. Different Mika, different world, same overdue energy.' She stepped back through the shelf-door. The aisle unstuttered." } },
    ],
  },
  {
    id: "abs-og-founding",
    scene: "aisles", chip: "MEANWHILE…", sprite: "mikachu",
    requires: { flag: "sawDouble" },
    lines: [
      { who: "mikachu", text: "Okay, real talk, Glitch. The figure on CAM 02 entering twice? One of those was me. I founded this store across time — I built it, I'm building it, I'm literally coding it in the real world right now while I stand here. Don't think about it too hard. Nosebleeds." },
      { who: "narrator", text: "OG Mikachu says this the way other people mention the weather. The fluorescent lights flicker in a pattern that might be the store agreeing with her. Or patching." },
      { who: "mikachu", text: "I patch aisles between frames. I wave from freezer frost. I put the Glitch-shaped space in the footage. The store is my story and my shift and my homework. You're in it now. That's not a threat, that's a credit." },
    ],
    choices: [
      { id: "abs-ogfound-thanks", label: "“Thanks for building the place.”", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, sanity: 3, minutes: 5, flags: { ogFounding: true }, log: "OG Mikachu founded The Check Out across time and is coding it in the real world simultaneously. You thanked her. She patched a light in response. It flickers kinder now." } },
      { id: "abs-ogfound-ask", label: "“Why a haunted store, though?”", icon: "sparkle", goto: "@return", effects: { xp: 20, minutes: 5, flags: { ogFounding: true }, log: "OG Mikachu: 'Because everybody's been the new hire somewhere haunted. I just made the haunting honest — and gave it a dawn.' The store hummed approval." } },
      { id: "abs-ogfound-patch", label: "“Patch the freezer hum. It's in my teeth.”", icon: "plain", goto: "@return", effects: { xp: 15, sanity: 5, minutes: 3, flags: { ogFounding: true }, sound: "glitchZap", log: "OG Mikachu patched the freezer hum live. It dropped out of your teeth and into a nicer key. 'Hotfix,' she said. 'No downtime. You're welcome.'" } },
    ],
  },
  {
    id: "abs-og-patch",
    scene: "aisles", chip: "MEANWHILE…", sprite: "mikachu",
    requires: { clockAfter: 300 },
    lines: [
      { who: "narrator", text: "Aisle 2 stutters — shelf, shelf, shelf-with-a-door, shelf — and OG Mikachu steps out of the stutter holding a wrench made of light. “Hold the timeline steady for me, Glitch. Aisle 2 is trying to become Aisle 2.5 and the paperwork is a nightmare.”" },
      { who: "mikachu", text: "Thirty seconds. Hold this end of causality. If it wiggles, hum at 112.9. You've got this. I've seen you have this. Literally. Footage." },
    ],
    choices: [
      { id: "abs-ogpatch-hold", label: "Hold the timeline steady", icon: "heart", goto: "@return", effects: { xp: 25, sanity: -3, minutes: 5, flags: { ogPatched: true }, log: "You held the timeline while OG Mikachu patched Aisle 2. It stayed Aisle 2. The store's gratitude is structural now." } },
      { id: "abs-ogpatch-letgo", label: "Let go. Aisle 2.5 sounds fun.", icon: "skull", goto: "@return", effects: { xp: 25, align: -1, sanity: -5, minutes: 5, flags: { aisle25: true }, sound: "glitchZap", log: "You let go. Aisle 2 is Aisle 2.5 now: half soup, half secret. OG Mikachu sighed in 1987 and in the real world simultaneously. Worth it." } },
      { id: "abs-ogpatch-hum", label: "Hum at 112.9 to help", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: 2, minutes: 5, flags: { ogPatched: true }, log: "You hummed at 112.9 while OG patched. The freezer joined. The radio joined. Aisle 2 held. Teamwork makes the timeline work." } },
    ],
  },
  // --- Pacing pass (Dec 21, 2026): mid-shift meat ---
  {
    id: "abs-inventory-1am",
    scene: "aisles", chip: "MEANWHILE…", sprite: null,
    requires: { clockAfter: 180 },
    lines: [
      { who: "narrator", text: "1:00 AM. The PA, almost apologetic: “INVENTORY COUNT. ALL AISLES. THE NUMBERS WILL BE COLLECTED AND JUDGED.” You count soup. The soup counts you back. Your totals disagree by exactly one (1) soul." },
      { who: "mikachu", text: "The count never adds up, Glitch. It's not supposed to. The question is what you do with the difference. Recount, report, or… pocket it." },
    ],
    choices: [
      { id: "abs-inv-recount", label: "Recount. Slowly. Out loud.", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, sanity: 2, minutes: 10, flags: { inventoryCounted: true }, log: "Recounted at 1AM. Second count: off by one (1) courage. The store respects a Glitch who counts twice." } },
      { id: "abs-inv-report", label: "Report the discrepancy to the PA", icon: "sparkle", goto: "@return", effects: { xp: 20, minutes: 5, flags: { inventoryCounted: true }, log: "Reported the missing soul to the PA. It replied: 'NOTED. THE SOUL HAS BEEN REASSIGNED TO AISLE 0.' Bureaucracy, but haunted." } },
      { id: "abs-inv-pocket", label: "Pocket the difference", icon: "skull", goto: "@return", effects: { xp: 25, align: -2, sanity: -4, minutes: 5, item: "almost-coupon", flags: { inventoryCounted: true }, log: "You pocketed the inventory difference. It became an Almost Coupon. The ledger developed a footnote with your name in it." } },
    ],
  },
  {
    id: "abs-quiet-3am",
    scene: "aisles", chip: "MEANWHILE…", sprite: "mikachu",
    requires: { clockAfter: 300 },
    lines: [
      { who: "narrator", text: "3:00 AM. The quiet hour. Every hum in the store — freezer, fluorescents, register, the building itself — slides into the same key. For one minute, the haunted store is just… a store, breathing slowly, almost kind." },
      { who: "mikachu", text: "Quiet hour. Rarest thing on the shelf, Glitch. Whatever you do with it, do it gently. 3:33 is coming and it will not be gentle." },
    ],
    choices: [
      { id: "abs-quiet-hum", label: "Hum along at 112.9", icon: "heart", goto: "@return", effects: { xp: 20, sanity: 8, minutes: 5, flags: { quietHour: true }, log: "You hummed with the store at 3AM. For one minute, everything was in tune, including you." } },
      { id: "abs-quiet-record", label: "Record it on the monitors", icon: "sparkle", goto: "@return", effects: { xp: 25, sanity: 3, minutes: 5, flags: { quietHour: true, quietRecorded: true }, log: "CAM 02 recorded the quiet hour. The footage is just… peaceful. The timestamp reads OCT 31 1987 and for once means it kindly." } },
      { id: "abs-quiet-sit", label: "Sit in it. Do nothing. Be a person.", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 10, minutes: 10, flags: { quietHour: true }, log: "You sat in the quiet hour and did nothing, beautifully. The store noticed. It files kindness under 'load-bearing.'" } },
    ],
  },
  // --- Phase 2 day beats (Dec 21, 2026) ---
  {
    id: "abs-day2-og",
    scene: "hub", chip: "DAY 2", sprite: "mikachu",
    requires: { dayGte: 2, clockAfter: 30 },
    lines: [
      { who: "narrator", text: "Second night. The store's hum sounds almost like recognition. The fluorescent light over Aisle 2 flickers twice — a greeting, maybe. Or a warning with good manners." },
      { who: "mikachu", text: "Day two, Glitch. The store remembers you. So do I. That's not a threat, that's just what working here is. Let's see what it saved for you." },
    ],
    choices: [
      { id: "abs-day2-ready", label: "“Show me what you saved.”", icon: "sparkle", goto: "@return", effects: { xp: 20, minutes: 5, log: "Day two: the store had saved you the good weirdness. Regulars get the good weirdness." } },
      { id: "abs-day2-coffee", label: "Coffee first. Then weirdness.", icon: "heart", goto: "@return", effects: { xp: 10, sanity: 8, minutes: 5, log: "Day two: coffee first. The store respects a routine. It has so few of its own." } },
    ],
  },
  {
    id: "abs-static-monitor",
    scene: "breakroom", chip: "MONITORS", sprite: "mikachu",
    requires: { dayGte: 2, item: "static-in-a-jar", clockAfter: 90 },
    lines: [
      { who: "narrator", text: "The Static in a Jar rattles near the monitors — politely, like it wants an introduction. On CAM 02, your double looks up from the register and mouths something. It looks like: 'again?'" },
      { who: "mikachu", text: "Your jar and the footage are having a moment. Static recognizes static. Whatever it's saying, it's saying it about tomorrow." },
    ],
    choices: [
      { id: "abs-static-watch", label: "Watch the jar and the footage talk", icon: "sparkle", goto: "@return", effects: { xp: 35, sanity: -5, minutes: 10, flags: { staticTalked: true }, log: "The jar and CAM 02 traded static like old coworkers. You caught one word: 'thirty-three.' The jar is a friend. Bring it to 3:33." } },
      { id: "abs-static-shake", label: "Shake the jar at the monitors", icon: "plain", goto: "@return", effects: { xp: 15, sanity: 5, minutes: 5, log: "You shook the jar at the monitors. Your double laughed. It's nice to be laughed with by yourself." } },
    ],
  },
  {
    id: "abs-nurse-snack",
    scene: "aisles", chip: "THE NURSE", sprite: "nurse",
    requires: { dayGte: 2, item: "nurse-snack", clockAfter: 150 },
    lines: [
      { who: "narrator", text: "The Nurse appears between Aisle 3 and a year that isn't this one. She looks at the granola bar in your hand the way tides look at the moon." },
      { who: "nurse", text: "Nobody has offered me a snack since 1987. They offer me thermometers. I HAVE thermometers." },
    ],
    choices: [
      { id: "abs-nurse-give", label: "Give her the granola bar", icon: "heart", goto: "@return", effects: { xp: 40, align: 2, sanity: 10, minutes: 10, removeItem: "nurse-snack", item: "safe-thermometer", flags: { nurseFed: true }, log: "The Nurse ate the granola bar in two bites and gave you her thermometer — retired, harmless, yours. 'For bravery,' she said. 'Measured correctly this time.'" } },
      { id: "abs-nurse-keep", label: "Keep it. You need it more.", icon: "plain", goto: "@return", effects: { xp: 10, sanity: 5, minutes: 5, log: "You kept the granola bar. The Nurse nodded like a professional. 'Self-care,' she said. 'Also a vital sign.'" } },
    ],
  },
  {
    id: "abs-lostfound-day",
    scene: "lostfound", chip: "LOST & FOUND", sprite: "mikachu",
    requires: { dayGte: 3, clockAfter: 120 },
    lines: [
      { who: "narrator", text: "The Lost & Found bin has rotated its stock for the new night. Tonight's highlight: a snow globe, still warm, showing this store from above. Tiny you is at the tiny register. Tiny you looks tired. Tiny you waves anyway." },
      { who: "mikachu", text: "Lost & Found restocks by the day, Glitch. The store loses things on purpose so the right Glitch finds them. That's my theory and I'm keeping it." },
    ],
    choices: [
      { id: "abs-lf-globe", label: "Take the snow globe", icon: "sparkle", goto: "@return", effects: { xp: 20, minutes: 5, item: "snow-globe", log: "Took the Snow Globe of This Store from Lost & Found. Tiny you waved. You waved back. Professional courtesy." } },
      { id: "abs-lf-leave", label: "Leave it for the next Glitch", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, minutes: 5, log: "You left the snow globe for the next Glitch. Somewhere in the tiny store, tiny you approved." } },
    ],
  },
  {
    id: "abs-manager-door",
    scene: "storage", chip: "THE OFFICE", sprite: "mikachu",
    requires: { dayGte: 5, rankGte: 3, clockAfter: 180 },
    lines: [
      { who: "narrator", text: "The manager's office door — the one that has never opened, the one Don pretends is a wall — is ajar. Exactly one inch. Warm light, smelling of paper and peppermint, breathes out of the gap." },
      { who: "mikachu", text: "Assistant Manager of the Void gets office privileges, apparently. One inch of privileges. The store is pacing itself. So should you." },
    ],
    choices: [
      { id: "abs-door-peek", label: "Peek through the one inch", icon: "sparkle", goto: "@return", effects: { xp: 45, sanity: -8, minutes: 10, flags: { doorPeeked: true }, log: "Through the one inch: a desk, a chair, and a nameplate with your name on it — spelled almost right. The store is drafting you. The draft has a sense of humor." } },
      { id: "abs-door-close", label: "Close it. Not tonight.", icon: "heart", goto: "@return", effects: { xp: 25, align: 1, sanity: 5, minutes: 5, log: "You closed the manager's door gently. 'Not tonight,' you told it. The door respected that. Doors here respect boundaries. Mostly." } },
    ],
  },
];

// ----------------------------------------------------------
// Absurd PA lines — folded into the announcement pool.
// ----------------------------------------------------------
export const ABSURD_PA = [
  "Cleanup on aisle infinity. Cleanup on aisle infinity.",
  "The lost soul in aisle 4 has been claimed. Again. Thank you for your patience.",
  "Price check on courage. Price check on courage.",
  "Will the owner of the red car please stop existing so loudly.",
  "Aisle 0 is closed. Aisle 0 was never open. Aisle 0 is open.",
  "The mop bucket has been promoted. Congratulate it quietly. It is humble.",
  "Tonight's special: buy one, get one yesterday.",
  "Please do not feed the freezer. It has had enough. It has not had enough.",
  "The store reminds you: dawn is earned, not sold. Layaway available.",
  "Someone left a Tuesday at the register. Claim it before it spoils.",
  "Cameras 1 through 9 are operational. Camera 10 is decorative. Camera 11 is watching you back.",
  "Employee of the month: the concept of patience. Again. It accepts on behalf of itself.",
  "Marigold the greeter cart reminds you: the soup aisle is being judged. Kindly.",
  "Will the Glitch who keeps waving at CAM 03 please continue. Morale is up 112.9 percent.",
];

// ----------------------------------------------------------
// Customer pool — absurd shoppers, rolled like encounters.
// ----------------------------------------------------------
export const CUSTOMERS = [
  {
    id: "cust-grape", scene: "register", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A customer approaches the register with one (1) grape. She pays in exact change from 1987, counting it out like a ceremony. The grape rides the counter like royalty." },
      { who: "mikachu", text: "One grape. Exact change. 1987. This is the most honest transaction in the store's history and I will die on this hill. I can't die. I'll live on this hill." },
    ],
    choices: [
      { id: "grape-ring", label: "Ring up the grape with ceremony", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 3, minutes: 5, sound: "chaChing", log: "You rang up one (1) grape with full ceremony. Exact change, 1987. The register displayed: PERFECT." } },
      { id: "grape-ask", label: "“Just the grape?”", icon: "plain", goto: "@return", effects: { xp: 15, minutes: 5, log: "'Just the grape,' she said. 'The rest is a metaphor.' She left. The metaphor stayed. It's in Aisle 0 now." } },
      { id: "grape-free", label: "Wave it through. On the house.", icon: "sparkle", goto: "@return", effects: { xp: 20, align: 1, sanity: -2, minutes: 3, log: "You waved the grape through. The register printed: GENEROSITY — LOGGED. The store respects a Glitch who knows what a grape is worth." } },
    ],
  },
  {
    id: "cust-battery", scene: "register", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A man buys a single AA battery. “For the remote,” he says. “The store remote. It changes channels on the building. Last week it put us on a cooking show. The basement loved it.”" },
    ],
    choices: [
      { id: "batt-sell", label: "Sell the battery. Ask no questions.", icon: "plain", goto: "@return", effects: { xp: 15, minutes: 5, sound: "chaChing", log: "Sold one AA battery for the store remote. Somewhere, the building changed channels to something gentler." } },
      { id: "batt-ask", label: "“What channel are we on now?”", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -3, minutes: 5, log: "'Documentary,' he said. 'About a store. It's us. The narrator sounds like the PA.' The PA, overhead, cleared its throat." } },
      { id: "batt-two", label: "Upsell: two batteries, one for luck", icon: "skull", goto: "@return", effects: { xp: 20, align: -1, minutes: 5, sound: "chaChing", log: "You upsold a second battery 'for luck.' He nodded like a man who has needed luck before. The register approved of your hustle." } },
    ],
  },
  {
    id: "cust-twins", scene: "aisles", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "Twins shop in perfect sync, finishing each other's sentences and shopping lists. One of them is translucent. The other pretends not to notice, the way siblings do." },
      { who: "mikachu", text: "One of them is a memory with a shopping list. The other one loves her anyway. This store contains multitudes and most of them are tender." },
    ],
    choices: [
      { id: "twins-help", label: "Help them find the last item", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, sanity: 3, minutes: 10, log: "You helped the twins find the last item: 'one (1) ordinary evening.' It was in Aisle 0. The translucent twin cried a little. So did the shelf." } },
      { id: "twins-ask", label: "Ask the translucent twin her name", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -4, minutes: 5, log: "She smiled and said a name that sounded like a door closing gently. Her sister held her hand the whole time. The hand was there. That's the point." } },
      { id: "twins-ignore", label: "Let them shop in peace", icon: "plain", goto: "@return", effects: { xp: 10, align: 1, minutes: 3, log: "You let the twins shop in peace. Some loops are just love with a list. The store left them alone too. Even it knows." } },
    ],
  },
  {
    id: "cust-kid-list", scene: "aisles", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A kid with a crayon shopping list: 'milk, eggs, the concept of Tuesday.' She is maybe nine. She is definitely in charge. The store dims its lights respectfully." },
    ],
    choices: [
      { id: "kid-help", label: "Help her find Tuesday", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, sanity: 3, minutes: 10, flags: { tuesdayFound: true }, log: "You found the concept of Tuesday in Aisle 0, between almost-soup and almost-soap. She checked it off in crayon. Professional." } },
      { id: "kid-ask", label: "“Who sent you?”", icon: "sparkle", goto: "@return", effects: { xp: 15, sanity: -3, minutes: 5, log: "'Mom,' she said. 'She's in 1987. She says hi and also the future is fine.' She paid in exact change and confidence." } },
      { id: "kid-crayon", label: "Trade a compliment for a crayon", icon: "sparkle", goto: "@return", effects: { xp: 15, sanity: 2, minutes: 5, log: "You traded a compliment for a crayon. The crayon is purple. It draws doors that open. You decided not to test this tonight." } },
    ],
  },
  {
    id: "cust-return-tuesday", scene: "register", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A woman places a Tuesday on the counter. An actual Tuesday, faintly raining. “I'd like to return this,” she says. “It didn't fit. The week was wrong.”" },
    ],
    choices: [
      { id: "tue-accept", label: "Accept the return. Store credit.", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, minutes: 5, flags: { tuesdayReturned: true }, log: "You accepted the returned Tuesday and issued store credit. The Tuesday is in the break room now. The microwave sign has opinions." } },
      { id: "tue-ask", label: "“What was wrong with it?”", icon: "plain", goto: "@return", effects: { xp: 15, sanity: -2, minutes: 5, log: "'It rained on the inside,' she said. 'The week never recovered.' You nodded like a professional. The Tuesday dripped quietly." } },
      { id: "tue-exchange", label: "Exchange it for a Thursday", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -3, minutes: 5, flags: { tuesdayReturned: true }, log: "You exchanged her Tuesday for a Thursday. The register approved the swap. Somewhere, a week quietly rebalanced itself." } },
    ],
  },
  {
    id: "cust-scuba", scene: "entrance", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A customer in full scuba gear buys gum. “The deep aisle flooded again,” he explains through the regulator. “Aisle 2.5. The soup is fine. The soup is always fine. That's the problem with soup.”" },
    ],
    choices: [
      { id: "scuba-sell", label: "Sell the gum. Wish him dry luck.", icon: "plain", goto: "@return", effects: { xp: 15, minutes: 5, sound: "chaChing", log: "Sold gum to the scuba customer. He saluted with a flipper. Aisle 2.5's flood is, apparently, a recurring feature." } },
      { id: "scuba-ask", label: "“What's down there?”", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -4, minutes: 5, log: "'Shelves,' he said. 'And the other store. The one under this one. It has better lighting and worse prices.' He left wet footprints that dried upward." } },
      { id: "scuba-gum", label: "Recommend the portal gumball", icon: "sparkle", goto: "@return", effects: { xp: 20, align: 1, minutes: 5, log: "You recommended the portal gumball for flood travel. He nodded like a man who has commuted by candy before. The machine respects him." } },
    ],
  },
  {
    id: "cust-grandma", scene: "register", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A grandma is haggling with the register directly. She is winning. The register displays: TOTAL: FINE. CHANGE DUE: RESPECT. She pats it like a good dog." },
      { who: "mikachu", text: "She's been haggling with that register since 1987. It has never won. It has stopped trying. This is what mastery looks like." },
    ],
    choices: [
      { id: "gran-watch", label: "Watch and learn", icon: "sparkle", goto: "@return", effects: { xp: 20, minutes: 5, flags: { grandmaWatched: true }, log: "You watched Grandma haggle the register into a discount and a compliment. Mastery noted. The register respects her. So does the building." } },
      { id: "gran-ask", label: "Ask her secret", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, sanity: 3, minutes: 5, log: "'Baby,' she said, 'everything has a price, but not everything is for sale. And you always read the fine print of the dark.' She winked. The lights warmed." } },
      { id: "gran-help", label: "Bag her groceries", icon: "heart", goto: "@return", effects: { xp: 15, align: 1, sanity: 2, minutes: 5, log: "You bagged Grandma's groceries: soup, candles, one (1) ordinary evening. She tipped you a compliment. It is legal tender here. You are rich." } },
    ],
  },
  {
    id: "cust-candles", scene: "aisles", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A customer buys 47 identical candles. “For a normal reason,” he says, unprompted. The candles are all the same. The reason is not normal. The store respects the commitment." },
    ],
    choices: [
      { id: "cand-ring", label: "Ring up 47 candles. No questions.", icon: "plain", goto: "@return", effects: { xp: 15, minutes: 5, sound: "chaChing", log: "47 candles, rung up without questions. 'For a normal reason,' he repeated, leaving. The store's candle inventory is now a rumor." } },
      { id: "cand-ask", label: "“Normal reason?”", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -3, minutes: 5, log: "'A birthday,' he said. 'The store's. It's always the store's birthday somewhere in the timeline.' He left. Somewhere, a candle lit itself." } },
      { id: "cand-48", label: "Suggest a 48th. For luck.", icon: "skull", goto: "@return", effects: { xp: 20, align: -1, minutes: 5, sound: "chaChing", log: "You suggested a 48th candle for luck. He considered. '48 is how many hours are in a store day,' he said, and bought it. Upselling: haunted edition." } },
    ],
  },
  {
    id: "cust-don1996", scene: "register", chip: "CUSTOMER", sprite: "don",
    requires: { clockAfter: 180, flag: "contractSeen" },
    lines: [
      { who: "narrator", text: "A customer approaches the register: Don Esteban, thirty years younger, apron crisp, buying a pen. The pen. He looks at you like he's memorizing you for a story he'll tell in decades." },
      { who: "don", text: "Evening. Just the pen. …You look like somebody I'm going to trust with a store someday. Funny. I don't trust anybody with this store. Sign me up for the receipt, would you?" },
    ],
    choices: [
      { id: "don96-tag", label: "Show him the Vintage Name Tag", icon: "sparkle", goto: "@return", requires: { item: "vintage-name-tag" }, effects: { xp: 30, align: 1, sanity: -4, minutes: 5, flags: { don1996Tag: true }, log: "You showed 1996 Don the Vintage Name Tag — your name, grandmother-spelled. He went quiet. 'The store keeps its people,' he said. 'Keep yours kinder.' He bought the pen anyway. Timelines are stubborn." } },
      { id: "don96-warn", label: "“Read the renewal clause.”", icon: "heart", goto: "@return", effects: { xp: 25, align: 1, minutes: 5, flags: { don1996Warned: true }, log: "You warned 1996 Don about the renewal clause. He nodded slowly, like a man hearing weather from the future. He still bought the pen. Some signatures are load-bearing." } },
      { id: "don96-ring", label: "Ring up the pen. Say nothing.", icon: "plain", goto: "@return", effects: { xp: 20, sanity: -5, minutes: 5, sound: "chaChing", log: "You rang up the pen in silence. 1996 Don tipped you a compliment and left into the parking lot of the past. The register displayed: TOTAL: 30 YEARS." } },
    ],
  },
  {
    id: "cust-globe", scene: "register", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A customer buys a snow globe of this exact store. Inside the globe: tiny aisles, a tiny register, and tiny you, ringing up a tiny customer buying a tiny snow globe." },
      { who: "mikachu", text: "Recursion! The store loves recursion. It's how it keeps the lights on. That and loneliness. Mostly recursion tonight." },
    ],
    choices: [
      { id: "globe-sell", label: "Sell the globe. Wave at tiny you.", icon: "sparkle", goto: "@return", effects: { xp: 20, sanity: -2, minutes: 5, sound: "chaChing", log: "You sold the snow globe and waved at tiny you. Tiny you waved back, a half-second early. Recursion respects recursion." } },
      { id: "globe-keep", label: "Buy it yourself. Employee discount.", icon: "heart", goto: "@return", once: true, effects: { xp: 20, item: "snow-globe", minutes: 5, sound: "chaChing", log: "You bought the snow globe of this store. Tiny you is at the tiny register. Tiny you mouths: 'we got this.'" } },
      { id: "globe-shake", label: "Shake it before selling", icon: "skull", goto: "@return", effects: { xp: 20, sanity: -5, minutes: 5, log: "You shook the globe. Outside, for one second, it snowed indoors. The customer applauded. The store added 'indoor snow' to its repertoire." } },
    ],
  },
  {
    id: "cust-coupons", scene: "register", chip: "CUSTOMER", sprite: null,
    lines: [
      { who: "narrator", text: "A customer pays entirely in coupons: other stores, other decades, one for a store that hasn't been built yet, one for a store that burned down in a dream. The register considers each like scripture." },
    ],
    choices: [
      { id: "coup-accept", label: "Accept every coupon", icon: "heart", goto: "@return", effects: { xp: 20, align: 1, sanity: 2, minutes: 5, sound: "chaChing", log: "You accepted every coupon, including the one from the unbuilt store. The register honored them all. Generosity is a currency and the exchange rate is kind." } },
      { id: "coup-ask", label: "“Where did you get these?”", icon: "sparkle", goto: "@return", effects: { xp: 15, sanity: -3, minutes: 5, log: "'Aisle 0,' she said. 'Everything almost expires there, so nothing does.' She left a coupon for one (1) ordinary evening. You kept it. Obviously." } },
      { id: "coup-one", label: "Honor one. Decline the rest.", icon: "plain", goto: "@return", effects: { xp: 15, minutes: 5, log: "You honored one coupon and declined the rest with professional grace. She respected the boundary. The register respected the boundary. Boundaries: also currency." } },
    ],
  },
  {
    id: "cust-auditor", scene: "aisles", chip: "CUSTOMER", sprite: null,
    requires: { clockAfter: 120 },
    lines: [
      { who: "narrator", text: "The Night Auditor materializes by the soup with a clipboard of your choices. “Standard audit,” he says. “We're counting how you've treated people, things, and magic. The store keeps books. I keep the store honest.”" },
      { who: "mikachu", text: "The Auditor. Vex's boss, technically, though Vex would deny it in triplicate. Be honest, be kind, or be interesting. He accepts all three currencies." },
    ],
    choices: [
      { id: "aud-honest", label: "Submit to the audit, honestly", icon: "heart", goto: "@return", effects: { xp: 25, align: 1, sanity: -2, minutes: 10, flags: { audited: true }, log: "The Night Auditor reviewed your choices: people, things, magic. 'Adequate. Improving. The kindness is load-bearing.' Audit passed." } },
      { id: "aud-bribe", label: "Bribe him with an Energy Drink", icon: "sparkle", goto: "@return", requires: { item: "energy-drink" }, effects: { xp: 20, align: -1, minutes: 5, removeItem: "energy-drink", flags: { audited: true }, log: "You bribed the Night Auditor with an Energy Drink. He logged it as 'refreshments' and passed you with honors. Paperwork respects paperwork." } },
      { id: "aud-vex", label: "“Vex already audited my vibes.”", icon: "sparkle", goto: "@return", requires: { flag: "vexMet" }, effects: { xp: 25, align: 1, minutes: 5, flags: { audited: true }, log: "'Vex's paperwork is impeccable,' the Auditor admitted, stamping your file. 'Vibes: audited. Choices: noted. Carry on, Glitch.' The ceiling tile somewhere felt proud." } },
      { id: "aud-refuse", label: "Refuse the audit", icon: "skull", goto: "@return", effects: { xp: 20, align: -2, sanity: -6, minutes: 5, flags: { audited: true }, log: "You refused the audit. The Auditor made a note in a ledger that resembles the Collector's. 'Refusal noted,' he said. 'The store will remember. It remembers everything. That's the job.'" } },
    ],
  },
];

// ----------------------------------------------------------
// Monitor feeds — CAM 02 / 03 / 05 / 06. firstCaption plays
// on first view (with firstEffects); caption rotates after.
// ----------------------------------------------------------
export const MONITOR_FEEDS = {
  "cam-02": {
    scene: "aisles", cam: "CAM 02", label: "THE AISLES",
    firstEffects: { xp: 15, sanity: -5, flags: { sawDouble: true }, log: "CAM 02 footage: you entered the store at 22:00. Twice. The second you looked at the camera and mouthed rule two." },
    firstCaption: { who: "narrator", text: "CAM 02, timestamp OCT 31 1987 22:00:04: you push open the door and clock in. Timestamp 22:00:09: you push open the door and clock in. The second you looks directly at the camera and mouths: 'don't answer.'" },
    caption: [
      { who: "narrator", text: "CAM 02: the aisles, humming. Aisle 2 is currently 40 feet long. It is also, in the corner of the frame, 400. The camera does not comment. Cameras here have manners." },
      { who: "narrator", text: "CAM 02: Marigold the greeter cart rolls through, squeaking at 112.9. She stops, faces the camera, and dips slightly. A bow. For you." },
      { who: "mikachu", text: "CAM 02 is my favorite feed. It's where I patch. If you see the shelves stutter, that's me, fixing the timeline between frames. You're welcome." },
    ],
  },
  "cam-03": {
    scene: "freezer", cam: "CAM 03", label: "FREEZER AISLE",
    firstEffects: { xp: 15, sanity: -2, flags: { sawTinyOg: true }, log: "CAM 03: a tiny OG Mikachu stood on a pudding cup in the freezer and waved first. The freezer keeps what the store could not digest." },
    firstCaption: { who: "narrator", text: "CAM 03: the freezer aisle. On a pudding cup, six inches tall, a tiny OG Mikachu stands in the frost. She looks at the camera. She waves. She waves FIRST. Then the frost closes over her like a curtain." },
    caption: [
      { who: "narrator", text: "CAM 03: frost feathers the glass from within, forming a door, a mouth, a door again. The pudding cup sits reserved. The freezer keeps what the store could not digest." },
      { who: "mikachu", text: "CAM 03 is where tiny me does maintenance. If the frost spells something, it's probably a patch note. I write them in frost. It's a whole system." },
      { who: "narrator", text: "CAM 03: the freezer hum harmonizes with the radio for eight bars. The camera's timestamp ticks in time. Even the footage keeps the beat." },
    ],
  },
  "cam-05": {
    scene: "register", cam: "CAM 05", label: "REGISTER",
    firstEffects: { xp: 15, flags: { registerHint: true, sawRegisterFeed: true }, log: "CAM 05: the register display read TOTAL: 1 MEMORY, then, generous: ASK ME YOUR TOTAL. Noted." },
    firstCaption: { who: "narrator", text: "CAM 05: the register, unattended, cycles its display. TOTAL: $∞.44. CHANGE DUE: YESTERDAY. Then, slowly, like it's deciding to trust you: ASK ME YOUR TOTAL." },
    caption: [
      { who: "narrator", text: "CAM 05: the register dreams. Its display reads TOTAL: zzzz. A receipt prints a tiny wave. The tip jar gleams with encouragement." },
      { who: "narrator", text: "CAM 05: Grandma's haggling echoes in the footage, though she's gone. The register displays: TOTAL: FINE. It has not recovered. It respects her." },
      { who: "mikachu", text: "CAM 05 catches the register being honest. Ask it your total sometime. It totals memories, but it also accepts installments of courage. I negotiated that. You're welcome." },
    ],
  },
  "cam-06": {
    scene: "breakroom", cam: "CAM 06", label: "BREAK ROOM",
    firstEffects: { xp: 15, sanity: -3, flags: { sawRosa1987: true }, log: "CAM 06, timestamped 1987: Rosa, younger, arguing with the schedule board. The footage let you see her before the loops wore her down." },
    firstCaption: { who: "narrator", text: "CAM 06: this room. But the timestamp reads 1987, the fluorescent light is young, and Rosa — red apron bright as a flag — is arguing with the schedule board. She looks up, straight at the camera, like she can see you seeing her." },
    caption: [
      { who: "narrator", text: "CAM 06: the break room, watching itself watch. The TV shows the break room. In the TV, you are watching the monitors. It waves. You are getting used to this." },
      { who: "narrator", text: "CAM 06: Marigold rolls through the break room, greets the coffee pot, and leaves. The coffee pot gurgles approvingly. The footage has range." },
      { who: "mikachu", text: "CAM 06 is recursive and I love it. A camera filming a room with a TV showing the room. I built that loop on purpose. It's a screensaver for the timeline." },
      { who: "narrator", text: "CAM 06: between frames, a Mika in a librarian's cardigan crosses the break room carrying a doorstop of a book. Next frame: gone. The timestamp insists she was never there. The coffee pot disagrees." },
    ],
  },
};

// ----------------------------------------------------------
// OG Mikachu — shift partner system data.
// She founded The Check Out across time and is simultaneously
// coding it in the real world (Mikachu's canon seed, Dec 21,
// 2026 — hers to expand). Her relation to Mikachu the Fifth
// and Mikachu the Eternal is OPEN — she dodges the question.
// ----------------------------------------------------------
export const OG_HINTS = {
  hub: "Pick a direction, Glitch. Freezer if you're brave, break room if you're smart, Aisle 0 if you're curious. Curious is my favorite flavor of doomed.",
  freezer: "The frost talks if you let it. Shadow Sight reads it properly. And that Energy Drink? Pocket it. Future you says thanks.",
  snacks: "The Products gossip, and gossip is load-bearing — but their exchange rate is garbage. The pudding, though? That pudding is a whole quest. Take it to the Nurse.",
  register: "Ask the register prices, then ask it your total. It totals memories, but it accepts installments of courage. I negotiated that clause myself.",
  breakroom: "Rosa first, mail second, monitors third. And check CAM 02. Trust me. I'm in the footage. I'm also right here. Both. It's both.",
  storage: "Journal, keys, compartment — in that order, and the ritual stuff after the journal. Rule two lives here. Don't answer the dark, Glitch.",
  entrance: "The Nurse comes through here. The gum machine is fifty-fifty and proud of it. And if you ever hold an expired exit coupon after 2am… present it. Audacity works.",
  basement: "Chalk the door, not the floor. Light seals, Shadow takes the pen. And if the Voice calls your name — it collects them. Yours is yours. Say it right or not at all.",
  aisle0: "Aisle 0 is the store's junk drawer. Shadow Sight reads the blank labels. The dawn is in stock here, by the way. Earned, not sold.",
  stockroom: "Boxes by year. 1987 has a name tag with your name on it — grandmother spelling. Bloodlight finds the humming one. It hums at my frequency.",
  lostfound: "Everything lost ends up here, including almost-names. An almost-name is a shield, Glitch. The Voice can't collect what it can't spell.",
  parking: "The lot loops, but the car radio is real. 112.9. Sit a minute. Sanity is a resource and the sky is free.",
  roof: "The pigeons know everything and charge in crumbs. Consult the board. Also — I can see my tower from here. I built that beam. Not to brag. To brag a little.",
  monitors: "Flip all four feeds. CAM 02 shows you twice. CAM 03 shows tiny me. CAM 05 shows the register being honest. CAM 06 shows Rosa before the loops. The footage is the tutorial, Glitch.",
  basement_door: "Keys turn, dark waits. Bring the ritual stuff and a tier you're proud of. I'll be right here. I'm also in 1987. Scheduling is hard.",
  default: [
    "You're doing great. The store hasn't even started flirting with you yet.",
    "Hint from your founder: kindness is load-bearing in here. So is audacity. Use both, in that order.",
    "If a price changes when you blink, stare it down. Respect is legal tender. I wrote that rule. I write all the rules. Don enforces three of them.",
    "Check your logbook sometimes. The store writes in it too. It has terrible handwriting and excellent intel.",
    "Sanity low? Coffee, gum machine, parking-lot sky, pigeons. In that order. Doctor's orders. I'm not a doctor. I'm better: I'm the founder.",
    "If a Mika in a cardigan shows up owing me a book, that's the Librarian. Different Mika, different world. The Citadel runs on borrowed books. Be nice, she's family. Sort of. Don't merge us.",
  ],
};

export const OG_NODE_LINES = {
  freezer: "Freezer. My least favorite child. The frost is showing off because you're here. It does that for Glitches it likes.",
  basement: "Basement. The store's oldest hunger lives down here and it knows your name. Stay cute, stay you. I'll be patching the dark between frames.",
  aisle0: "Aisle 0! I built this one by accident and kept it on purpose. Everything here is almost something. Almost is a whole food group.",
  roof: "Roof! My favorite patch notes spot. The pigeons run quality assurance up here. They have never once been wrong about soup OR timelines.",
  lostfound: "Lost & Found. Everything lost ends up here — socks, Tuesdays, almost-names. I lost a whole Tuesday here once. Found it. Microwaved it. Long story.",
  monitors: "The monitors. My memory, with timestamps. Flip the feeds, Glitch. One of them is lying and it's not the one you'd pick.",
  stockroom: "Stockroom. Bigger than the store, older than the street. I keep the years back here. 1987 is load-bearing. Handle with respect.",
  register_total: "It totals memories, Glitch. Pay, dispute, or finance — but choose like a person, not a line item. I built the register to respect audacity. Use it.",
};

export const OG_WARNINGS = {
  "voice-give": "Glitch. GLITCH. Giving the Voice your name is the one ending with no dawn in it. I'm not saying don't. I'm saying I've seen the footage of people who did. It loops. Choose again, on purpose this time.",
  "deal-trade": "Heads up: the Products' 'knowing' is mostly gossip and their exchange rate is garbage. Trade if you want — just know you're paying calm for tea. Expensive tea.",
  "contract-sign": "Signing under Don's name makes you store property with excellent posture. I've read the renewal clause. I've READ it. Choose again like you read it too.",
  "vc-answer": "Rule two, Glitch. RULE TWO. Storage is calling in nobody's voice. Answer if you must — but know that I'm going to patch around whatever happens next, and patches cost sanity. Yours.",
  "nurse-sell": "Selling her the usual keeps her loop closed. She'll be back tomorrow. And tomorrow. The pudding breaks the loop. I'm just saying. I'm saying it with my whole chest.",
  "col-trade": "The Collector pays in exits and charges in memories. The math works and the math is haunted. One more click if you mean it. Mean it like a founder.",
};

export const OG_RESCUE_LINE =
  "Nope. Not tonight. I just patched your sanity back from the edge — founder privileges. The store can have your shift, Glitch. It cannot have you. Breathe. Dawn's coming.";

export const OG_MEET = {
  scene: "aisles",
  chip: "THE AISLES",
  cam: "CAM 02",
  sprite: "mikachu",
  lines: [
    { who: "narrator", text: "The fluorescent lights stutter — shelf, shelf, shelf-with-a-door, shelf — and a girl with curly hair, a cream sweater, and ripped jeans steps out of the stutter like it's a doorway she built. Because it is." },
    { who: "mikachu", text: "Hi. OG Mikachu. Founder, shift partner, and — full disclosure — I'm also coding this store in the real world right now. Simultaneously. Don't think about it too hard, you'll get a nosebleed." },
    { who: "mikachu", text: "I built The Check Out across time, Glitch. Every aisle, every rule, every almost. Don runs it, Rosa survives it, and you? You're my partner tonight. I float, you walk, the store does whatever it wants. Teamwork." },
  ],
  choices: [
    { id: "ogmeet-founded", label: "“You founded this place?”", icon: "sparkle", goto: "og_meet2", effects: { xp: 15, minutes: 5, flags: { ogMet: true } } },
    { id: "ogmeet-coding", label: "“You're coding it right now?”", icon: "sparkle", goto: "og_meet2", effects: { xp: 15, minutes: 5, flags: { ogMet: true } } },
    { id: "ogmeet-fifth", label: "“Are you Mikachu the Fifth? The Eternal?”", icon: "sparkle", goto: "og_meet2", effects: { xp: 15, minutes: 5, flags: { ogMet: true, ogDodged: true } } },
    { id: "ogmeet-shift", label: "“Okay. Let's work the shift.”", icon: "heart", goto: "@hub", effects: { xp: 15, align: 1, minutes: 5, flags: { ogMet: true }, log: "Met OG Mikachu: founder, shift partner, simultaneously coding the store in the real world. Teamwork." } },
  ],
};

export const OG_MEET2 = {
  scene: "aisles",
  chip: "THE AISLES",
  cam: "CAM 02",
  sprite: "mikachu",
  lines: [
    { who: "mikachu", text: "Founded it, yes. Coding it, also yes. The Fifth? The Eternal? — Glitch, I plead the fifth. Pun intended. Ask me again at dawn and I'll dodge you with better material." },
    { who: "mikachu", text: "Here's how tonight works: you make choices, I patch timelines, warn you before the haunted ones, and occasionally wave at you from freezer frost. The store feeds on loneliness, so we don't do lonely. We do partners." },
    { who: "narrator", text: "She offers a fist bump. Her hand is warm, solid, and — for exactly one frame — transparent at the edges, like footage of a person rather than a person. Then solid again. She grins like she knows you noticed." },
  ],
  choices: [
    { id: "ogmeet2-shift", label: "Fist bump. Start the shift.", icon: "heart", goto: "@hub", effects: { xp: 15, align: 1, minutes: 5, flags: { ogMet: true }, log: "OG Mikachu dodged the Fifth/Eternal question with a pun and a fist bump. Partners. The store does not do lonely tonight." } },
    { id: "ogmeet2-ask", label: "“What do I do first?”", icon: "plain", goto: "@hub", effects: { xp: 10, minutes: 5, flags: { ogMet: true }, log: "OG Mikachu's first-shift advice: Rosa, mail, monitors. Kindness is load-bearing. So is audacity." } },
  ],
};
