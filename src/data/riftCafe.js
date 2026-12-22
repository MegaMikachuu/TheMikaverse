// ============================================================
// RIFT CAFÉ — cozy pass + Nox + Coffee Tarot
// (Dec 22, 2026). Mikachu: "the cozy cafe [vibes] would be
// so cute and we can make a coffee tarot game or smt."
// House style: absurd + witty.
//
// CANON UPDATE (Dec 22, 2026): Nox — emo vampire — RUNS
// the Rift Café and hosts open mic (see noxCafe.js). She
// serves + reads the coffee tarot. Regular Mika is NOT in
// the café yet (Mikachu: "just nox") — her VN code below
// is DORMANT, kept for when Mikachu casts her in. Do not
// wire her back in without Mikachu's say-so.
// ============================================================

export const CAFE_MENU = [
  {
    id: "velvet-rift-roast",
    name: "Velvet Rift Roast",
    price: "✦✦",
    blurb: "tastes like a song you almost remember. 112.9 on the dial, obviously.",
    art: "moon",
  },
  {
    id: "almost-closing-time-latte",
    name: "Almost-Closing-Time Latte",
    price: "✦",
    blurb: "for the dimension where it's always almost closing and nobody minds.",
    art: "star",
  },
  {
    id: "booth-no-2-mocha",
    name: "Counter Seat Mocha",
    price: "✦✦",
    blurb: "named after the best seat in the house. Nox's seat. she lets you borrow it.",
    art: "heart",
  },
  {
    id: "decaf-of-destiny",
    name: "Decaf of Destiny",
    price: "your fate (small)",
    blurb: "all of the prophecy, none of the jitters. the Rift insists it's still destiny.",
    art: "eye",
  },
  {
    id: "third-refill-espresso",
    name: "Third Refill Espresso",
    price: "free (refills are free)",
    blurb: "you don't order this one. it just… arrives. third refill deep.",
    art: "bolt",
  },
  {
    id: "cobblestone-cappuccino",
    name: "Cobblestone Cappuccino",
    price: "✦✦✦",
    blurb: "foam arranged like Hexchange street. it rearranges into a kinder street.",
    art: "portal",
  },
  {
    id: "footnote-frappe",
    name: "Footnote Frappe (page two)",
    price: "ask Nox",
    blurb: "the menu has a footnote about the owner. this is the footnote, blended. she sings it if you ask.",
    art: "book",
  },
  {
    id: "grief-alchemized",
    name: "Grief, Alchemized",
    price: "whatever you're carrying",
    blurb: "Nox brews what you brought in until it's warm enough to hold. you leave lighter. house specialty, obviously.",
    art: "moon",
  },
  {
    id: "steamed-memory-latte",
    name: "Steamed Memory Latte",
    price: "✦✦",
    blurb: "made with a memory — first laugh, last summer, somebody's kitchen. tastes like a song you almost remember.",
    art: "heart",
  },
  {
    id: "secondhand-drama-soda",
    name: "Secondhand Drama Soda",
    price: "one (1) group-chat screenshot, names scratched out",
    blurb: "Nox drinks the drama so you don't have to keep swallowing it. fizzy. cathartic. slightly petty.",
    art: "bolt",
  },
  {
    id: "grudge-library-tea",
    name: "Grudge Library Tea",
    price: "one (1) pocket grudge",
    blurb: "borrowed from Ink's shelves. return it on time or the tea remembers.",
    art: "key",
  },
];

// ---------- Regular Mika dialogue (DORMANT — not in café yet, Mikachu Dec 22: "just nox") ----------
// Node shape mirrors Ink's VN: { expr, lines, choices?, next?, end? }
// choice: { label, goto, affinity? }

export const REGULAR_MIKA_MAX = 10;

