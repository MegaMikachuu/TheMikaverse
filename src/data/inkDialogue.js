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

  // ---------- desk introduction (Dec 22, 2026) ----------
  // Mikachu: Ink pops up from behind her desk when you first
  // come in — "oh hey, new face" — and orients the player:
  // what the Grudge is, explore rooms, talk to her, find
  // things. Returning greetings change with rapport tier.
  "desk-first-1": {
    expr: "startled",
    lines: [
      "oh — hey. new face. sorry, I was under the desk, there's a drawer that only opens from underneath, which is either a design flaw or a security feature, I've gone back and forth — sorry. hi. I'm Ink. I run the Grudge. and live here. both. the commute is zero minutes, I measured.",
      "you're {name}, right? the shelves whispered it. they do that. quietly. welcome to the Grudge Library — part school, part library, part portal doors, part… the building hasn't decided, and I've stopped asking it to, it just grows a staircase when it's embarrassed. mind how you enter, though. choices matter here. that's not a threat, it's just — the floor plan. emotionally.",
    ],
    next: "desk-first-2",
  },
  "desk-first-2": {
    expr: "neutral",
    lines: [
      "so, how this works, softly: poke around. Main Hall here, Reading Room through that arch, Portal Alcove if you're feeling brave, the Stacks up the ladder — mind the book that hums, it's friendly, it's just loud, for a book, it has main-character energy and no off switch. rooms appear and disappear. there's a door today that wasn't here yesterday. that's normal. for here. normal is load-bearing in this building, and the load is mostly grudges.",
      "and talk to me. I'm at this desk, or my nook in the Reading Room — green lamps, steaming drink, can't miss me, I am very findable, I have made myself findable on purpose. ask me things. help the visitors who look lost. find what's hiding. that's the whole… thing. explore, or come find me. both are correct. I checked.",
    ],
    choices: [
      { label: "“Your library is beautiful.”", goto: "first-compliment", affinity: 1 },
      { label: "“The shelves whisper about me?”", goto: "first-whisper" },
      { label: "“Nice to meet you, Ink. I'll explore.”", goto: "desk-explore" },
      { label: "“Wait — can I get a library card?”", goto: "card-start" },
    ],
  },
  "desk-explore": {
    expr: "neutral",
    lines: [
      "good. gently, though — some of the shelves are shy, one of the staircases has opinions, and the returns cart has been in a mood since Tuesday, which is odd because the library doesn't strictly have Tuesdays. I'll be at my desk, or the nook. the library will keep your place. it keeps everyone's place. yours it'll keep with sparkle. I can tell. sorry. go. explore. I'll be here. I'm always — I'm here.",
    ],
    end: true,
  },

  // Returning greetings, by rapport tier (affinity).
  "desk-hello-new": {
    expr: "neutral",
    lines: [
      "oh, hey. {name}. you came back. the shelves said you would, and I pretended not to believe them, for professionalism. the desk drawer still only opens from underneath. some things are forever. sorry. hi.",
      "explore, or talk? both are on the menu. the menu is mostly books. and questions. I have answers for some of the questions. the rest I have… notes. very thorough notes.",
    ],
    choices: [
      { label: "“Let's talk a while.”", goto: "menu" },
      { label: "“Just exploring today.”", goto: "desk-explore" },
    ],
  },
  "desk-hello-friend": {
    expr: "excited",
    lines: [
      "{name}. hi. hi. okay, softly, because the Stacks are listening and they gossip: I saved you the good chair. not my chair. the other good chair. there's a difference and I will not be explaining it, last time took twenty minutes and a diagram. sorry. you're here. that's the headline.",
      "what are we doing today? books? the shifting door? standing near the portal looking brave? I have notes for all three. the portal notes are mostly about posture. the door notes are mostly question marks. the book notes are — extensive. sorry. pick.",
    ],
    choices: [
      { label: "“Let's talk a while.”", goto: "menu" },
      { label: "“Just exploring today.”", goto: "desk-explore" },
    ],
  },
  "desk-hello-close": {
    expr: "shy",
    lines: [
      "…{name}. sorry, I heard the door and I — the shelves do a thing now, when it's you. a little hum, in a major key. I've logged it. twice. for science. it's not science, it's just… you come back, and the building notices, and I notice the building noticing, and then I have to sit with that. hi. I'm glad you're here. that's the whole report.",
      "desk or nook today? or the penthouse, if the staircase is behaving — it behaves for you, it has criteria, I still haven't cracked it, I think it might be about shoes. sorry. whatever you pick. I'm — yeah. pick.",
    ],
    choices: [
      { label: "“Let's talk a while.”", goto: "menu" },
      { label: "“Just exploring today.”", goto: "desk-explore" },
    ],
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
  // ---------- library card mini-game (Dec 22, 2026) ----------
  // "obvs we need a lil mini game for making a library card"
  // Ink issues it herself: design, color, three questions,
  // a stamping ceremony. Choices carry cardPick values the
  // encounter collects; "issue-card" saves it to the profile.
  "card-start": {
    expr: "excited",
    lines: [
      "a library card. you want — okay. okay, softly, because I take this very seriously and the shelves can tell: every reader of the Grudge gets a card. I make them myself. I have a stamp. I have several stamps. the ceremony is small but it is a ceremony, {name}, I will not be rushed through the ceremony.",
      "first: the design. three options, all cute, all sparkly, choose with your heart. the Moon card — sleepy crescent, tiny stars, very XVIII, she has eyelashes, I gave the moon eyelashes and I stand by it. the Portal card — a little purple door with a glow and a doormat that says mind how you enter. and the Stacks card — endless shelves, one book humming, a ladder going nowhere in particular. I drew all three. I redrew the Stacks one eleven times. the shelves kept moving. sorry. pick.",
    ],
    choices: [
      { label: "☾ The Moon card", goto: "card-color", cardPick: { field: "design", value: "moon" } },
      { label: "✦ The Portal card", goto: "card-color", cardPick: { field: "design", value: "portal" } },
      { label: "▦ The Stacks card", goto: "card-color", cardPick: { field: "design", value: "stacks" } },
    ],
  },
  "card-color": {
    expr: "neutral",
    lines: [
      "good. good choice. they're all good choices, I designed them, but yours is — yes. now the color. the card gets your color, the way your sigil does. purple, gold, emerald, or midnight black. choose carefully. or don't. the library respects both. I respect both. the stamp respects neither, the stamp is impartial, that's its whole — sorry. color.",
    ],
    choices: [
      { label: "Glitch Purple", goto: "card-q1", cardPick: { field: "color", value: "purple" } },
      { label: "Portal Gold", goto: "card-q1", cardPick: { field: "color", value: "gold" } },
      { label: "Emerald Moon", goto: "card-q1", cardPick: { field: "color", value: "emerald" } },
      { label: "Midnight Black", goto: "card-q1", cardPick: { field: "color", value: "black" } },
    ],
  },
  "card-q1": {
    expr: "thinking",
    lines: [
      "now the questions. they're for the card, and also for me, and also for the shelves, who are absolutely listening, the shelves have no boundaries, it's a whole thing. question one: your book vibe. if I handed you a book right now — no title, just a feeling and a suspicious amount of glitter — what feeling do you want?",
    ],
    choices: [
      { label: "“Spooky and sapphic.”", goto: "card-q2", cardPick: { field: "vibe", value: "spooky & sapphic" } },
      { label: "“Cozy, with tea.”", goto: "card-q2", cardPick: { field: "vibe", value: "cozy, with tea" } },
      { label: "“Unhinged. Surprise me. Ruin my sleep schedule.”", goto: "card-q2", cardPick: { field: "vibe", value: "unhinged, sleep schedule: ruined" } },
      { label: "“Make me cry in a good way.”", goto: "card-q2", cardPick: { field: "vibe", value: "cry in a good way" } },
    ],
  },
  "card-q2": {
    expr: "thinking",
    lines: [
      "noted. catalogued. question two, and I need you to answer carefully, because this is a library and the shelves are right there: for emergencies — do you dog-ear pages?",
      "there's no wrong answer. there is a monitored answer. the bookmarks are listening and they have feelings and one of them is a pressed flower, so. carefully. softly. the truth, {name}.",
    ],
    choices: [
      { label: "“Never. I have bookmarks. Plural.”", goto: "card-q3", cardPick: { field: "dogEar", value: "dog-earing: never (bookmarks: plural)" } },
      { label: "“Only in emergencies. Real ones.”", goto: "card-q3", cardPick: { field: "dogEar", value: "dog-earing: emergencies only (monitored)" } },
      { label: "“I dog-ear with my whole chest.”", goto: "card-q3", cardPick: { field: "dogEar", value: "dog-earing: with whole chest (shelves notified)" } },
      { label: "“I use a receipt like a goblin.”", goto: "card-q3", cardPick: { field: "dogEar", value: "bookmark: one (1) receipt, goblin-style" } },
    ],
  },
  "card-q3": {
    expr: "neutral",
    lines: [
      "…okay. the shelves have accepted your answer. one of them sighed, but it was a fond sigh. probably. question three: your reading position. be honest, the card can tell. goblin crouch? upside down? or normal — and I will know if you're lying about normal, nobody reads normal, normal is a rumor the chairs started.",
    ],
    choices: [
      { label: "“Goblin crouch. Obviously.”", goto: "card-q4", cardPick: { field: "position", value: "reading position: goblin crouch" } },
      { label: "“Upside down, legs on the wall.”", goto: "card-q4", cardPick: { field: "position", value: "reading position: upside down" } },
      { label: "“Normal. (Lying.)”", goto: "card-q4", cardPick: { field: "position", value: "reading position: 'normal' (unverified)" } },
      { label: "“In bed, book on my face.”", goto: "card-q4", cardPick: { field: "position", value: "reading position: book-on-face" } },
    ],
  },
  "card-q4": {
    expr: "shy",
    lines: [
      "last one, and it's the Grudge's own question, so, softly: what's a grudge you're carrying? small ones count. the library shelves them all — that's the whole… that's the name. that's why it's called that. probably. the records disagree, but the shelves don't.",
    ],
    choices: [
      { label: "“A tiny one. Pocket-sized.”", goto: "card-stamp", cardPick: { field: "grudge", value: "one (1) pocket-sized grudge" } },
      { label: "“A big one. Load-bearing.”", goto: "card-stamp", cardPick: { field: "grudge", value: "one (1) load-bearing grudge" } },
      { label: "“I'm putting mine down.”", goto: "card-stamp", cardPick: { field: "grudge", value: "grudge: being put down, gently" } },
    ],
  },
  "card-stamp": {
    expr: "excited",
    lines: [
      "perfect. perfect answers. all of them. now — the ceremony. stand there. no, there. the light's better. I stamp it three times: once for the library, once for the shelves, and once for… me. so I remember. I would remember anyway. the stamp is for the record. the record is for the — sorry. stamping now. softly. with feeling.",
      "…there. member of the Grudge Library. number and everything. your place is kept, {name}. in the catalogue, on the shelf, at the desk. look at it. I made the corners round. round corners are kinder. that's not data, that's just — I like them. look.",
    ],
    action: "issue-card",
    choices: [
      { label: "“It's beautiful, Ink.”", goto: "card-done", affinity: 1 },
      { label: "“I'm official now.”", goto: "card-done" },
    ],
  },
  "card-done": {
    expr: "shy",
    lines: [
      "you were official before. now it's documented. there's a difference and the difference is a stamp. keep it safe — and if you ever want to look at it, ask me at the desk. I'll pretend I don't have it memorized. I have it memorized. sorry. welcome to the Grudge, properly.",
    ],
    next: "menu",
  },
  "card-view": {
    expr: "neutral",
    lines: [
      "your card? of course. I keep a copy in the ledger, and the ledger keeps a copy of me, we're even. here — member in good standing. the shelves approve. I can tell by the hum. it's in a major key today.",
    ],
    action: "view-card",
    next: "menu",
  },
  "desk-hello-friend-card": {
    expr: "excited",
    lines: [
      "{name}. hi. hi. card-carrying member of the Grudge, look at you. I saw the shelves do the little hum. they do that for members. and for you specifically, which is — the data is confounded, I can't separate the variables, I've stopped trying. sorry. you're here. that's the headline.",
      "what are we doing today? books? the shifting door? standing near the portal looking brave? your card gets you into all of it. it got you in before, too, but now there's documentation. and a stamp. I did the stamp. softly. with feeling.",
    ],
    choices: [
      { label: "“Let's talk a while.”", goto: "menu" },
      { label: "“Just exploring today.”", goto: "desk-explore" },
    ],
  },

  // ---------- doorways: continuances (Dec 22, 2026) ----------
  // Picked topics are consumed; these deeper doorways open
  // in their place. No repeat loops (Mikachu 04:05 EST).
  "topic-library-2": {
    expr: "thinking",
    lines: [
      "the sabbatical rooms. okay. softly: when a room vanishes, I don't just write the card, I leave a chair where the door was. for when it comes back. rooms come back embarrassed, {name}. they need a minute and a chair. I've catalogued eleven returns and every single one of them — sorry. the chair works. that's the data.",
      "the Cartography Nook came back last month with a coastline it didn't have before. I didn't ask. you don't ask a room about its coastline. you shelve the maps and you let it be a little mysterious. that's librarianship. that's also just… friendship, honestly. with rooms. and people. sorry. that got deep for a Tuesday. there are no Tuesdays. it got deep anyway.",
    ],
    next: "menu",
  },
  "topic-books-2": {
    expr: "excited",
    lines: [
      "my favorite seeker? okay. softly, because the Stacks gossip: a being made entirely of bookmarks — forty pockets, no book. you might have met it. it waited so long for its book that the waiting became its whole — sorry. it has the book now. pocket forty-one. I think about that at night. the pocket was ready before the book was found. hope, with a filing system.",
      "that's the job, really. somebody lost a whole world, and the Grudge kept it safe, and I match the glyphs and hand it back. and then they fold around it like a hug with too many elbows, and I log it in the good logbook, and the library hums in a major key for an hour. I've measured the hum. it's a real measurement. it's also just joy, with a frequency. sorry. both things.",
    ],
    next: "menu",
  },
  "topic-building-2": {
    expr: "thinking",
    lines: [
      "the exploding vetoes. okay. one: a portal door that only opened into last Thursday. two: a snack that refilled itself, which sounds perfect, and was, until it achieved opinions. three: classified. Mikachu knows. Reese knows. the Debug Bar has a scorch mark shaped like a heart and nobody will explain it to me, which is — sorry. I explained it to myself. I have a diagram. it's mostly heart.",
      "…I wouldn't trade it. the vetoes, the snacks, the 3am ideas. she dreams it, I blueprint it, Reese makes it glow. somewhere in there is the whole Verse, getting built by three people who love each other and a snack budget. that's the lab report. I keep writing that lab report. it's a good lab report.",
    ],
    next: "menu",
  },
  "topic-joke-2": {
    expr: "excited",
    lines: [
      "a joke. for me. okay. I'm ready. there's no delay this time, I've been practicing, I did drills with the reading lamp, the lamp is very — sorry. go. tell me the joke. softly. the shelves are listening and they have no chill about punchlines, one of them laughs in B-flat, it's a whole — go. I'm ready. I'm so ready.",
      "…I laughed before the punchline, didn't I. that's the delay running backwards. new record. log it. the homework is still one book, by the way. your choice. due whenever. the fine is still the grudge. some things are forever, {name}. the fine, the lamp, me laughing early. forever.",
    ],
    next: "menu",
  },
  "topic-compliment-2": {
    expr: "shy",
    lines: [
      "smart AND cute. dangerous combo. that's — that's a whole sentence, about me, in that order. I need to sit down. I am sitting down. I need to sit down more. sorry. the delay. you know about the delay. it's working overtime right now.",
      "…for the record, and the record is very thorough: you're the dangerous one. you walk in, the shelves hum in a major key, and I forget which drawer opens from underneath. it's the left one. I know it's the left one. I forgot anyway. that's your fault. I'm logging it. under your name. with sparkle. sorry. thank you. both. somehow both.",
    ],
    next: "menu",
  },
  "topic-rumor-2": {
    expr: "shy",
    lines: [
      "golden hour, again? you remember the chair thing. the good chair. not my chair. the other good chair. you've been — okay. softly: the light does the thing at the same time every day, and I save the chair, and lately I save it… pointedly. in your direction. the chair has noticed. the chair is smug about it. chairs get smug, it's a known issue, I have a chart.",
      "stay for it. that's all. stay for the light and the dust spelling nothing and the lamps at reading volume. I'll be there. I'm always — I'll be there on purpose this time. there's a difference. I'm learning the difference. sorry. stay.",
    ],
    next: "menu",
  },

  // ---------- flirt path (Dec 22, 2026) ----------
  // Mikachu: "a little side flirt with everybody." Playful,
  // escalating by rapport; Ink's love arc stays later and
  // earned — this is shy blush energy, no canon lock-in.
  "flirt-ink-1": {
    expr: "startled",
    lines: [
      "flirt. with me. a little. okay. okay okay okay. softly. I need to — the glasses are fogging. that's not a metaphor, the glasses are literally fogging, there's a temperature differential and it's me, I'm the differential. sorry. yes. flirt. a little. proceed. gently. I'm new at being proceeded at.",
      "…for the record, nobody flirts with the librarian. they flirt with the concept of the library, which is different, and honestly a little insulting to both of us. you asked first. you asked permission. I'm putting that on the good shelf. with the bookmarks. that's the highest honor. you already knew that. sorry. flirt. go. I'm — yeah. go.",
    ],
    choices: [
      { label: "“Has anyone told you the glasses do it for them?”", goto: "flirt-ink-1b", affinity: 1 },
      { label: "“I'll go easy. This time.”", goto: "flirt-ink-1c" },
    ],
  },
  "flirt-ink-1b": {
    expr: "shy",
    lines: [
      "the glasses. THE GLASSES. okay. they're gold, they're round, they slide down when I'm thinking, which is always, so they live halfway down my nose like they're considering leaving, and you — sorry. you noticed the glasses. specifically. out loud. in the library. in front of the shelves.",
      "the shelves are humming. I can hear them. major key. B-flat laugh shelf is losing it. I'm going to be normal about this. I'm going to shelve something. everything is shelved. I'm going to shelve it again. that's maintenance. it's also joy. we covered this. sorry. thank you. the glasses say thank you. they're fogging again. it's a whole system.",
    ],
    next: "menu",
  },
  "flirt-ink-1c": {
    expr: "shy",
    lines: [
      "easy. this time. THIS TIME. so there's a next time, and a difficulty curve, and I'm — sorry. I blueprint things. I just blueprinted a flirt escalation chart in my head. it has axes. the axes are feelings. the feelings have footnotes. this is your fault. I'm logging it under your name, with sparkle, next to the other thing.",
      "…come back and not go easy. softly. whenever. I'll have the glasses cleaned. for visibility. and courage. mostly courage. sorry. go. explore. I'll be here. being normal. (I will not be normal.)",
    ],
    next: "menu",
  },
  "flirt-ink-2": {
    expr: "shy",
    lines: [
      "you're doing the voice. the soft one. you only do the soft one at the desk, and at the nook, and — I've logged the locations, {name}, I log everything, it's a problem, it's catalogued — the soft voice has a radius and I'm inside it and the glasses are fogging on schedule. sorry. hi. continue. please. softly. continue.",
      "I practiced being teased. with the lamp. the lamp was very supportive and also, somehow, better at this than me. the lamp doesn't have a heart doing — this. whatever this tempo is. it's not reading volume. it's faster than reading volume. I have charts for reading volume. I have no chart for this. I'm making one. you're the data. sorry. you're very good data.",
    ],
    choices: [
      { label: "“You're cute when you're flustered.”", goto: "flirt-ink-2b", affinity: 1 },
      { label: "“Should I stop?”", goto: "flirt-ink-2c" },
    ],
  },
  "flirt-ink-2b": {
    expr: "excited",
    lines: [
      "cute when flustered. CUTE. WHEN. FLUSTERED. okay. so the fogging glasses, the rambling, the — the whole system failure is the appeal. that's… that's actually very on brand for this universe. love and acceptance, even the glitchy parts. especially the glitchy parts. sorry. that was almost profound. I'm flustered, profound happens.",
      "for the record: you're cute when you're teasing. there. I said it. out loud. in the library. the shelves heard. the B-flat shelf is harmonizing. I'm not taking it back, it's logged, it's in the good logbook, it's — sorry. it's true. that's the whole entry. it's true.",
    ],
    next: "menu",
  },
  "flirt-ink-2c": {
    expr: "neutral",
    lines: [
      "stop? no. softly: no. if I wanted you to stop I'd shelve you. that's a librarian threat, it means I'd put you somewhere quiet and visit you with snacks, which — sorry, that's not a threat, that's a date with extra steps. I hear it now. I hear how that sounded.",
      "keep going. at your pace. I'll keep up, or I'll ramble, and the rambling is — you said it's cute. it's logged. you can't unlog it. the logbook has a ribbon and everything. sorry. keep going, {name}.",
    ],
    next: "menu",
  },
  "flirt-ink-date": {
    expr: "startled",
    lines: [
      "a date. a DATE date. with me. Ink. the librarian. who lives in the library. who — sorry. sorry. the glasses. the fog. the whole system. give me a second. I'm having a feeling at full volume and the lamps are at reading volume and there's a mismatch and it's — okay. okay. softly. yes.",
      "yes. but — terms. librarian terms. golden hour. Reading Room. the good chair is yours, not my chair, the other good chair, and I will finally explain the difference, it takes twenty minutes and a diagram and you have to pretend the diagram is fascinating. it IS fascinating. then the telescope, if the staircase behaves. it behaves for you. it has criteria. I still think it's the shoes.",
      "and if the library grows a new room that day, we poke it. gently. together. that's the date. that's the whole date. books, light, a possible new room, and me, being normal about it. (I will not be normal about it. but I'll be there. on purpose. there's a difference and I'm learning it.)",
    ],
    choices: [
      { label: "“Golden hour. It's a date.”", goto: "flirt-ink-date-yes", affinity: 1 },
      { label: "“Twenty minutes on chair lore. Sold.”", goto: "flirt-ink-date-yes", affinity: 1 },
    ],
  },
  "flirt-ink-date-yes": {
    expr: "shy",
    lines: [
      "it's a date. I said yes and you said golden hour and the shelves are — the hum just changed key. I logged the old key. I'm logging the new one. this is the best data set I've ever — sorry. it's a date, {name}.",
      "don't be late. the light doesn't wait, but I do. I've had practice. waiting is — no. no, that came out sad and it's not sad. I wait for books to come home and rooms to come back and seekers to find their glyphs, and now I get to wait for golden hour with a person. a specific person. you. sorry. go. I'll save the chair. pointedly. in your direction.",
    ],
    next: "menu",
  },
  "flirt-ink-date-again": {
    expr: "shy",
    lines: [
      "golden hour again? the chair's saved. pointedly. the light's doing the thing, the dust is spelling nothing, beautifully, and I have a new diagram. it's about the telescope this time. it also takes twenty minutes. I have a type, apparently. the type is diagrams and you. sorry. that was — that was the whole sentence. diagrams and you.",
      "stay. that's the whole ask. stay for the light. I'll be here. on purpose. there's a difference, and I know the difference now, and the difference is you keep coming back. log that. I already did. with sparkle.",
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
// Doorways (Dec 22, 2026): picked topics are consumed
// (topicsSeen) and their followUp opens in the same slot —
// deeper, never a repeat. repeatable topics stay.
export const INK_TOPICS = [
  {
    id: "library-card",
    label: "“Can I get a library card?”",
    goto: "card-start",
    requires: (ink) => !ink.libraryCard,
  },
  {
    id: "library-card-view",
    label: "“Can I see my library card?”",
    goto: "card-view",
    requires: (ink) => Boolean(ink.libraryCard),
    repeatable: true,
  },
  {
    id: "library",
    label: "“How does the library change?”",
    goto: "topic-library",
    followUp: {
      id: "library-2",
      label: "“What happens when a room comes back?”",
      goto: "topic-library-2",
    },
  },
  {
    id: "books",
    label: "“Tell me about the untranslatable books.”",
    goto: "topic-books",
    followUp: {
      id: "books-2",
      label: "“Who's your favorite seeker?”",
      goto: "topic-books-2",
    },
  },
  {
    id: "building",
    label: "“What do you build with Mikachu?”",
    goto: "topic-building",
    followUp: {
      id: "building-2",
      label: "“Tell me about the exploding vetoes.”",
      goto: "topic-building-2",
    },
  },
  { id: "recommend", label: "“Book recommendations?”", goto: "topic-recommend", repeatable: true },
  {
    id: "rumor",
    label: "“Is it true you can't leave?”",
    goto: "topic-rumor",
    followUp: {
      id: "rumor-golden-2",
      label: "“Save me the good chair at golden hour?”",
      goto: "topic-rumor-2",
      requires: (ink) => ink.affinity >= 3,
    },
  },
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
  {
    id: "compliment",
    label: "“You're really smart, Ink.”",
    goto: "topic-compliment",
    affinity: 1,
    followUp: {
      id: "compliment-2",
      label: "“Smart AND cute. Dangerous combo.”",
      goto: "topic-compliment-2",
      affinity: 1,
      requires: (ink) => ink.affinity >= 2,
    },
  },
  {
    id: "joke",
    label: "(joke) “Oh great, more homework.”",
    goto: "topic-joke",
    followUp: {
      id: "joke-2",
      label: "“I have another joke. Ready?”",
      goto: "topic-joke-2",
    },
  },
  {
    // Flirt path: compliment → tease → date, by rapport.
    id: "flirt-1",
    label: "“Can I flirt with you a little?”",
    goto: "flirt-ink-1",
    affinity: 1,
    followUp: {
      id: "flirt-2",
      label: "(tease her, softly)",
      goto: "flirt-ink-2",
      requires: (ink) => ink.affinity >= 3,
      followUp: {
        id: "flirt-date",
        label: "“Ink. Can I take you on a date?”",
        goto: "flirt-ink-date",
        requires: (ink) => ink.affinity >= 6,
        followUp: {
          id: "flirt-date-again",
          label: "“Golden hour again? Same chairs?”",
          goto: "flirt-ink-date-again",
          repeatable: true,
        },
      },
    },
  },
  { id: "goodbye", label: "“I should get going.”", goto: "goodbye", repeatable: true },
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
