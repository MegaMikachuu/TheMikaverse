// ============================================================
// THE CHECK OUT — the night shift game (Phase 6 rebuild).
// Mikachu's visual novel, rebuilt clean inside the Mikaverse:
// her V.2 loop (title → exterior → Don's rules → aisle hub →
// nodes + encounters → stats → hub) merged with her lore
// (living store, unseen manager PA, distortion, prices) and
// the sketchy break-room inbox V.2 lost.
//
// Story lives in src/data/checkoutGame.js — this file is the
// engine. Progress saves on-device; endings + discoveries
// also fold into the Mikaverse profile save (Phase 4).
// ============================================================
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  NODES,
  ENCOUNTERS,
  TASKS,
  EMAILS,
  ENDINGS,
  ENDING_ORDER,
  ITEMS,
  MIKACHU_POOL,
  GAME_META,
  PROPS,
  ABSURD_EVENTS,
  ABSURD_PA,
  CUSTOMERS,
  MONITOR_FEEDS,
  OG_HINTS,
  OG_NODE_LINES,
  OG_WARNINGS,
  OG_RESCUE_LINE,
  OG_MEET,
  OG_MEET2,
  sanityStage,
  levelFor,
  tierFor,
  alignLabel,
  MINUTES_SCALE,
  actOf,
  ACT_BEATS,
  SPEAKER_STATUS,
  SCENE_ACTIVITY,
  NODE_ACTIVITY,
  DECISION_ACTIVITY,
  CUSTOMER_ACTIVITY,
  CAREER,
  rankForCareer,
} from "../data/checkoutGame.js";
import { CHECKOUT } from "../data/locations.js";
import GameScene, { GameSprite } from "../components/game/GameScenes.jsx";
import ShiftReportCard, { buildShiftReport, possibilitiesCount } from "../components/game/ShiftReport.jsx";
import ContextPanel, { SpeakerPopUp, ActivityCaption } from "../components/game/ContextPanel.jsx";
import { useSave } from "../save/SaveContext.jsx";
import {
  doorBell,
  chaChing,
  paChime,
  paAnnouncement,
  checkoutMusic,
  setCheckoutMusicStage,
  glitchZap,
  discoveryChime,
  freezerHum,
  dialBlip,
} from "../audio/sound.js";
import "./CheckOutGame.css";

const GAME_SAVE_KEY = "mikaverse-checkout-game-v1";

// Text-size steps for the A- / A+ HUD toggle. 1 = the larger
// default sizes in CheckOutGame.css (Dec 17, 2026: Mikachu
// had to browser-zoom to read the game on her laptop).
const TEXT_SCALES = [0.88, 1, 1.15, 1.3];
const DAWN_AT = 480; // 06:00 — eight hours after 22:00
const DAWN_SOON_AT = 420; // 05:00

const SPEAKERS = {
  narrator: "",
  mikachu: "OG Mikachu ✦",
  don: "Don Esteban",
  rosa: "Rosa",
  nurse: "The Nurse",
  products: "The Products",
  collector: "The Collector",
  shadow: "The Shadow Entity",
  watcher: "The Watcher",
  voice: "The Voice",
};

// CCTV camera per scene (new areas override via node.cam).
const CAM_BY_SCENE = {
  exterior: "CAM 01",
  aisles: "CAM 02",
  freezer: "CAM 03",
  snacks: "CAM 04",
  register: "CAM 05",
  breakroom: "CAM 06",
  storage: "CAM 07",
  entrance: "CAM 08",
  basement: "CAM 09",
};

const OG_NODES = { og_meet: OG_MEET, og_meet2: OG_MEET2 };

const ICONS = { heart: "♥", skull: "💀", lock: "🔒", sparkle: "✦", plain: "▸" };
const GLITCH_CHARS = "▓▒░#@$%&*+=<>~^";

// Phase 2 career (Dec 21, 2026): persistent across days,
// additive in the save. Day 1 = the original game.
const DEFAULT_CAREER = {
  wallet: 0,
  locker: [],
  rosaFreed: false,
  marked: false,
  tasksTotal: 0,
  peakWins: 0,
  possTotal: 0,
  log: [],
};

function freshRun(day = 1, career = DEFAULT_CAREER, carry = []) {
  const rank = rankForCareer({ ...career, shifts: day - 1, endingsCount: career.endingsCount || 0 });
  const flags = {};
  if (career.rosaFreed) flags.rosaFreed = true;
  if (career.marked) flags.marked = true;
  return {
    nodeId: "exterior",
    lineIdx: 0,
    xp: 0,
    sanity: 100,
    align: 0,
    items: [...carry],
    flags,
    clock: 0,
    log: [],
    readEmails: [],
    repliedEmails: {},
    tasksSeen: [],
    tasksDone: [],
    encSeen: [],
    absurdSeen: [],
    customersSeen: [],
    pendingGoto: null,
    lastWasEncounter: false,
    maxDistortion: 0,
    startedAt: Date.now(),
    // Phase 2 (additive): career day, wallet mirror, rank.
    day,
    wallet: career.wallet || 0,
    rankIdx: rank.idx || 0,
  };
}

