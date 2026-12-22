// ============================================================
// NOX — emo vampire, runs the Rift Café, hosts open mic.
// Mikachu canon (Dec 22, 2026 02:44–45 EST): "an emo
// vampire that is giving Marceline vibes always singing and
// hosts an open mic there" + "She will run the cafe!" +
// name: Nox. Original design — do NOT copy any other
// vampire's gimmick (Mikachu Dec 22 04:02 EST: no
// drink-the-color-red, "I don't want to get sued").
//
// NOX ALCHEMY (Mikachu Dec 22 04:02 EST): she drinks
// DRAMA. Her drinks are made with MEMORIES. She can
// ALCHEMIZE GRIEF — people bring in whatever's heavy,
// she brews it into something warm, and they leave
// lighter. The coffee tarot reads what you brought in.
//
// Lines are DRAFT flavor (absurd + witty house style)
// for Mikachu to tweak. She sings sometimes: ♪ = sung.
// ============================================================

export const NOX_MAX = 10;

// Entry banner (non-modal): Nox greets you from behind the
// counter when you walk in. First-meet vs returning by
// rapport. Tapping it opens the full conversation.
export function noxEntryGreeting(rapport, glitchName) {
  const name = glitchName || "Glitch";
  if (!rapport?.met) {
    return "♪ ohhh, a new face in my café ♪ — counter's this way, darling. bring whatever's heavy. we brew that here.";
  }
  const level = rapport.level || 0;
  if (level >= 6) {
    return `♪ ${name}, my favorite regular-adjacent person ♪ your booth's warm, your song's still in my head.`;
  }
  if (level >= 3) {
    return `♪ ${name} returns to the Rift ♪ — sit anywhere, the candles missed you.`;
  }
  return "♪ welcome back to the Rift, darling ♪ counter's open, mic's warm.";
}

