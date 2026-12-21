// ============================================================
// SNIPS & SPELLS — magical grooming minigame data
// Mikachu's canon (Dec 21, 2026): Kat runs the grooming
// salon grooming magical beings; Ri — short, Mexican, soft
// butch, sleeves of tats, very type-A no-nonsense sweet —
// works the salon floor; Kat takes the grooming van.
// Salon = Snips & Spells, van = Butter Van (both names from
// Mikachu's files). All copy here is draft-voice, hers to
// tweak. Currency is "glimmer" (neutral — the Karma-vs-XP
// ruling is still Mikachu's to make).
//
// Canon update (Dec 21, 2026): Romeo — humanoid bearded
// dragon — is Kat's driver / personal assistant / bather
// (the real Romeo, her bearded dragon, passed this year;
// his presence here honors him — warm, never a joke).
// Zion, Kat's German Shepherd, just turned 13: senior,
// distinguished, still reading auras. Kat has a real-world
// grooming van page — Mikachu will supply the URL; the
// link slot below renders nothing until she does.
// ============================================================

export const SNS_SAVE_KEY = "mikaverse-snips-and-spells-v1";

// Kat's real-world grooming van page. Mikachu is finding the
// link — until she drops it here, every "Kat's real-world
// van" link slot on the site renders nothing. Do not invent
// a URL.
export const KAT_REAL_PAGE_URL = null;

export const SNS_DISCOVERIES = {
  firstGroom: "app:snips-and-spells:first-groom",
  firstPerfect: "app:snips-and-spells:first-perfect",
  firstVan: "app:snips-and-spells:first-van-run",
  allTools: "app:snips-and-spells:full-toolbelt",
};

// ------------------------------------------------------------
// The groomers
// ------------------------------------------------------------

export const GROOMERS = {
  salon: {
    id: "ri",
    name: "Ri",
    title: "Salon Floor — Snips & Spells",
    tagline: "type-A. no-nonsense. sweet. the checklist is law.",
    intro: [
      "Alright, Glitch. Aprons on. We do NOT skip the nail check. Ever.",
      "Book's full, tub's warm, Zion already read everybody's aura. Let's work.",
      "I alphabetized the shampoos again. You're welcome. First client?",
    ],
    good: [
      "Clean work. Logged, checked, initialed. NEXT.",
      "See that? That's what happens when we follow the list.",
      "Mmhmm. Told you the checklist works.",
    ],
    ok: [
      "Acceptable. Not perfect — acceptable. We learn, we move.",
      "A little wobbly, but the client's happy. That's the job.",
    ],
    rough: [
      "Okay. Deep breath. We are NOT panicking, we are ADJUSTING.",
      "Rough one. It happens. Fluffy and loved beats perfect and stressed.",
    ],
    unlock: [
      "New tool on the belt. I already labeled its hook. Obviously.",
      "Earned. Take care of it and it'll take care of the clients.",
    ],
    zionLine: [
      "Zion's thirteen now. Distinguished gentleman. The gray muzzle is earned — every aura he's ever read is in it.",
      "Careful with Zion's cushion, Glitch. Thirteen years of aura duty. He naps like he owns the place because he does.",
      "Zion read your aura when you walked in. Thirteen years in, he's never once been wrong. Don't test him.",
    ],
  },
  van: {
    id: "kat",
    name: "Kat",
    title: "Butter Van — House Calls",
    tagline: "grooming, but make it a house call with main-character energy.",
    intro: [
      "Butter Van's gassed up and Zion's already judging the route. House calls, darling.",
      "Don't touch my scissors, my dog, or my schedule. Everything else? We improvise.",
      "The Hexchange pays well and tips in glimmer. Let's go be gorgeous about it.",
    ],
    good: [
      "THAT'S how a house call is done. Zion approves. I approve more.",
      "Flawless. The van smells like victory and moonwater.",
      "Booked, blessed, and tipped. Next address, Glitch.",
    ],
    ok: [
      "Not my best work, but the client glows. We take those.",
      "A little chaos, a lot of heart. Very on brand for us.",
    ],
    rough: [
      "Okay, that one fought us. Some coats have lore. We move.",
      "Fluffy, unfinished, still adored. The van forgives.",
    ],
    unlock: [
      "New toy for the toolbelt. Try not to look TOO powerful.",
      "Earned, darling. The glow-up is mutual.",
    ],
    zionLine: [
      "Zion turned thirteen, darling. Thirteen years of aura reading and he still supervises like it's day one. Distinguished. Iconic.",
      "Careful, Glitch — Zion's a senior now. Gray muzzle, gold collar, zero patience for wrong auras. We adore him accordingly.",
      "Thirteen years my familiar. He read your aura before you parked. He reads everyone's. It's his whole thing and he's never wrong.",
    ],
  },
};

// ------------------------------------------------------------
// Romeo — humanoid bearded dragon; Kat's driver, personal
// assistant, and bather. (The real Romeo passed this year;
// this Romeo carries his name with love. Warm, never a joke.)
// ------------------------------------------------------------

export const ROMEO = {
  name: "Romeo",
  title: "Driver · Personal Assistant · Bather",
  driveIn: [
    "Romeo eases the Butter Van to the curb, cap straight, route memorized. \"We have arrived. Hydration is in the side pocket.\"",
    "The van rolls up smooth as butter. Romeo tips his cap. \"Traffic was a rumor. I do not entertain rumors.\"",
    "Romeo parks in one motion, checks the mirrors twice, and nods. \"Schedule's on time. It is always on time. I see to it.\"",
  ],
  bathAssist: [
    "Romeo rolls his sleeves — scales, technically — and takes the rinse cup. \"Four hands are better. Mine are excellent.\"",
    "Romeo steadies the tub with one claw and the water temp with the other. \"Bather on duty. Carry on.\"",
    "Romeo hums while he works the rinse. The client melts a little. Everyone melts a little around Romeo.",
  ],
  pa: [
    "Romeo checks the book: \"Kat, your 2 o'clock is a griffin again. He has brought punctuation.\"",
    "Romeo, clipboard in claw: \"Reminder — the 4:30 is a kraken. I have budgeted hug time. Eight arms. It is in the schedule.\"",
    "Romeo adjusts his cap. \"Next house call is across the Hexchange. I have already warmed the van. And the towels.\"",
    "Romeo: \"I have reorganized the glove box by size, then by vibes. Both systems are correct.\"",
  ],
  salonPopIn: [
    "Romeo ducks in with a crate of fresh towels, nods to Ri, and is gone before the door chime finishes. Professional.",
    "Romeo drops off Kat's spare shears, checks the salon book over Ri's shoulder, and approves of the alphabetizing. Ri glows for exactly one second.",
    "Romeo pops in for the van's moonwater refill. \"Salon looks sharp,\" he says. \"The checklist energy in here. Immaculate.\"",
  ],
  memorial:
    "Romeo pauses by the framed photo — Luna & Romeo, forever on the wall. He straightens the frame a degree. \"Still on the team,\" he says, soft. \"Both of us.\" Then back to work, gentle as ever.",
  reception: [
    "Romeo has the van book open and a pencil behind one ear-spike. \"House calls. I drive, I schedule, I bathe. Kat does the magic.\"",
    "Romeo: \"The van book is color-coded. By day, then by client temperament. It brings me peace.\"",
    "Romeo taps the schedule. \"Book a house call and I will have the van warm and the towels warmer. This is a promise.\"",
  ],
};

// Zion, 13 — senior aura notes (shown with aura checks).
export const ZION_SENIOR_NOTES = [
  "Zion reads that aura slower now, the way you read a favorite book. Thirteen years of practice. He's never been wrong.",
  "Zion's gray muzzle lifts. One sniff. Thirteen years of aura duty says: trust the card.",
  "Zion settles onto his cushion like a distinguished gentleman, then reads the aura anyway. Seniority has perks. Accuracy is one.",
  "Thirteen years in, Zion reads auras the way Ri reads checklists: completely, and with judgment.",
];