function loadGameSave() {
  const fallback = { run: null, endings: [], shifts: 0, bestXp: 0, musicOn: true, textScale: 1, lastReport: null, layoutSwap: true, career: { ...DEFAULT_CAREER } };
  try {
    const raw = window.localStorage.getItem(GAME_SAVE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const endings = Array.isArray(parsed.endings) ? parsed.endings.filter((e) => ENDINGS[e]) : [];
    const pc = parsed.career && typeof parsed.career === "object" ? parsed.career : {};
    return {
      run: parsed.run && typeof parsed.run === "object" ? { ...freshRun(), ...parsed.run } : null,
      endings,
      shifts: Number.isFinite(parsed.shifts) ? parsed.shifts : 0,
      bestXp: Number.isFinite(parsed.bestXp) ? parsed.bestXp : 0,
      musicOn: parsed.musicOn !== false,
      // Phase 2 career (additive): old saves start a fresh
      // career with their endings already counted.
      career: {
        wallet: Number.isFinite(pc.wallet) ? pc.wallet : 0,
        locker: Array.isArray(pc.locker) ? pc.locker.filter((i) => ITEMS[i]) : [],
        rosaFreed: pc.rosaFreed === true || endings.includes("rosa"),
        marked: pc.marked === true,
        tasksTotal: Number.isFinite(pc.tasksTotal) ? pc.tasksTotal : 0,
        peakWins: Number.isFinite(pc.peakWins) ? pc.peakWins : 0,
        possTotal: Number.isFinite(pc.possTotal) ? pc.possTotal : 0,
        log: Array.isArray(pc.log) ? pc.log.slice(0, 12) : [],
        endingsCount: endings.length,
      },
      // Shift Report snapshot (Dec 21, 2026): additive — old
      // saves simply have no lastReport yet.
      lastReport:
        parsed.lastReport && typeof parsed.lastReport === "object" && ENDINGS[parsed.lastReport.endingId]
          ? parsed.lastReport
          : null,
      // Panel layout (Dec 21, 2026): true = Layout B (powers
      // side monitor + pop-up speakers, Mikachu's vision);
      // false = Layout A (CAM 00 panel beside the scene).
      layoutSwap: parsed.layoutSwap !== false,
      // Text size (Dec 17, 2026 readability fix): steps around
      // the new, larger default of 1.
      textScale: TEXT_SCALES.includes(parsed.textScale) ? parsed.textScale : 1,
    };
  } catch {
    return fallback;
  }
}

function clockLabel(elapsed, glitchy) {
  if (glitchy) {
    const pool = CHECKOUT.distortion.clockDisplays;
    return pool[Math.floor(elapsed / 7) % pool.length];
  }
  const total = 22 * 60 + elapsed;
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// Sanity corruption — flavor, never a barrier. Readability
// is the top priority (Mikachu, Dec 17 2026: "the text aint
// readable lol"):
//   Stable / Unsettled (stage 0-1): 100% clean text.
//   Fractured (2): one word flickers, on ~1 line in 3.
//   Distorted (3): up to two words, on ~1 line in 2.
//   Shattered (4): up to three words, substitution capped
//   at 8% of characters. Deterministic per line so the
//   effect doesn't shimmer while reading. Choice buttons,
//   emails, HUD labels, and names are never corrupted —
//   only narration/dialogue line text passes through here.
function corruptText(text, stageIdx, reducedMotion) {
  const stage = reducedMotion ? Math.min(stageIdx, 2) : stageIdx;
  if (stage <= 1) return text;
  const seed = hashCode(text);
  // Intermittent: most lines stay clean even when sanity frays.
  if (stage === 2 && seed % 3 !== 0) return text;
  if (stage === 3 && seed % 2 !== 0) return text;
  const maxWords = stage === 2 ? 1 : stage === 3 ? 2 : 3;
  const cap = stage === 2 ? 0.03 : stage === 3 ? 0.05 : 0.08;
  let budget = Math.max(1, Math.floor(text.length * cap));
  const words = text.split(" ");
  // Candidate words: long enough to flicker without vanishing.
  const candidates = words
    .map((w, i) => ({ w, i }))
    .filter(({ w }) => w.replace(/[^A-Za-z]/g, "").length >= 4);
  if (!candidates.length) return text;
  const targets = new Set();
  for (let k = 0; k < maxWords; k++) {
    targets.add(candidates[(seed + k * 31) % candidates.length].i);
  }
  const out = words.map((word, wi) => {
    if (!targets.has(wi) || budget <= 0) return word;
    const chars = word.split("");
    // Flicker 1-2 letters inside the word, never the first,
    // never enough to hollow the word out.
    const hits = Math.min(budget, stage === 4 && chars.length >= 7 ? 2 : 1);
    for (let h = 0; h < hits; h++) {
      const pos = 1 + ((seed + wi * 17 + h * 7) % Math.max(1, chars.length - 1));
      if (/[A-Za-z]/.test(chars[pos])) {
        chars[pos] = GLITCH_CHARS[(seed + wi + h) % GLITCH_CHARS.length];
        budget--;
      }
    }
    return chars.join("");
  });
  // Shattered only: one stuttered word, the store repeating itself.
  if (stage === 4 && words.length > 8) {
    const i = seed % out.length;
    out.splice(i, 0, out[i]);
  }
  return out.join(" ");
}

function meetsRequires(req, run, level) {
  if (!req) return true;
  if (req.item && !run.items.includes(req.item)) return false;
  if (req.flag && !run.flags[req.flag]) return false;
  if (req.notFlag && run.flags[req.notFlag]) return false;
  if (req.level && level < req.level) return false;
  if (req.ability === "shadowSight" && level < 3) return false;
  if (req.ability === "bloodlightVision" && level < 5) return false;
  if (req.flagGte && (run.flags[req.flagGte[0]] || 0) < req.flagGte[1]) return false;
  if (req.possGte && possibilitiesCount(run) < req.possGte) return false;
  // Phase 2 career gates (Dec 21, 2026).
  if (req.dayGte && (run.day || 1) < req.dayGte) return false;
  if (req.walletGte && (run.wallet || 0) < req.walletGte) return false;
  if (req.rankGte && (run.rankIdx || 0) < req.rankGte) return false;
  if (req.clockAfter && run.clock < req.clockAfter) return false;
  if (req.sanityBelow && run.sanity >= req.sanityBelow) return false;
  if (req.alignGte !== undefined && run.align < req.alignGte) return false;
  if (req.alignLte !== undefined && run.align > req.alignLte) return false;
  return true;
}

function applyEffects(run, effects, choiceId) {
  if (!effects) return run;
  const next = { ...run, flags: { ...run.flags }, items: [...run.items], log: [...run.log] };
  // Pacing (Dec 21, 2026): slower clock + generic repeat
  // decay — the same choice pays full XP/minutes twice,
  // then fades, so grind loops can't carry a shift.
  let fx = effects;
  if (choiceId) {
    const count = next.flags[`cc:${choiceId}`] || 0;
    if (count >= 2) {
      const factor = Math.max(0.3, 1 - 0.2 * (count - 1));
      fx = {
        ...effects,
        xp: effects.xp ? Math.max(1, Math.round(effects.xp * factor)) : effects.xp,
        minutes: effects.minutes ? Math.max(1, Math.round(effects.minutes * factor)) : effects.minutes,
      };
    }
    next.flags[`cc:${choiceId}`] = count + 1;
  }
  if (fx.xp) next.xp = Math.max(0, next.xp + fx.xp);
  if (fx.sanity) next.sanity = Math.max(0, Math.min(100, next.sanity + fx.sanity));
  if (fx.align) next.align = Math.max(-12, Math.min(12, next.align + fx.align));
  if (fx.minutes) next.clock = next.clock + Math.max(1, Math.round(fx.minutes * MINUTES_SCALE));
  if (fx.item && !next.items.includes(fx.item)) next.items.push(fx.item);
  if (fx.removeItem) next.items = next.items.filter((i) => i !== fx.removeItem);
  // Phase 2: wallet spends (vending, tips, bribes, gum).
  if (fx.spend) next.wallet = Math.max(0, Math.round(((next.wallet || 0) - fx.spend) * 100) / 100);
  if (fx.flags) {
    Object.entries(fx.flags).forEach(([k, v]) => {
      if (typeof v === "string" && v.startsWith("+")) {
        next.flags[k] = (next.flags[k] || 0) + Number(v.slice(1) || 0);
      } else {
        next.flags[k] = v;
      }
    });
  }
  if (effects.log) {
    const id = `log-${hashCode(effects.log)}-${next.clock}`;
    if (!next.log.some((e) => e.id === id)) {
      next.log.push({ id, text: effects.log, at: clockLabel(next.clock, false) });
    }
  }
  return next;
}

function playSound(name) {
  try {
    if (name === "doorBell") doorBell();
    else if (name === "chaChing") chaChing();
    else if (name === "paChime") paChime();
    else if (name === "glitchZap") glitchZap();
    else if (name === "discoveryChime") discoveryChime();
    else if (name === "dialBlip") dialBlip();
  } catch {
    /* audio unlocks on first gesture; silence is fine */
  }
}

export default function CheckOutGame() {
  const { profile, recordCheckoutDiscovery, recordCheckoutVisit, recordCheckoutStage } = useSave();
  const glitchName = profile?.name || "Glitch";
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );

  const [gameSave, setGameSave] = useState(loadGameSave);
  const [screen, setScreen] = useState("title"); // title | play | email | ending | gallery
  const [run, setRun] = useState(() => gameSave.run);
  const [endingId, setEndingId] = useState(null);
  const [openEmailId, setOpenEmailId] = useState(null);
  const [emailResponse, setEmailResponse] = useState(null);
  const [paText, setPaText] = useState(null);
  const [paSpeaking, setPaSpeaking] = useState(false);
  const [task, setTask] = useState(null);
  const [toasts, setToasts] = useState([]);
  // In-game flip phone (Dec 22, 2026, Mikachu): topbar
  // buttons live in the phone hologram now.
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [phoneApp, setPhoneApp] = useState("home");
  // Dec 21, 2026 CCTV + abundance pass state.
  const [propLine, setPropLine] = useState(null);
  const [partnerLine, setPartnerLine] = useState(null);
  const [monitorFeed, setMonitorFeed] = useState("cam-02");
  const [warnedIds, setWarnedIds] = useState([]);
  // Phone stat strip: the sidebar collapses behind this toggle
  // on narrow screens (desktop always shows the full panel).
  const [statsOpen, setStatsOpen] = useState(false);
  const [clockTick, setClockTick] = useState(0);
  const paIdxRef = useRef(0);
  const taskTimerRef = useRef(null);
  const visitedRef = useRef(false);
  const knownMailRef = useRef(new Set());
  const linesRef = useRef(null);

  const fill = useCallback(
    (text) => String(text || "").replaceAll("{name}", glitchName),
    [glitchName]
  );

  const toast = useCallback((text) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((t) => [...t.slice(-3), { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  // Persist game save (run + endings) on every change.
  useEffect(() => {
    try {
      window.localStorage.setItem(GAME_SAVE_KEY, JSON.stringify(gameSave));
    } catch {
      /* private mode */
    }
  }, [gameSave]);

  useEffect(() => {
    if (run) setGameSave((g) => ({ ...g, run, bestXp: Math.max(g.bestXp, run.xp) }));
  }, [run]);

  useEffect(() => {
    if (!visitedRef.current) {
      visitedRef.current = true;
      recordCheckoutVisit();
      recordCheckoutDiscovery("game:clocked-in");
    }
  }, [recordCheckoutVisit, recordCheckoutDiscovery]);

  const level = run ? levelFor(run.xp) : 1;
  const tier = tierFor(level);
  const stage = run ? sanityStage(run.sanity) : sanityStage(100);
  const stageIdx = run ? ["stable", "unsettled", "fractured", "distorted", "shattered"].indexOf(stage.id) : 0;
  const distortion = stageIdx; // 0 calm … 4 shattered

  const node = useMemo(() => {
    if (!run) return null;
    const base =
      NODES[run.nodeId] ||
      OG_NODES[run.nodeId] ||
      ENCOUNTERS.find((e) => e.id === run.nodeId) ||
      CUSTOMERS.find((e) => e.id === run.nodeId) ||
      ABSURD_EVENTS.find((e) => e.id === run.nodeId) ||
      NODES.hub;
    if (base.hub && run.nodeId === "hub") {
      const pool = MIKACHU_POOL[stage.id] || MIKACHU_POOL.stable;
      const line = pool[Math.floor(run.clock / 30) % pool.length];
      return { ...base, id: run.nodeId, lines: [...base.lines, { who: "mikachu", text: line }] };
    }
    return { ...base, id: run.nodeId };
  }, [run, stage.id]);

  const unlockedEmails = useMemo(() => {
    if (!run) return [];
    // anyOf unlocks (Dec 21, 2026 live fix): flag-gated mail
    // gets a clock fallback so all 10 are reachable pre-dawn.
    return EMAILS.filter((e) =>
      e.unlock?.anyOf
        ? e.unlock.anyOf.some((req) => meetsRequires(req, run, level))
        : meetsRequires(e.unlock, run, level)
    );
  }, [run, level]);

  const unreadCount = unlockedEmails.filter((e) => run && !run.readEmails.includes(e.id)).length;

  // New-mail toast when an email unlocks mid-run.
  useEffect(() => {
    if (!run || screen !== "play") return;
    unlockedEmails.forEach((e) => {
      if (!knownMailRef.current.has(e.id)) {
        knownMailRef.current.add(e.id);
        if (run.clock > 0) {
          toast(`✉ new mail — ${fill(e.from)}: “${fill(e.subject)}”`);
          playSound("paChime");
        }
      }
    });
  }, [unlockedEmails, run, screen, fill, toast]);

  // Keep the current speaker line in view: the lines box
  // scrolls to the newest line whenever lines advance or a
  // banner changes the dialogue height (Dec 19, 2026 live
  // check: Mikachu's hub line sat below the dialogue fold).
  useEffect(() => {
    const el = linesRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [run?.lineIdx, run?.nodeId, screen, paText, task, propLine, partnerLine]);

  // Node-entry beats: clear prop reactions, pop-in sound for
  // sprite characters, and OG Mikachu's first-visit lines.
  useEffect(() => {
    if (screen !== "play" || !run || !node) return;
    setPropLine(null);
    if (node.sprite) playSound("dialBlip");
    const ogLine = OG_NODE_LINES[node.id];
    if (ogLine && !run.flags[`ogline:${node.id}`]) {
      setPartnerLine(ogLine);
      setRun((r) => (r ? applyEffects(r, { flags: { [`ogline:${node.id}`]: true } }) : r));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run?.nodeId, screen]);

  // In-game clock: 1 game-minute every 3 real seconds.
  useEffect(() => {
    if (screen !== "play" && screen !== "email") return;
    const t = setInterval(() => {
      setClockTick((n) => n + 1);
      setRun((r) => (r ? { ...r, clock: r.clock + 1 } : r));
    }, 3000);
    return () => clearInterval(t);
  }, [screen]);

  // PA announcements: first at ~10s, then every ~30s. The
  // unseen manager grows more bizarre as sanity frays.
  useEffect(() => {
    if (screen !== "play") return;
    const show = () => {
      const stageAnnouncements = CHECKOUT.distortion.stages
        .slice(1, Math.min(distortion, 3) + 1)
        .map((s) => s.announcement)
        .filter(Boolean);
      const pool = [
        ...CHECKOUT.announcements.map((a) => a.text),
        ...ABSURD_PA,
        ...stageAnnouncements,
      ];
      paIdxRef.current = (paIdxRef.current + 1) % pool.length;
      setPaText(pool[paIdxRef.current]);
      // Full PA moment: chime → ceiling-speaker murmur → click.
      // The banner's speaker icon pulses while the voice speaks.
      let ms = 4200;
      try {
        ms = paAnnouncement();
      } catch {
        playSound("paChime");
      }
      setPaSpeaking(true);
      setTimeout(() => setPaSpeaking(false), ms);
    };
    const first = setTimeout(show, 10000);
    const loop = setInterval(show, 32000);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, [screen, distortion]);

  // Shift Tasks: first at ~30s, then every ~65s (denser
  // since the Dec 21, 2026 pacing pass). Accept works.
  useEffect(() => {
    if (screen !== "play") return;
    const offer = () => {
      setRun((r) => {
        if (!r) return r;
        const unseen = TASKS.filter((t) => !r.tasksSeen.includes(t.id));
        const pick = unseen.length ? unseen[Math.floor(Math.random() * unseen.length)] : TASKS[Math.floor(Math.random() * TASKS.length)];
        setTask(pick);
        return { ...r, tasksSeen: [...new Set([...r.tasksSeen, pick.id])] };
      });
    };
    taskTimerRef.current = setTimeout(offer, 30000);
    const loop = setInterval(offer, 65000);
    return () => {
      clearTimeout(taskTimerRef.current);
      clearInterval(loop);
    };
  }, [screen]);

  // Freezer hum while in the freezer.
  useEffect(() => {
    if (screen === "play" && run?.nodeId === "freezer") {
      freezerHum.start();
      return () => freezerHum.stop();
    }
    freezerHum.stop();
    return undefined;
  }, [screen, run?.nodeId]);

  // Creepy music: a detuned music box over a sub drone that
  // frays with sanity. Plays during the shift (play + email),
  // stops at title/ending and on unmount. The ♪ toggle in
  // the HUD is separate from the global mute and persists
  // in the game save. Starts land after a click (New Shift /
  // Continue), so autoplay rules are satisfied.
  const musicOn = gameSave.musicOn !== false;
  useEffect(() => {
    if ((screen === "play" || screen === "email") && musicOn) {
      try {
        checkoutMusic.start();
      } catch {
        /* audio wakes on first gesture */
      }
    } else {
      checkoutMusic.stop();
    }
  }, [screen, musicOn]);

  useEffect(() => {
    setCheckoutMusicStage(stageIdx);
  }, [stageIdx]);

  useEffect(() => () => checkoutMusic.stop(), []);

  const toggleMusic = useCallback(() => {
    setGameSave((g) => ({ ...g, musicOn: g.musicOn === false }));
  }, []);

  // Text size: A- / A+ steps, persisted in the game save and
  // fed to CSS as --cog-ts on every .cog root.
  const textScale = TEXT_SCALES.includes(gameSave.textScale) ? gameSave.textScale : 1;
  const cogStyle = { "--cog-ts": textScale };
  const stepTextScale = useCallback((dir) => {
    setGameSave((g) => {
      const cur = TEXT_SCALES.includes(g.textScale) ? g.textScale : 1;
      const next = TEXT_SCALES[Math.min(TEXT_SCALES.length - 1, Math.max(0, TEXT_SCALES.indexOf(cur) + dir))];
      return { ...g, textScale: next };
    });
  }, []);
  const textSizeToggle = (
    <span className="cog-textsize" role="group" aria-label="Text size">
      <button
        type="button"
        className="cog-mini-btn"
        onClick={() => stepTextScale(-1)}
        disabled={textScale <= TEXT_SCALES[0]}
        aria-label="Smaller text"
        title="text size: smaller"
      >
        A-
      </button>
      <button
        type="button"
        className="cog-mini-btn"
        onClick={() => stepTextScale(1)}
        disabled={textScale >= TEXT_SCALES[TEXT_SCALES.length - 1]}
        aria-label="Larger text"
        title="text size: larger"
      >
        A+
      </button>
    </span>
  );

  // Panel layout toggle (Dec 21, 2026): Layout B = powers
  // side monitor + pop-up speakers; Layout A = CAM 00 panel
  // beside the scene. Persisted additively in the save.
  const layoutB = gameSave.layoutSwap !== false;
  const toggleLayout = useCallback(() => {
    setGameSave((g) => ({ ...g, layoutSwap: g.layoutSwap === false }));
  }, []);

  // Phase 2 paycheck (Dec 21, 2026): hours × rank rate +
  // task bonuses + customer tips − weird deductions.
  const computePaycheck = useCallback((finalRun, rank) => {
    const hours = Math.min(finalRun.clock || 0, DAWN_AT) / 60;
    const base = hours * rank.rate;
    const taskBonus = (finalRun.tasksDone?.length || 0) * CAREER.taskBonus;
    const tips = (finalRun.customersSeen?.length || 0) * CAREER.tipPerCustomer;
    const deductions = [{ label: "Soul tax", amount: 0, note: "waived" }];
    if ((finalRun.sanity ?? 100) < 40) deductions.push({ label: "Mop-related incident", amount: -3.5 });
    if (finalRun.flags?.peakLose) deductions.push({ label: "3:33 breakage", amount: -5 });
    if (finalRun.flags?.marked) deductions.push({ label: "Marking fee (store's copy)", amount: -2 });
    const round2 = (n) => Math.round(n * 100) / 100;
    const net = Math.max(0, round2(base + taskBonus + tips + deductions.reduce((a, d) => a + d.amount, 0)));
    return {
      hours: round2(hours),
      rate: rank.rate,
      rankName: rank.name,
      base: round2(base),
      taskBonus: round2(taskBonus),
      tasks: finalRun.tasksDone?.length || 0,
      tips: round2(tips),
      customers: finalRun.customersSeen?.length || 0,
      deductions,
      net,
    };
  }, []);

  const finishRun = useCallback(
    (id, finalRun) => {
      setEndingId(id);
      setScreen("ending");
      setTask(null);
      setPaText(null);
      setGameSave((g) => {
        const career = g.career || { ...DEFAULT_CAREER };
        const day = finalRun?.day || g.shifts + 1;
        const rankBefore = rankForCareer({ ...career, shifts: day - 1, endingsCount: g.endings.length });
        const paycheck = finalRun ? computePaycheck(finalRun, rankBefore) : null;
        const newEndings = [...new Set([...g.endings, id])];
        const round2 = (n) => Math.round(n * 100) / 100;
        const careerAfter = {
          ...career,
          wallet: round2((finalRun?.wallet ?? career.wallet ?? 0) + (paycheck?.net || 0)),
          locker: [...new Set([...(career.locker || []), ...(finalRun?.items || [])])],
          rosaFreed: career.rosaFreed || id === "rosa",
          marked: finalRun?.flags?.peakWin ? false : Boolean(finalRun?.flags?.marked || career.marked),
          tasksTotal: (career.tasksTotal || 0) + (finalRun?.tasksDone?.length || 0),
          peakWins: (career.peakWins || 0) + (finalRun?.flags?.peakWin ? 1 : 0),
          possTotal: (career.possTotal || 0) + (finalRun ? possibilitiesCount(finalRun) : 0),
          endingsCount: newEndings.length,
          log: [
            `Day ${day} — ${ENDINGS[id].title.replace(/^ENDING — /, "")}${paycheck ? ` — $${paycheck.net.toFixed(2)}` : ""}`,
            ...(career.log || []),
          ].slice(0, 12),
        };
        const rankAfter = rankForCareer({ ...careerAfter, shifts: day });
        const promotion = rankAfter.idx > rankBefore.idx ? rankAfter : null;
        let report = g.lastReport;
        if (finalRun) {
          report = buildShiftReport(id, finalRun, glitchName, g.shifts);
          report.day = day;
          report.rank = rankAfter.name;
          report.paycheck = paycheck;
          report.wallet = careerAfter.wallet;
          report.promotion = promotion ? { name: promotion.name, unlock: promotion.unlock } : null;
        }
        return {
          ...g,
          run: null,
          endings: newEndings,
          bestXp: Math.max(g.bestXp, finalRun?.xp || 0),
          career: careerAfter,
          // Shift Report snapshot for the ending card (additive).
          lastReport: report,
        };
      });
      recordCheckoutDiscovery(`game:ending-${id}`);
      if (finalRun) recordCheckoutStage(finalRun.maxDistortion, stage.id, Math.floor((Date.now() - finalRun.startedAt) / 1000));
    },
    [recordCheckoutDiscovery, recordCheckoutStage, stage.id, glitchName, computePaycheck]
  );

  // Dawn + sanity-zero endings watch the run state.
  // Pacing gate: no ending in Act I — at sanity zero before
  // midnight the store refuses you (it's savoring) and OG
  // patches you back to 8, once with a line.
  useEffect(() => {
    if (!run || screen !== "play") return;
    if (run.sanity <= 0) {
      if (run.clock >= 120) finishRun("store", run);
      else {
        const firstSave = !run.flags.act1Saved;
        setRun((r) =>
          r ? applyEffects(r, { sanity: 8, flags: { act1Saved: true } }) : r
        );
        if (firstSave) {
          setPartnerLine(
            "Nope. Not tonight, not in Act One. The store tried to keep you early and I patched you back. You're welcome. Drink some water, Glitch."
          );
          toast("✦ OG Mikachu patched you back from the edge");
        }
      }
    } else if (run.clock >= DAWN_AT) finishRun("dawn", run);
  }, [run, screen, finishRun, toast]);

  // Act transitions (Dec 21, 2026 pacing): midnight and
  // 03:00 get a PA beat + OG comment + a fresh Shift Task.
  useEffect(() => {
    if (!run || screen !== "play") return;
    const act = actOf(run.clock);
    const flag = act === 2 ? "act2Seen" : act === 3 ? "act3Seen" : null;
    if (!flag || run.flags[flag]) return;
    const beat = ACT_BEATS[act];
    setRun((r) => (r ? applyEffects(r, { flags: { [flag]: true } }) : r));
    setPaText(beat.pa);
    setPartnerLine(beat.og);
    toast(`✦ ${beat.chip}`);
    playSound("paChime");
    setTask((cur) => {
      if (cur) return cur;
      const unseen = TASKS.filter((t) => !run.tasksSeen.includes(t.id));
      return unseen.length ? unseen[Math.floor(Math.random() * unseen.length)] : cur;
    });
  }, [run, screen, toast]);

  // 3:33 warning (Phase 2): OG warns at 03:13.
  useEffect(() => {
    if (!run || screen !== "play") return;
    if (run.clock >= 313 && run.clock < 333 && !run.flags.peakWarned && !run.flags.peakDone) {
      setRun((r) => (r ? applyEffects(r, { flags: { peakWarned: true } }) : r));
      setPartnerLine(CAREER.peakWarn);
      toast("✦ 03:13 — twenty minutes to 3:33");
    }
  }, [run, screen, toast]);

  // 3:33 AM — the peak (Phase 2): crossing 03:33 interrupts
  // whatever you were doing. Watches the clock so every
  // time-advancing path (choices, tasks, mail) triggers it.
  const prevClockRef = useRef(0);
  useEffect(() => {
    if (!run || screen !== "play") return;
    const prev = prevClockRef.current;
    prevClockRef.current = run.clock;
    if (
      prev < 333 &&
      run.clock >= 333 &&
      run.clock < DAWN_AT &&
      !run.flags.peakDone &&
      !["peak333", "peak333_b", "peak333_c"].includes(run.nodeId)
    ) {
      setRun((r) =>
        r
          ? { ...r, nodeId: "peak333", lineIdx: 0, pendingGoto: "hub", lastWasEncounter: true }
          : r
      );
      playSound("glitchZap");
      toast("03:33:33 — the store is breathing");
    }
  }, [run, screen, toast]);

  const goTo = useCallback(
    (target, currentRun) => {
      let next = { ...currentRun };
      if (target === "@hub") target = "hub";
      if (target === "@email") {
        setRun(next);
        setScreen("email");
        setOpenEmailId(null);
        setEmailResponse(null);
        playSound("dialBlip");
        return;
      }
      if (target === "@gum" || target === "@gumCoin" || target === "@gumPortal" || target === "@gumKeep" || target === "@gumLand") {
        if (target === "@gumCoin") {
          next = applyEffects(next, { removeItem: "strange-coin", xp: 5 });
          next.nodeId = "gum_coin";
        } else if (target === "@gumPortal") {
          next.nodeId = "gum_portal";
        } else if (target === "@gumKeep") {
          next.nodeId = "gum_keep";
        } else if (target === "@gumLand") {
          const spots = ["freezer", "snacks", "stocking", "register", "breakroom", "storage", "entrance", "aisle0", "stockroom", "lostfound", "parking", "roof"];
          next.nodeId = spots[Math.floor(Math.random() * spots.length)];
        } else {
          const roll = Math.random();
          next.nodeId = roll < 0.4 ? "gum_good" : roll < 0.7 ? "gum_bad" : roll < 0.85 ? "gum_portal" : "gum_keep";
        }
        next.lineIdx = 0;
        setRun(next);
        return;
      }
      if (target.startsWith("@ending:")) {
        finishRun(target.slice("@ending:".length), next);
        return;
      }
      if (target === "@return") {
        target = next.pendingGoto || "hub";
        next.pendingGoto = null;
        next.lastWasEncounter = true;
      } else {
        // (3:33 peak interrupt lives in a clock-crossing
        // effect below — it must see the pre-choice clock.)
        // OG Mikachu introduction: first hub arrival of the shift.
        if (target === "hub" && !currentRun.flags.ogMet && currentRun.clock >= 5 && currentRun.nodeId !== "og_meet" && currentRun.nodeId !== "og_meet2") {
          next.pendingGoto = "hub";
          next.nodeId = "og_meet";
          next.lineIdx = 0;
          playSound("dialBlip");
          setRun(next);
          return;
        }
        // Absurd ambient roll when returning to the hub.
        const absurdExcluded = ["rosa_escape", "timeslip2003", "og_meet", "og_meet2", "monitors_broadcast", "hub"];
        if (
          target === "hub" &&
          !absurdExcluded.includes(currentRun.nodeId) &&
          currentRun.clock >= 25 &&
          currentRun.clock < DAWN_SOON_AT &&
          currentRun.clock - (currentRun.flags.lastAbsurdClock ?? -999) >= 32 &&
          Math.random() < Math.min(0.5, (actOf(currentRun.clock) >= 2 ? 0.38 : 0.32) + 0.02 * ((currentRun.day || 1) - 1))
        ) {
          const lvl = levelFor(currentRun.xp);
          const seen = currentRun.absurdSeen || [];
          const pool = ABSURD_EVENTS.filter(
            (e) => meetsRequires(e.requires, currentRun, lvl) && !seen.slice(-3).includes(e.id)
          );
          if (pool.length) {
            const ev = pool[Math.floor(Math.random() * pool.length)];
            next.pendingGoto = "hub";
            next.absurdSeen = [...seen, ev.id];
            next.flags = { ...next.flags, lastAbsurdClock: currentRun.clock };
            next.nodeId = ev.id;
            next.lineIdx = 0;
            next.lastWasEncounter = true;
            playSound("dialBlip");
            setRun(next);
            return;
          }
        }
        // Random encounter roll when leaving a hub node.
        // Pool: store encounters + absurd customers.
        // Density rises by act (Dec 21, 2026 pacing).
        const fromNode = NODES[currentRun.nodeId] || OG_NODES[currentRun.nodeId];
        const isEncounterTarget =
          ENCOUNTERS.some((e) => e.id === target) || CUSTOMERS.some((e) => e.id === target);
        if (fromNode?.hub && !isEncounterTarget && !currentRun.lastWasEncounter && target !== "hub") {
          const act = actOf(currentRun.clock);
          const chance =
            (act === 1 ? 0.16 : act === 2 ? 0.22 : 0.28) +
            (100 - currentRun.sanity) / 500 +
            // Phase 2: marked Glitches draw the store's eye;
            // later days run a little weirder.
            (currentRun.flags.marked ? 0.08 : 0) +
            Math.min(0.05, 0.01 * ((currentRun.day || 1) - 1));
          if (Math.random() < chance) {
            const lvl = levelFor(currentRun.xp);
            const seenAll = [...(currentRun.encSeen || []), ...(currentRun.customersSeen || [])];
            const pool = [...ENCOUNTERS, ...CUSTOMERS].filter(
              (e) => meetsRequires(e.requires, currentRun, lvl) && !seenAll.slice(-2).includes(e.id)
            );
            const enc = pool[Math.floor(Math.random() * pool.length)] || ENCOUNTERS[0];
            next.pendingGoto = target;
            if (CUSTOMERS.some((c) => c.id === enc.id)) {
              next.customersSeen = [...(currentRun.customersSeen || []), enc.id];
            } else {
              next.encSeen = [...currentRun.encSeen, enc.id];
            }
            next.nodeId = enc.id;
            next.lineIdx = 0;
            next.lastWasEncounter = true;
            if (currentRun.flags.marked) {
              next.sanity = Math.max(0, next.sanity - 3);
              toast("⚠ the mark pulls the store closer (−3 sanity)");
            }
            playSound("glitchZap");
            setRun(next);
            return;
          }
        }
        next.lastWasEncounter = false;
      }
      next.nodeId = target;
      next.lineIdx = 0;
      setRun(next);
    },
    [finishRun]
  );

  // Monitor feeds: first view pays out lore + effects;
  // repeat views rotate captions.
  const viewFeed = useCallback(
    (feedId) => {
      if (!run) return;
      const feed = MONITOR_FEEDS[feedId];
      if (!feed) return;
      setMonitorFeed(feedId);
      let next = applyEffects(run, { minutes: 2 });
      const first = !run.flags[`feed:${feedId}`];
      if (first) {
        next = applyEffects(next, {
          ...(feed.firstEffects || {}),
          flags: { ...(feed.firstEffects?.flags || {}), [`feed:${feedId}`]: true },
        });
        if (feed.firstEffects?.xp) toast(`+${feed.firstEffects.xp} XP`);
        if (feed.firstEffects?.sanity) {
          toast(feed.firstEffects.sanity > 0 ? `sanity +${feed.firstEffects.sanity}` : `sanity ${feed.firstEffects.sanity}`);
        }
        setPropLine(feed.firstCaption);
      } else {
        const count = run.flags[`feedcount:${feedId}`] || 0;
        next = applyEffects(next, { flags: { [`feedcount:${feedId}`]: "+1" } });
        setPropLine(feed.caption[count % feed.caption.length]);
      }
      playSound("dialBlip");
      if (next.sanity <= 0) finishRun("store", next);
      else setRun(next);
    },
    [run, toast, finishRun]
  );

  // Entering the monitors shows the current feed's caption.
  useEffect(() => {
    if (screen === "play" && node?.monitors && run) {
      const feed = MONITOR_FEEDS[monitorFeed];
      if (feed && !run.flags[`feed:${monitorFeed}`]) {
        viewFeed(monitorFeed);
      } else if (feed) {
        const count = run.flags[`feedcount:${monitorFeed}`] || 0;
        setPropLine(feed.caption[count % feed.caption.length]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run?.nodeId, screen]);

  // Poke-able scene props: rotating reactions, first-poke effects.
  const pokeProp = useCallback(
    (prop) => {
      if (!run) return;
      const count = run.flags[`poke:${prop.id}`] || 0;
      setPropLine(prop.lines[count % prop.lines.length]);
      let next = applyEffects(run, { flags: { [`poke:${prop.id}`]: "+1" } });
      if (count === 0 && prop.effects) {
        next = applyEffects(next, prop.effects);
        if (prop.effects.xp) toast(`+${prop.effects.xp} XP`);
        if (prop.effects.sanity) {
          toast(prop.effects.sanity > 0 ? `sanity +${prop.effects.sanity}` : `sanity ${prop.effects.sanity}`);
        }
        playSound(prop.effects.sound || "dialBlip");
      } else {
        playSound("dialBlip");
      }
      if (next.sanity <= 0) finishRun("store", next);
      else setRun(next);
    },
    [run, toast, finishRun]
  );

  // Ask OG Mikachu: contextual hints with a cooldown.
  const askOG = useCallback(() => {
    if (!run || !node) return;
    const last = run.flags.ogHintClock ?? -999;
    if (run.clock - last < 15) {
      setPartnerLine(
        "Give me a sec, Glitch — I'm patching an aisle in 1987 and the real world at the same time. Multitasking is my love language."
      );
      playSound("dialBlip");
      return;
    }
    const hint =
      OG_HINTS[node.id] || OG_HINTS.default[Math.floor(run.clock / 15) % OG_HINTS.default.length];
    setPartnerLine(hint);
    playSound("dialBlip");
    setRun((r) => (r ? applyEffects(r, { flags: { ogHintClock: r.clock } }) : r));
  }, [run, node]);

  const choose = useCallback(
    (choice) => {
      if (!run) return;
      // OG Mikachu warns before haunted picks (once each).
      if (OG_WARNINGS[choice.id] && !warnedIds.includes(choice.id)) {
        setWarnedIds((w) => [...w, choice.id]);
        setPartnerLine(OG_WARNINGS[choice.id]);
        playSound("dialBlip");
        return;
      }
      // Monitor feed switches stay on the monitors node.
      if (choice.feed) {
        viewFeed(choice.feed);
        return;
      }
      setPartnerLine(null);
      let next = applyEffects(run, choice.effects, choice.id);
      if (choice.once) next = applyEffects(next, { flags: { [`chose:${choice.id}`]: true } });
      next.maxDistortion = Math.max(next.maxDistortion, distortion);
      // OG rescue: once per run, she patches sanity off the edge.
      if (next.sanity > 0 && next.sanity < 25 && !next.flags.ogRescue && next.clock >= 60) {
        next = applyEffects(next, { sanity: 10, flags: { ogRescue: true } });
        setPartnerLine(OG_RESCUE_LINE);
        toast("✦ OG Mikachu patched your sanity +10");
      }
      if (choice.effects?.sound) playSound(choice.effects.sound);
      if (choice.effects?.xp) toast(`+${choice.effects.xp} XP`);
      if (choice.effects?.item) {
        toast(`got: ${ITEMS[choice.effects.item]?.label || choice.effects.item}`);
        playSound("discoveryChime");
      }
      if (choice.effects?.sanity) {
        toast(choice.effects.sanity > 0 ? `sanity +${choice.effects.sanity}` : `sanity ${choice.effects.sanity}`);
      }
      const lvlAfter = levelFor(next.xp);
      if (lvlAfter > level) {
        toast(`LEVEL ${lvlAfter} — ${tierFor(lvlAfter)} tier${lvlAfter === 3 ? " · Shadow Sight unlocked" : lvlAfter === 5 ? " · Bloodlight Vision unlocked" : ""}`);
        playSound("discoveryChime");
      }
      if (next.sanity <= 0) {
        finishRun("store", next);
        return;
      }
      if (next.clock >= DAWN_AT && !String(choice.goto).startsWith("@ending:")) {
        finishRun("dawn", next);
        return;
      }
      goTo(choice.goto, next);
    },
    [run, distortion, level, toast, finishRun, goTo, warnedIds, viewFeed]
  );

  // Phase 2 clock-in (Dec 21, 2026): pick up to 3 locker
  // items to carry, then start Day N.
  const [lockerPick, setLockerPick] = useState([]);
  const beginClockIn = useCallback(() => {
    const locker = gameSave.career?.locker || [];
    if (locker.length > 0) {
      setLockerPick(locker.slice(0, 3));
      setScreen("locker");
    } else {
      startShift([]);
    }
  }, [gameSave.career]);

  const startShift = useCallback((carry = []) => {
    const day = (gameSave.shifts || 0) + 1;
    const career = { ...(gameSave.career || DEFAULT_CAREER), endingsCount: gameSave.endings.length };
    const fresh = freshRun(day, career, carry);
    knownMailRef.current = new Set();
    setRun(fresh);
    setGameSave((g) => ({ ...g, run: fresh, shifts: g.shifts + 1 }));
    setScreen("play");
    setEndingId(null);
    setTask(null);
    setPaText(null);
    setPropLine(null);
    setPartnerLine(null);
    setWarnedIds([]);
    setMonitorFeed("cam-02");
    playSound("doorBell");
    // Phase 2: OG greets returning Glitches by day.
    if (day >= 2) {
      const line =
        CAREER.ogDayLines[day] ||
        CAREER.ogDayLines[Math.max(...Object.keys(CAREER.ogDayLines).map(Number).filter((d) => d <= day))];
      if (line) setPartnerLine(line);
    }
  }, [gameSave.shifts, gameSave.career, gameSave.endings]);

  const continueShift = useCallback(() => {
    if (!gameSave.run) return;
    setRun(gameSave.run);
    setScreen("play");
    playSound("dialBlip");
  }, [gameSave.run]);

  const resolveTask = useCallback(
    (accepted) => {
      if (!task || !run) return;
      const effects = accepted ? task.accept : task.ignore;
      const next = applyEffects(run, { ...effects, minutes: accepted ? 12 : 2 });
      if (accepted) {
        // Shift Report counts completed tasks (additive field).
        next.tasksDone = [...new Set([...(next.tasksDone || []), task.id])];
        const bits = [`+${task.accept.xp || 0} XP`];
        if (task.accept.sanity) bits.push(`sanity ${task.accept.sanity > 0 ? "+" : ""}${task.accept.sanity}`);
        toast(`⏰ shift task done: ${bits.join(" · ")} — logged in your logbook`);
        playSound("chaChing");
      } else {
        toast("⏰ shift task ignored — the store noticed. Logged.");
      }
      setTask(null);
      if (next.sanity <= 0) finishRun("store", next);
      else setRun(next);
    },
    [task, run, toast, finishRun]
  );

  const openEmail = useCallback(
    (email) => {
      setOpenEmailId(email.id);
      setEmailResponse(null);
      if (run && !run.readEmails.includes(email.id)) {
        const next = applyEffects(
          { ...run, readEmails: [...run.readEmails, email.id] },
          email.onRead
        );
        if (next.sanity <= 0) finishRun("store", next);
        else setRun(next);
      }
    },
    [run, finishRun]
  );

  const replyEmail = useCallback(
    (email, reply) => {
      if (!run) return;
      let next = applyEffects(
        { ...run, repliedEmails: { ...run.repliedEmails, [email.id]: reply.id } },
        reply.effects
      );
      if (reply.effects?.xp) toast(`+${reply.effects.xp} XP`);
      if (next.sanity <= 0) {
        finishRun("store", next);
        return;
      }
      if (reply.goto) {
        setScreen("play");
        goTo(reply.goto, { ...next, lastWasEncounter: true });
        return;
      }
      setRun(next);
      setEmailResponse(fill(reply.response));
    },
    [run, toast, finishRun, goTo, fill]
  );

  const useItem = useCallback(
    (itemId) => {
      if (!run) return;
      const item = ITEMS[itemId];
      if (!item?.usable) return;
      const next = applyEffects(run, { ...item.useEffects, removeItem: itemId });
      toast(`used: ${item.label}`);
      setRun(next);
    },
    [run, toast]
  );

  const visibleChoices = useMemo(() => {
    if (!node || !run) return [];
    return node.choices
      .filter((c) => !(c.once && run.flags[`chose:${c.id}`]))
      .map((c) => ({ ...c, locked: !meetsRequires(c.requires, run, level) }))
      .filter((c) => !c.locked || c.showLocked);
  }, [node, run, level]);

  const linesShown = node ? node.lines.slice(0, run.lineIdx + 1) : [];
  const allLinesShown = node ? run.lineIdx >= node.lines.length - 1 : false;
  const clockGlitchy = distortion >= 3 && clockTick % 3 === 0;

  // ------------------------------------------------ context panel
  // CAM 00 side monitor (Dec 21, 2026 playtest tweak): who
  // you're talking to, or what you're doing. Derived from
  // the current line's speaker, the node's subject sprite,
  // and the phase (reading vs deciding).
  const possibilities = possibilitiesCount(run);
  const ctxPanel = useMemo(() => {
    if (!node || !run) return null;
    const feed = node.monitors ? MONITOR_FEEDS[monitorFeed] : null;
    const activity = feed
      ? `Watching ${feed.cam} — ${feed.label}`
      : allLinesShown
        ? DECISION_ACTIVITY[node.id] || CUSTOMER_ACTIVITY[node.id] || "Deciding what to do next"
        : NODE_ACTIVITY[node.id] || SCENE_ACTIVITY[node.scene] || "Working the night shift";
    const base = {
      activity,
      location: node.chip || "THE CHECK OUT",
      clockText: clockLabel(run.clock, clockGlitchy),
      possibilities,
      taskText: task ? fill(task.text) : null,
      sanityLabel: stage.label,
    };
    if (paText) {
      return { ...base, mode: "pa", portraitId: "manager", name: "The Manager (unseen)", status: SPEAKER_STATUS.manager };
    }
    if (node.id === "hub") {
      return { ...base, mode: "partner", portraitId: "mikachu", name: SPEAKERS.mikachu, status: SPEAKER_STATUS.mikachu };
    }
    const currentWho = partnerLine
      ? "mikachu"
      : propLine?.who || linesShown[linesShown.length - 1]?.who || "narrator";
    if (currentWho !== "narrator") {
      return {
        ...base,
        mode: "speaker",
        portraitId: currentWho,
        name: SPEAKERS[currentWho] || currentWho,
        status: SPEAKER_STATUS[currentWho] || "",
      };
    }
    // Narration with somebody present: show the subject.
    const subject =
      node.id === "abs-marigold"
        ? "marigold"
        : node.id === "abs-praline"
          ? "praline"
          : node.id === "abs-vex"
            ? "vex"
            : node.sprite && node.sprite !== "mikachu"
              ? node.sprite
              : node.id.startsWith("cust-")
                ? "customer"
                : null;
    if (subject) {
      const subjectNames = { marigold: "Marigold", praline: "Praline", vex: "Vex", customer: "A Customer" };
      return {
        ...base,
        mode: "subject",
        portraitId: subject,
        name: SPEAKERS[subject] || subjectNames[subject] || subject,
        status: SPEAKER_STATUS[subject] || "",
      };
    }
    return { ...base, mode: "activity", portraitId: "you", name: glitchName, status: SPEAKER_STATUS.you };
  }, [node, run, monitorFeed, allLinesShown, clockGlitchy, possibilities, task, fill, stage.label, paText, partnerLine, propLine, linesShown, glitchName]);

  // ------------------------------------------------ locker
  if (screen === "locker") {
    const locker = gameSave.career?.locker || [];
    const togglePick = (id) => {
      setLockerPick((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 3 ? prev : [...prev, id]
      );
    };
    return (
      <div className="cog cog-title-screen" style={cogStyle}>
        <div className="cog-title-sign" aria-hidden="true">
          <span className="cog-title-neon">THE LOCKER</span>
          <span className="cog-title-open">day {(gameSave.shifts || 0) + 1} · clock-in</span>
        </div>
        <p className="cog-promise">
          Weird things you found, took, or were given — kept between shifts. Carry up to 3 into tonight. Some of them open doors.
        </p>
        <div className="cog-locker-list">
          {locker.map((id) => {
            const item = ITEMS[id];
            if (!item) return null;
            const picked = lockerPick.includes(id);
            return (
              <button
                key={id}
                type="button"
                className={`cog-locker-item${picked ? " is-picked" : ""}`}
                aria-pressed={picked}
                onClick={() => togglePick(id)}
              >
                <span className="cog-locker-glyph" aria-hidden="true">{item.glyph}</span>
                <span className="cog-locker-name">{item.label}</span>
                <span className="cog-locker-blurb">{item.blurb}</span>
                <span className="cog-locker-state">{picked ? "CARRYING" : "in locker"}</span>
              </button>
            );
          })}
        </div>
        <div className="cog-title-actions">
          <button type="button" className="cog-btn is-gold" onClick={() => startShift(lockerPick)}>
            ▶ Clock in for Day {(gameSave.shifts || 0) + 1} ({lockerPick.length}/3 carried)
          </button>
          <button type="button" className="cog-btn" onClick={() => setScreen("title")}>
            Back
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------------ title
  if (screen === "title") {
    return (
      <div className="cog cog-title-screen" style={cogStyle}>
        <div className="cog-title-sign" aria-hidden="true">
          <span className="cog-title-neon">THE CHECK OUT</span>
          <span className="cog-title-open">open (probably)</span>
        </div>
        <div className="cog-title-art">
          <GameScene scene="exterior" distortion={0} reducedMotion={reducedMotion} />
        </div>
        <p className="cog-tagline">{GAME_META.tagline}</p>
        <p className="cog-promise">{GAME_META.promise}</p>
        <p className="cog-title-sub">
          {GAME_META.subtitle} · a night shift visual novel · rebuilt from Mikachu's V.2
        </p>
        <div className="cog-title-actions">
          <button type="button" className="cog-btn is-gold" onClick={beginClockIn}>
            ▶ {gameSave.shifts > 0 ? `Clock in for Day ${(gameSave.shifts || 0) + 1}` : "New Shift"}
          </button>
          {gameSave.run && (
            <button type="button" className="cog-btn" onClick={continueShift}>
              Continue Shift — {clockLabel(gameSave.run.clock, false)}, Lv.{levelFor(gameSave.run.xp)}
            </button>
          )}
          <button type="button" className="cog-btn" onClick={() => setScreen("gallery")}>
            Endings ({gameSave.endings.length}/{ENDING_ORDER.length})
          </button>
        </div>
        <p className="cog-title-textsize">
          text size {textSizeToggle}
        </p>
        {gameSave.shifts > 0 && (
          <div className="cog-career-card" aria-label="Your career at the Check Out">
            <p className="cog-career-head">
              CAREER — DAY {(gameSave.shifts || 0) + 1} NEXT · {rankForCareer({ ...(gameSave.career || DEFAULT_CAREER), shifts: gameSave.shifts, endingsCount: gameSave.endings.length }).name}
            </p>
            <p className="cog-career-line">
              Wallet ${(gameSave.career?.wallet || 0).toFixed(2)} · Locker {(gameSave.career?.locker || []).length} item{(gameSave.career?.locker || []).length === 1 ? "" : "s"} · Career possibilities {gameSave.career?.possTotal || 0}
              {gameSave.career?.marked ? " · ⚠ MARKED by the store" : ""}
            </p>
            {(gameSave.career?.log || []).slice(0, 3).map((entry, i) => (
              <p key={i} className="cog-career-log">{entry}</p>
            ))}
          </div>
        )}
        <div className="cog-howto">
          <p className="cog-howto-head">how to work this shift</p>
          {GAME_META.howTo.map((line, i) => (
            <p key={i}>{fill(line)}</p>
          ))}
          <p className="cog-howto-note">
            {profile
              ? `clocking in as ${profile.sigil} ${profile.name} — your progress saves on this device.`
              : "tip: set your Glitch name on the desktop and the store will use it. It already knows it, but manners matter."}
          </p>
        </div>
        <div className="cog-title-links">
          <Link to="/check-out" className="cog-link">← back to The Check Out</Link>
          <Link to="/world3d" className="cog-link">← back to the map</Link>
        </div>
        {gameSave.shifts > 0 && (
          <p className="cog-title-stats">
            shifts worked: {gameSave.shifts} · best XP: {gameSave.bestXp}
          </p>
        )}
      </div>
    );
  }

  // ------------------------------------------------ gallery
  if (screen === "gallery") {
    return (
      <div className="cog" style={cogStyle}>
        <h2 className="cog-heading">Endings Gallery</h2>
        <p className="cog-sub">Dawn is earned, not sold. {gameSave.endings.length} of {ENDING_ORDER.length} endings found.</p>
        <div className="cog-endings-grid">
          {ENDING_ORDER.map((id) => {
            const found = gameSave.endings.includes(id);
            return (
              <div key={id} className={`cog-ending-card${found ? " is-found" : ""}`}>
                <p className="cog-ending-glyph" aria-hidden="true">{found ? ENDINGS[id].glyph : "?"}</p>
                <p className="cog-ending-name">{found ? ENDINGS[id].title : "ENDING — ???"}</p>
                <p className="cog-ending-hint">
                  {found
                    ? ENDINGS[id].lines[0].slice(0, 110) + "…"
                    : id === "dawn"
                      ? "Survive until 06:00."
                      : id === "rosa"
                        ? "Somebody else deserves a sunrise too."
                        : id === "ritual-light"
                          ? "Chalk, salt, and a kind heart."
                          : id === "ritual-shadow"
                            ? "Chalk, salt, and the pen."
                            : id === "signal"
                              ? "Watch the footage. All of it. Then bring static."
                              : id === "early"
                                ? "Audacity is legal tender after 02:00."
                                : "Let the hum win."}
                </p>
              </div>
            );
          })}
        </div>
        <button type="button" className="cog-btn" onClick={() => setScreen("title")}>
          ← back
        </button>
      </div>
    );
  }

  // ------------------------------------------------ ending
  if (screen === "ending" && endingId) {
    const ending = ENDINGS[endingId];
    const finalRun = run || gameSave.run;
    const variants = (ending.variants || []).filter((v) =>
      finalRun ? meetsRequires(v.when, finalRun, levelFor(finalRun.xp)) : false
    );
    return (
      <div className="cog cog-ending-screen" style={cogStyle}>
        <p className="cog-ending-big-glyph" aria-hidden="true">{ending.glyph}</p>
        <h2 className="cog-heading">{ending.title}</h2>
        {ending.lines.map((line, i) => (
          <p key={i} className="cog-ending-line">{fill(line)}</p>
        ))}
        {variants.map((v, i) => (
          <p key={i} className="cog-ending-line is-variant">{fill(v.text)}</p>
        ))}
        {/* SHIFT REPORT card (Dec 21, 2026): the store issues
            a CCTV evidence still for every clock-out. */}
        <ShiftReportCard
          report={
            // Prefer the finishRun snapshot: it carries the
            // paycheck stub + promotion (Phase 2).
            gameSave.lastReport?.endingId === endingId
              ? gameSave.lastReport
              : finalRun
                ? buildShiftReport(endingId, finalRun, glitchName, gameSave.shifts)
                : gameSave.lastReport
          }
          endings={gameSave.endings}
        />
        <div className="cog-title-actions">
          <button type="button" className="cog-btn is-gold" onClick={beginClockIn}>
            ▶ {gameSave.shifts > 0 ? `Clock in for Day ${(gameSave.shifts || 0) + 1}` : "New Shift"}
          </button>
          <button type="button" className="cog-btn" onClick={() => setScreen("gallery")}>
            Endings ({gameSave.endings.length}/{ENDING_ORDER.length})
          </button>
          <Link to="/check-out" className="cog-btn">Back to The Check Out</Link>
        </div>
      </div>
    );
  }

  if (!run || !node) return null;

  // ------------------------------------------------ email
  if (screen === "email") {
    // NOTE: this must not be named `openEmail` — that would shadow
    // the openEmail() callback above and row clicks would call
    // `undefined(email)` instead of opening the mail.
    const currentEmail = EMAILS.find((e) => e.id === openEmailId);
    return (
      <div className="cog cog-in-game" style={cogStyle}>
        <div className="cog-mail-head">
          <p className="cog-chip">CORNER PROVISIONS EMPLOYEE MAIL</p>
          <p className="cog-mail-sub">
            terminal: BREAK-ROOM-01 · {unreadCount} unread · this mailbox is monitored by the building
          </p>
        </div>
        {!currentEmail && (
          <div className="cog-mail-list">
            {unlockedEmails.length === 0 && (
              <p className="cog-mail-empty">No mail yet. The store is composing itself.</p>
            )}
            {unlockedEmails.map((e) => {
              const unread = !run.readEmails.includes(e.id);
              const replied = Boolean(run.repliedEmails[e.id]);
              return (
                <button
                  key={e.id}
                  type="button"
                  className={`cog-mail-row${unread ? " is-unread" : ""}`}
                  onClick={() => openEmail(e)}
                >
                  <span className="cog-mail-dot" aria-hidden="true">{unread ? "✉" : "✉︎"}</span>
                  <span className="cog-mail-meta">
                    <strong>{fill(e.from)}</strong>
                    <span>{fill(e.subject)}</span>
                  </span>
                  <span className="cog-mail-date">{e.date}{replied ? " · replied" : ""}</span>
                </button>
              );
            })}
            <p className="cog-mail-note">
              More mail arrives as the night deepens. Some of it is from 1987. Some of it is from you.
            </p>
          </div>
        )}
        {currentEmail && (
          <div className="cog-mail-open">
            <p className="cog-mail-from">From: {fill(currentEmail.from)}</p>
            <p className="cog-mail-subject">{fill(currentEmail.subject)}</p>
            <p className="cog-mail-date-line">{currentEmail.date}</p>
            {currentEmail.body.map((para, i) => (
              <p key={i} className="cog-mail-body">{fill(para)}</p>
            ))}
            {emailResponse ? (
              <div className="cog-mail-response">
                <p>{emailResponse}</p>
                <button type="button" className="cog-btn" onClick={() => { setOpenEmailId(null); setEmailResponse(null); }}>
                  ← inbox
                </button>
              </div>
            ) : run.repliedEmails[currentEmail.id] ? (
              <div className="cog-mail-response">
                <p>Replied. The building has noted your reply. The building notes everything.</p>
                <button type="button" className="cog-btn" onClick={() => setOpenEmailId(null)}>
                  ← inbox
                </button>
              </div>
            ) : (
              <div className="cog-choices">
                {currentEmail.replies.map((r) => (
                  <button key={r.id} type="button" className="cog-choice" onClick={() => replyEmail(currentEmail, r)}>
                    <span aria-hidden="true">{ICONS[r.icon] || ICONS.plain}</span> {fill(r.label)}
                  </button>
                ))}
                <button type="button" className="cog-choice is-quiet" onClick={() => setOpenEmailId(null)}>
                  ← inbox
                </button>
              </div>
            )}
          </div>
        )}
        <div className="cog-mail-foot">
          <button type="button" className="cog-btn" onClick={() => setScreen("play")}>
            ← back to the break room
          </button>
          <span className="cog-clock-inline">{clockLabel(run.clock, clockGlitchy)}</span>
        </div>
      </div>
    );
  }

  // ------------------------------------------------ play
  const xpToNext = level * 60 - run.xp;
  return (
    <div className={`cog cog-play stage-${stage.id}${layoutB ? " layout-b" : " layout-a"}`} style={cogStyle}>
      <div className="cog-topbar">
        <span className="cog-chip">{node.chip}</span>
        <span className="cog-chip cog-act-chip" title="shift act">
          {actOf(run.clock) === 1 ? "ACT I" : actOf(run.clock) === 2 ? "ACT II" : "ACT III"}
        </span>
        <span className="cog-chip" title="career day">
          DAY {run.day || 1}
        </span>
        <span className={`cog-clock${clockGlitchy ? " is-glitching" : ""}`} aria-label="in-game clock">
          {clockLabel(run.clock, clockGlitchy)}
        </span>
        <span className="cog-topbar-stats">
          Lv.{level} {tier} · {alignLabel(run.align)}
        </span>
      </div>

      {/* Phone-only glance strip: tier / sanity / XP / mail at a
          thumb's reach; tap to unfold the full stat panel. */}
      <button
        type="button"
        className="cog-statstrip"
        onClick={() => setStatsOpen((v) => !v)}
        aria-expanded={statsOpen}
        aria-label={statsOpen ? "Hide stats panel" : "Show stats panel"}
      >
        <span>✦ {tier} Lv.{level}</span>
        <span>🧠 {stage.label}</span>
        <span>XP {run.xp}/{level * 60}</span>
        {unreadCount > 0 && <span>✉ {unreadCount}</span>}
        <span className="cog-statstrip-toggle" aria-hidden="true">
          {statsOpen ? "▾ stats" : "▸ stats"}
        </span>
      </button>

      <div className={`cog-layout${statsOpen ? " stats-open" : ""}`}>
        <div className="cog-main">
          {/* Scroll region: scene + banners + dialogue. The
              footer below (Continue / choices) is a flex
              sibling, never a sticky overlay, so it can never
              paint over the PA banner or narration. On phones
              both wrappers become display:contents and the
              single-column flow is unchanged. */}
          <div className="cog-scroll">
          {/* Stage: CCTV scene + CAM 00 context panel filling
              the blank space beside the feed (Dec 21, 2026). */}
          <div className="cog-stage">
          <div className={`cog-scene-wrap${["peak333", "peak333_b", "peak333_c"].includes(node.id) ? " is-peak" : ""}`}>
            {node.monitors ? (
              <>
                <div className="cog-scene-fade" key={monitorFeed}>
                  <GameScene
                    scene={MONITOR_FEEDS[monitorFeed].scene}
                    sprite={null}
                    distortion={distortion}
                    reducedMotion={reducedMotion}
                    cctv={{
                      cam: MONITOR_FEEDS[monitorFeed].cam,
                      label: MONITOR_FEEDS[monitorFeed].label,
                      elapsedMin: run.clock,
                      glitchClocks: CHECKOUT.distortion.clockDisplays,
                    }}
                  />
                </div>
                <div className="cog-monitor-tiles" role="group" aria-label="Security camera feeds">
                  {Object.entries(MONITOR_FEEDS).map(([feedId, feed]) => (
                    <button
                      key={feedId}
                      type="button"
                      className={`cog-monitor-tile${feedId === monitorFeed ? " is-active" : ""}`}
                      onClick={() => viewFeed(feedId)}
                      aria-pressed={feedId === monitorFeed}
                      aria-label={`Watch ${feed.cam} ${feed.label}`}
                    >
                      <GameScene scene={feed.scene} sprite={null} distortion={distortion} reducedMotion={reducedMotion} mini />
                      <span className="cog-monitor-tile-label">{feed.cam}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="cog-scene-fade" key={node.id}>
                <GameScene
                  scene={node.scene}
                  sprite={node.sprite}
                  distortion={distortion}
                  reducedMotion={reducedMotion}
                  cctv={{
                    cam: node.cam || CAM_BY_SCENE[node.scene] || "CAM 02",
                    label: node.chip,
                    elapsedMin: run.clock,
                    glitchClocks: CHECKOUT.distortion.clockDisplays,
                    peakLock: ["peak333", "peak333_b", "peak333_c"].includes(node.id),
                  }}
                />
              </div>
            )}
            {!node.monitors &&
              (PROPS[node.scene] || []).map((prop) => (
                <button
                  key={prop.id}
                  type="button"
                  className="cog-prop"
                  style={{ left: `${prop.x}%`, top: `${prop.y}%` }}
                  onClick={() => pokeProp(prop)}
                  aria-label={`Poke: ${prop.label}`}
                >
                  <span className="cog-prop-dot" aria-hidden="true" />
                  <span className="cog-prop-label" aria-hidden="true">{prop.label}</span>
                </button>
              ))}
            {partnerLine && (
              <GameSprite key={partnerLine} sprite="mikachu" className="cog-partner-pop" />
            )}
            {/* Layout B: speaker pop-up + activity caption
                overlay the scene frame (Dec 21, 2026). */}
            {layoutB && (
              <>
                <SpeakerPopUp context={ctxPanel} />
                <ActivityCaption context={ctxPanel} />
              </>
            )}
          </div>
          {!layoutB && <ContextPanel context={ctxPanel} />}
          </div>

          <div className="cog-toasts" aria-live="polite">
            {toasts.map((t) => (
              <p key={t.id} className="cog-toast">{t.text}</p>
            ))}
          </div>

          {task && (
            <div className="cog-task" role="alertdialog" aria-label="Shift task">
              <p className="cog-task-tag">📱 SHIFT TASK</p>
              <p className="cog-task-text">{fill(task.text)}</p>
              <div className="cog-task-actions">
                <button type="button" className="cog-btn is-gold" onClick={() => resolveTask(true)}>
                  Accept
                </button>
                <button type="button" className="cog-btn" onClick={() => resolveTask(false)}>
                  Ignore
                </button>
              </div>
            </div>
          )}

          {paText && (
            <div className="cog-pa" role="status" aria-live="polite">
              <span className={`cog-pa-tag${paSpeaking ? " is-speaking" : ""}`} aria-hidden="true">
                <span className="cog-pa-speaker">🔊</span> PA
              </span>
              <p>
                <span className="cog-pa-who">overhead, a voice nobody can place:</span> “{fill(paText)}”
              </p>
              <button type="button" className="cog-pa-dismiss" onClick={() => setPaText(null)} aria-label="Dismiss announcement">
                ×
              </button>
            </div>
          )}

          <div className="cog-dialogue" aria-live="polite">
            {node.sprite && <GameSprite sprite={node.sprite} className="cog-dialogue-sprite" />}
            <div className="cog-dialogue-lines" ref={linesRef}>
              {linesShown.map((line, i) => (
                <div key={i} className={`cog-line who-${line.who}`}>
                  {SPEAKERS[line.who] && <p className="cog-speaker">{SPEAKERS[line.who]}</p>}
                  <p className="cog-line-text">
                    {corruptText(fill(line.text), distortion, reducedMotion)}
                  </p>
                </div>
              ))}
              {propLine && (
                <div className={`cog-line cog-prop-line who-${propLine.who}`}>
                  {SPEAKERS[propLine.who] && <p className="cog-speaker">{SPEAKERS[propLine.who]}</p>}
                  <p className="cog-line-text">
                    {corruptText(fill(propLine.text), distortion, reducedMotion)}
                  </p>
                </div>
              )}
              {partnerLine && (
                <div className="cog-line cog-partner-line who-mikachu">
                  <p className="cog-speaker">{SPEAKERS.mikachu}</p>
                  <p className="cog-line-text">
                    {corruptText(fill(partnerLine), distortion, reducedMotion)}
                  </p>
                </div>
              )}
            </div>
          </div>
          </div>

          <div className="cog-footer">
          {run.clock >= DAWN_SOON_AT && run.clock < DAWN_AT && (
            <p className="cog-dawn-note">The sky is thinking about lightening. Dawn at 06:00 — head for the entrance.</p>
          )}

          {!allLinesShown ? (
            <button
              type="button"
              className="cog-btn is-gold cog-continue"
              onClick={() => setRun((r) => ({ ...r, lineIdx: r.lineIdx + 1 }))}
            >
              Continue <span className="cog-continue-arrow" aria-hidden="true">▸</span>
            </button>
          ) : (
            <div className="cog-choices">
              <p className="cog-whatdo" aria-hidden="true">✦ What do you do?</p>
              {visibleChoices.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`cog-choice icon-${c.icon}${c.locked ? " is-locked" : ""}${warnedIds.includes(c.id) ? " is-warned" : ""}`}
                  disabled={c.locked}
                  onClick={() => choose(c)}
                >
                  <span aria-hidden="true">{warnedIds.includes(c.id) ? "⚠" : ICONS[c.icon] || ICONS.plain}</span>{" "}
                  {c.locked && c.lockedLabel ? fill(c.lockedLabel) : fill(c.label)}
                </button>
              ))}
            </div>
          )}
          </div>
        </div>

        <aside className="cog-sidebar">
          {/* Layout B: powers read as a CCTV side monitor —
              CAM 00 vitals header with clock/task/possibilities. */}
          {layoutB && (
            <div className="cog-vitals">
              <p className="cog-vitals-head" aria-hidden="true">
                <span>CAM 00 — YOU</span>
                <span className="cog-ctx-rec"><span className="cog-ctx-dot" />REC</span>
              </p>
              <p className="cog-vitals-clock">{clockLabel(run.clock, clockGlitchy)}</p>
              <p className="cog-vitals-date">{run.sanity <= 20 ? "OCT 32 1987" : "OCT 31 1987"} · Day {run.day || 1} · {CAREER.ranks[run.rankIdx || 0].name}</p>
              {task && <p className="cog-vitals-task">⏰ {fill(task.text)}</p>}
              <p className="cog-vitals-poss">✦ possibilities discovered: {possibilities}/∞</p>
              <p className="cog-vitals-wallet">💵 wallet ${(run.wallet || 0).toFixed(2)}{run.flags.marked ? " · ⚠ MARKED" : ""}</p>
            </div>
          )}
          <div className="cog-stat cog-tier-card">
            <p className="cog-stat-kicker">✦ Mystical Tier</p>
            <p className="cog-tier-name">
              {tier} <span className="cog-tier-lv">Lv.{level}</span>
            </p>
            <div className="cog-stat-row">
              <span className="cog-stat-label">Experience</span>
              <span className="cog-stat-value">
                {run.xp} / {level * 60}
              </span>
            </div>
            <div className="cog-bar"><span style={{ width: `${Math.min(100, ((run.xp % 60) / 60) * 100)}%` }} /></div>
            <div className="cog-stat-row">
              <span className="cog-stat-label">🧠 Sanity</span>
            </div>
            <p className={`cog-sanity-name stage-${stage.id}`}>{stage.label}</p>
            <div className="cog-bar is-sanity"><span style={{ width: `${run.sanity}%` }} /></div>
            <div className="cog-stat-row">
              <span className="cog-stat-label">⚡ Alignment</span>
            </div>
            <p className="cog-align-name">{alignLabel(run.align)}</p>
            <div className="cog-align-track">
              <span className="cog-align-dot" style={{ left: `${((run.align + 12) / 24) * 100}%` }} />
            </div>
            <p className="cog-stat-note">💀 Shadow ←→ Light ♥</p>
            <div className="cog-abilities">
              <span className={`cog-ability${level >= 3 ? " is-on" : ""}`}>Shadow Sight</span>
              <span className={`cog-ability${level >= 5 ? " is-on" : ""}`}>Bloodlight Vision</span>
              <span className={`cog-ability${level >= 8 ? " is-on" : ""}`}>Oblivion Gaze</span>
            </div>
            {/* Possibilities live up top now (Dec 21, 2026):
                visible without sidebar scrolling. */}
            <p className="cog-stat-note cog-possibilities">
              ✦ possibilities discovered: {possibilities}/∞
            </p>
            <p className="cog-stat-note cog-wallet-line">
              💵 wallet ${(run.wallet || 0).toFixed(2)} · Day {run.day || 1} · {CAREER.ranks[run.rankIdx || 0].name}
              {run.flags.marked ? " · ⚠ MARKED" : ""}
            </p>
          </div>
          <div className="cog-stat">
            <p className="cog-stat-label">Inventory</p>
            {run.items.length === 0 && <p className="cog-stat-note">empty pockets, full shift.</p>}
            {run.items.map((id) => (
              <div key={id} className="cog-item">
                <span aria-hidden="true">{ITEMS[id]?.glyph}</span>
                <span className="cog-item-name">{ITEMS[id]?.label || id}</span>
                {ITEMS[id]?.usable && (
                  <button type="button" className="cog-mini-btn" onClick={() => useItem(id)}>
                    use
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="cog-stat">
            <p className="cog-stat-label">Mail</p>
            <p className="cog-stat-note">
              {unreadCount > 0 ? `${unreadCount} unread in the break room ✉` : "inbox quiet. for now."}
            </p>
          </div>
        </aside>
      </div>


      {/* Flip phone + hologram (Dec 22, 2026): decluttered
          topbar; tasks/logbook/inbox/shifts/OG/music/text/
          panels/pause live in the phone. Notifications (task
          banner above) work without opening it. */}
      <button
        type="button"
        className={`cog-phone-btn${phoneOpen ? " is-open" : ""}`}
        onClick={() => { setPhoneOpen((v) => !v); setPhoneApp("home"); }}
        aria-expanded={phoneOpen}
        aria-label={phoneOpen ? "Close your flip phone" : "Open your flip phone"}
        title="your phone"
      >
        <span className="cog-phone-flip" aria-hidden="true">
          <span className="cog-phone-lid" />
          <span className="cog-phone-base" />
        </span>
        {(task || unreadCount > 0) && (
          <span className="cog-phone-badge" aria-label={`${(task ? 1 : 0) + unreadCount} notifications`}>
            {(task ? 1 : 0) + unreadCount}
          </span>
        )}
      </button>

      {phoneOpen && (
        <div className="cog-phone-holo" role="dialog" aria-label="Your flip phone">
          <div className="cog-phone-head">
            <span aria-hidden="true">📱</span>
            <span className="cog-phone-title">
              {phoneApp === "home" ? "flip phone ✦ holo" : phoneApp}
            </span>
            <span className="cog-phone-clock">{clockLabel(run.clock, clockGlitchy)}</span>
            <button type="button" className="cog-phone-close" onClick={() => setPhoneOpen(false)} aria-label="Close phone">
              ×
            </button>
          </div>
          {phoneApp !== "home" && (
            <button type="button" className="cog-phone-back" onClick={() => setPhoneApp("home")}>
              ← apps
            </button>
          )}
          <div className="cog-phone-body">
            {phoneApp === "home" && (
              <div className="cog-phone-apps">
                <button type="button" className="cog-phone-app" onClick={() => setPhoneApp("tasks")}>
                  <span aria-hidden="true">⏰</span> Shift Tasks{task ? " ●" : ""}
                </button>
                <button type="button" className="cog-phone-app" onClick={() => setPhoneApp("shifts")}>
                  <span aria-hidden="true">🗓</span> Shifts
                </button>
                <button type="button" className="cog-phone-app" onClick={() => setPhoneApp("logbook")}>
                  <span aria-hidden="true">📓</span> Logbook ({run.log.length})
                </button>
                <button type="button" className="cog-phone-app" onClick={() => setPhoneApp("inbox")}>
                  <span aria-hidden="true">✉</span> Inbox{unreadCount > 0 ? ` (${unreadCount})` : ""}
                </button>
                <button type="button" className="cog-phone-app" onClick={() => { setPhoneOpen(false); askOG(); }}>
                  <span aria-hidden="true">✦</span> Ask OG
                </button>
                <button type="button" className="cog-phone-app" onClick={toggleMusic} aria-pressed={musicOn}>
                  <span aria-hidden="true">♪</span> Music {musicOn ? "on" : "off"}
                </button>
                <button type="button" className="cog-phone-app" onClick={toggleLayout} aria-pressed={layoutB}>
                  <span aria-hidden="true">⇄</span> Panels {layoutB ? "B" : "A"}
                </button>
                <span className="cog-phone-app is-static">
                  <span aria-hidden="true">A</span> Text {textSizeToggle}
                </span>
                <button type="button" className="cog-phone-app" onClick={() => { setPhoneOpen(false); setScreen("title"); }}>
                  <span aria-hidden="true">⏸</span> Pause
                </button>
              </div>
            )}
            {phoneApp === "tasks" && (
              <div className="cog-phone-panel">
                {task ? (
                  <>
                    <p className="cog-phone-note">⏰ {fill(task.text)}</p>
                    <div className="cog-task-actions">
                      <button type="button" className="cog-btn is-gold" onClick={() => resolveTask(true)}>Accept</button>
                      <button type="button" className="cog-btn" onClick={() => resolveTask(false)}>Ignore</button>
                    </div>
                  </>
                ) : (
                  <p className="cog-phone-note">No task right now. The store will buzz you. It always buzzes.</p>
                )}
                <p className="cog-phone-note">Tasks done this shift: {(run.tasksDone || []).length}</p>
              </div>
            )}
            {phoneApp === "shifts" && (
              <div className="cog-phone-panel">
                <p className="cog-phone-note">🗓 Day {run.day || 1} · {CAREER.ranks[run.rankIdx || 0].name}</p>
                <p className="cog-phone-note">💵 wallet ${(run.wallet || 0).toFixed(2)} · rate ${CAREER.ranks[run.rankIdx || 0].rate}/hr</p>
                <p className="cog-phone-note">Clock: {clockLabel(run.clock, clockGlitchy)} · dawn at 06:00</p>
                <p className="cog-phone-note">Next shift: Day {(run.day || 1) + 1} — pick it up from the title screen after this shift ends (locker carry included).</p>
                <button type="button" className="cog-btn" onClick={() => { setPhoneOpen(false); setScreen("title"); }}>
                  shift board / pause
                </button>
              </div>
            )}
            {phoneApp === "logbook" && (
              <div className="cog-phone-panel cog-phone-log">
                {run.log.length === 0 && <p className="cog-phone-note">Nothing yet. The night is young and lying about it.</p>}
                {[...run.log].reverse().map((entry) => (
                  <p key={entry.id} className="cog-log-entry">
                    <span className="cog-log-at">{entry.at}</span> {fill(entry.text)}
                  </p>
                ))}
              </div>
            )}
            {phoneApp === "inbox" && (
              <div className="cog-phone-panel">
                <p className="cog-phone-note">
                  {unreadCount > 0 ? `${unreadCount} unread in the break room ✉` : "inbox quiet. for now."}
                </p>
                <button type="button" className="cog-btn is-gold" onClick={() => { setPhoneOpen(false); setScreen("email"); }}>
                  open sketchy inbox
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
