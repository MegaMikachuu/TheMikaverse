// ============================================================
// INK — dialogue data for the Grudge Library VN encounter.
// Canon (Mikachu, Dec 21, 2026): Ink runs the Grudge Library
// and lives in it. Rumors she can't leave it for long; no
// one remembers seeing her out of it (truth stays open —
// she deflects). Her place in the library is a nerd's dream
// penthouse. The library constantly changes — rooms appear
// and disappear; beings seek books in languages nobody has
// heard of. Ink is a cute Black goth nerdy elf: cute
// glasses, pretty shy, kinda bad at social cues, a
// sweetheart, one of the smartest people in the Verse. A
// scientist; one of Mikachu's trusted friends; helps her
// build stuff sometimes, along with Reese at the Debug Bar
// (body mods and upgrades). "me in another life" (Dec 17)
// — the relation stays exactly that, unexplained.
//
// Node shape: { expr, lines[], choices?, next?, end? }
// choice: { label, goto, affinity?, once?, requires?(ink) }
// {name} in a line is replaced with the Glitch's name.
// ============================================================

export const INK_AFFINITY_MAX = 10;
export const INK_PENTHOUSE_AT = 4;
export const INK_GIFT_AT = 5;
export const INK_DEEP_AT = 6;

export const INK_NODES = {
  // ---------- first meeting (Main Hall) ----------
  "first-1": {
    expr: "startled",
    lines: [
      "—oh! oh, hi. sorry, I was just— the returns cart got away from me again. it does that. it has opinions about shelving.",
      "you're… new. or— no. wait. {name}, right? the shelves have been whispering your name. they do that with Glitches they like. or Glitches they owe money. it's hard to tell, the whispering is very even-toned.",
    ],
    next: "first-2",
  },
  "first-2": {
    expr: "shy",
    lines: [
      "I'm Ink. I run the Grudge. and live here. both. it's— the commute is great, actually. zero minutes. I counted.",
      "sorry, I'm not great at… hellos. I practiced this one in the mirror and the mirror shelved itself out of embarrassment. anyway. hi. welcome to my library.",
    ],
    choices: [
      { label: "“Your library is beautiful.”", goto: "first-compliment", affinity: 1 },
      { label: "“The shelves whisper about me?”", goto: "first-whisper" },
      { label: "“Nice to meet you, Ink.”", goto: "first-nice" },
    ],
  },
  "first-compliment": {
    expr: "shy",
    lines: [
      "oh. oh, thank you. I— the dust motes do most of the decorating, honestly, I just argue with the architecture. it argues back. we're in a long-term negotiation.",
      "…that was a compliment, right? that was a compliment. okay. thank you. I'm going to remember that in a normal amount of detail.",
    ],
    next: "menu",
  },
  "first-whisper": {
    expr: "excited",
    lines: [
      "constantly! the shelves keep a running commentary — who's overdue, who's sad, whose bookmark is a receipt. yours said, and I quote: “the Glitch with the good questions.” the shelves are never wrong. statistically. mostly.",
      "ask me things! I have so many answers. some of them are even to questions people have asked before.",
    ],
    next: "menu",
  },
  "first-nice": {
    expr: "neutral",
    lines: [
      "nice to meet you too. properly. with eye contact and everything — look at us go.",
      "if you need anything — a book, a chair, a room that wasn't here yesterday — I'm your elf. that's the whole job description. I wrote it myself. it's very short.",
    ],
    next: "menu",
  },

  // ---------- returning greeting ----------
  "hello-1": {
    expr: "neutral",
    lines: [
      "{name}! hi. the cart behaved today, so I'm celebrating by shelving things that were already shelved. it's called maintenance. it's called joy.",
      "what are we doing today? books? questions? standing near the portal looking brave?",
    ],
    next: "menu",
  },
  "hello-away": {
    expr: "neutral",
    lines: [
      "the chair is empty and the drink is still steaming. the note says: “Ink was here. She'll be back.”",
      "the library is big and she is one elf. check the Main Hall — or come back later. the chair keeps her place either way.",
    ],
    end: true,
  },

  // ---------- topics ----------
  "topic-library": {
    expr: "excited",
    lines: [
      "okay so — the library changes. rooms appear, rooms disappear, the Stacks grow a new aisle when nobody's watching. I catalogued it for a year. a YEAR, {name}. the catalogue changed while I was cataloguing it. I have feelings about that and all of them are joy.",
      "my current system: every room gets a card, every card gets a mood, and when a room vanishes I write “on sabbatical” and mean it kindly. the building respects kindness. that's not a metaphor, I tested it. kind months: fewer vanished staircases. it's data.",
      "there's a door in the Main Hall right now that wasn't here yesterday. it does that. go poke it — tell me what it grew this time. I keep a log. the log keeps me, honestly.",
    ],
    next: "menu",
  },
  "topic-books": {
    expr: "thinking",
    lines: [
      "the untranslatable ones? beings come from… elsewhere. dimensions, mostly. they ask for books in languages nobody has ever heard of — not me, not Mikachu, not the catalogue. the books exist anyway. the Grudge keeps them somewhere. the Grudge keeps everything somewhere.",
      "my favorite part: the covers. no titles — glyph sequences. moon-wave-key, star-star-door. the being describes the cover from memory and I match it against the glyph index. it's a puzzle where the prize is somebody's whole lost library coming home.",
      "if you meet a visitor looking lost near the Stacks, bring them to me. or try the glyphs yourself — I'll be right there, being normal about it. I will not be normal about it. I will be so normal. (I will not.)",
    ],
    next: "menu",
  },
  "topic-building": {
    expr: "excited",
    lines: [
      "building stuff! okay. so. Mikachu has ideas the way the library has rooms — constantly, and some of them appear at 3am. I help her build the ones that need science. she's the vision, I'm the “will this explode” department. we have a whole system. the system is: she dreams it, I blueprint it, Reese makes it wearable.",
      "Reese is at the Debug Bar — body mods, upgrades, the works. if it goes on a person and glows, Reese touched it. between the three of us we can build almost anything. the limiting factor is snacks. it is always snacks.",
      "…I like building with her. people think smart means cold. it doesn't. it means I get to make my friend's impossible ideas hold still long enough to be real. that's the whole science. that's it. that's the lab report.",
    ],
    next: "menu",
  },
  "topic-recommend": {
    expr: "neutral",
    lines: [
      "recommendations? I have a desk for that. the Vibe Check desk, in the Reading Room — pick your vibes, answer five questions, and the library reads YOU like a book. then hands you one. it's my favorite ritual in the building and I built half the rituals in this building.",
      "the shelves are one hundred percent Black authors over there. non-negotiable. the library decided and I just enforce it with my whole chest.",
    ],
    choices: [
      { label: "“Take me to the Vibe Check desk.”", goto: "goto-vibe" },
      { label: "“What are you reading right now?”", goto: "topic-reading", affinity: 1 },
      { label: "“Back to topics.”", goto: "menu" },
    ],
  },
  "topic-reading": {
    expr: "excited",
    lines: [
      "three books. one about tide-locked moons, one the shelves recommended (it has opinions, it's mid-argument with its own footnotes), and one I can't talk about because the ending is classified by the book itself. it hums when I try. you know the one.",
      "ask me again next visit and it'll be three different books. that's not indecision, that's a system. the system is: joy, in parallel.",
    ],
    next: "menu",
  },
  "goto-vibe": {
    expr: "neutral",
    lines: ["desk's through the Reading Room arch — green lamps, hand-lettered sign, can't miss it. tell the desk I sent you. it already knows. it always knows."],
    action: "goto-vibe-check",
    end: true,
  },
  "topic-rumor": {
    expr: "shy",
    lines: [
      "the— oh. that rumor. “Ink can't leave the library.” yeah. people say that. nobody remembers the last time they saw me out of it, which is… a thing people say. with their whole chest. at parties. that I am not at.",
      "I mean. I live here. I work here. the library is— have you SEEN the Reading Room at golden hour? who would leave? that's not a curse, that's taste. …probably. anyway! books! let's talk about books!",
    ],
    choices: [
      { label: "“You don't have to explain.”", goto: "rumor-kind", affinity: 1 },
      { label: "“Golden hour in the Reading Room, huh?”", goto: "rumor-golden" },
      { label: "“Back to topics.”", goto: "menu" },
    ],
  },
  "rumor-kind": {
    expr: "shy",
    lines: [
      "…thank you. most people poke. you're not poking. you're just… standing here, being a person at me. it's nice. it's really nice.",
      "maybe someday I'll tell you the whole story. the library would have to shelve it first, and the library takes its time. so do I. we're a matched set.",
    ],
    next: "menu",
  },
  "rumor-golden": {
    expr: "excited",
    lines: [
      "the light comes through the tall window and the dust motes spell nothing at all — they just shine. and the lamps hum at reading volume, and every hard chapter gets a little easier. I have data. I have SO much data. I have a chart.",
      "stay for it sometime. the Reading Room, late afternoon. I'll save you the good chair. not my chair. the other good chair. there are two. it's a whole thing.",
    ],
    next: "menu",
  },
  "topic-rumor-deep": {
    expr: "thinking",
    lines: [
      "you're still not poking. okay. okay, here's a true thing, since you collect those: I don't know if I can't leave, or if I just… never found a reason that outweighed this place. the library needed a librarian. then it needed a scientist. then it needed somebody to tell the Stacks to stop humming at 3am. it always needs something. and I always—",
      "—sorry. that was almost a whole feeling in public. the truth is: the door works. I've checked. I check it the way you check a stove. and then I go back to my books, and the books are warm, and the chair is right there. make of that what you will. the shelves already have.",
    ],
    next: "menu",
  },
  "topic-compliment": {
    expr: "shy",
    lines: [
      "I— smart? me? I mean. objectively. there are charts. I made the charts. about other things. mostly.",
      "…thank you. I'm putting that on the shelf with the good bookmarks. that's the highest honor this library bestows. the shelf is small. the honor is not.",
    ],
    next: "menu",
  },
  "topic-joke": {
    expr: "neutral",
    lines: [
      "“oh great, more homework”? …the library does assign homework, actually, the checkout cards— wait. that was a joke. that was a joke! I got it. eventually. the delay is part of my charm, the shelves said so.",
      "for the record: your homework is one (1) book, your choice, due whenever. the fine for late return is carrying the grudge. the library's words, not mine. okay, partly mine. I wrote the card.",
    ],
    next: "menu",
  },
  "topic-penthouse": {
    expr: "shy",
    lines: [
      "my— you want to see where I live? it's just… okay, it's not just anything, it's a nerd's dream penthouse and I built half of it and I have been waiting for someone to ask. telescope. star charts. a game corner. my lab bench. a reading nest that has ended friendships over whose turn it is.",
      "the window looks over the plaza — portal glow, the VRFM tower, the whole district glittering. I watch the moon from there. the Moon, XVIII. Mikachu's card. it keeps me company and I keep it catalogued.",
      "come up. mind the staircase, it gets ideas. and— thank you. for asking like it's a place and not a rumor.",
    ],
    action: "unlock-penthouse",
    next: "menu",
  },
  "topic-gift": {
    expr: "shy",
    lines: [
      "I made you something. it's— it's small. a pressed flower from the Conservatory, in a bookmark, with the glyph for “return” stamped on the back. so your place is always kept. in books. and… here. in the library. generally.",
      "the flower is from a room that only exists on Tuesdays. don't worry about it. the library provides. I just… wanted you to have a piece of the place that isn't a due date.",
    ],
    action: "give-gift",
    next: "menu",
  },
  "penthouse-hello": {
    expr: "excited",
    lines: [
      "you made it up the stairs! the staircase behaved! it does that for people it likes. welcome to the penthouse, {name} — telescope's by the window, lab bench is NOT a snack surface (Reese), reading nest is first-come-first-napped.",
      "poke around. everything up here is mine and half of it hums. the good half.",
    ],
    next: "menu",
  },
  "goodbye": {
    expr: "neutral",
    lines: [
      "okay. okay! go be a Glitch out there. the shelves will keep your place — they keep everyone's place, it's literally their whole thing, but yours they keep with extra sparkle. I checked. there's a note.",
      "come back soon. the library changes, but the chair by the lamplight? that one's patient. so am I. mostly. I practiced that too.",
    ],
    end: true,
  },
};