// ------------------------------------------------------------
// Steps & interactions
// kind: brush | bath | dry | trim | nails | finish
// game: mats | timing | tool | choice | hold
// ------------------------------------------------------------

export const STEP_LABELS = {
  brush: "Brush-out",
  bath: "Bath",
  dry: "Dry",
  trim: "Trim & style",
  nails: "Nails & claws",
  finish: "Finishing touch",
};

// ------------------------------------------------------------
// Clients — 12 magical regulars, rotating book
// ------------------------------------------------------------

export const CLIENTS = [
  {
    id: "biscuit",
    name: "Biscuit",
    species: "baby dragon",
    sprite: "dragon",
    palette: { body: "#e86a4d", belly: "#ffd9a8", accent: "#ffd94d" },
    temperament: "proud, ticklish, dramatic about everything",
    coat: "shedding baby scales everywhere. EVERYWHERE.",
    requests: ["scale shine, extra sparkly", "tell him he's fierce (he is not)"],
    warnings: ["NO hot dryer — singed scale incident of '24", "ticklish belly. approach with respect"],
    aura: { color: "#ff9d5c", line: "Zion: warm orange aura. Proud. Ticklish. Approach the belly like it owes you money — carefully." },
    salonTime: "9:00 AM",
    vanSpot: "a rooftop garden above the Rift Café — he insists the altitude helps his aura",
    introSalon: "Biscuit struts in like he owns the building. He does not. He pays in glimmer and confidence.",
    introVan: "Biscuit is already posing on the rooftop. The Butter Van has been open for eleven seconds.",
    steps: [
      { kind: "brush", game: "mats", mats: 6, prompt: "Loose scales are flaking off in patches. Flick the loose ones free — gentle, he's ticklish." },
      {
        kind: "bath", game: "tool",
        prompt: "Bath time. Pick Biscuit's wash.",
        options: [
          { id: "moonwater", label: "Moonwater scale wash", correct: true, react: "Biscuit sighs like a tiny spa king. Correct." },
          { id: "lava", label: "Lava soap (extra strength)", correct: false, react: "Biscuit: \"I am a dragon, not a VOLCANO.\" Ri writes a note. In pen." },
          { id: "bubble", label: "Regular bubble bath", correct: false, react: "The bubbles slide right off his scales. He looks betrayed by physics." },
        ],
        hint: "Scales want moonwater, Glitch. It's on the card.",
      },
      {
        kind: "dry", game: "choice",
        prompt: "Dryer settings. Choose wisely — the card has a warning in all caps.",
        options: [
          { id: "cool", label: "Cool air, low and slow", score: 100, react: "Cool breeze, happy dragon. He does a little shimmy." },
          { id: "warm", label: "Warm air, quick blast", score: 55, react: "A scale curls at the edge. Biscuit gasps. Nobody mentions '24." },
          { id: "hot", label: "FULL HEAT. MAXIMUM.", score: 20, react: "One tiny singe. Biscuit is FINE but the DRAMA. Oh, the drama." },
        ],
      },
      {
        kind: "trim", game: "tool",
        prompt: "Scale tidy-up. Which tool?",
        options: [
          { id: "file", label: "Gentle scale file", correct: true, react: "Smooth edges, zero drama. He admires himself in the tub." },
          { id: "shears", label: "Big grooming shears", correct: false, react: "Biscuit clutches his scales. \"Those are for HAIR. I am MAJESTIC ARMOR.\"" },
          { id: "clipper", label: "Buzz clippers", correct: false, react: "The buzzing makes him vibrate. Ticklish. EVERYTHING is ticklish." },
        ],
        hint: "Scales get filed, not cut.",
      },
      {
        kind: "finish", game: "choice",
        prompt: "Finishing touch. Biscuit has opinions.",
        options: [
          { id: "shine", label: "Extra-sparkly scale shine", score: 100, react: "He catches the light and poses. Fierce. (He is not. He is adorable.)" },
          { id: "bow", label: "A bow on one horn", score: 70, react: "He pretends to hate it. He does not take it off." },
          { id: "glitter", label: "Loose glitter, everywhere", score: 40, react: "Glitter is now a permanent resident of the salon. And the van. And Zion." },
        ],
      },
    ],
    happy: "Biscuit leaves glowing, scales shining, telling the street he's fierce.",
    meh: "Biscuit leaves fluffy and mostly pleased. The belly remains un-tickled. Mostly.",
    tipBase: 14,
  },
  {
    id: "mochi",
    name: "Mochi",
    species: "slime",
    sprite: "slime",
    palette: { body: "#7be8c3", belly: "#d8fff0", accent: "#2ee6a8" },
    temperament: "sweet, wobbly, emotionally transparent (literally)",
    coat: "dusty. slimes collect dust like it's a hobby",
    requests: ["extra round shape today", "a little sparkle, tasteful"],
    warnings: ["DRY GROOM ONLY — water makes Mochi soup", "no squeezing. Mochi has boundaries"],
    aura: { color: "#7be8c3", line: "Zion: mint-green aura, wobbling with joy. Also wobbling generally. Keep it dry." },
    salonTime: "9:45 AM",
    vanSpot: "a shady Hexchange alley garden — Mochi melts a little in direct sun, emotionally and otherwise",
    introSalon: "Mochi oozes in, apologizing for oozing. Nobody minds. Mochi is family here.",
    introVan: "Mochi is waiting in the shade with a tiny sign: \"DRY GROOM PLS.\" The sign is also a little damp. From dew. Probably.",
    steps: [
      {
        kind: "brush", game: "tool",
        prompt: "Dust-off time. Choose your weapon.",
        options: [
          { id: "dustbrush", label: "Soft dry dusting brush", correct: true, react: "Dust clouds poof away. Mochi giggles. It sounds like jelly." },
          { id: "wetbrush", label: "Wet brush, nice and damp", correct: false, react: "Mochi goes a little soupy at the edges. \"I said dry…\" Fair. Fair." },
          { id: "vacuum", label: "Mini vacuum", correct: false, react: "Mochi is now slightly vacuum-shaped. We do not vacuum the clients." },
        ],
        hint: "Dry. The card says dry in three places.",
      },
      {
        kind: "bath", game: "tool",
        prompt: "The \"bath\" step. Mochi is watching you. Choose.",
        options: [
          { id: "dustbath", label: "Powder dust bath (dry!)", correct: true, react: "Mochi rolls in the powder like a happy dumpling. Perfect." },
          { id: "tub", label: "Fill the tub, just a little", correct: false, react: "Mochi flattens in protest. A puddle of feelings. No tub. NO TUB." },
          { id: "spray", label: "Light mist spray", correct: false, react: "\"Light mist\" is still water, Glitch. Mochi is 40% soup now." },
        ],
        hint: "What part of DRY GROOM ONLY is unclear? (Ri's words. She's right.)",
      },
      { kind: "dry", game: "hold", seconds: 3.5, prompt: "Settle time: hold Mochi's shape steady while the powder sets. Tap the wiggles to keep the roundness." },
      {
        kind: "trim", game: "choice",
        prompt: "Shape-up. Mochi requested \"extra round.\"",
        options: [
          { id: "round", label: "Sculpt the roundest round", score: 100, react: "Mochi is now geometrically perfect. A sphere of joy." },
          { id: "cube", label: "Surprise cube shape", score: 45, react: "Mochi wobbles back to round within seconds. The cube era is over." },
          { id: "leave", label: "Leave the natural blob", score: 70, react: "Natural blob is valid. Mochi requested round, though. ROUND." },
        ],
      },
      {
        kind: "finish", game: "tool",
        prompt: "Finishing touch — tasteful sparkle requested.",
        options: [
          { id: "glitterdust", label: "Dry glitter dust, a pinch", correct: true, react: "Tasteful. Sparkly. Mochi glows like a nightlight with dreams." },
          { id: "waterspray", label: "Sparkle water spray", correct: false, react: "SOUP. Mochi is soup. We rebuild the roundness in silence." },
          { id: "bow", label: "A bow (it will sink)", correct: false, react: "The bow sinks slowly into Mochi. It's inside now. It's part of Mochi." },
        ],
        hint: "Dry sparkle. Always dry sparkle for Mochi.",
      },
    ],
    happy: "Mochi wobbles out round, sparkly, and emotionally luminous.",
    meh: "Mochi wobbles out mostly round. The soup incident stays between us.",
    tipBase: 12,
  },
  {
    id: "starlight",
    name: "Starlight",
    species: "unicorn",
    sprite: "unicorn",
    palette: { body: "#f2e9ff", belly: "#ffffff", accent: "#ffd94d" },
    temperament: "regal, serene, quietly judging your posture",
    coat: "mane tangled with actual starlight. and one (1) leaf",
    requests: ["horn polished to a mirror shine", "mane braided with gold thread"],
    warnings: ["NEVER trim the horn. THE HORN IS NOT HAIR.", "she can hear your thoughts a little. think kind ones"],
    aura: { color: "#e8dcff", line: "Zion: pearl-white aura with gold edges. She is judging your posture. Fix your posture." },
    salonTime: "10:30 AM",
    vanSpot: "the Spawn Point plaza fountain — she drinks only fountain water and only dramatically",
    introSalon: "Starlight enters and the room's lighting improves out of respect.",
    introVan: "Starlight is at the fountain, mane flowing in wind that does not exist for anyone else.",
    steps: [
      { kind: "brush", game: "mats", mats: 5, prompt: "Starlight tangles in the mane. Tease them out — and find that leaf." },
      { kind: "bath", game: "timing", rounds: 3, prompt: "Mane wash: scrub in rhythm with the bubble zone. She hums. It's beautiful." },
      { kind: "dry", game: "timing", rounds: 3, prompt: "Dry the mane in smooth passes. Stop the dryer in the calm zone." },
      {
        kind: "trim", game: "tool",
        prompt: "Trim time. Starlight is watching. The card is watching. Choose.",
        options: [
          { id: "shears", label: "Mane shears (for the MANE)", correct: true, react: "Clean mane lines. Starlight nods once. Highest praise." },
          { id: "horntrim", label: "Horn trimmer", correct: false, react: "The temperature drops ten degrees. NEVER. TRIM. THE HORN." },
          { id: "clipper", label: "Body clippers", correct: false, react: "Starlight: \"My coat is starlight. You would clip starlight?\" Fair point." },
        ],
        hint: "Mane. Shears. Horn is sacred.",
      },
      { kind: "finish", game: "hold", seconds: 4, prompt: "Horn polish: hold steady and buff to a mirror shine. Tap the wiggles — she does not wobble, YOU wobble." },
    ],
    happy: "Starlight departs, horn gleaming, gold thread in her braid, blessing the doorway.",
    meh: "Starlight departs serene. The horn is untrimmed. We live another day.",
    tipBase: 18,
  },
  {
    id: "boo",
    name: "Boo",
    species: "ghost dog",
    sprite: "ghostdog",
    palette: { body: "#cfd8ff", belly: "#eef1ff", accent: "#9b4dff" },
    temperament: "nervous, sweet, startles at his own tail (it goes through walls)",
    coat: "ectoplasmic fluff, slightly tangled with memories",
    requests: ["gentle everything", "the glow bow, please"],
    warnings: ["dryer noise = panic. warm towels are his love language", "he phases when startled. don't chase. he'll come back"],
    aura: { color: "#aebfff", line: "Zion: soft blue aura, flickering at the edges. Nervous little guy. Warm towels. Slow hands." },
    salonTime: "11:15 AM",
    vanSpot: "a quiet Hexchange side street — he picked the spot with the least echo",
    introSalon: "Boo floats in two inches off the floor, apologizing to the doorframe he passed through.",
    introVan: "Boo is hovering by the van, tail wagging through a lamppost. He doesn't notice. He's happy.",
    steps: [
      {
        kind: "brush", game: "choice",
        prompt: "Brush-out approach. Boo is already a little flickery.",
        options: [
          { id: "gentle", label: "Slow, gentle strokes + soft voice", score: 100, react: "Boo melts into the brush. Ghost dogs purr? He purrs." },
          { id: "normal", label: "Normal pace, get it done", score: 60, react: "He phases halfway into the wall, then remembers he's safe. Comes back." },
          { id: "fast", label: "Speed brush, efficiency!", score: 25, react: "Boo is now in the ceiling. We wait. He comes down. We apologize." },
        ],
      },
      {
        kind: "bath", game: "tool",
        prompt: "Bath pick for a ghost dog.",
        options: [
          { id: "ectofoam", label: "Ecto-foam (ghost-safe)", correct: true, react: "The foam glows softly. Boo is a bubble ghost. Delighted." },
          { id: "regular", label: "Regular shampoo", correct: false, react: "It falls straight through him onto the floor. Physics: 1, us: 0." },
          { id: "holywater", label: "Holy water rinse", correct: false, react: "Boo: \"I'm a GOOD ghost.\" He's right. Rude of us." },
        ],
        hint: "Ghost-safe foam. It's labeled. In glowing letters.",
      },
      {
        kind: "dry", game: "choice",
        prompt: "Drying. The card screams about the dryer. Choose.",
        options: [
          { id: "towel", label: "Warm towel snuggle-dry", score: 100, react: "Boo, wrapped in a warm towel, achieves maximum coziness. Ghost snores." },
          { id: "lowdryer", label: "Dryer on whisper-low", score: 60, react: "He tolerates it, ears flat, brave. The towel would've been kinder." },
          { id: "blast", label: "Full-blast dryer", score: 15, react: "Boo is in the next room. Through the wall. We knew better." },
        ],
      },
      {
        kind: "nails", game: "choice",
        prompt: "Spectral pawdicure. His paws are… semi-solid.",
        options: [
          { id: "spectral", label: "Spectral file, gentle passes", score: 100, react: "Paws: tidy. Boo: proud. He shows everyone. Everyone is us." },
          { id: "clip", label: "Regular nail clippers", score: 40, react: "The clippers close on nothing. Boo giggles. It tickles through dimensions." },
          { id: "skip", label: "Skip nails (he's a ghost!)", score: 30, react: "Ri, from across the room: \"WE DO NOT SKIP THE NAIL CHECK.\" Even for ghosts." },
        ],
      },
      {
        kind: "finish", game: "tool",
        prompt: "Finishing touch. He asked for one thing specifically.",
        options: [
          { id: "glowbow", label: "The glow bow", correct: true, react: "Boo GLOWS. Literally. The bow floats perfectly. He's radiant." },
          { id: "bandana", label: "A bandana", correct: false, react: "It falls through him. He wears it on the floor instead. Still cute." },
          { id: "perfume", label: "Corporeal perfume", correct: false, react: "It passes through and perfumes the wall. The wall smells lovely." },
        ],
        hint: "He asked for the glow bow. By name. Twice.",
      },
    ],
    happy: "Boo floats out glowing, bow shining, braver than he came in.",
    meh: "Boo floats out cozy and mostly calm. The ceiling incident stays between us.",
    tipBase: 13,
  },
  {
    id: "trip",
    name: "Trip",
    species: "three-headed pup",
    sprite: "cerberus",
    palette: { body: "#8a5a3b", belly: "#e8c9a8", accent: "#ff4fd8" },
    temperament: "three opinions, one body, zero chill",
    coat: "triple the mats. triple the drool. triple the love",
    requests: ["Head 1: mohawk. Head 2: bow. Head 3: \"surprise me\"", "treats. plural. times three"],
    warnings: ["each head is a separate client emotionally", "Head 2 is the boss. don't tell Head 1"],
    aura: { color: "#ffb3e2", line: "Zion: three auras braided together. Pink, gold, and chaos. Head 2 is in charge." },
    salonTime: "12:00 PM",
    vanSpot: "the Cosmic Chaos Shop loading dock — Kat says the chaos is load-bearing",
    introSalon: "Trip barrels in, three heads barking in harmony. The harmony is a lie. It's chaos.",
    introVan: "Trip is already IN the van. All three heads. Nobody opened the door. Kat is delighted.",
    steps: [
      { kind: "brush", game: "mats", mats: 9, prompt: "Three heads, nine mats. Clear them all — Head 3 is counting." },
      { kind: "bath", game: "timing", rounds: 3, prompt: "Bath time x3. Scrub in the bubble zone — all heads must agree it's bath time." },
      { kind: "dry", game: "timing", rounds: 3, prompt: "Dry all three. Head 1 loves it. Head 2 tolerates it. Head 3 is singing." },
      {
        kind: "trim", game: "choice",
        prompt: "Style time. Head 1 wants a mohawk. Head 2 wants a bow. Head 3 said \"surprise me.\"",
        options: [
          { id: "all", label: "Mohawk + bow + surprise (tiny star shave)", score: 100, react: "ALL THREE HEADS ARE THRILLED. Harmony achieved. A miracle in the salon." },
          { id: "same", label: "Matching cuts for all three", score: 50, react: "Head 1 is furious. Head 2 is furious-er. Head 3 likes it. 1/3 is not a win." },
          { id: "mohawkonly", label: "Mohawks all around", score: 35, react: "Head 2 wanted a BOW. The bow was in the request. In writing." },
        ],
      },
      {
        kind: "nails", game: "tool",
        prompt: "Nail check — twelve paws' worth of opinions, four actual paws.",
        options: [
          { id: "file", label: "Gentle file, treat per paw", correct: true, react: "Treats distributed fairly (Head 2 got two, we saw, we said nothing)." },
          { id: "clipfast", label: "Fast clips, no treats", correct: false, react: "Three heads, one opinion: BETRAYAL. The treats are non-negotiable." },
          { id: "skip", label: "Skip nails, they're fine", correct: false, react: "Ri's voice echoes from somewhere: \"WE DO NOT SKIP—\" you get it." },
        ],
        hint: "File + treats. The treats are the technology.",
      },
      {
        kind: "finish", game: "choice",
        prompt: "Finishing touch. Three heads, one final say.",
        options: [
          { id: "spritz", label: "Triple spritz, one per head", score: 100, react: "Each head gets its spritz. Democracy works. Trip is radiant." },
          { id: "onebow", label: "One bow, middle head only", score: 40, react: "Heads 1 and 3 file a formal complaint. Head 2 is smug." },
          { id: "bandanas", label: "Matching bandanas", score: 75, react: "Matching! Head 1 wanted a mohawk AND a bandana. Compromise accepted." },
        ],
      },
    ],
    happy: "Trip leaves in perfect three-part harmony, mohawked, bowed, and star-shaved.",
    meh: "Trip leaves happy-ish. One head is writing a review. It's Head 1. It's fine.",
    tipBase: 16,
  },
  {
    id: "ember",
    name: "Ember",
    species: "phoenix",
    sprite: "phoenix",
    palette: { body: "#ff7a3c", belly: "#ffd9a8", accent: "#ffd94d" },
    temperament: "ancient, serene, mid-molt and a little embarrassed about it",
    coat: "molting. feathers everywhere. she's seen centuries; this still gets her",
    requests: ["gentle with the pin feathers", "collect the molted feathers — they go to the Grudge's quill fund"],
    warnings: ["pin feathers are sensitive. GENTLE.", "she's warm to the touch. that's normal. she's a phoenix"],
    aura: { color: "#ffab5c", line: "Zion: ember-orange aura, ancient and calm. She's embarrassed about the molt. Be normal about it." },
    salonTime: "1:00 PM",
    vanSpot: "a quiet Hexchange courtyard — she likes the echo of the fountain",
    introSalon: "Ember glides in, trailing three feathers and centuries of dignity.",
    introVan: "Ember is perched on the van's mirror. The mirror is warm now. Everything near Ember is warm.",
    steps: [
      {
        kind: "brush", game: "choice",
        prompt: "Feather brush-out. Pin feathers everywhere. Approach?",
        options: [
          { id: "gentle", label: "Feather-light strokes, with the grain", score: 100, react: "Ember closes her eyes. Centuries of tension, gone. You're good at this." },
          { id: "normal", label: "Standard brush-out", score: 55, react: "A pin feather bends. Ember is gracious. The wince was small but real." },
          { id: "pluck", label: "Pluck the loose ones fast", score: 25, react: "Ember: \"Child. I have burned and risen a thousand times. Gently.\"" },
        ],
      },
      {
        kind: "bath", game: "tool",
        prompt: "Bath pick for a phoenix.",
        options: [
          { id: "ash", label: "Warm ash bath (phoenix classic)", correct: true, react: "She settles into the ash like it's a memory of home. Perfect." },
          { id: "water", label: "Regular water bath", correct: false, react: "Steam. So much steam. She's fine, the salon is a sauna now." },
          { id: "ice", label: "Cooling ice bath", correct: false, react: "Ember: \"I am FIRE, darling.\" The ice surrenders immediately." },
        ],
        hint: "Ash bath. Phoenixes wrote the book on it. Literally, probably.",
      },
      { kind: "dry", game: "hold", seconds: 4, prompt: "Feather settle: hold the warm towel steady while her feathers align. Tap the wiggles." },
      {
        kind: "trim", game: "choice",
        prompt: "Molted feathers are piling up. She asked for them to go to the Grudge's quill fund.",
        options: [
          { id: "collect", label: "Collect every feather for the quill fund", score: 100, react: "A full bundle for Ink's quills. Ember glows with approval. Literally." },
          { id: "sweep", label: "Sweep them up and bin them", score: 30, react: "Ember watches a century of feathers hit the bin. \"…the quill fund, child.\"" },
          { id: "keep", label: "Keep one as a souvenir", score: 65, react: "She allows one. \"One. The rest to the library.\" Fair." },
        ],
      },
      {
        kind: "finish", game: "tool",
        prompt: "Finishing touch for an ancient firebird.",
        options: [
          { id: "emberoil", label: "Ember oil sheen", correct: true, react: "Her feathers catch the light like a sunrise. Centuries look good on her." },
          { id: "glitter", label: "Glitter spray", correct: false, react: "The glitter ignites into tiny harmless sparks. Pretty! Not requested!" },
          { id: "bow", label: "A bow", correct: false, react: "Ember regards the bow the way mountains regard weather. No." },
        ],
        hint: "Ember oil. It's in the name.",
      },
    ],
    happy: "Ember rises, radiant, leaving a bundle of feathers for Ink's quills and warmth in the room.",
    meh: "Ember departs serene and mostly tidy. The molt continues. It always does.",
    tipBase: 17,
  },
  {
    id: "pond",
    name: "Pond",
    species: "kappa",
    sprite: "kappa",
    palette: { body: "#4da86a", belly: "#d8f0c8", accent: "#7be8c3" },
    temperament: "polite to a fault, bows a lot, worries about the dish",
    coat: "mossy in places. river-scented. charming about it",
    requests: ["dish topped off at the end, please", "gentle around the shell rim"],
    warnings: ["THE DISH. DO NOT SPILL THE DISH. (kappa law)", "he will bow. do not bow back mid-groom. the dish."],
    aura: { color: "#7be8c3", line: "Zion: river-green aura, very polite. The dish on his head is load-bearing. Kappa law." },
    salonTime: "1:45 PM",
    vanSpot: "the canal steps behind the Hexchange — he arrived by water, obviously",
    introSalon: "Pond bows at the door. Carefully. The dish does not spill. He's practiced.",
    introVan: "Pond surfaces by the canal steps, bows to the van, and waits to be invited. So polite.",
    steps: [
      { kind: "brush", game: "hold", seconds: 3.5, prompt: "Shell brush: hold steady and scrub the moss. Tap the wiggles — protect the dish." },
      { kind: "bath", game: "timing", rounds: 3, prompt: "River rinse: gentle scrubbing in the calm zone. The dish rides along." },
      {
        kind: "dry", game: "choice",
        prompt: "Drying a kappa. He is mostly water-adjacent. Choose.",
        options: [
          { id: "pat", label: "Pat dry, shell only", score: 100, react: "Shell gleaming, dish untouched. Pond bows. Carefully. Perfect." },
          { id: "dryer", label: "Dryer, full body", score: 45, react: "The dish water ripples dangerously. Pond holds his breath. So do we." },
          { id: "towelall", label: "Towel everything including the dish", score: 20, react: "Pond gasps. The dish is SACRED. We dry around it. AROUND." },
        ],
      },
      {
        kind: "nails", game: "tool",
        prompt: "Claw care for webbed hands.",
        options: [
          { id: "file", label: "Gentle file, one claw at a time", correct: true, react: "Pond inspects each claw and bows to each one. Adorable. Efficient-ish." },
          { id: "clip", label: "Quick clips", correct: false, react: "Pond flinches at the snap. The dish ripples. Slow down, Glitch." },
          { id: "polish", label: "Claw polish first", correct: false, react: "Polish before filing? Ri's checklist weeps. File first." },
        ],
        hint: "File. Slowly. The dish is watching.",
      },
      { kind: "finish", game: "hold", seconds: 4, prompt: "Dish top-off: hold the pitcher steady and refill the dish to the brim. Tap the wiggles. DO NOT SPILL." },
    ],
    happy: "Pond bows deeply — dish full, shell shining — and returns to the river a new kappa.",
    meh: "Pond bows carefully and departs. The dish survived. That's the main thing.",
    tipBase: 14,
  },
  {
    id: "reginald",
    name: "Sir Reginald",
    species: "griffin",
    sprite: "griffin",
    palette: { body: "#d9a84d", belly: "#f5e6c8", accent: "#9b4dff" },
    temperament: "fancy. SO fancy. speaks in full sentences with punctuation",
    coat: "mane: magnificent but tangled. talons: overdue. ego: groomed daily",
    requests: ["mane braided, one (1) gold bead", "talons filed to a gentleman's point"],
    warnings: ["he will critique. it's how he shows love", "do not call him Reggie. he has a list of people who may. you are not on it (yet)"],
    aura: { color: "#ffd94d", line: "Zion: gold aura, very structured. He will critique your technique. It's affection. Probably." },
    salonTime: "2:30 PM",
    vanSpot: "the Velvet Hexchange awning — he shops there. he \"slums it\" with a house call",
    introSalon: "Sir Reginald enters, inspects the salon, and pronounces it \"adequate.\" High praise.",
    introVan: "Sir Reginald is waiting under the awning, mane flowing, judging the van's paint. He approves of the butter color. Barely.",
    steps: [
      { kind: "brush", game: "mats", mats: 7, prompt: "The mane. Seven tangles between you and adequacy. Clear them." },
      {
        kind: "bath", game: "tool",
        prompt: "Bath selection. He has standards.",
        options: [
          { id: "silk", label: "Silk-protein mane wash", correct: true, react: "\"Acceptable.\" From Reginald, that's a love letter." },
          { id: "basic", label: "Basic shampoo", correct: false, react: "Reginald: \"Basic. BASIC.\" He says it twice. It echoes." },
          { id: "dish", label: "Dish soap (it's gentle!)", correct: false, react: "Reginald is composing a review in his head. It's scathing. It's fair." },
        ],
        hint: "Silk-protein. He can tell. He can ALWAYS tell.",
      },
      { kind: "dry", game: "timing", rounds: 3, prompt: "Mane drying: smooth passes in the calm zone. He is timing you. He is always timing you." },
      {
        kind: "nails", game: "choice",
        prompt: "Talons. \"A gentleman's point,\" per the request.",
        options: [
          { id: "point", label: "File to a gentleman's point", score: 100, react: "Reginald examines each talon. \"…Adequate.\" He's thrilled. He'd never say so." },
          { id: "round", label: "Round them off, safer", score: 50, react: "\"Round? ROUND? I am not a house cat.\" The point was the point." },
          { id: "sharp", label: "Sharpen to weapons-grade", score: 35, react: "\"I am a GENTLEMAN, not a siege engine.\" Fair. Fair." },
        ],
      },
      {
        kind: "finish", game: "choice",
        prompt: "The braid. One (1) gold bead was specified.",
        options: [
          { id: "braid", label: "Braid + exactly one gold bead", score: 100, react: "Reginald looks in the mirror for a long moment. \"…Reggie is acceptable. From you.\" THE LIST. YOU'RE ON THE LIST." },
          { id: "beads", label: "Braid + five gold beads", score: 55, react: "\"I said ONE.\" The beads come out. The drama stays." },
          { id: "nobraid", label: "Skip the braid, mane loose", score: 40, react: "\"The braid was SPECIFIED.\" It was. In writing. With punctuation." },
        ],
      },
    ],
    happy: "Sir Reginald departs braided, beaded, and — from you — Reggie. A historic day.",
    meh: "Sir Reginald departs adequate. The review will be fair. It will be long.",
    tipBase: 19,
  },
  {
    id: "noodle",
    name: "Noodle",
    species: "noodle dragon",
    sprite: "noodle",
    palette: { body: "#ff8fb3", belly: "#ffe3ee", accent: "#ffd94d" },
    temperament: "long. so long. friendly in a way that takes up the whole room",
    coat: "approximately nine feet of dragon, all of it dusty",
    requests: ["pearl polish on the whiskers", "the FULL brush-out. all nine feet"],
    warnings: ["she will tie herself in a knot if bored. keep it moving", "count the feet. all nine. she counts too"],
    aura: { color: "#ffb3d1", line: "Zion: pink aura, nine feet of it. Keep her entertained or she becomes a knot. A friendly knot." },
    salonTime: "3:15 PM",
    vanSpot: "looped around the Hexchange fountain twice — she IS the decoration today",
    introSalon: "Noodle flows in like a ribbon with opinions. The salon is now 40% Noodle.",
    introVan: "Noodle is looped around the fountain, waving with her tail. The tail is nine feet from the wave.",
    steps: [
      { kind: "brush", game: "mats", mats: 10, prompt: "Nine feet of brush-out. Ten dust tangles. She is counting. Keep it moving." },
      { kind: "bath", game: "timing", rounds: 4, prompt: "The long wash: scrub in the bubble zone, head to tail. Four rounds — she's long, Glitch." },
      {
        kind: "dry", game: "choice",
        prompt: "Drying nine feet of dragon. Strategy?",
        options: [
          { id: "section", label: "Section by section, head to tail", score: 100, react: "Methodical. Noodle hums the whole time. All nine feet: dry." },
          { id: "spin", label: "Let her spin-dry herself", score: 45, react: "She spins. The salon is now weather. Fun? Yes. Dry? Eventually." },
          { id: "towel", label: "One towel, best effort", score: 30, react: "The towel covers one foot. Eight feet remain. She is patient. We are not." },
        ],
      },
      {
        kind: "trim", game: "tool",
        prompt: "Whisker tidy. She requested pearl polish at the finish — first, the tidy.",
        options: [
          { id: "comb", label: "Fine whisker comb", correct: true, react: "Whiskers: elegant. Noodle does a little wave. With all of her." },
          { id: "shears", label: "Trim the whiskers short", correct: false, react: "Noodle gasps in nine feet of harmony. The whiskers are HER THING." },
          { id: "clipper", label: "Clippers, quick pass", correct: false, react: "The buzzing travels down her whole body like a wave. She giggles. No." },
        ],
        hint: "Comb, don't cut. Whiskers are sacred on a noodle dragon.",
      },
      {
        kind: "finish", game: "tool",
        prompt: "Pearl polish was requested. Finish strong.",
        options: [
          { id: "pearl", label: "Pearl polish, whiskers + scales", correct: true, react: "Noodle gleams from head to tail-tip. A nine-foot ribbon of light." },
          { id: "glitter", label: "Glitter gel", correct: false, react: "She asked for PEARL. The glitter is… also everywhere now. On Zion." },
          { id: "bow", label: "One bow (somewhere in the middle)", correct: false, react: "The bow slides down nine feet of dragon and lands on the floor. Physics wins." },
        ],
        hint: "Pearl polish. It was the whole request.",
      },
    ],
    happy: "Noodle flows out gleaming, whiskers pearled, all nine feet accounted for.",
    meh: "Noodle flows out mostly gleaming. One foot remains mysterious. She doesn't mind.",
    tipBase: 15,
  },
  {
    id: "princess",
    name: "Princess",
    species: "vampire bat",
    sprite: "bat",
    palette: { body: "#6b4d8f", belly: "#cdbcf0", accent: "#ff4fd8" },
    temperament: "tiny, dramatic, nocturnal royalty (self-appointed)",
    coat: "velvet-soft, dusty from the rafters, smells faintly of plums",
    requests: ["velvet bow, the big one", "dim lighting. she has a whole thing about light"],
    warnings: ["BRIGHT LIGHT = DRAMA. dim the lamp first", "she's three inches tall. GENTLE. everything is big to her"],
    aura: { color: "#c9a7ff", line: "Zion: violet aura, tiny and theatrical. Dim the lights or prepare for a monologue." },
    salonTime: "4:00 PM",
    vanSpot: "the Hexchange clocktower eaves — she commutes by swooping",
    introSalon: "Princess swoops in, lands upside down on the appointment book, and declares the lighting \"hostile.\"",
    introVan: "Princess drops from the eaves onto the van mirror. The mirror is now a throne. Obviously.",
    steps: [
      {
        kind: "brush", game: "choice",
        prompt: "First: the lighting situation. Princess is squinting theatrically.",
        options: [
          { id: "dim", label: "Dim the lamp, candlelight only", score: 100, react: "Princess sighs like a tiny duchess. \"Finally. A professional.\"" },
          { id: "shades", label: "Offer tiny sunglasses", score: 65, react: "She wears them. She looks incredible. The light is still rude, but fashion." },
          { id: "bright", label: "Keep the bright lamp (better to see!)", score: 20, react: "THE MONOLOGUE. Three full minutes on light. She's not wrong, she's just loud." },
        ],
      },
      {
        kind: "bath", game: "tool",
        prompt: "Bath for a three-inch bat.",
        options: [
          { id: "moonmist", label: "Moonmist spritz bath", correct: true, react: "A gentle mist. Princess spreads her wings like a tiny opera singer." },
          { id: "tub", label: "The big tub", correct: false, react: "The tub is an ocean to her. She does laps. This was not the plan." },
          { id: "spray", label: "Full spray bottle blast", correct: false, react: "Princess is now a damp duchess. The drama is justified this time." },
        ],
        hint: "Moonmist. Gentle. She's three inches tall, Glitch.",
      },
      {
        kind: "dry", game: "choice",
        prompt: "Drying tiny wings.",
        options: [
          { id: "fan", label: "Gentle fan, she holds her wings out", score: 100, react: "Wings spread, chin up. A portrait. She knows. She KNOWS." },
          { id: "dryer", label: "Dryer on low", score: 50, react: "She tumbles once, recovers, pretends it was choreography." },
          { id: "shake", label: "Let her shake it off", score: 60, react: "She shakes with royal dignity. Mostly dry. Mostly." },
        ],
      },
      { kind: "nails", game: "hold", seconds: 3, prompt: "Tiny claw care: hold steady — her claws are pin-sized. Tap the wiggles, gentle hands." },
      {
        kind: "finish", game: "tool",
        prompt: "The finishing touch. She requested something specific. Twice.",
        options: [
          { id: "velvetbow", label: "The big velvet bow", correct: true, react: "The bow is bigger than she is. She is THRILLED. Royalty, confirmed." },
          { id: "tinybow", label: "A sensible tiny bow", correct: false, react: "\"Sensible? SENSIBLE?\" The big bow, Glitch. THE BIG ONE." },
          { id: "crown", label: "A tiny crown instead", correct: false, react: "She accepts the crown AND demands the bow. Both. The bow was specified." },
        ],
        hint: "Big. Velvet. Bow. It's in the requests in all caps energy.",
      },
    ],
    happy: "Princess departs upside-down and radiant, bow enormous, monologue mercifully short.",
    meh: "Princess departs mostly pleased. The light monologue was only two minutes today.",
    tipBase: 13,
  },
  {
    id: "tank",
    name: "Tank",
    species: "baby kraken",
    sprite: "kraken",
    palette: { body: "#ff8f6b", belly: "#ffd9c8", accent: "#7be8c3" },
    temperament: "enthusiastic about everything, eight arms' worth of enthusiasm",
    coat: "sandy. somehow. he lives in water. he finds sand anyway",
    requests: ["sucker shine, all eight arms", "bath with EXTRA bubbles"],
    warnings: ["he will hug you with all eight arms. budget time for it", "nail step = eight arm-tips. count them. he counts"],
    aura: { color: "#ffb38f", line: "Zion: coral aura, bouncing. He will hug you. Eight arms. Budget the time, it's worth it." },
    salonTime: "4:45 PM",
    vanSpot: "the canal dock — he swims alongside the van for fun. the van is not in the canal. he doesn't care",
    introSalon: "Tank arrives in a rolling tank, waving with four arms, hugging the doorframe with two.",
    introVan: "Tank surfaces by the dock, waves with half his arms, and immediately tries to hug the van.",
    steps: [
      { kind: "brush", game: "mats", mats: 8, prompt: "Sand removal: eight sandy patches, eight arms. Clear them all." },
      { kind: "bath", game: "timing", rounds: 3, prompt: "EXTRA bubbles requested. Scrub in the bubble zone — he is making bubble beards." },
      {
        kind: "dry", game: "choice",
        prompt: "Drying a kraken is… a concept. Choose.",
        options: [
          { id: "damp", label: "Towel pat, leave him happily damp", score: 100, react: "Damp and delighted. Krakens: not meant to be dry. Science." },
          { id: "fulldry", label: "Dry him completely", score: 40, react: "He gets squeaky and sad. A dry kraken is a wrong kraken." },
          { id: "dryer", label: "Dryer, all eight arms", score: 55, react: "He loves the warm air. He also immediately re-wets himself. Pointless. Fun." },
        ],
      },
      { kind: "nails", game: "mats", mats: 8, prompt: "Arm-tip care: eight tips to tidy. He is counting out loud. In kraken." },
      {
        kind: "finish", game: "tool",
        prompt: "Sucker shine was requested. All eight arms.",
        options: [
          { id: "shine", label: "Sucker shine, all eight arms", correct: true, react: "Eight gleaming arms. Tank does a wave. With all of them. It's a lot." },
          { id: "glitter", label: "Glitter gel", correct: false, react: "Glitter in the suckers. He'll be sparkling for weeks. He loves it. It's still wrong." },
          { id: "bow", label: "Bows on each arm", correct: false, react: "Eight bows. He is delighted. The request was SHINE, but honestly? Iconic." },
        ],
        hint: "Sucker shine. All eight. He counted the request too.",
      },
    ],
    happy: "Tank departs gleaming, hugging everyone twice, bubble beard intact.",
    meh: "Tank departs happy and damp. The hug count was within budget. Barely.",
    tipBase: 14,
  },
  {
    id: "mothy",
    name: "Mothy",
    species: "mothman jr.",
    sprite: "moth",
    palette: { body: "#a88fc9", belly: "#e8dcff", accent: "#ffd94d" },
    temperament: "shy, dusty, hypnotized by lamps (working on it)",
    coat: "wing dust everywhere. the good kind. mostly",
    requests: ["wing shimmer, subtle", "please dim the lamp. he's trying his best"],
    warnings: ["the lamp. he will fly at the lamp. dim it or lose him", "wing dust is delicate — no scrubbing"],
    aura: { color: "#cdbcf0", line: "Zion: soft lavender aura, fluttering. Dim the lamp first. Trust me. He's trying his best." },
    salonTime: "5:30 PM",
    vanSpot: "the Hexchange lantern row — he chose it. he knows. he's working on it",
    introSalon: "Mothy flutters in, orbits the lamp twice, catches himself, and lands with dignity. Mostly.",
    introVan: "Mothy is at the lantern row, staring at a lantern, whispering \"not today\" to himself. Growth.",
    steps: [
      {
        kind: "brush", game: "choice",
        prompt: "First things first. The lamp situation.",
        options: [
          { id: "dim", label: "Dim the lamp, soft glow only", score: 100, react: "Mothy exhales. \"Thank you. It's… it's a whole thing.\" We know, buddy." },
          { id: "cover", label: "Cover the lamp with a cloth", score: 70, react: "He knows it's under there. He can feel it. But he can focus. Progress." },
          { id: "bright", label: "Leave the lamp bright", score: 15, react: "He's at the lamp. He's orbiting. The groom is now an intervention." },
        ],
      },
      {
        kind: "bath", game: "tool",
        prompt: "Wing care. Dust is delicate.",
        options: [
          { id: "dustbath", label: "Dry dust bath, gentle", correct: true, react: "Mothy settles into the dust like it's a spa day. Wings: pristine." },
          { id: "water", label: "Water bath", correct: false, react: "Wet moth. He can't fly. He walks everywhere, sadly, for an hour." },
          { id: "scrub", label: "Scrub brush, thorough", correct: false, react: "Wing dust everywhere. HIS wing dust. That's his whole thing. Gentle!" },
        ],
        hint: "Dry dust bath. Wings are delicate. No scrubbing.",
      },
      { kind: "dry", game: "hold", seconds: 3.5, prompt: "Wing settle: hold the soft fan steady while his wings dry-set. Tap the wiggles." },
      {
        kind: "trim", game: "choice",
        prompt: "Antennae tidy. They're expressive. He's sensitive about them.",
        options: [
          { id: "comb", label: "Gentle antennae comb", score: 100, react: "Antennae: elegant. Mothy does a shy little flutter. Adorable." },
          { id: "trim", label: "Trim them shorter", score: 30, react: "Mothy gasps. The antennae are how he FEELS the world. Comb only." },
          { id: "bow", label: "Tiny bows on the antennae", score: 65, react: "He's… into it? The bows bounce when he flutters. Unexpectedly iconic." },
        ],
      },
      {
        kind: "finish", game: "tool",
        prompt: "Wing shimmer, subtle — per request.",
        options: [
          { id: "shimmer", label: "Subtle wing shimmer dust", correct: true, react: "A soft glow on the wings. Mothy catches his reflection and blushes. Moths blush. Now we know." },
          { id: "glitter", label: "Full glitter explosion", correct: false, react: "SUBTLE was the word. He sparkles like a disco ball. He's… not mad." },
          { id: "perfume", label: "Lamp-scented perfume", correct: false, react: "LAMP-SCENTED? Who made this? Mothy is already drifting toward it. NO." },
        ],
        hint: "Subtle shimmer. And absolutely not the lamp perfume. Who stocked that.",
      },
    ],
    happy: "Mothy flutters out shimmering, past the dim lamp, without incident. Growth.",
    meh: "Mothy flutters out mostly tidy. The lamp remains his nemesis. His beautiful nemesis.",
    tipBase: 12,
  },
];