// Node shape mirrors Regular Mika / Ink VN:
// { expr, lines, choices?, next?, end?, action? }
// choice: { label, goto, affinity? }
// expr: neutral (sleepy) / happy (music notes) / excited
// (star eyes) / shy (blush) / thinking / startled
export const NOX_NODES = {
  "first-0": {
    expr: "happy",
    lines: [
      "♪ welcome to the Rift, little Glitch, welcome to the Rift ♪ — oh. hi. sorry. i sing the greetings here. house rules. my house, my rules.",
    ],
    next: "first-1",
  },
  "first-1": {
    expr: "neutral",
    lines: [
      "i'm Nox. i run this café. fun fact: i was royalty in my realm. crowns, thrones, dramatic capes, the whole haunted package. and all i ever dreamed about was owning a cozy little café.",
      "then i heard about the Mikaverse — a universe made out of love and acceptance, where everyone has a place to be themselves and follow their dreams. so i abdicated to a candlelit counter. best trade in royal history.",
      "here's the house secret, darling: people walk in carrying grief, drama, memories they can't set down. i alchemize all of it. grief goes in heavy, comes out warm. you drink, you breathe, you leave lighter than you came. that's the whole menu, really. the coffee's just the delivery system.",
    ],
    next: "menu",
  },
  "hello-new": {
    expr: "happy",
    lines: ["♪ {name} in the Rift again ♪ — counter or booth tonight, darling? both come with my singing. no refunds on the singing."],
    next: "menu",
  },
  "hello-friend": {
    expr: "excited",
    lines: [
      "{name}! ♪ my favorite almost-regular ♪ — i saved you the good candle. the one that doesn't gossip. the other candle gossips. mine just vibes.",
    ],
    next: "menu",
  },
  "hello-close": {
    expr: "shy",
    lines: [
      "oh good, it's you. ♪ the café hums a little sweeter when you're in it ♪ — that was supposed to be an inside thought. the helpers heard it too. they're thrilled. you're family now, apparently. good. i like my friends close and my café cozy.",
    ],
    next: "menu",
  },
  menu: {
    expr: "neutral",
    lines: ["so. what'll it be, darling? drinks, songs, or secrets? i do all three badly at this hour."],
    choices: [
      { label: "🎤 sign me up for open mic", goto: "openmic-0" },
      { label: "tell me about open mic night", goto: "openmic-about", affinity: 1 },
      { label: "sing me something", goto: "sing", affinity: 1 },
      { label: "a vampire runs a café??", goto: "vampire-cafe", affinity: 1 },
      { label: "what do you drink, exactly?", goto: "owners-pick", affinity: 1 },
      { label: "your fang grin is adorable btw", goto: "compliment", affinity: 1 },
      { label: "just vibing, thanks", goto: "vibe", end: true },
    ],
  },
  "openmic-about": {
    expr: "happy",
    lines: [
      "open mic is my baby. ♪ bring a song, bring a poem, bring a dramatic reading of your grocery list ♪ — the Rift amplifies sincerity and mutes cringe. mostly. the booth judges a little.",
      "sign up with me, pick a vibe, i harmonize. the tiny helpers run the world's smallest spotlight. that's the deal: nobody performs alone in my café. everyone has a place here, everyone gets to be themselves. that's the whole point of the place, honestly.",
    ],
    next: "menu",
  },
  sing: {
    expr: "happy",
    lines: [
      "♪ ohhh, the Rift hums low and the candles lean in, and the night pours coffee for the ones who stay in ♪",
      "that's the café song. i wrote it back when i was royalty and dreaming about this place. the tiny helpers know all the harmonies. there's a verse about the pastry case but it makes the candles cry, so. abridged version.",
    ],
    next: "menu",
  },
  "vampire-cafe": {
    expr: "thinking",
    lines: [
      "i was royalty, darling. empires, thrones, a crown that weighed more than my bass. and every night i dreamed the same dream: a cozy café, warm cups, somebody singing off-key in the corner.",
      "then word reached my realm about the Mikaverse — made out of love and acceptance, a place where everyone gets to be themselves and follow their dreams. so i followed mine here. the tiny helpers followed me. they do that. they're very loyal and extremely small.",
      "so yes. vampire café. but i don't do the blood thing, darling — so last millennium, and honestly? boring. i drink drama. secondhand, firsthand, group-chat screenshots with the names scratched out. your mess is my vintage.",
      "and grief? grief i alchemize. somebody walks in carrying a loss they can't put down, i brew it into something warm and drinkable, and they leave carrying it differently. lighter. that's the real house specialty. the helpers bus the tiny tables. nobody has to be awake at a reasonable hour. it's perfect. next question.",
    ],
    next: "menu",
  },
  "owners-pick": {
    expr: "thinking",
    lines: [
      "me? i drink drama, darling. yours, mine, the booth's — somebody's always bringing a fresh batch. i sip the story so you don't have to keep swallowing it.",
      "the drinks themselves are made with memories. a first laugh, a last summer, the kitchen you grew up in — steamed, sweetened, served warm. tastes like a song you almost remember. the Velvet Rift Roast is exactly that, if you want the owner's pick.",
      "or order the coffee tarot. the foam reads whatever you carried in here — grief, hope, that text you shouldn't send. i do the dramatic voice. centuries of practice. the foam fears me, respectfully.",
    ],
    choices: [
      { label: "i brought something heavy, actually", goto: "heavy", affinity: 1 },
      { label: "just curious. carry on, queen", goto: "menu" },
    ],
  },
  heavy: {
    expr: "neutral",
    lines: [
      "then set it on the counter, darling. that's what the counter's for. ♪ heavy things, warm cups, nobody carries it alone in here ♪",
      "i can't make it disappear — alchemy doesn't work like that, and anybody who promises it does is selling something. but i can brew it into something you can hold. grief, steeped right, tastes like love that stayed. because that's what it is.",
      "sit. first cup's on the house. you leave lighter, or my name isn't Nox. …it is Nox. i checked. the helpers embroidered it on my apron.",
    ],
    next: "menu",
  },
  compliment: {
    expr: "startled",
    lines: ["— !!"],
    next: "compliment-2",
  },
  "compliment-2": {
    expr: "shy",
    lines: [
      "♪ oh no, oh no, the Glitch thinks i'm cute ♪ — that wasn't supposed to be out loud either. centuries old and still no composure. thank you, darling. sit closer to the counter.",
    ],
    next: "menu",
  },
  vibe: {
    expr: "happy",
    lines: ["♪ vibing in the Rift, vibing in the Rift ♪ — correct. this universe runs on love and acceptance, darling, and vibing is a valid dream. the candles approve. i approve."],
    end: true,
  },

  // ---------- OPEN MIC ----------
  "openmic-0": {
    expr: "excited",
    lines: [
      "YES. ♪ a performer approaches the mic ♪ — okay darling, house rules: pick a vibe, i harmonize, the café does the rest. what are we feeling?",
    ],
    choices: [
      { label: "🌙 sleepy moon ballad", goto: "perform-moon" },
      { label: "🦇 emo banger (fang energy)", goto: "perform-emo" },
      { label: "☕ cozy café croon", goto: "perform-cozy" },
      { label: "actually, stage fright. rain check", goto: "openmic-raincheck" },
    ],
  },
  "openmic-raincheck": {
    expr: "neutral",
    lines: [
      "rain check granted, no questions asked. ♪ the mic will wait, the mic is patient, the mic has seen things ♪ — booth's warm when you're ready.",
    ],
    next: "menu",
  },
  "perform-moon": {
    expr: "happy",
    lines: [
      "♪ and the moon leans down to the café light, and the Rift hums soft through the almost-night ♪ — that's you. that's your voice. keep going, darling, i've got the harmony.",
      "♪ …and we stay, and we stay, and the candles sway ♪",
    ],
    next: "perform-moon-crowd",
    action: "open-mic-performed",
    vibe: "sleepy moon ballad",
  },
  "perform-moon-crowd": {
    expr: "shy",
    lines: [
      "the candles are swaying. the tiny helpers are holding their tiny cups up like lighters. somebody's pretending they're not crying into their mug. they are. it's fine. it's beautiful.",
      "you did that, {name}. ♪ first of many, if i have anything to say about it ♪",
    ],
    next: "menu",
    affinityOnArrive: 1,
  },
  "perform-emo": {
    expr: "excited",
    lines: [
      "♪ FANGS OUT, HEARTS OPEN, WE'RE AWAKE AT THE WRONG HOURS ♪ — YES. louder, darling, the cobblestones outside are headbanging. i can hear them. they're stone. that's how hard you're going.",
      "♪ we don't sleep, we smolder, we order another round ♪",
    ],
    next: "perform-emo-crowd",
    action: "open-mic-performed",
    vibe: "emo banger",
  },
  "perform-emo-crowd": {
    expr: "excited",
    lines: [
      "the pastry case is rattling. the tiny helpers are moshing at a scale of about two inches. somewhere, a gargoyle just felt seen.",
      "iconic, {name}. ♪ the mic fears you now, respectfully ♪",
    ],
    next: "menu",
    affinityOnArrive: 1,
  },
  "perform-cozy": {
    expr: "happy",
    lines: [
      "♪ warm cup, warm light, nowhere else to be tonight ♪ — oh that's lovely. that's the café in one line. i'm stealing it. i'm the owner, i can steal. it's in the bylaws i just made up.",
      "♪ refills are free and so are we ♪",
    ],
    next: "perform-cozy-crowd",
    action: "open-mic-performed",
    vibe: "cozy café croon",
  },
  "perform-cozy-crowd": {
    expr: "shy",
    lines: [
      "the whole café just exhaled at once. the tiny helpers have fallen asleep in a teacup, stacked. even the menu board looks relaxed, and that thing is chalk and anxiety.",
      "cozy suits you, {name}. ♪ same time next almost-closing? ♪",
    ],
    next: "menu",
    affinityOnArrive: 1,
  },
};

export function noxGreetingNode(rapport) {
  if (!rapport?.met) return "first-0";
  const level = rapport.level || 0;
  if (level >= 6) return "hello-close";
  if (level >= 3) return "hello-friend";
  return "hello-new";
}