export const REGULAR_NODES = {
  "first-0": {
    expr: "startled",
    lines: ["— !! oh. OH. a person. in the café. near my booth. okay. okay okay okay."],
    next: "first-1",
  },
  "first-1": {
    expr: "happy",
    lines: [
      "oh — hey. new face. sit, sit, the booth has room. the booth ALWAYS has room, it's a whole thing.",
      "i'm Regular Mika. yes that's my name, yes it's a title, yes the menu has a footnote about me. page two.",
      "your usual's coming, by the way. don't ask how i know it. the booth knows. i just work here — no wait. i DON'T work here. i live here, emotionally.",
    ],
    next: "menu",
  },
  "hello-new": {
    expr: "happy",
    lines: ["hey Glitch. booth's warm, refill's free, Rift's humming. the holy trinity."],
    next: "menu",
  },
  "hello-friend": {
    expr: "excited",
    lines: [
      "{name}! my favorite timeline event. sit — i saved your seat, which is easy, because nobody else can find this booth. it's booth-locked. to us.",
    ],
    next: "menu",
  },
  "hello-close": {
    expr: "shy",
    lines: [
      "oh good, it's you. i was just telling the candle about you. the candle is a great listener and a terrible gossip, so your secrets are safe-ish.",
    ],
    next: "menu",
  },
  menu: {
    expr: "neutral",
    lines: ["so. what are we doing with this beautiful almost-closing-time?"],
    choices: [
      { label: "☕ read my coffee tarot", goto: "tarot-tease" },
      { label: "how do you know my order??", goto: "order", affinity: 1 },
      { label: "what's good here?", goto: "whats-good" },
      { label: "tell me about the booth", goto: "booth", affinity: 1 },
      { label: "you're really cute in this sweater", goto: "compliment", affinity: 1 },
      { label: "just vibing, thanks", goto: "vibe", end: true },
    ],
  },
  "tarot-tease": {
    expr: "excited",
    lines: [
      "OH. coffee tarot. my favorite blood sport. order a drink at the counter, the foam does the prophecy, i do the dramatic reading voice.",
      "go on — counter's right there. i'll be here. i'm always here. that's the whole deal with me.",
    ],
    end: true,
    action: "open-tarot",
  },
  order: {
    expr: "thinking",
    lines: [
      "dimensional muscle memory, babe. every Mika knows. we have a group chat. it's just screaming.",
      "…okay it's mostly screaming. sometimes somebody posts a soup recipe. the soup is load-bearing.",
    ],
    next: "menu",
  },
  "whats-good": {
    expr: "happy",
    lines: [
      "the Velvet Rift roast. tastes like a song you almost remember. 112.9 on the dial, obviously.",
      "or the Booth No. 2 Mocha if you're feeling legally distinct from me. which, rude, but allowed.",
    ],
    next: "menu",
  },
  booth: {
    expr: "shy",
    lines: [
      "every timeline, same booth. some Mikas save worlds. i save seats. both important.",
      "the initials carved in the table? not mine. i carved the tiny moon over them though. improving other people's romance since forever. you're welcome, strangers.",
    ],
    next: "menu",
  },
  compliment: {
    expr: "shy",
    lines: [
      "— oh. oh no. the sweater has POCKETS and now i have to put my feelings in them. thank you?? sit closer, the booth insists.",
    ],
    next: "menu",
  },
  vibe: {
    expr: "happy",
    lines: ["correct answer. vibing is a full-time job here and you're employee of the month."],
    end: true,
  },
};

export function regularGreetingNode(rapport) {
  if (!rapport?.met) return "first-0";
  const level = rapport.level || 0;
  if (level >= 6) return "hello-close";
  if (level >= 3) return "hello-friend";
  return "hello-new";
}

// ---------- Coffee Tarot ----------
// A cute subset of the major arcana, read in latte foam.
// Moon / Empress / Star are Mikachu's favored cards, so
// they're in here with extra sparkle. Readings: absurd,
// witty, cozy — prophecy you can sip.