// ------------------------------------------------------------
// Unlockable tools (progression)
// ------------------------------------------------------------

export const UNLOCKS = [
  {
    id: "golden-brush",
    name: "Golden Brush",
    at: 3, // clients groomed
    effect: "Brush-outs need 2 fewer mats cleared.",
    flavor: "Ri labeled its hook. Kat tried to take it. Ri won.",
  },
  {
    id: "moonwater-shampoo",
    name: "Moonwater Shampoo",
    at: 6,
    effect: "Bath timing zone is 40% wider.",
    flavor: "Bottled under Moon XVIII. Smells like a deep breath.",
  },
  {
    id: "velvet-dryer",
    name: "Velvet Dryer",
    at: 10,
    effect: "Dryer timing moves 25% slower.",
    flavor: "Whisper-quiet. Boo approved it personally.",
  },
  {
    id: "starlight-clippers",
    name: "Starlight Clippers",
    at: 15,
    effect: "Trim timing zone is 40% wider.",
    flavor: "Kat's spare pair. She does not lend them lightly.",
  },
  {
    id: "aura-polish",
    name: "Aura Polish Deluxe",
    at: 21,
    effect: "Finishing touches score +10 (max 100).",
    flavor: "Zion read its aura. It's just good vibes in a jar.",
  },
];

