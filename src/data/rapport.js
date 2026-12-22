// ============================================================
// RAPPORT — place characters remember you (Dec 22, 2026).
// Mikachu's direction: "Everybody you'll be able to build a
// rapport with and they'll remember you and your interactions
// will change based on that." Saved with the Glitch profile
// (progress.rapport in mikaverse-save-v1), one entry per
// character id: { met, level, visits, firstMetAt, lastVisitAt }.
//
// Ink is wired fully now (level mirrors her VN affinity).
// Reese (Debug Bar), Shoshana, and the Rift Café staff are
// REGISTRY STUBS ONLY — no invented canon or dialogue. When
// Mikachu supplies their lines/places, wire them the same
// way Ink is wired: recordRapportVisit on entry, greetings
// picked by rapportTier(level).
//
// DIALOGUE DOORWAYS (Mikachu, Dec 22, 2026 04:05 EST):
// "when you click a response that response should go away
// and a continuance response should open up... doorways to
// move the conversation ahead." So a picked topic is
// CONSUMED (its id lands in entry.used / ink.topicsSeen,
// persisted) and its followUp topic takes its slot in the
// menu — deeper, never a repeat loop. Topic shape:
//   { id, label, goto, affinity?, requires?(state),
//     repeatable?, followUp? }
// followUp is another topic object (chains as deep as you
// write). A topic with no followUp simply leaves the menu
// once used, unless repeatable (goodbye, open mic…).
// doorwayMenu(topics, usedIds, state) builds the live menu
// for any character — Ink + Nox now, Reese/Underwriter next.
// Flirt paths are just doorway chains gated by rapport:
// compliment → tease → date ask (playful, no canon lock-in).
// ============================================================

export const RAPPORT_MAX = 10;

export const RAPPORT_CHARACTERS = {
  ink: {
    id: "ink",
    name: "Ink",
    place: "The Grudge Library",
    status: "wired", // desk intro + tier greetings live
  },
  nox: {
    id: "nox",
    name: "Nox",
    place: "Rift Café",
    status: "wired", // runs the café; doorways + flirt live
  },
  reese: {
    id: "reese",
    name: "Reese", // display name pending Mikachu's rename ruling
    place: "The Debug Bar",
    status: "stub", // place not built; lines come from Mikachu
  },
  shoshana: {
    id: "shoshana",
    name: "Shoshana",
    place: null, // Mikachu to place her
    status: "stub",
  },
  "rift-cafe-staff": {
    id: "rift-cafe-staff",
    name: null, // café staff unnamed in canon so far — Mikachu names them
    place: "Rift Café",
    status: "stub",
  },
};

export function defaultRapportEntry() {
  return { met: false, level: 0, visits: 0, firstMetAt: null, lastVisitAt: null, used: [] };
}

// Defensive load: keep only known-shape entries, clamp level.
export function sanitizeRapport(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, entry] of Object.entries(raw)) {
    if (!entry || typeof entry !== "object") continue;
    out[id] = {
      met: Boolean(entry.met),
      level: Number.isFinite(entry.level)
        ? Math.max(0, Math.min(RAPPORT_MAX, Math.floor(entry.level)))
        : 0,
      visits:
        Number.isFinite(entry.visits) && entry.visits > 0
          ? Math.floor(entry.visits)
          : 0,
      firstMetAt: typeof entry.firstMetAt === "string" ? entry.firstMetAt : null,
      lastVisitAt: typeof entry.lastVisitAt === "string" ? entry.lastVisitAt : null,
      // Consumed dialogue doorways (topic ids already picked).
      used: Array.isArray(entry.used)
        ? [...new Set(entry.used.filter((v) => typeof v === "string"))].slice(0, 200)
        : [],
    };
  }
  return out;
}

// Rapport tiers — greetings/interactions key off these.
// Warmth only; no romance beats (Ink's love arc is later,
// Mikachu's call — Dec 22, 2026).
export function rapportTier(level) {
  if (!level || level <= 0) return { tier: 0, label: "new face" };
  if (level <= 2) return { tier: 1, label: "acquaintance" };
  if (level <= 5) return { tier: 2, label: "friend" };
  if (level <= 8) return { tier: 3, label: "close" };
  return { tier: 4, label: "confidant" };
}

// Which Ink greeting node plays at her desk / nook.
// Unmet → the full desk introduction. Returning → a greeting
// that reflects how well she knows you.
export function inkGreetingNode(ink) {
  if (!ink?.met) return "desk-first-1";
  const { tier } = rapportTier(ink.affinity);
  if (tier <= 1) return "desk-hello-new";
  if (tier === 2) return ink.libraryCard ? "desk-hello-friend-card" : "desk-hello-friend";
  return "desk-hello-close";
}

// ---------- dialogue doorways ----------
// Build a character's live topic menu: walk each topic chain
// past the doorways already used, land on the first unused
// one whose requires(state) passes. A used topic with no
// followUp (and not repeatable) leaves the menu for good —
// conversation moves ahead, never loops. If the next doorway
// is rapport-gated and not yet open, the slot stays empty
// until it unlocks (it appears later, deeper).
export function doorwayMenu(topics, usedIds, state) {
  const used = new Set(usedIds || []);
  const menu = [];
  for (const topic of topics || []) {
    let current = topic;
    while (current && used.has(current.id) && !current.repeatable) {
      current = current.followUp || null;
    }
    if (!current) continue;
    if (current.requires && !current.requires(state)) continue;
    menu.push({ ...current, topicId: current.id });
  }
  return menu;
}
