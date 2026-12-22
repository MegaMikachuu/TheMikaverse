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
// ============================================================

export const RAPPORT_MAX = 10;

export const RAPPORT_CHARACTERS = {
  ink: {
    id: "ink",
    name: "Ink",
    place: "The Grudge Library",
    status: "wired", // desk intro + tier greetings live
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
  return { met: false, level: 0, visits: 0, firstMetAt: null, lastVisitAt: null };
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