// ------------------------------------------------------------
// Scoring helpers (pure — unit-testable)
// ------------------------------------------------------------

export function heartsForScore(avg) {
  if (avg >= 90) return 5;
  if (avg >= 75) return 4;
  if (avg >= 60) return 3;
  if (avg >= 45) return 2;
  return 1;
}

export function isUnfinished(avg) {
  return avg < 40;
}

export function tipFor(client, hearts, streak, unfinished) {
  if (unfinished) return Math.max(2, Math.round(client.tipBase * 0.3));
  const streakBonus = Math.min(streak, 5) * 2;
  return Math.round(client.tipBase * (0.5 + hearts * 0.25)) + streakBonus;
}

export function dayForGroomed(count) {
  return Math.floor(count / 3) + 1;
}

export function unlocksForGroomed(count) {
  return UNLOCKS.filter((u) => count >= u.at);
}

// Pick the next appointment book: 3 clients, avoiding the
// most recently groomed when possible.
export function pickBook(recentIds = [], rng = Math.random) {
  const pool = CLIENTS.filter((c) => !recentIds.includes(c.id));
  const source = pool.length >= 3 ? pool : CLIENTS;
  const shuffled = [...source];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, 3);
}

// Step score adjustments from unlocks.
export function applyUnlockBonus(step, score, unlockIds) {
  let s = score;
  if (step.kind === "finish" && unlockIds.includes("aura-polish")) s += 10;
  return Math.min(100, Math.max(0, Math.round(s)));
}