// The topic menu is assembled in the encounter from this list.
export const INK_TOPICS = [
  { id: "library", label: "“How does the library change?”", goto: "topic-library" },
  { id: "books", label: "“Tell me about the untranslatable books.”", goto: "topic-books" },
  { id: "building", label: "“What do you build with Mikachu?”", goto: "topic-building" },
  { id: "recommend", label: "“Book recommendations?”", goto: "topic-recommend" },
  { id: "rumor", label: "“Is it true you can't leave?”", goto: "topic-rumor" },
  {
    id: "rumor-deep",
    label: "“About the rumor… the real version?”",
    goto: "topic-rumor-deep",
    requires: (ink) => ink.affinity >= INK_DEEP_AT,
  },
  {
    id: "penthouse",
    label: "“Can I see your penthouse?”",
    goto: "topic-penthouse",
    requires: (ink) => ink.affinity >= INK_PENTHOUSE_AT && !ink.penthouseUnlocked,
  },
  {
    id: "gift",
    label: "“You look like you have something for me.”",
    goto: "topic-gift",
    requires: (ink) => ink.affinity >= INK_GIFT_AT && !ink.gift,
  },
  { id: "compliment", label: "“You're really smart, Ink.”", goto: "topic-compliment", affinity: 1, once: true },
  { id: "joke", label: "(joke) “Oh great, more homework.”", goto: "topic-joke" },
  { id: "goodbye", label: "“I should get going.”", goto: "goodbye" },
];

