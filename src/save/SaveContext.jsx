import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { sanitizeRapport, defaultRapportEntry } from "../data/rapport.js";
import {
  isMuted,
  onMuteChange,
  setMuted,
  onRadioChange,
  setRadioOnAir,
  setRadioTrack,
} from "../audio/sound.js";

// ============================================================
// Mikaverse save file — one Glitch, one device, one save.
// Everything persists in localStorage under a versioned key:
// who the Glitch is (name / color / sigil), what they've
// found, where they've been, how deep The Check Out has
// warped around them, their radio + mixtape drafts, and
// their sound preference. No account, no password — the
// name IS the save slot, like the old cartridge days.
// ============================================================

export const SAVE_KEY = "mikaverse-save-v1";
const LEGACY_WORLD_KEY = "mikaverse-discoveries";
const LEGACY_CHECKOUT_KEY = "mikaverse-checkout-discoveries";
const LEGACY_MUTE_KEY = "mikaverse-sound-muted";

export const GLITCH_COLORS = [
  { id: "purple", label: "Glitch Purple", swatch: "#9b4dff", accent: "#c9a7ff" },
  { id: "gold", label: "Portal Gold", swatch: "#ffd94d", accent: "#ffd94d" },
  { id: "emerald", label: "Emerald Moon", swatch: "#2ee6a8", accent: "#2ee6a8" },
  { id: "black", label: "Midnight Black", swatch: "#171221", accent: "#e8dcff" },
];

export const GLITCH_SIGILS = ["☾", "★", "⚡", "✦"];

export function colorById(id) {
  return GLITCH_COLORS.find((c) => c.id === id) || GLITCH_COLORS[0];
}

// Plain-text names only: strip control characters, collapse
// whitespace, cap the length. React escapes on render, so a
// name can never become markup.
export function cleanGlitchName(raw) {
  return String(raw ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 24);
}

function nowIso() {
  return new Date().toISOString();
}

function defaultSave() {
  const now = nowIso();
  return {
    version: 1,
    profile: null,
    progress: {
      worldDiscoveries: [],
      sceneDiscoveries: [],
      checkoutDiscoveries: [],
      checkoutVisits: 0,
      checkoutMaxStage: 0,
      checkoutMaxStageId: "calm",
      checkoutTotalSeconds: 0,
      visitedLocations: [],
      // Ink (Dec 21, 2026): VN affinity + encounter state.
      ink: {
        affinity: 0,
        met: false,
        gift: false,
        penthouseUnlocked: false,
        glyphSolved: [],
        topicsSeen: [],
        // Library card (Dec 22, 2026): issued by Ink.
        libraryCard: null,
      },
      // Rapport (Dec 22, 2026): place characters remember
      // you — per-character met/level/visits, saved with
      // the profile. Ink wired; others stubbed in rapport.js.
      rapport: {},
      radio: { tuned: false, onAir: false, track: 0, lastTunedAt: null },
      mixtapeDrafts: [],
    },
    preferences: { soundMuted: false, skipIntro: false },
    meta: { createdAt: now, updatedAt: now, lastSavedAt: null, saveCount: 0 },
  };
}

function readJson(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function asStringArray(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((v) => typeof v === "string"))];
}

function sanitizeProfile(profile) {
  if (!profile || typeof profile !== "object") return null;
  const name = cleanGlitchName(profile.name);
  if (!name) return null;
  return {
    name,
    color: GLITCH_COLORS.some((c) => c.id === profile.color)
      ? profile.color
      : "purple",
    sigil: GLITCH_SIGILS.includes(profile.sigil) ? profile.sigil : "☾",
    createdAt: typeof profile.createdAt === "string" ? profile.createdAt : nowIso(),
    lastLoginAt:
      typeof profile.lastLoginAt === "string" ? profile.lastLoginAt : nowIso(),
    loginCount:
      Number.isFinite(profile.loginCount) && profile.loginCount > 0
        ? Math.floor(profile.loginCount)
        : 1,
  };
}