export function matsNeeded(step, unlockIds) {
  const base = step.mats || 5;
  return unlockIds.includes("golden-brush") ? Math.max(2, base - 2) : base;
}

export function timingZoneWidth(step, unlockIds) {
  let w = 0.22; // fraction of bar
  if (step.kind === "bath" && unlockIds.includes("moonwater-shampoo")) w *= 1.4;
  if (step.kind === "trim" && unlockIds.includes("starlight-clippers")) w *= 1.4;
  return Math.min(0.45, w);
}

export function timingSpeed(step, unlockIds) {
  // marker sweeps per second (full bar traversals)
  let speed = 0.9;
  if (step.kind === "dry" && unlockIds.includes("velvet-dryer")) speed *= 0.75;
  return speed;
}

export function pickLine(lines, rng = Math.random) {
  return lines[Math.floor(rng() * lines.length)];
}

// ------------------------------------------------------------
// Reception + the Groomer Book (MoeGo-style front of house)
// ------------------------------------------------------------

export const TIME_SLOTS = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM"];

export const SERVICES = [
  { id: "full", label: "Full groom", sub: "the whole works — brush to finishing touch", kinds: null },
  { id: "bath", label: "Bath only", sub: "brush-out, bath, dry — in and out glowing", kinds: ["brush", "bath", "dry"] },
  { id: "nails", label: "Nails + tidy", sub: "brush, nails & claws, finishing touch", kinds: ["brush", "nails", "trim", "finish"] },
  { id: "van", label: "Van house call", sub: "full groom, Butter Van comes to them", kinds: null, van: true },
];