// ---------- glyph encounters (untranslatable books) ----------
// A being describes a cover from memory; pick the glyph
// sequence that matches. Ink pops in to help (and to geek
// out). Wrong picks are gentle — try again, no penalty.
export const GLYPH_ENCOUNTERS = {
  "glyph-tall": {
    being: "the tall visitor",
    intro: [
      { who: "narration", text: "a tall visitor unfolds itself from between the shelves — all elbows and patience. it hums, low and hopeful, and holds out empty hands in the shape of a book." },
      { who: "ink", expr: "excited", text: "{name}! {name}, look — a seeker. okay. okay okay. it hums in questions. it's asking for a book. cover glyphs, from memory. I have the index memorized. I have the index TATTOOED ON MY BRAIN. metaphorically. Reese offered. I said maybe." },
      { who: "ink", expr: "thinking", text: "the hum says: first a crescent moon, then a wave, then a key. moon, wave, key. pick the sequence that matches and the Stacks will do the rest. no pressure. SOME pressure. the good kind." },
    ],
    options: [
      { glyphs: "☾ ≋ ⚷", correct: true },
      { glyphs: "☾ ⚷ ≋", correct: false },
      { glyphs: "★ ≋ ⚷", correct: false },
    ],
    wrong: "the visitor hums a gentle no — wrong order, wrong sky. Ink winces in sympathy. “again! the index believes in you. I believe in you. the hum believes in you, I can tell by the harmonics.”",
    solved: [
      { who: "narration", text: "somewhere deep in the Stacks, a shelf sighs — and a book slides out on its own, moon-wave-key glowing soft on the cover. the tall visitor folds around it like a hug with too many elbows." },
      { who: "ink", expr: "excited", text: "THAT'S THE ONE. that's— do you know how long that book has been lost? neither do I, the dates are in a calendar with nine seasons, but LONG. you did that. Glitch, you did that. I'm logging this. I'm logging this in the good logbook." },
    ],
    logbook: "logbook: moon-wave-key, returned to the tall visitor. the Stacks hummed in a major key for an hour. — I.",
  },
  "glyph-small": {
    being: "the small visitor",
    intro: [
      { who: "narration", text: "a small visitor with approximately forty pockets is standing on the reading table, politely. every pocket contains a bookmark. none of them fit the book it is looking for." },
      { who: "ink", expr: "neutral", text: "oh, this one I know. forty pockets, all bookmarks, zero books — it's been looking for its book since before the plaza had cobblestones. it describes the cover by tapping. listen: star, star, door. two stars, then a door." },
      { who: "ink", expr: "thinking", text: "careful — there's a star-door-star in the index too and it is a COMPLETELY different book about doors that dream. sequence matters. sequence is everything. I say that about most things. it's usually true." },
    ],
    options: [
      { glyphs: "★ ⚷ ★", correct: false },
      { glyphs: "★ ★ ⚷", correct: true },
      { glyphs: "✦ ★ ⚷", correct: false },
    ],
    wrong: "the small visitor checks three pockets, hopeful, then shakes its head so hard a bookmark falls out. Ink catches it. “close! the index has a hundred star-books. this one just isn't it. again — star, star, door.”",
    solved: [
      { who: "narration", text: "the reading table's open book turns its own pages — and there it is, tucked inside like it was always the bookmark: a small book, star-star-door on the cover. the visitor puts it in pocket number forty-one. the pocket was waiting." },
      { who: "ink", expr: "shy", text: "…it had a pocket ready. this whole time. okay. I'm not crying, the library is humid, the library is ALWAYS humid. you found its book, {name}. forty pockets of hope and you just— yeah. logbook. good logbook. the one with the ribbon." },
    ],
    logbook: "logbook: star-star-door, returned to the small visitor. pocket forty-one. the library is humid today. — I.",
  },
};