// Load + migrate: fold the pre-Phase-4 discovery/mute keys
// into the save so nobody loses progress they already made.
// Scene discoveries (Phase 5 LocationScene) share the legacy
// world key with `scene:` ids — partition them out so the
// World's own counter stays honest, and mirror back on write
// (see writeSave) so both systems stay in sync.
function partitionDiscoveries(ids) {
  const scene = [];
  const world = [];
  ids.forEach((id) => {
    if (id.startsWith("scene:")) scene.push(id);
    else world.push(id);
  });
  return { scene, world };
}

function loadSave() {
  const base = defaultSave();
  const stored = readJson(SAVE_KEY);
  const legacy = partitionDiscoveries(asStringArray(readJson(LEGACY_WORLD_KEY)));
  const legacyCheckout = asStringArray(readJson(LEGACY_CHECKOUT_KEY));

  let legacyMuted = false;
  try {
    legacyMuted = window.localStorage.getItem(LEGACY_MUTE_KEY) === "1";
  } catch {
    legacyMuted = false;
  }

  if (!stored || typeof stored !== "object") {
    base.progress.worldDiscoveries = legacy.world;
    base.progress.sceneDiscoveries = legacy.scene;
    base.progress.checkoutDiscoveries = legacyCheckout;
    base.preferences.soundMuted = legacyMuted;
    return base;
  }

  const progress = stored.progress && typeof stored.progress === "object"
    ? stored.progress
    : {};
  const radio = progress.radio && typeof progress.radio === "object"
    ? progress.radio
    : {};
  // Phase 5's defensive mirror may have parked discoveries at
  // the top level; fold those in too.
  const mirrored = partitionDiscoveries(
    asStringArray(stored.discoveries || stored.found)
  );

  return {
    version: 1,
    profile: sanitizeProfile(stored.profile),
    progress: {
      // A stored save is authoritative: legacy keys are
      // write-mirrors now, folded in only by the no-save
      // migration above. Unioning them here would let a
      // wiped save resurrect its old discoveries on reload.
      worldDiscoveries: [
        ...new Set([
          ...asStringArray(progress.worldDiscoveries),
          ...mirrored.world,
        ]),
      ],
      sceneDiscoveries: [
        ...new Set([
          ...asStringArray(progress.sceneDiscoveries),
          ...mirrored.scene,
        ]),
      ],
      checkoutDiscoveries: [
        ...new Set([...asStringArray(progress.checkoutDiscoveries)]),
      ],
      checkoutVisits:
        Number.isFinite(progress.checkoutVisits) && progress.checkoutVisits > 0
          ? Math.floor(progress.checkoutVisits)
          : 0,
      checkoutMaxStage:
        Number.isFinite(progress.checkoutMaxStage) && progress.checkoutMaxStage > 0
          ? Math.floor(progress.checkoutMaxStage)
          : 0,
      checkoutMaxStageId:
        typeof progress.checkoutMaxStageId === "string"
          ? progress.checkoutMaxStageId
          : "calm",
      checkoutTotalSeconds:
        Number.isFinite(progress.checkoutTotalSeconds) &&
        progress.checkoutTotalSeconds > 0
          ? Math.floor(progress.checkoutTotalSeconds)
          : 0,
      visitedLocations: asStringArray(progress.visitedLocations),
      ink: {
        affinity:
          Number.isFinite(progress.ink?.affinity) && progress.ink.affinity > 0
            ? Math.min(10, Math.floor(progress.ink.affinity))
            : 0,
        met: Boolean(progress.ink?.met),
        gift: Boolean(progress.ink?.gift),
        penthouseUnlocked: Boolean(progress.ink?.penthouseUnlocked),
        glyphSolved: asStringArray(progress.ink?.glyphSolved),
        topicsSeen: asStringArray(progress.ink?.topicsSeen),
        libraryCard: (() => {
          const c = progress.ink?.libraryCard;
          if (!c || typeof c !== "object") return null;
          const str = (v, fallback) =>
            typeof v === "string" && v ? v.slice(0, 60) : fallback;
          return {
            design: ["moon", "portal", "stacks"].includes(c.design) ? c.design : "moon",
            color: ["purple", "gold", "emerald", "black"].includes(c.color) ? c.color : "purple",
            vibe: str(c.vibe, "unhinged, surprise me"),
            grudge: str(c.grudge, "one (1) pocket-sized grudge"),
            dogEar: str(c.dogEar, "dog-earing: emergencies only (monitored)"),
            position: str(c.position, "reading position: goblin crouch"),
            number: str(c.number, "1129 · No. 0029"),
            issuedAt: typeof c.issuedAt === "string" ? c.issuedAt : nowIso(),
            name: str(c.name, "Glitch"),
          };
        })(),
      },
      // Rapport load: Ink's entry mirrors her affinity/met
      // even for saves from before the framework existed.
      rapport: (() => {
        const rapport = sanitizeRapport(progress.rapport);
        const inkEntry = { ...defaultRapportEntry(), ...rapport.ink };
        rapport.ink = {
          ...inkEntry,
          met: inkEntry.met || Boolean(progress.ink?.met),
          level: Math.max(
            inkEntry.level,
            Number.isFinite(progress.ink?.affinity)
              ? Math.min(10, Math.floor(progress.ink.affinity))
              : 0
          ),
        };
        return rapport;
      })(),
      radio: {
        // Phase 8: `onAir` is the site-wide ON AIR switch.
        // Older saves only have `tuned` (the mini radio's
        // dial) — treat a tuned dial as ON AIR so nobody's
        // signal drops in the upgrade.
        onAir: Boolean(radio.onAir ?? radio.tuned),
        tuned: Boolean(radio.onAir ?? radio.tuned),
        track:
          Number.isFinite(radio.track) && radio.track > 0
            ? Math.floor(radio.track)
            : 0,
        lastTunedAt:
          typeof radio.lastTunedAt === "string" ? radio.lastTunedAt : null,
      },
      mixtapeDrafts: Array.isArray(progress.mixtapeDrafts)
        ? progress.mixtapeDrafts
            .filter((d) => d && typeof d === "object" && typeof d.title === "string")
            .map((d) => ({
              id: typeof d.id === "string" ? d.id : `draft-${Math.random().toString(36).slice(2, 9)}`,
              title: cleanGlitchName(d.title).slice(0, 40) || "untitled mixtape",
              track: Number.isFinite(d.track) ? Math.floor(d.track) : 0,
              createdAt: typeof d.createdAt === "string" ? d.createdAt : nowIso(),
            }))
            .slice(0, 12)
        : [],
    },
    preferences: {
      soundMuted: Boolean(stored.preferences?.soundMuted),
      // Dec 21, 2026: startup front door — Glitches can opt
      // out of the BIOS + dial-up + rain intro (Start menu).
      skipIntro: Boolean(stored.preferences?.skipIntro),
    },
    meta: {
      createdAt:
        typeof stored.meta?.createdAt === "string"
          ? stored.meta.createdAt
          : base.meta.createdAt,
      updatedAt:
        typeof stored.meta?.updatedAt === "string"
          ? stored.meta.updatedAt
          : base.meta.updatedAt,
      lastSavedAt:
        typeof stored.meta?.lastSavedAt === "string"
          ? stored.meta.lastSavedAt
          : null,
      saveCount:
        Number.isFinite(stored.meta?.saveCount) && stored.meta.saveCount > 0
          ? Math.floor(stored.meta.saveCount)
          : 0,
    },
  };
}