// Steps for a booked service: filter the client's groom plan
// to the service's kinds; always keep at least 2 steps.
export function stepsForService(client, serviceId) {
  const svc = SERVICES.find((s) => s.id === serviceId);
  if (!svc || !svc.kinds) return client.steps;
  const filtered = client.steps.filter((s) => svc.kinds.includes(s.kind));
  return filtered.length >= 2 ? filtered : client.steps;
}

// Add-a-client generator pools.
export const NEW_CLIENT_NAMES = [
  "Pickle", "Waffles", "Biscotti", "Miso", "Pretzel", "Sundae", "Tofu", "Peaches",
  "Gnocchi", "Boba", "Marmalade", "Pancake", "Sushi", "Taffy", "Wonton", "Fig",
];

export const NEW_CLIENT_SPECIES = [
  { sprite: "dragon", label: "baby dragon" },
  { sprite: "slime", label: "slime" },
  { sprite: "unicorn", label: "unicorn" },
  { sprite: "ghostdog", label: "ghost dog" },
  { sprite: "cerberus", label: "three-headed pup" },
  { sprite: "phoenix", label: "phoenix" },
  { sprite: "kappa", label: "kappa" },
  { sprite: "griffin", label: "griffin" },
  { sprite: "noodle", label: "noodle dragon" },
  { sprite: "bat", label: "vampire bat" },
  { sprite: "kraken", label: "baby kraken" },
  { sprite: "moth", label: "mothman jr." },
];

