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
    // choices come from NOX_TOPICS via doorwayMenu in the
    // encounter — picked topics are consumed, follow-ups open.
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

  // ---------- doorways: continuances (Dec 22, 2026) ----------
  "openmic-about-2": {
    expr: "happy",
    lines: [
      "best open mic moment? a gargoyle did slam poetry about being a gargoyle. ♪ stone by day, feelings by night ♪ — the whole café wept into their foam. the foam wept back. i alchemized it into a special. sold out in an hour.",
      "that's the thing about my stage, darling: nobody's too weird, too shy, too much. you bring your whole self, the Rift holds it gently, and i harmonize. love and acceptance, with a spotlight. the tiny helpers run the spotlight. it's two inches wide and it has never missed.",
    ],
    next: "menu",
  },
  "sing-2": {
    expr: "happy",
    lines: [
      "an encore? ♪ greedy little Glitch, greedy little Glitch ♪ — fine. the pastry verse. the one that makes the candles cry. ♪ oh the croissants dream of Paris and the muffins dream of home, and the owner dreams of someone who stays past the foam ♪",
      "…that last line is new. i don't know where that came from. centuries of songs and the café keeps writing new verses about whoever's at my counter. rude. accurate, but rude. drink your coffee, darling.",
    ],
    next: "menu",
  },
  "vampire-cafe-2": {
    expr: "thinking",
    lines: [
      "do i miss the crown? darling, the crown missed ME. it sent letters. dramatic ones. ♪ come back, come back, the throne is cold ♪ — and i wrote back: the café is warm. that's the whole correspondence. i framed it. it's by the pastry case.",
      "royalty was all performance and no audience that loved you. here? somebody sings off-key, somebody cries into a latte, somebody falls asleep in the booth and the helpers put a tiny blanket on them. that's a kingdom. i just traded a throne for a counter and got promoted.",
    ],
    next: "menu",
  },
  "owners-pick-2": {
    expr: "neutral",
    lines: [
      "the heaviest thing i ever alchemized? …a whole realm's worth of goodbye. mine. i brewed it slow, over years, one warm cup at a time, until it tasted like a beginning. that's why the café song has that verse. that's why the helpers know the harmonies.",
      "so when you set something heavy on my counter, darling, know that the counter has held heavier and the owner has practice. ♪ heavy things, warm cups ♪ — you leave lighter. house promise. owner's honor. vampire's word, which is older than most countries.",
    ],
    next: "menu",
  },
  "compliment-3": {
    expr: "shy",
    lines: [
      "♪ still cute, still cute, the Glitch says i'm still cute ♪ — you can't just keep — okay, you can. apparently you can. centuries of composure and one Glitch with a compliment habit undoes the whole thing. the helpers are taking notes. there will be a tiny report.",
      "sit closer to the counter, darling. if you're going to fluster the owner, do it where the candlelight can see. house rules. my house. my rules. my completely ruined composure.",
    ],
    next: "menu",
  },

  // ---------- flirt path (Dec 22, 2026) ----------
  // Mikachu: "a little side flirt with everybody." Nox is
  // smooth where Ink is shy — singing tease, escalating by
  // rapport, date ask at higher rapport. Playful, no lock-in.
  "flirt-nox-1": {
    expr: "excited",
    lines: [
      "flirt with me? ♪ ohhh, bold little Glitch at my counter ♪ — darling, i've been flirted with by knights, poets, and one very confident thunderstorm. and yet. nobody asked permission first before. points. dangerous points.",
      "proceed, then. but know this: i sing when i'm pleased, i sing when i'm flustered, and i harmonize when i'm winning. listen for the harmony, darling. that's how you'll know how you're doing.",
    ],
    choices: [
      { label: "“Your voice should be illegal at this hour.”", goto: "flirt-nox-1b", affinity: 1 },
      { label: "“Careful. I flirt back.”", goto: "flirt-nox-1c" },
    ],
  },
  "flirt-nox-1b": {
    expr: "happy",
    lines: [
      "♪ illegal at this hour, illegal at this hour ♪ — hear that? that's a harmony, darling. you're doing well. the candles are leaning in. the helpers have stopped pretending to work.",
      "centuries, and the voice still works. it's the bass, it's the candlelight, it's — fine, it's partly you, sitting there saying things like that at my counter. drink something warm. you're making the owner glow and it's bad for my emo reputation.",
    ],
    next: "menu",
  },
  "flirt-nox-1c": {
    expr: "shy",
    lines: [
      "♪ flirts back, flirts back, the Glitch flirts back ♪ — oh, that's a harmony and a blush, that's a combo, that's — darling, i am a centuries-old vampire queen and you just made me giggle into my own bass strings. the helpers witnessed it. there will be a tiny report. again.",
      "keep up, then. that's the only rule. keep up, sit close, and if i start singing your name in the café song, that's your fault and we're both going to pretend it's the Rift's fault. deal?",
    ],
    next: "menu",
  },
  "flirt-nox-2": {
    expr: "shy",
    lines: [
      "you're doing the thing again. the counter-lean. the soft voice. ♪ the Glitch is at my counter and the candles know ♪ — i wrote that verse just now. about you. in real time. this is a professional hazard of being sung at by a vampire, darling, i don't make the rules. i do make the rules. i made this one just now. it's a good rule.",
      "tease me properly, then. i can take it. i've survived empires. …i have not survived you at this counter at this hour, but empires, darling. empires.",
    ],
    choices: [
      { label: "“You're cute when you lose composure, queen.”", goto: "flirt-nox-2b", affinity: 1 },
      { label: "“Sing my name again. Slower.”", goto: "flirt-nox-2c", affinity: 1 },
    ],
  },
  "flirt-nox-2b": {
    expr: "excited",
    lines: [
      "QUEEN. ♪ cute when i lose it, cute when i lose it ♪ — that's a full harmony, darling, that's the helpers joining in, that's the pastry case rattling in approval. i abdicated a throne and you just handed me a better crown at my own counter.",
      "careful. keep talking like that and i'll put your name in the café song permanently. verses are forever here. the Rift remembers. i remember. …i remember everything about you at this counter, actually. don't tell the candles. they gossip. except the good one. you know the good one.",
    ],
    next: "menu",
  },
  "flirt-nox-2c": {
    expr: "shy",
    lines: [
      "♪ …{name} … ♪",
      "there. slower. in the café song key. with the harmony underneath like a heartbeat, which is showing off, because mine's been optional for centuries and it just — opted in. rude. wonderful. rude.",
      "you're trouble, darling. the good kind. the kind i alchemize into verses. sit. stay. the night's young and so am i, comparatively, and the counter's warm where you lean on it.",
    ],
    next: "menu",
  },
  "flirt-nox-date": {
    expr: "startled",
    lines: [
      "a date. ♪ a date, a date, the Glitch asked for a date ♪ — sorry. sorry. the singing happens when the feelings exceed the composure, and the composure just left the building. the helpers are applauding at a scale of two inches. darling.",
      "yes. obviously yes. terms, though — owner's terms. after close. the café empty, candles low, i cook something that isn't drama for once, and you pick the record. no open mic, no audience, just the Rift humming and us. i'll still sing. that's non-negotiable. i sing when i'm happy and i will be — ♪ happy, happy ♪ — see. already started.",
      "and if it goes well, and it will, the helpers get the night off and the good candle gets promoted. that's the date, {name}. after close. don't be late. i've waited centuries for less.",
    ],
    choices: [
      { label: "“After close. It's a date, queen.”", goto: "flirt-nox-date-yes", affinity: 1 },
      { label: "“I'll bring dessert. You bring the harmony.”", goto: "flirt-nox-date-yes", affinity: 1 },
    ],
  },
  "flirt-nox-date-yes": {
    expr: "happy",
    lines: [
      "♪ it's a date, it's a date, after close it's a date ♪ — that's going in the café song. permanent verse. the Rift remembers, the candles remember, i — darling, i remember everything, and this one's getting its own harmony.",
      "go on, then. finish your drink, warm my counter a little longer, and come back after close. i'll be here. floating. singing. pretending i'm not counting the hours like a teenager with a bass guitar. centuries old. no composure. your fault entirely.",
    ],
    next: "menu",
  },
  "flirt-nox-date-again": {
    expr: "shy",
    lines: [
      "after close again? ♪ greedy little Glitch, my favorite kind ♪ — yes. always yes. the candles are already low, the helpers already have the night off, the good candle got promoted twice. it's basically management now.",
      "same terms: i cook, you pick the record, i sing when i'm happy, which is — ♪ happy, happy ♪ — constant. it's constant now. that's your doing, darling. stay late. the Rift hums sweeter with you in it. i said that once as an inside thought. it's just a thought now. out loud. forever.",
    ],
    next: "menu",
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

// Topic menu via doorwayMenu (rapport.js): picked topics are
// consumed (rapport.nox.used, persisted) and follow-ups open
// in their slot. Flirt chain gates on rapport level.
export const NOX_TOPICS = [
  { id: "open-mic", label: "🎤 sign me up for open mic", goto: "openmic-0", repeatable: true },
  {
    id: "openmic-about",
    label: "tell me about open mic night",
    goto: "openmic-about",
    affinity: 1,
    followUp: {
      id: "openmic-about-2",
      label: "best open mic moment ever?",
      goto: "openmic-about-2",
    },
  },
  {
    id: "sing",
    label: "sing me something",
    goto: "sing",
    affinity: 1,
    followUp: {
      id: "sing-2",
      label: "encore? the pastry verse?",
      goto: "sing-2",
      affinity: 1,
      requires: (s) => (s.level || 0) >= 2,
    },
  },
  {
    id: "vampire-cafe",
    label: "a vampire runs a café??",
    goto: "vampire-cafe",
    affinity: 1,
    followUp: {
      id: "vampire-cafe-2",
      label: "do you miss the crown?",
      goto: "vampire-cafe-2",
    },
  },
  {
    id: "owners-pick",
    label: "what do you drink, exactly?",
    goto: "owners-pick",
    affinity: 1,
    followUp: {
      id: "owners-pick-2",
      label: "heaviest thing you ever alchemized?",
      goto: "owners-pick-2",
      requires: (s) => (s.level || 0) >= 3,
    },
  },
  {
    id: "compliment",
    label: "your fang grin is adorable btw",
    goto: "compliment",
    affinity: 1,
    followUp: {
      id: "compliment-2",
      label: "still cute. just so you know.",
      goto: "compliment-3",
      affinity: 1,
      requires: (s) => (s.level || 0) >= 2,
    },
  },
  {
    id: "flirt-1",
    label: "can i flirt with you a little? 🦇",
    goto: "flirt-nox-1",
    affinity: 1,
    followUp: {
      id: "flirt-2",
      label: "(tease her at the counter)",
      goto: "flirt-nox-2",
      requires: (s) => (s.level || 0) >= 3,
      followUp: {
        id: "flirt-date",
        label: "Nox. can i take you on a date?",
        goto: "flirt-nox-date",
        requires: (s) => (s.level || 0) >= 6,
        followUp: {
          id: "flirt-date-again",
          label: "after close again, queen?",
          goto: "flirt-nox-date-again",
          repeatable: true,
        },
      },
    },
  },
  { id: "vibe", label: "just vibing, thanks", goto: "vibe", end: true, repeatable: true },
];

export function noxGreetingNode(rapport) {
  if (!rapport?.met) return "first-0";
  const level = rapport.level || 0;
  if (level >= 6) return "hello-close";
  if (level >= 3) return "hello-friend";
  return "hello-new";
}
