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
// Voice (Dec 22, Mikachu): soft-spoken, clearly brilliant,
// prone to accidental rambling tangents — she drifts into a
// side-detail, catches herself, apologizes softly, returns.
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
      "—oh. oh, hi. sorry, I was just… the returns cart got away from me again. it does that, on Tuesdays especially, which is odd because the library doesn't strictly have Tuesdays, it has… sorry. hi. that wasn't — hello.",
      "you're… {name}, right? the shelves have been whispering your name, very quietly, in that even tone they use for both people they like and people they owe money, which makes it genuinely hard to — sorry. they like you. I checked the ledger. hi.",
    ],
    next: "first-2",
  },
  "first-2": {
    expr: "shy",
    lines: [
      "I'm Ink. I run the Grudge, and I live here, both, which people always ask about, and the honest answer is the commute is zero minutes, I measured it once out of curiosity, and then I measured it again because the first number felt too round to trust… sorry. I'm Ink. hi.",
      "sorry, I'm not very good at… hellos. I practiced this one, out loud, to the reading lamp, and the lamp was very supportive, which somehow made it worse. anyway. welcome to my library. please, um. be welcome in it.",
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
      "oh. oh, thank you. the dust motes do most of the decorating, honestly — they arrange themselves by light temperature, I've charted it, it's almost certainly not intentional, but the pattern is… sorry. thank you. that was kind of you to say.",
      "…that was a compliment. right? yes. okay. thank you. I'll remember it in a normal amount of detail. a completely normal amount.",
    ],
    next: "menu",
  },
  "first-whisper": {
    expr: "excited",
    lines: [
      "constantly. quietly, but constantly. the shelves keep a running commentary — who's overdue, who's sad, whose bookmark is a receipt, which is more common than you'd think, roughly one in five, I counted once during a slow — sorry. yours said, and I quote: “the Glitch with the good questions.”",
      "ask me things, if you like. I have a lot of answers. some of them are even to questions people have asked before. not most of them. but some.",
    ],
    next: "menu",
  },
  "first-nice": {
    expr: "neutral",
    lines: [
      "nice to meet you too. properly. with… eye contact, and everything. look at us. we're doing wonderfully.",
      "if you need anything — a book, a chair, a room that wasn't here yesterday, which happens more often than the floor plan suggests, the floor plan is mostly aspirational at this point — sorry. I'm your elf. that's the whole job description. I wrote it myself. it's very short.",
    ],
    next: "menu",
  },

  // ---------- returning greeting ----------
  "hello-1": {
    expr: "neutral",
    lines: [
      "{name}. hi. the cart behaved today, so I'm celebrating quietly, by shelving things that were already shelved. it's called maintenance. it's also, if I'm honest, called joy, but maintenance sounds more professional on the log.",
      "what are we doing today? books? questions? standing near the portal looking brave? I have notes for all three. the portal notes are mostly about posture.",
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
      "okay, so. softly, because the Stacks are listening: the library changes. rooms appear, rooms disappear, a new aisle grows when nobody's watching. I catalogued it for a year, {name}. a whole year. and the catalogue changed while I was cataloguing it, which is either a flaw in my methodology or the most beautiful data set I've ever — sorry. it changes. that's the answer. it changes.",
      "my current system is: every room gets a card, every card gets a mood, and when a room vanishes I write “on sabbatical” and mean it kindly. the building respects kindness. that's not a metaphor, I tested it — kind months have measurably fewer vanished staircases, the correlation is honestly startling, I have a graph, the graph has a footnote, the footnote has… sorry. kindness works. it's data.",
      "there's a door in the Main Hall right now that wasn't here yesterday. it does that. you could go poke it, gently, and tell me what it grew this time. I keep a log. the log, if I'm honest, also keeps me.",
    ],
    next: "menu",
  },
  "topic-books": {
    expr: "thinking",
    lines: [
      "the untranslatable ones. beings come from… elsewhere. dimensions, mostly, though a few arrive by staircase, which raises questions I am not qualified to — sorry. they ask for books in languages nobody has ever heard of. not me, not Mikachu, not the catalogue. and the books exist anyway. the Grudge keeps them somewhere. the Grudge keeps everything somewhere.",
      "my favorite part is the covers. no titles, just glyph sequences — moon-wave-key, star-star-door. the being describes the cover from memory, and I match it against the glyph index, which I keep alphabetized by a system that only makes sense if you already know it, which is a design flaw I think about at night. sorry. it's a puzzle. and the prize is somebody's whole lost library coming home.",
      "if you meet a visitor looking lost near the Stacks, bring them to me. or… try the glyphs yourself. I'll be right there, being normal about it. I will be so normal. (I will not be normal about it. but I'll be quiet. quiet is close.)",
    ],
    next: "menu",
  },
  "topic-building": {
    expr: "excited",
    lines: [
      "building stuff. okay. so, quietly, because this is my favorite topic and I will absolutely ramble: Mikachu has ideas the way the library has rooms — constantly, and some of them appear at 3am. I help her build the ones that need science. she's the vision. I'm the “will this explode” department. the system is: she dreams it, I blueprint it, Reese makes it wearable. it's a good system. I've only had to veto the exploding part twice. …three times.",
      "Reese is at the Debug Bar — body mods, upgrades, the works. if it goes on a person and glows, Reese touched it. between the three of us we can build almost anything. the limiting factor is snacks. it is always snacks. I've modeled this. the model is just a drawing of a snack, but it's accurate.",
      "…I like building with her. people think smart means cold. it doesn't. it means I get to make my friend's impossible ideas hold still long enough to be real. that's the whole science, honestly. that's the lab report. sorry, that was… that was the whole answer, actually.",
    ],
    next: "menu",
  },
  "topic-recommend": {
    expr: "neutral",
    lines: [
      "recommendations. I have a desk for that — the Vibe Check desk, in the Reading Room. you pick your vibes, answer five questions, and the library reads you like a book, and then hands you one. it's my favorite ritual in the building, and I built half the rituals in this building, so I say that with data. and bias. mostly data.",
      "the shelves over there are one hundred percent Black authors. non-negotiable. the library decided, and I enforce it. quietly. with my whole chest, but quietly.",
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
      "three books. one about tide-locked moons — did you know a tide-locked moon always shows the same face, which means somewhere out there is a moon that has only ever seen one — sorry. sorry. the second one the shelves recommended; it's mid-argument with its own footnotes. and the third I can't talk about, because the ending is classified by the book itself. it hums when I try. you know the one.",
      "ask me again next visit and it'll be three different books. that's not indecision. that's a system. the system is joy, in parallel. I read them in rotation, eleven pages each, which sounds unhinged but the retention data is — sorry. joy. in parallel.",
    ],
    next: "menu",
  },
  "goto-vibe": {
    expr: "neutral",
    lines: ["the desk is through the Reading Room arch — green lamps, hand-lettered sign, you can't miss it. tell it I sent you. it already knows. it always knows. I don't know how. I've stopped asking, for my own peace."],
    action: "goto-vibe-check",
    end: true,
  },
  "topic-rumor": {
    expr: "shy",
    lines: [
      "the— oh. that rumor. “Ink can't leave the library.” yes. people say that. nobody remembers the last time they saw me out of it, which is… a thing people say. at parties. that I am not at. which is, statistically, most parties. sorry. that wasn't — the rumor. yes. I've heard it.",
      "I mean… I live here. I work here. have you seen the Reading Room at golden hour? the light comes in at exactly the angle where the dust looks like it's thinking about something. who would leave that? that's not a curse. that's taste. …probably. anyway. books. let's — books.",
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
      "…thank you. most people poke. you're not poking. you're just… standing here, being a person at me, at a respectful volume. it's nice. it's really nice. sorry, I don't have a more precise word. nice is the precise word.",
      "maybe someday I'll tell you the whole story. the library would have to shelve it first, and the library takes its time. so do I. we're a matched set, the library and I. it took me an embarrassingly long time to notice that, and then I wrote it in the log, and then I crossed it out, and then I wrote it again, smaller. sorry. someday.",
    ],
    next: "menu",
  },
  "rumor-golden": {
    expr: "excited",
    lines: [
      "the light comes through the tall window, and the dust motes spell nothing at all. they just shine. and the lamps hum at reading volume — there is a reading volume, it's lower than a whisper and warmer than silence, I've measured both — sorry. every hard chapter gets a little easier in that light. I have data. I have a chart. the chart is mostly feelings with axes, but still.",
      "stay for it sometime. the Reading Room, late afternoon. I'll save you the good chair. not my chair. the other good chair. there are two, and the difference matters, and I will not be explaining the difference because last time I explained it, it took twenty minutes and involved a diagram. just… trust me about the chair.",
    ],
    next: "menu",
  },
  "topic-rumor-deep": {
    expr: "thinking",
    lines: [
      "you're still not poking. okay. here's a true thing, since you collect those. I don't know if I can't leave, or if I just… never found a reason that outweighed this place. the library needed a librarian. then it needed a scientist. then it needed somebody to tell the Stacks to stop humming at 3am, which, for the record, they do in B-flat, and nobody knows why, and I've stopped — sorry. it always needs something. and I always—",
      "—sorry. that was almost a whole feeling, out loud, in public. the truth is: the door works. I've checked. I check it the way you check a stove. and then I go back to my books, and the books are warm, and the chair is right there. make of that what you will. the shelves already have. they have a whole section, apparently. I don't read it.",
    ],
    next: "menu",
  },
  "topic-compliment": {
    expr: "shy",
    lines: [
      "I— smart? me? I mean. objectively, there are charts. I made the charts. about other things. mostly other things. sorry, I don't… receive compliments in a standard format. there's a delay. like the joke thing. it's all one delay, I think.",
      "…thank you. I'm putting that on the shelf with the good bookmarks. that's the highest honor this library bestows. the shelf is small. the honor is not. sorry, that came out very formal. I practice formal when I'm flustered. it's a whole — thank you. just thank you.",
    ],
    next: "menu",
  },
  "topic-joke": {
    expr: "neutral",
    lines: [
      "“oh great, more homework”? …the library does assign homework, actually, the checkout cards have a whole — wait. that was a joke. that was a joke. I got it. eventually. there's a delay, with jokes, and with compliments, it's the same delay, I've timed it, it's about four seconds and one blink. sorry. ha. there it is.",
      "for the record, your homework is one book. your choice. due whenever. the fine for late return is carrying the grudge — the library's words, not mine. okay, partly mine. I wrote the card. I write all the cards. it's a problem, but it's a catalogued problem.",
    ],
    next: "menu",
  },
  "topic-penthouse": {
    expr: "shy",
    lines: [
      "my— you want to see where I live? it's just… okay, it's not just anything. it's a nerd's dream penthouse, and I built half of it, and I have been quietly waiting for someone to ask, which I realize now sounds — sorry. telescope. star charts. a game corner. my lab bench. a reading nest that has ended friendships over whose turn it is. one friendship. it recovered. mostly.",
      "the window looks over the plaza — portal glow, the VRFM tower, the whole district glittering. I watch the moon from there. the Moon, XVIII. Mikachu's card. it keeps me company, and I keep it catalogued, which is my love language, apparently. cataloguing things. sorry. that was — anyway. the window is very nice.",
      "come up. mind the staircase, it gets ideas. and… thank you. for asking like it's a place, and not a rumor. people usually ask about the rumor. you asked about the place. I noticed that. I notice most things. it's the whole — sorry. come up.",
    ],
    action: "unlock-penthouse",
    next: "menu",
  },
  "topic-gift": {
    expr: "shy",
    lines: [
      "I made you something. it's small. a pressed flower from the Conservatory, in a bookmark, with the glyph for “return” stamped on the back. so your place is always kept. in books. and… here. in the library. generally. sorry, I rehearsed this and it was shorter in rehearsal. the flower pressed beautifully, though. the pressing took nine days and one very patient dictionary.",
      "the flower is from a room that only exists on Tuesdays. don't worry about it. the library provides. I just… wanted you to have a piece of the place that isn't a due date. everything else I give people has a due date. it's an occupational hazard. this one doesn't. this one's just yours.",
    ],
    action: "give-gift",
    next: "menu",
  },
  "penthouse-hello": {
    expr: "excited",
    lines: [
      "you made it up the stairs. the staircase behaved — it does that for people it likes, it has a whole criteria, I've never cracked it, I think it might be about shoes. sorry. welcome to the penthouse, {name}. telescope's by the window. the lab bench is not a snack surface, Reese. the reading nest is first-come, first-napped.",
      "poke around, gently. everything up here is mine, and half of it hums. the good half. the other half hums too, but I've decided to be at peace with it.",
    ],
    next: "menu",
  },
  "goodbye": {
    expr: "neutral",
    lines: [
      "okay. go be a Glitch out there. the shelves will keep your place — they keep everyone's place, it's literally their whole thing, but yours they keep with extra sparkle. I checked. there's a note. I didn't write the note. the shelves wrote the note. I just… read it twice. for cataloguing purposes.",
      "come back soon. the library changes, but the chair by the lamplight — that one's patient. so am I. mostly. I practiced that too. the patience, and the goodbye. both needed practice. sorry. goodbye. softly. goodbye.",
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
      { who: "ink", expr: "excited", text: "{name}. {name}, look — a seeker. okay. softly, so we don't startle it: it hums in questions. it's asking for a book, cover glyphs, from memory. I have the index memorized. I have it… Reese once offered to tattoo it on me, as a joke, I think it was a joke, I said maybe, which was not the answer either of us expected. sorry. the book. focus, Ink." },
      { who: "ink", expr: "thinking", text: "the hum says: first a crescent moon, then a wave, then a key. moon, wave, key. the order matters — glyphs are like sentences, rearrange them and you've said something else entirely, possibly something rude, I learned that the hard way in the Portal Alcove. sorry. pick the sequence that matches, and the Stacks will do the rest. no pressure. some pressure. the good kind." },
    ],
    options: [
      { glyphs: "☾ ≋ ⚷", correct: true },
      { glyphs: "☾ ⚷ ≋", correct: false },
      { glyphs: "★ ≋ ⚷", correct: false },
    ],
    wrong: "the visitor hums a gentle no — wrong order, wrong sky. Ink winces in sympathy. “again. gently. the index believes in you. I believe in you. the hum believes in you, I can tell by the harmonics, which is a real thing I can do and not something I made up just now to be encouraging. both. it's both.”",
    solved: [
      { who: "narration", text: "somewhere deep in the Stacks, a shelf sighs — and a book slides out on its own, moon-wave-key glowing soft on the cover. the tall visitor folds around it like a hug with too many elbows." },
      { who: "ink", expr: "excited", text: "that's the one. that's — do you know how long that book has been lost? neither do I. the dates are in a calendar with nine seasons, and I keep meaning to learn it, and then a staircase vanishes and it's a whole — sorry. long. it was lost a long time. and you found it. I'm logging this. in the good logbook. quietly, but with feeling." },
    ],
    logbook: "logbook: moon-wave-key, returned to the tall visitor. the Stacks hummed in a major key for an hour. — I.",
  },
  "glyph-small": {
    being: "the small visitor",
    intro: [
      { who: "narration", text: "a small visitor with approximately forty pockets is standing on the reading table, politely. every pocket contains a bookmark. none of them fit the book it is looking for." },
      { who: "ink", expr: "neutral", text: "oh, this one I know. forty pockets, all bookmarks, zero books. it's been looking since before the plaza had cobblestones, which, if you think about the cobblestone timeline — sorry. not now. it describes the cover by tapping. listen: star, star, door. two stars, then a door." },
      { who: "ink", expr: "thinking", text: "careful, though. there's a star-door-star in the index too, and it is a completely different book, about doors that dream. it's a lovely book. it's just not this book. sequence matters. sequence is… most things, honestly. I say that a lot. it's usually true. sorry. star, star, door." },
    ],
    options: [
      { glyphs: "★ ⚷ ★", correct: false },
      { glyphs: "★ ★ ⚷", correct: true },
      { glyphs: "✦ ★ ⚷", correct: false },
    ],
    wrong: "the small visitor checks three pockets, hopeful, then shakes its head so hard a bookmark falls out. Ink catches it. “close. so close. the index has a hundred star-books — a hundred and twelve, actually, I recounted in the spring, sorry — this one just isn't it. again. star, star, door.”",
    solved: [
      { who: "narration", text: "the reading table's open book turns its own pages — and there it is, tucked inside like it was always the bookmark: a small book, star-star-door on the cover. the visitor puts it in pocket number forty-one. the pocket was waiting." },
      { who: "ink", expr: "shy", text: "…it had a pocket ready. this whole time. okay. I'm not crying. the library is humid. the library is always humid, it's a known issue, I have a dehumidifier and a chart and neither of them — sorry. you found its book, {name}. forty pockets of hope, and you just… yeah. logbook. the good one. the one with the ribbon." },
    ],
    logbook: "logbook: star-star-door, returned to the small visitor. pocket forty-one. the library is humid today. — I.",
  },
};