export const NEW_CLIENT_COATS = [
  "fluffy beyond reason. needs the full works",
  "a little tangled, a lot of personality",
  "dusty from adventures (undisclosed)",
  "gleaming already, here for the spa day",
  "seasonal shedding situation. send help (and brushes)",
];

export const NEW_CLIENT_TEMPERAMENTS = [
  "sweet, wiggly, treat-motivated",
  "dramatic. deeply, operatically dramatic",
  "shy at first, best friends by the bath",
  "confident. possibly too confident",
  "sleepy. will nap through the brush-out",
];

export const NEW_CLIENT_WARNINGS = [
  "ticklish. approach with respect",
  "nervous around dryers — gentle hands",
  "will absolutely try to eat the bubbles",
  "dramatic about nail trims (it's fine, it's theater)",
  "no warnings — a perfect angel (suspicious)",
];

const NEW_CLIENT_PALETTES = [
  { body: "#b98cff", belly: "#e8dcff", accent: "#ffd94d" },
  { body: "#5cc8e8", belly: "#d8f5ff", accent: "#ff4fd8" },
  { body: "#ff9d5c", belly: "#ffe3c8", accent: "#2ee6a8" },
  { body: "#8fe86a", belly: "#eaffd8", accent: "#9b4dff" },
  { body: "#ff6b9d", belly: "#ffe0ec", accent: "#ffd94d" },
];