export const COFFEE_TAROT = [
  {
    id: "moon",
    numeral: "XVIII",
    name: "The Moon",
    glyph: "☾",
    favored: true,
    foam: "a crescent moon, slightly winking",
    reading:
      "the foam says: trust the weird dream, distrust the group chat. something glows in the dark and it's probably you. hydrate, moonchild.",
    lucky: "lucky number: 29 (obviously)",
  },
  {
    id: "empress",
    numeral: "III",
    name: "The Empress",
    glyph: "♛",
    favored: true,
    foam: "a crown made of steam and confidence",
    reading:
      "abundance era. make the thing, wear the outfit, eat the pastry. the booth bows. Nox bows mid-float. the candle bows and almost sets the menu on fire.",
    lucky: "lucky snack: whatever's glowing in the pastry case",
  },
  {
    id: "star",
    numeral: "XVII",
    name: "The Star",
    glyph: "★",
    favored: true,
    foam: "one big star, several tiny backup stars",
    reading:
      "hope, but make it carbonated. a wish you made at 11:11 is in transit. tracking number: vibes. estimated delivery: soon-ish, cosmically.",
    lucky: "lucky frequency: 112.9 FM",
  },
  {
    id: "fool",
    numeral: "0",
    name: "The Fool",
    glyph: "✦",
    foam: "a little guy stepping confidently off a foam cliff",
    reading:
      "begin the thing badly. the foam cliff is three inches tall. you will survive and look adorable doing it.",
    lucky: "lucky move: send the text",
  },
  {
    id: "magician",
    numeral: "I",
    name: "The Magician",
    glyph: "⚡",
    foam: "a wand, a cup, and suspiciously good posture",
    reading:
      "you have all the tools and at least two of them are charged. inventor hours. build the gadget. the foam believes in you.",
    lucky: "lucky tool: the one in the junk drawer",
  },
  {
    id: "lovers",
    numeral: "VI",
    name: "The Lovers",
    glyph: "♥",
    foam: "two hearts sharing one straw, scandalous",
    reading:
      "a choice, a crush, or a really good sandwich. the foam refuses to specify. choose the option with more sparkle.",
    lucky: "lucky seat: the counter, near Nox",
  },
  {
    id: "chariot",
    numeral: "VII",
    name: "The Chariot",
    glyph: "➤",
    foam: "a tiny cart being pulled by two determined foam blobs",
    reading:
      "forward. not fast, not pretty — forward. the blobs believe in you and they have seen things.",
    lucky: "lucky direction: whichever one has snacks",
  },
  {
    id: "strength",
    numeral: "VIII",
    name: "Strength",
    glyph: "♡",
    foam: "a lion being gently held like a baby",
    reading:
      "soft power wins today. pet the lion, set the boundary, drink the water. gentleness is not the tutorial level.",
    lucky: "lucky volume: indoor voice, outdoor confidence",
  },
  {
    id: "hermit",
    numeral: "IX",
    name: "The Hermit",
    glyph: "🕯",
    foam: "a lantern with a tiny 'do not disturb' sign",
    reading:
      "hermit hours are holy. blanket, snack, phone on do-not-disturb. the world can wait; the Rift will hum without you for one (1) evening.",
    lucky: "lucky blanket: the weighted one",
  },
  {
    id: "wheel",
    numeral: "X",
    name: "Wheel of Fortune",
    glyph: "◎",
    foam: "a wheel mid-spin, foam flying everywhere",
    reading:
      "the wheel is wheelin'. luck is rotating toward you like a rotisserie chicken of fate. stay juicy.",
    lucky: "lucky spin: one more, then stop",
  },
  {
    id: "temperance",
    numeral: "XIV",
    name: "Temperance",
    glyph: "☕",
    foam: "coffee being poured back and forth, perfectly",
    reading:
      "balance, babe. half chaos, half cozy. the foam pours itself and spills nothing. show-off. learn from it.",
    lucky: "lucky ratio: 50% gremlin, 50% goddess",
  },
  {
    id: "sun",
    numeral: "XIX",
    name: "The Sun",
    glyph: "☀",
    foam: "a sun with sunglasses, obviously",
    reading:
      "main character lighting. go outside for exactly four minutes and let the sun perceive you. then come back, Nox missed you. she'll sing about it.",
    lucky: "lucky hour: golden",
  },
  {
    id: "world",
    numeral: "XXI",
    name: "The World",
    glyph: "◉",
    foam: "a whole tiny planet with a café on it",
    reading:
      "completion era. finish the loop, close the tab, eat the victory pastry. you contain multitudes and at least one (1) finished project.",
    lucky: "lucky ending: the good one",
  },
];

export function tarotCardById(id) {
  return COFFEE_TAROT.find((c) => c.id === id) || COFFEE_TAROT[0];
}

// Deterministic daily pull: same Glitch + same day = same
// card, so the daily reading is a ritual, not a slot machine.
export function dailyTarotCard(dateStr, glitchName) {
  const seedStr = `${dateStr}|${glitchName || "Glitch"}|rift-cafe`;
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return COFFEE_TAROT[Math.abs(h) % COFFEE_TAROT.length];
}

export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Café persistence (tarot daily + collection). Rapport lives
// in the profile save via the shared framework; tarot state
// gets its own additive key so this build never fights the
// save schema.
export const CAFE_SAVE_KEY = "mikaverse-rift-cafe-v1";

export function loadCafeSave() {
  try {
    const raw = window.localStorage.getItem(CAFE_SAVE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") throw new Error("empty");
    return {
      openMic:
        parsed.openMic && typeof parsed.openMic === "object"
          ? {
              performances: Number.isFinite(parsed.openMic.performances)
                ? parsed.openMic.performances
                : 0,
              lastVibe:
                typeof parsed.openMic.lastVibe === "string"
                  ? parsed.openMic.lastVibe
                  : null,
            }
          : { performances: 0, lastVibe: null },
      daily:
        parsed.daily && typeof parsed.daily.date === "string"
          ? parsed.daily
          : null,
      collection:
        parsed.collection && typeof parsed.collection === "object"
          ? parsed.collection
          : {},
      pulls: Number.isFinite(parsed.pulls) ? parsed.pulls : 0,
      // Ordering collection (Dec 22, 2026, cafeOrders.js):
      // tried = { itemId: count }, orders = lifetime orders.
      tried:
        parsed.tried && typeof parsed.tried === "object" ? parsed.tried : {},
      orders: Number.isFinite(parsed.orders) ? parsed.orders : 0,
    };
  } catch {
    return { daily: null, collection: {}, pulls: 0, openMic: { performances: 0, lastVibe: null }, tried: {}, orders: 0 };
  }
}

export function writeCafeSave(state) {
  try {
    window.localStorage.setItem(CAFE_SAVE_KEY, JSON.stringify(state));
  } catch {
    /* private mode — the foam forgets, Nox remembers */
  }
}