const SaveContext = createContext(null);

export function SaveProvider({ children }) {
  const [save, setSave] = useState(loadSave);
  const [savePulse, setSavePulse] = useState(0);
  const saveRef = useRef(save);
  saveRef.current = save;

  const writeSave = useCallback((next, { pulse = true } = {}) => {
    const now = nowIso();
    const stamped = {
      ...next,
      meta: {
        ...next.meta,
        updatedAt: now,
        lastSavedAt: now,
        saveCount: (next.meta?.saveCount || 0) + 1,
      },
    };
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(stamped));
      // Mirror discoveries into the legacy keys so Phase 5's
      // LocationScene (which reads them directly) stays in
      // sync with the profile save, and vice versa.
      window.localStorage.setItem(
        LEGACY_WORLD_KEY,
        JSON.stringify([
          ...stamped.progress.worldDiscoveries,
          ...stamped.progress.sceneDiscoveries,
        ])
      );
      window.localStorage.setItem(
        LEGACY_CHECKOUT_KEY,
        JSON.stringify(stamped.progress.checkoutDiscoveries)
      );
    } catch {
      /* private mode — progress just won't persist */
    }
    saveRef.current = stamped;
    setSave(stamped);
    if (pulse) setSavePulse((p) => p + 1);
    return stamped;
  }, []);

  const updateSave = useCallback(
    (updater, opts) => {
      const prev = saveRef.current;
      const next = typeof updater === "function" ? updater(prev) : updater;
      if (!next || next === prev) return prev;
      return writeSave(next, opts);
    },
    [writeSave]
  );

  // Sound preference lives in the save now: apply it on boot,
  // and fold every mute-toggle change back into the save.
  useEffect(() => {
    if (isMuted() !== saveRef.current.preferences.soundMuted) {
      setMuted(saveRef.current.preferences.soundMuted);
    }
    const off = onMuteChange((muted) => {
      if (saveRef.current.preferences.soundMuted !== muted) {
        updateSave((prev) => ({
          ...prev,
          preferences: { ...prev.preferences, soundMuted: muted },
        }));
      }
    });
    return off;
  }, [updateSave]);

  // Phase 8: the ON AIR switch lives in the sound module (so
  // the signal survives route changes); the save mirrors it.
  // On boot, restore the saved switch + track — playback
  // itself waits for the first user gesture (autoplay rules).
  useEffect(() => {
    const saved = saveRef.current.progress.radio;
    setRadioTrack(saved.track);
    if (saved.onAir) setRadioOnAir(true, { staticFirst: false });
    const off = onRadioChange(({ onAir, track }) => {
      const current = saveRef.current.progress.radio;
      if (current.onAir === onAir && current.track === track) return;
      updateSave(
        (prev) => ({
          ...prev,
          progress: {
            ...prev.progress,
            radio: {
              ...prev.progress.radio,
              onAir,
              tuned: onAir,
              track,
              lastTunedAt: onAir
                ? prev.progress.radio.lastTunedAt || nowIso()
                : prev.progress.radio.lastTunedAt,
            },
          },
        }),
        { pulse: false }
      );
    });
    return off;
  }, [updateSave]);

  // The Glitch's chosen color tints their chips + sigil.
  useEffect(() => {
    const color = colorById(save.profile?.color);
    document.documentElement.style.setProperty("--glitch-accent", color.accent);
    document.documentElement.style.setProperty("--glitch-swatch", color.swatch);
  }, [save.profile?.color]);

  const createProfile = useCallback(
    ({ name, color, sigil }) => {
      const clean = cleanGlitchName(name);
      if (!clean) return false;
      const now = nowIso();
      updateSave((prev) => ({
        ...prev,
        profile: {
          name: clean,
          color: GLITCH_COLORS.some((c) => c.id === color) ? color : "purple",
          sigil: GLITCH_SIGILS.includes(sigil) ? sigil : "☾",
          createdAt: now,
          lastLoginAt: now,
          loginCount: 1,
        },
      }));
      return true;
    },
    [updateSave]
  );

  const continueProfile = useCallback(() => {
    updateSave((prev) => {
      if (!prev.profile) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          lastLoginAt: nowIso(),
          loginCount: (prev.profile.loginCount || 1) + 1,
        },
      };
    });
  }, [updateSave]);

  const updateProfile = useCallback(
    ({ name, color, sigil }) => {
      const clean = cleanGlitchName(name);
      if (!clean) return false;
      updateSave((prev) => {
        if (!prev.profile) return prev;
        return {
          ...prev,
          profile: {
            ...prev.profile,
            name: clean,
            color: GLITCH_COLORS.some((c) => c.id === color)
              ? color
              : prev.profile.color,
            sigil: GLITCH_SIGILS.includes(sigil) ? sigil : prev.profile.sigil,
          },
        };
      });
      return true;
    },
    [updateSave]
  );

  // New Glitch on this device: a REAL wipe. Every
  // Mikaverse key goes — the profile save, the legacy
  // discovery mirrors, and the per-app saves (Check Out,
  // Book Vibe Check, Glitch Serpent, Snips & Spells) — so
  // nothing can resurrect the old Glitch on the next load.
  // The startup preference resets too: the next visit is a
  // genuine first visit (power → full BIOS → dial → login
  // → rain). Only the device's sound mute survives.
  const resetSave = useCallback(() => {
    const fresh = defaultSave();
    fresh.preferences.soundMuted = saveRef.current.preferences.soundMuted;
    setRadioOnAir(false);
    setRadioTrack(0);
    try {
      [
        SAVE_KEY,
        LEGACY_WORLD_KEY,
        LEGACY_CHECKOUT_KEY,
        LEGACY_MUTE_KEY,
        "mikaverse-checkout-game-v1",
        "mikaverse-book-vibe-check-v1",
        "mikaverse-glitch-serpent-v1",
        "mikaverse-snips-and-spells-v1",
      ].forEach((key) => window.localStorage.removeItem(key));
    } catch {
      /* private mode — the fresh write below still applies */
    }
    writeSave(fresh);
  }, [writeSave]);

  const recordWorldDiscovery = useCallback(
    (id) => {
      if (saveRef.current.progress.worldDiscoveries.includes(id)) return false;
      updateSave((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          worldDiscoveries: [...prev.progress.worldDiscoveries, id],
        },
      }));
      return true;
    },
    [updateSave]
  );

  const recordSceneDiscovery = useCallback(
    (id) => {
      if (saveRef.current.progress.sceneDiscoveries.includes(id)) return false;
      updateSave((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          sceneDiscoveries: [...prev.progress.sceneDiscoveries, id],
        },
      }));
      return true;
    },
    [updateSave]
  );

  const recordCheckoutDiscovery = useCallback(
    (id) => {
      if (saveRef.current.progress.checkoutDiscoveries.includes(id)) return false;
      updateSave((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          checkoutDiscoveries: [...prev.progress.checkoutDiscoveries, id],
        },
      }));
      return true;
    },
    [updateSave]
  );

  const updateInk = useCallback(
    (patch) => {
      updateSave((prev) => {
        const ink = {
          ...prev.progress.ink,
          ...(typeof patch === "function" ? patch(prev.progress.ink) : patch),
        };
        // Mirror into the rapport framework: Ink's rapport
        // level IS her affinity, met is met.
        const entry = { ...defaultRapportEntry(), ...prev.progress.rapport?.ink };
        const now = nowIso();
        return {
          ...prev,
          progress: {
            ...prev.progress,
            ink,
            rapport: {
              ...prev.progress.rapport,
              ink: {
                ...entry,
                met: ink.met,
                level: ink.affinity,
                firstMetAt: entry.firstMetAt || (ink.met ? now : null),
              },
            },
          },
        };
      });
    },
    [updateSave]
  );

  // Rapport framework (Dec 22, 2026): generic per-character
  // relationship state. Ink is wired now; Reese / Shoshana /
  // Rift Café staff use this same shape when Mikachu gives
  // them lines and places (see src/data/rapport.js).
  const updateRapport = useCallback(
    (id, patch) => {
      updateSave((prev) => {
        const entry = { ...defaultRapportEntry(), ...prev.progress.rapport?.[id] };
        const next = {
          ...entry,
          ...(typeof patch === "function" ? patch(entry) : patch),
        };
        return {
          ...prev,
          progress: {
            ...prev.progress,
            rapport: { ...prev.progress.rapport, [id]: next },
          },
        };
      });
    },
    [updateSave]
  );

  // Stamp a visit: bumps visits + lastVisitAt, sets met +
  // firstMetAt the first time. Call when a character greets
  // the Glitch (Ink's desk intro does this).
  const recordRapportVisit = useCallback(
    (id) => {
      const now = nowIso();
      updateRapport(id, (entry) => ({
        met: true,
        visits: entry.visits + 1,
        firstMetAt: entry.firstMetAt || now,
        lastVisitAt: now,
      }));
    },
    [updateRapport]
  );

  const recordVisit = useCallback(
    (path) => {
      if (!path || saveRef.current.progress.visitedLocations.includes(path)) {
        return false;
      }
      updateSave((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          visitedLocations: [...prev.progress.visitedLocations, path],
        },
      }));
      return true;
    },
    [updateSave]
  );

  const recordCheckoutVisit = useCallback(() => {
    updateSave((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        checkoutVisits: prev.progress.checkoutVisits + 1,
      },
    }));
  }, [updateSave]);

  const recordCheckoutStage = useCallback(
    (stageIndex, stageId, seconds) => {
      const prev = saveRef.current.progress;
      const deeper = stageIndex > prev.checkoutMaxStage;
      const longer = seconds > prev.checkoutTotalSeconds;
      if (!deeper && !longer) return;
      updateSave((p) => ({
        ...p,
        progress: {
          ...p.progress,
          checkoutMaxStage: Math.max(p.progress.checkoutMaxStage, stageIndex),
          checkoutMaxStageId: deeper ? stageId : p.progress.checkoutMaxStageId,
          checkoutTotalSeconds: Math.max(p.progress.checkoutTotalSeconds, seconds),
        },
      }));
    },
    [updateSave]
  );

  const setRadioState = useCallback(
    (patch, opts) => {
      updateSave(
        (prev) => ({
          ...prev,
          progress: {
            ...prev.progress,
            radio: { ...prev.progress.radio, ...patch },
          },
        }),
        opts
      );
    },
    [updateSave]
  );

  // Startup intro preference (Dec 21, 2026): when true, the
  // front door goes power → login → desktop, skipping the
  // BIOS + dial-up + rain show. Default false — Mikachu
  // wants the intro SEEN.
  const setSkipIntro = useCallback(
    (next) => {
      updateSave((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, skipIntro: Boolean(next) },
      }));
    },
    [updateSave]
  );

  const addMixtapeDraft = useCallback(
    (title, track) => {
      const clean = cleanGlitchName(title).slice(0, 40);
      if (!clean) return false;
      updateSave((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          mixtapeDrafts: [
            {
              id: `draft-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
              title: clean,
              track: Number.isFinite(track) ? Math.floor(track) : 0,
              createdAt: nowIso(),
            },
            ...prev.progress.mixtapeDrafts,
          ].slice(0, 12),
        },
      }));
      return true;
    },
    [updateSave]
  );

  const removeMixtapeDraft = useCallback(
    (id) => {
      updateSave((prev) => ({
        ...prev,
        progress: {
          ...prev.progress,
          mixtapeDrafts: prev.progress.mixtapeDrafts.filter((d) => d.id !== id),
        },
      }));
    },
    [updateSave]
  );

  const value = useMemo(
    () => ({
      save,
      profile: save.profile,
      hasProfile: Boolean(save.profile),
      savePulse,
      createProfile,
      continueProfile,
      updateProfile,
      resetSave,
      recordWorldDiscovery,
      recordSceneDiscovery,
      recordCheckoutDiscovery,
      recordVisit,
      updateInk,
      updateRapport,
      recordRapportVisit,
      recordCheckoutVisit,
      recordCheckoutStage,
      setRadioState,
      setSkipIntro,
      addMixtapeDraft,
      removeMixtapeDraft,
    }),
    [
      save,
      savePulse,
      createProfile,
      continueProfile,
      updateProfile,
      resetSave,
      recordWorldDiscovery,
      recordSceneDiscovery,
      recordCheckoutDiscovery,
      recordVisit,
      updateInk,
      updateRapport,
      recordRapportVisit,
      recordCheckoutVisit,
      recordCheckoutStage,
      setRadioState,
      setSkipIntro,
      addMixtapeDraft,
      removeMixtapeDraft,
    ]
  );

  return <SaveContext.Provider value={value}>{children}</SaveContext.Provider>;
}

export function useSave() {
  const ctx = useContext(SaveContext);
  if (!ctx) throw new Error("useSave must be used inside <SaveProvider>");
  return ctx;
}
