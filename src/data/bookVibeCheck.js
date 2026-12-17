// ============================================================
// BOOK VIBE CHECK — "LIT VIBES"
// Mikachu's book-recommendation ritual, rebuilt inside the
// Mikaverse (Dec 17, 2026). Her Sekai original: pick your
// vibes, answer five questions, get a mood + a ranked list
// of books by Black authors. 100% BLACK AUTHORS ONLY —
// that's the whole point, that's the badge.
//
// ALL copy in this file is Mikachu's to tweak: questions,
// answers, blurbs, mood lines, social-proof flavor. Add
// books to BOOKS and they join the ranking automatically —
// give each one 2-3 vibes from VIBES and a one-line blurb.
// ============================================================

export const VIBES = [
  { id: "sapphic", label: "Sapphic", color: "#ff4fd8" },
  { id: "gay", label: "Gay", color: "#ffd94d" },
  { id: "trans", label: "Trans", color: "#7fd8ff" },
  { id: "spooky", label: "Spooky", color: "#b98cff" },
  { id: "soft", label: "Soft", color: "#ffb3d9" },
  { id: "chaotic", label: "Chaotic", color: "#a6ff4d" },
  { id: "bi-panic", label: "Bi Panic", color: "#ff9d5c" },
  { id: "horror", label: "Horror", color: "#ff5c7a" },
];

export function vibeById(id) {
  return VIBES.find((v) => v.id === id) || VIBES[0];
}

// Five questions, four answers each. Every answer feeds two
// vibes; the chips you picked before the ritual count double.
export const QUESTIONS = [
  {
    id: "vhs",
    prompt: "a mysterious VHS tape just slid under your door. what's on it?",
    answers: [
      {
        text: "grainy footage of a house that definitely wasn't there yesterday",
        vibes: ["spooky", "horror"],
      },
      {
        text: "a love letter filmed in 1997, addressed to you, somehow",
        vibes: ["sapphic", "soft"],
      },
      {
        text: "your own face, asleep, filmed from inside your closet",
        vibes: ["horror", "chaotic"],
      },
      {
        text: "a bootleg of a show that never aired, starring someone who looks like you",
        vibes: ["trans", "chaotic"],
      },
    ],
  },
  {
    id: "saturday",
    prompt: "your ideal saturday morning:",
    answers: [
      {
        text: "farmers market, oat latte, texting your situationship “u up” at 9am",
        vibes: ["bi-panic", "soft"],
      },
      {
        text: "thrift-store trench coat, hunting for cursed objects",
        vibes: ["spooky", "chaotic"],
      },
      {
        text: "in bed till noon rewatching the comfort show for the 40th time",
        vibes: ["soft", "gay"],
      },
      {
        text: "up at dawn plotting. the plot is gay. the plot is working",
        vibes: ["gay", "chaotic"],
      },
    ],
  },
  {
    id: "superpower",
    prompt: "pick a superpower:",
    answers: [
      {
        text: "hear the dead whisper book recommendations",
        vibes: ["spooky", "horror"],
      },
      {
        text: "make anyone fall a little bit in love with your playlist",
        vibes: ["sapphic", "bi-panic"],
      },
      {
        text: "shapeshift — new face, new name, new era, daily",
        vibes: ["trans", "chaotic"],
      },
      {
        text: "a pocket dimension that's just a cozy reading nook",
        vibes: ["soft", "sapphic"],
      },
    ],
  },
  {
    id: "old-internet",
    prompt: "an old internet site you miss:",
    answers: [
      {
        text: "2012 tumblr, when the dash was feral and the fanfic was elite",
        vibes: ["gay", "chaotic"],
      },
      {
        text: "the fanfic archive where your first OTP lived",
        vibes: ["sapphic", "soft"],
      },
      {
        text: "a forum that only existed at 3am and knew your name",
        vibes: ["spooky", "horror"],
      },
      {
        text: "your old blog where you tried on names like outfits",
        vibes: ["trans", "soft"],
      },
    ],
  },
  {
    id: "main-character",
    prompt: "your main-character moment:",
    answers: [
      {
        text: "walking into the haunted house first, flashlight in hand, no hesitation",
        vibes: ["horror", "spooky"],
      },
      {
        text: "the slow-mo hallway walk while your crush watches",
        vibes: ["bi-panic", "gay"],
      },
      {
        text: "burning the old diary and starting the new era in the ashes",
        vibes: ["trans", "chaotic"],
      },
      {
        text: "rainy window, hot tea, annotated paperback, zero notifications",
        vibes: ["soft", "sapphic"],
      },
    ],
  },
];

// Mood archetypes — one per dominant vibe, plus the combo
// Mikachu's original defaulted to. Lines are hers to tweak.
export const MOODS = {
  sapphic: {
    name: "THE SLOW BURN",
    line: "yearning is your cardio. the girls are staring across the room and you are SAT.",
  },
  gay: {
    name: "THE HEARTTHROB",
    line: "romance with stakes, eyeliner sharp enough to cut the tension.",
  },
  trans: {
    name: "THE NEW ERA",
    line: "becoming is your whole thing and honestly? iconic.",
  },
  spooky: {
    name: "THE MIDNIGHT WALKER",
    line: "you walk toward the haunted house, not away. the ghosts respect it.",
  },
  soft: {
    name: "THE DAYDREAMER",
    line: "cozy on the outside, devastating feelings on the inside.",
  },
  chaotic: {
    name: "THE CHAOS GREMLIN",
    line: "your reading list has no theme and that's the theme.",
  },
  "bi-panic": {
    name: "THE BI PANIC ICON",
    line: "everyone in the book is hot and you're stressed about it. correctly.",
  },
  horror: {
    name: "THE FINAL GIRL",
    line: "you would survive the movie AND get the girl.",
  },
  // Sapphic + Spooky running neck-and-neck at the top —
  // the original's default mood.
  "cursed-yearning": {
    name: "CURSED YEARNING",
    line: "haunted by feelings. the feelings are haunted back.",
  },
};