// Build a bookable client profile from add-a-client picks.
// Steps are cloned from the base client of the same sprite
// with the new name woven in, so every interaction stays valid.
export function buildCustomClient({ name, sprite, coat, temperament, warning }, rng = Math.random) {
  const base = CLIENTS.find((c) => c.sprite === sprite) || CLIENTS[0];
  const petName = (name || "").trim() || pickLine(NEW_CLIENT_NAMES, rng);
  const swap = (text) => (typeof text === "string" ? text.split(base.name).join(petName) : text);
  const swapStep = (step) => {
    const out = { ...step, prompt: swap(step.prompt) };
    if (step.hint) out.hint = swap(step.hint);
    if (step.options) {
      out.options = step.options.map((o) => ({ ...o, label: swap(o.label), react: swap(o.react) }));
    }
    return out;
  };
  const palette = pickLine(NEW_CLIENT_PALETTES, rng);
  return {
    id: `custom-${petName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Math.floor(rng() * 1e6)}`,
    name: petName,
    species: NEW_CLIENT_SPECIES.find((s) => s.sprite === sprite)?.label || base.species,
    sprite,
    palette,
    temperament,
    coat,
    requests: ["the usual glow-up", "treats. always treats"],
    warnings: [warning],
    aura: {
      color: palette.accent,
      line: `Zion: a fresh aura, ${temperament.split(",")[0]}. New to the book — read the card, Glitch. Thirteen years of reading says start gentle.`,
    },
    salonTime: "walk-in",
    vanSpot: "a Hexchange doorstep — first house call, Romeo has the route memorized already",
    introSalon: `${petName} is new to the book and already acting like a regular. The salon approves.`,
    introVan: `${petName} is waiting by the curb like the van was always coming. Romeo approves of the punctuality.`,
    steps: base.steps.map(swapStep),
    happy: `${petName} leaves glowing, already booked in spirit for next time.`,
    meh: `${petName} leaves fluffy and mostly pleased. First visits are like that.`,
    tipBase: 12,
    custom: true,
  };
}

// ------------------------------------------------------------
// Copy
// ------------------------------------------------------------

export const LINES = {
  title: "SNIPS & SPELLS",
  subtitle: "magical grooming, done right",
  intro:
    "The Hexchange's finest magical grooming: Ri runs the salon floor at Snips & Spells, Kat takes the Butter Van on house calls. Brush, bathe, dry, style — every client is a magical being with opinions. Honor the craft, Glitch.",
  salonCard: "SALON — with Ri",
  salonCardSub: "Snips & Spells · reception + the groomer book · Zion on aura duty",
  vanCard: "BUTTER VAN — with Kat",
  vanCardSub: "house calls around the Hexchange · Romeo drives · Zion rides shotgun",
  bookTitleSalon: "today's appointment book",
  bookTitleVan: "today's house calls",
  receptionTitleSalon: "reception — Ri's desk",
  receptionTitleVan: "the van book — Romeo's desk",
  receptionRi: [
    "Reception. Clipboard's out, book's open, Zion's supervising from his cushion. What are we doing, Glitch?",
    "Welcome to Snips & Spells. Appointments here, walk-ins there, chaos nowhere. I alphabetized the chaos.",
    "Book's open. Every client, every warning, every heart they've ever earned — it's all in here. I maintain it. Obviously.",
  ],
  bookAppointment: "book an appointment",
  lookAtBook: "look at the book",
  addClient: "add a client",
  walkIns: "walk-ins (no booking)",
  scheduleTitle: "today's schedule",
  clientsTitle: "the client book",
  searchPlaceholder: "search the book…",
  katRealVan: "Kat's real-world van →",
  romeoAssist: "Romeo assist — bather on duty",
  zionAura: "ask Zion (aura check)",
  startGroom: "start the groom ✂",
  continue: "continue →",
  nextClient: "next client →",
  backToBook: "back to the book",
  switchMode: "switch salon / van",
  unfinished:
    "Fluffy but unfinished — some grooms fight back. The client still leaves loved, and the book stays open for a retry.",
  dayDone: (day) => `Day ${day} in the books. The tubs are clean. The checklist is checked.`,
  controls:
    "tap / click to groom · timing steps: stop the marker in the glow zone · hold steps: press and hold, tap the wiggles · every client card has warnings — read them, Glitch",
  memorial: "forever on the wall. forever family.",
};