// The catalog — Mikachu's six. The ritual re-ranks these;
// it never filters them out. Blurbs are hers to tweak.
// `formats` drives the availability row in the detail card.
export const BOOKS = [
  {
    id: "pet",
    title: "Pet",
    author: "Akwaeke Emezi",
    vibes: ["sapphic", "spooky", "horror"],
    blurb:
      "a trans girl, a horned creature out of her mom's painting, and a town lying about being perfect. justice gets hunted.",
    formats: ["Audiobook", "Ebook", "Print"],
  },
  {
    id: "the-deep",
    title: "The Deep",
    author: "Rivers Solomon",
    vibes: ["trans", "spooky", "chaotic"],
    blurb:
      "the descendants of enslaved women thrown overboard became merfolk, and one of them carries everyone's memories. heavy, gorgeous, haunted.",
    formats: ["Audiobook", "Ebook", "Print"],
  },
  {
    id: "honey-girl",
    title: "Honey Girl",
    author: "Morgan Rogers",
    vibes: ["sapphic", "soft", "bi-panic"],
    blurb:
      "messy queer romance after a Vegas marriage. a burnt-out astronomer, a stranger-wife, and feelings with a telescope.",
    formats: ["Audiobook", "Ebook", "Print"],
  },
  {
    id: "ace-of-spades",
    title: "Ace of Spades",
    author: "Faridah Àbíké-Íyímidé",
    vibes: ["gay", "spooky", "chaotic"],
    blurb:
      "two Black queer teens at a fancy prep school get targeted by an anonymous texter. gossip girl but make it a thriller with teeth.",
    formats: ["Audiobook", "Ebook", "Print"],
  },
  {
    id: "legendborn",
    title: "Legendborn",
    author: "Tracy Deonn",
    vibes: ["gay", "spooky", "horror"],
    blurb:
      "a Black girl infiltrates a secret society of King Arthur's descendants to find out what really happened to her mom. root magic, rage, and a love triangle with a pulse.",
    formats: ["Audiobook", "Ebook", "Print"],
  },
  {
    id: "felix-ever-after",
    title: "Felix Ever After",
    author: "Kacen Callender",
    vibes: ["trans", "soft", "chaotic"],
    blurb:
      "a trans teen catfished by a secret admirer. messy, tender, and so full of heart it should be illegal.",
    formats: ["Audiobook", "Ebook", "Print"],
  },
];

// Playful social-proof flavor for the detail card — pure
// vibes, not real stats. Mikachu's to tweak.
export const SOCIAL_PROOF = [
  "the group chat has OPINIONS about this one",
  "3 Glitches cried on the bus reading this",
  "somebody's whole personality for a month, probably",
  "the library lamps flickered when this got picked",
  "annotated within an inch of its life by a stranger",
  "Luna judged it. Luna approved it. (rare)",
];

export function socialProofFor(bookId) {
  let hash = 0;
  for (let i = 0; i < bookId.length; i += 1) {
    hash = (hash * 31 + bookId.charCodeAt(i)) >>> 0;
  }
  return SOCIAL_PROOF[hash % SOCIAL_PROOF.length];
}

// Retailer search links (open in a new tab). Search URLs
// only — no affiliate codes, no tracking of ours.
export function retailerLinks(book) {
  const q = encodeURIComponent(`${book.title} ${book.author}`);
  return [
    { name: "Bookshop.org", url: `https://bookshop.org/search?keywords=${q}` },
    { name: "Libro.fm", url: `https://libro.fm/search?q=${q}` },
    { name: "Amazon", url: `https://www.amazon.com/s?k=${q}` },
  ];
}

// Score the ritual: chips count double, answers count once.
// Returns vibe scores, the mood key, and the ranked catalog.
export function scoreRitual(selectedVibes, answers) {
  const scores = {};
  VIBES.forEach((v) => {
    scores[v.id] = 0;
  });
  selectedVibes.forEach((id) => {
    if (id in scores) scores[id] += 2;
  });
  answers.forEach((answer) => {
    (answer?.vibes || []).forEach((id) => {
      if (id in scores) scores[id] += 1;
    });
  });

  const ranked = [...VIBES]
    .map((v) => v.id)
    .sort((a, b) => scores[b] - scores[a]);
  const top = ranked[0];
  const second = ranked[1];
  const topPair = new Set([top, second]);
  const moodKey =
    topPair.has("sapphic") &&
    topPair.has("spooky") &&
    scores[top] - scores[second] <= 1
      ? "cursed-yearning"
      : top;

  const books = BOOKS.map((book, index) => ({
    book,
    index,
    score: book.vibes.reduce((sum, id) => sum + (scores[id] || 0), 0),
  }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ book, score }) => ({ ...book, score }));

  return { scores, moodKey, mood: MOODS[moodKey], books };
}
