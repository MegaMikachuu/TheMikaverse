// ============================================================
// SNIPS & SPELLS — magical grooming minigame
// Mikachu's canon (Dec 21, 2026): Kat runs the grooming
// salon grooming magical beings; Ri — short, Mexican, soft
// butch, sleeves of tats, very type-A no-nonsense sweet —
// works the salon floor; Kat takes the Butter Van on house
// calls. Brush, bathe, dry, trim, nails, finish: every
// client is a magical being with opinions, warnings, and a
// card you should actually read.
//
// Front of house (Dec 21, 2026): Reception + the Groomer
// Book (MoeGo-style) — Ri works the desk, Romeo (humanoid
// bearded dragon: driver / PA / bather) keeps the van book.
// Book appointments, look at the book, add clients; walk-ins
// still welcome. Salon mode (Ri) + Van mode (Kat + Romeo)
// feed one progression: glimmer tips, streaks, days, and an
// unlockable toolbelt. Zion reads auras (13 now, senior and
// distinguished). Luna & Romeo watch from the framed photo
// on the salon wall.
//
// Data + copy: src/data/snipsAndSpells.js
// Art: src/components/game/GroomArt.jsx
// ============================================================
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PixelIcon from "../components/PixelIcon.jsx";
import { useSave } from "../save/SaveContext.jsx";
import { bark, chaChing, discoveryChime, iconBlip, uiClick } from "../audio/sound.js";
import {
  brushSwish,
  bubblePop,
  dryerWhoosh,
  glimmerSparkle,
  happyChirp,
  snipSnip,
  softOops,
  sprayPssht,
  unlockFanfare,
  wiggleSqueak,
} from "../audio/groomSounds.js";
import {
  CLIENTS,
  GROOMERS,
  KAT_REAL_PAGE_URL,
  LINES,
  NEW_CLIENT_COATS,
  NEW_CLIENT_SPECIES,
  NEW_CLIENT_TEMPERAMENTS,
  NEW_CLIENT_WARNINGS,
  ROMEO,
  SERVICES,
  SNS_DISCOVERIES,
  SNS_SAVE_KEY,
  STEP_LABELS,
  TIME_SLOTS,
  UNLOCKS,
  ZION_SENIOR_NOTES,
  applyUnlockBonus,
  buildCustomClient,
  dayForGroomed,
  heartsForScore,
  isUnfinished,
  matsNeeded,
  pickLine,
  stepsForService,
  timingSpeed,
  timingZoneWidth,
  tipFor,
  unlocksForGroomed,
} from "../data/snipsAndSpells.js";
import {
  ClientSprite,
  KatSprite,
  RiSprite,
  RomeoSprite,
  SalonScene,
  VanScene,
  ZionSprite,
} from "../components/game/GroomArt.jsx";
import "./SnipsAndSpells.css";

// ------------------------------------------------------------
// Save
// ------------------------------------------------------------

function loadSnsSave() {
  const fresh = {
    glimmer: 0,
    groomed: 0,
    streak: 0,
    bestStreak: 0,
    perfects: 0,
    seen: [],
    recent: [],
    history: {},
    appointments: [],
    customClients: [],
    romeoMemorialSeen: false,
  };
  try {
    const raw = window.localStorage.getItem(SNS_SAVE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") return fresh;
    const num = (v) => (Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const arr = (v) =>
      Array.isArray(v) ? [...new Set(v.filter((x) => typeof x === "string"))] : [];
    const history =
      parsed.history && typeof parsed.history === "object" && !Array.isArray(parsed.history)
        ? parsed.history
        : {};
    const appointments = Array.isArray(parsed.appointments)
      ? parsed.appointments.filter(
          (a) => a && typeof a.clientId === "string" && typeof a.slot === "string"
        )
      : [];
    const customClients = Array.isArray(parsed.customClients)
      ? parsed.customClients.filter(
          (c) => c && typeof c.id === "string" && Array.isArray(c.steps) && c.steps.length
        )
      : [];
    return {
      glimmer: num(parsed.glimmer),
      groomed: num(parsed.groomed),
      streak: num(parsed.streak),
      bestStreak: num(parsed.bestStreak),
      perfects: num(parsed.perfects),
      seen: arr(parsed.seen),
      recent: arr(parsed.recent).slice(-3),
      history,
      appointments,
      customClients,
      romeoMemorialSeen: parsed.romeoMemorialSeen === true,
    };
  } catch {
    return fresh;
  }
}

function writeSnsSave(next) {
  try {
    window.localStorage.setItem(SNS_SAVE_KEY, JSON.stringify(next));
  } catch {
    /* private mode — the salon just won't remember */
  }
}

function moodForScore(score) {
  if (score >= 75) return "happy";
  if (score < 45) return "worried";
  return "neutral";
}

function groomerLineFor(groomer, score) {
  if (score >= 75) return pickLine(groomer.good);
  if (score >= 45) return pickLine(groomer.ok);
  return pickLine(groomer.rough);
}

// ------------------------------------------------------------
// Mini-interactions
// ------------------------------------------------------------

function MatsGame({ step, unlockIds, onDone }) {
  const needed = matsNeeded(step, unlockIds);
  const [targets] = useState(() => {
    // Scatter targets over the client sprite box (percent coords).
    const pts = [];
    const cols = Math.ceil(Math.sqrt(needed * 1.4));
    const rows = Math.ceil(needed / cols);
    for (let i = 0; i < needed; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      pts.push({
        id: i,
        x: 14 + (c + 0.5) * (72 / cols) + (Math.random() * 6 - 3),
        y: 16 + (r + 0.5) * (66 / rows) + (Math.random() * 6 - 3),
      });
    }
    return pts;
  });
  const [cleared, setCleared] = useState(() => new Set());
  const [misclicks, setMisclicks] = useState(0);
  const startRef = useRef(performance.now());
  const doneRef = useRef(false);

  const clearMat = (id) => {
    if (doneRef.current || cleared.has(id)) return;
    brushSwish();
    const next = new Set(cleared);
    next.add(id);
    setCleared(next);
    if (next.size >= needed) {
      doneRef.current = true;
      const secs = (performance.now() - startRef.current) / 1000;
      const score = Math.max(50, Math.min(100, 100 - Math.floor(secs) * 2 - misclicks * 3));
      setTimeout(() => onDone(score, "All clear — every tangle accounted for."), 350);
    }
  };

  return (
    <div className="sns-mats" data-testid="sns-mats">
      <p className="sns-game-hint">
        {step.kind === "nails" ? "tap each arm-tip to tidy it" : "tap each tangle to brush it free"} ·{" "}
        {cleared.size}/{needed}
      </p>
      <div
        className="sns-mats-field"
        onClick={(e) => {
          if (e.target === e.currentTarget) setMisclicks((m) => m + 1);
        }}
      >
        {targets.map((t) =>
          cleared.has(t.id) ? null : (
            <button
              key={t.id}
              type="button"
              className="sns-mat"
              style={{ left: `${t.x}%`, top: `${t.y}%` }}
              aria-label={step.kind === "nails" ? "Tidy this arm-tip" : "Brush out this tangle"}
              data-testid="sns-mat"
              onClick={() => clearMat(t.id)}
            >
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <path d="M6 22 q8 -14 16 -6 q10 8 12 -4 M8 28 q10 -8 18 -2 q8 6 10 -2" stroke="#3a2a1a" strokeWidth="3.4" fill="none" strokeLinecap="round" />
                <path d="M12 14 q8 6 16 2" stroke="#5a4632" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </button>
          )
        )}
      </div>
    </div>
  );
}

function TimingGame({ step, unlockIds, onDone, zoneMult = 1 }) {
  const rounds = step.rounds || 3;
  const zoneW = Math.min(0.45, timingZoneWidth(step, unlockIds) * zoneMult);
  const speed = timingSpeed(step, unlockIds);
  const [round, setRound] = useState(0);
  const [scores, setScores] = useState([]);
  const [pos, setPos] = useState(0);
  const posRef = useRef(0);
  const dirRef = useRef(1);
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const doneRef = useRef(false);

  useEffect(() => {
    const loop = (t) => {
      if (!lastRef.current) lastRef.current = t;
      const dt = (t - lastRef.current) / 1000;
      lastRef.current = t;
      posRef.current += dirRef.current * speed * dt;
      if (posRef.current >= 1) {
        posRef.current = 1;
        dirRef.current = -1;
      } else if (posRef.current <= 0) {
        posRef.current = 0;
        dirRef.current = 1;
      }
      setPos(posRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed]);

  const stop = () => {
    if (doneRef.current) return;
    const dist = Math.abs(posRef.current - 0.5);
    let s;
    if (dist <= zoneW / 4) s = 100;
    else if (dist <= zoneW / 2) s = 80;
    else if (dist <= zoneW / 2 + 0.12) s = 50;
    else s = 25;
    if (step.kind === "dry") dryerWhoosh();
    else bubblePop(s >= 80);
    const next = [...scores, s];
    setScores(next);
    if (next.length >= rounds) {
      doneRef.current = true;
      const avg = Math.round(next.reduce((a, b) => a + b, 0) / next.length);
      setTimeout(
        () => onDone(avg, avg >= 80 ? "Right in the glow zone. Smooth hands, Glitch." : "A little splashy, but we got there."),
        300
      );
    } else {
      setRound(next.length);
    }
  };

  const verb = step.kind === "dry" ? "dry!" : step.kind === "bath" ? "scrub!" : "stop!";

  return (
    <div className="sns-timing" data-testid="sns-timing">
      <p className="sns-game-hint">
        round {Math.min(round + 1, rounds)}/{rounds} — stop the marker in the glow zone
      </p>
      <div className="sns-timing-bar" aria-hidden="true">
        <div
          className="sns-timing-zone"
          style={{ left: `${(0.5 - zoneW / 2) * 100}%`, width: `${zoneW * 100}%` }}
        />
        <div className="sns-timing-marker" style={{ left: `${pos * 100}%` }} />
      </div>
      <button type="button" className="sns-btn is-gold sns-timing-btn" data-testid="sns-timing-stop" onClick={stop}>
        {verb}
      </button>
      <p className="sns-timing-scores" aria-live="polite">
        {scores.map((s, i) => (
          <span key={i} className={s >= 80 ? "is-good" : s >= 50 ? "is-ok" : "is-rough"}>
            {s}
          </span>
        ))}
      </p>
    </div>
  );
}

function ToolGame({ step, onDone }) {
  const [wrongs, setWrongs] = useState(0);
  const [tried, setTried] = useState(() => new Set());
  const [react, setReact] = useState(null);
  const doneRef = useRef(false);

  const pick = (opt) => {
    if (doneRef.current || tried.has(opt.id)) return;
    if (opt.correct) {
      doneRef.current = true;
      happyChirp();
      const score = wrongs === 0 ? 100 : 70;
      setReact(opt.react);
      setTimeout(() => onDone(score, opt.react), 900);
      return;
    }
    softOops();
    const w = wrongs + 1;
    setWrongs(w);
    setTried(new Set([...tried, opt.id]));
    if (w >= 2) {
      doneRef.current = true;
      const right = step.options.find((o) => o.correct);
      setReact(`${opt.react} — okay, groomer's stepping in: ${right.label.toLowerCase()} it is.`);
      setTimeout(() => onDone(45, `${right.react} (with an assist)`), 1400);
    } else {
      setReact(opt.react);
    }
  };

  return (
    <div className="sns-tools" data-testid="sns-tools">
      <div className="sns-tool-grid">
        {step.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`sns-btn sns-tool${tried.has(opt.id) ? " is-tried" : ""}`}
            disabled={tried.has(opt.id)}
            data-testid="sns-tool-option"
            onClick={() => pick(opt)}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {react && (
        <p className="sns-react" role="status">
          {react}
        </p>
      )}
      {wrongs === 1 && step.hint && <p className="sns-hint">hint: {step.hint}</p>}
    </div>
  );
}

function ChoiceGame({ step, onDone }) {
  const [picked, setPicked] = useState(null);
  const pick = (opt) => {
    if (picked) return;
    setPicked(opt);
    if (opt.score >= 75) happyChirp();
    else if (opt.score < 45) softOops();
    else uiClick();
    setTimeout(() => onDone(opt.score, opt.react), 1100);
  };
  return (
    <div className="sns-choices" data-testid="sns-choices">
      <div className="sns-tool-grid">
        {step.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`sns-btn sns-tool${picked?.id === opt.id ? " is-picked" : ""}`}
            disabled={Boolean(picked)}
            data-testid="sns-choice-option"
            onClick={() => pick(opt)}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {picked && (
        <p className="sns-react" role="status">
          {picked.react}
        </p>
      )}
    </div>
  );
}

function HoldGame({ step, onDone }) {
  const seconds = step.seconds || 3.5;
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [wiggle, setWiggle] = useState(null); // {x,y}
  const [misses, setMisses] = useState(0);
  const stateRef = useRef({ progress: 0, holding: false, wiggle: null, misses: 0, done: false });
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const wiggleTimerRef = useRef(0);
  const wiggleTimeoutRef = useRef(0);

  const scheduleWiggle = useCallback(() => {
    window.clearTimeout(wiggleTimerRef.current);
    wiggleTimerRef.current = window.setTimeout(() => {
      const s = stateRef.current;
      if (s.done || s.progress >= 100) return;
      s.wiggle = { x: 12 + Math.random() * 70, y: 10 + Math.random() * 60 };
      setWiggle(s.wiggle);
      wiggleSqueak();
      window.clearTimeout(wiggleTimeoutRef.current);
      wiggleTimeoutRef.current = window.setTimeout(() => {
        if (stateRef.current.wiggle) {
          stateRef.current.wiggle = null;
          setWiggle(null);
          stateRef.current.misses += 1;
          setMisses(stateRef.current.misses);
          stateRef.current.progress = Math.max(0, stateRef.current.progress - 12);
          setProgress(stateRef.current.progress);
          softOops();
          scheduleWiggle();
        }
      }, 1600);
    }, 900 + Math.random() * 900);
  }, []);

  useEffect(() => {
    const loop = (t) => {
      if (!lastRef.current) lastRef.current = t;
      const dt = (t - lastRef.current) / 1000;
      lastRef.current = t;
      const s = stateRef.current;
      if (s.holding && !s.done) {
        s.progress = Math.min(100, s.progress + (100 / seconds) * dt);
        setProgress(s.progress);
        if (s.progress >= 100) {
          s.done = true;
          window.clearTimeout(wiggleTimerRef.current);
          window.clearTimeout(wiggleTimeoutRef.current);
          const score = Math.max(40, 100 - s.misses * 15);
          setTimeout(
            () => onDone(score, s.misses === 0 ? "Steady hands. Not a single wobble." : "A few wobbles, but held it together."),
            300
          );
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    scheduleWiggle();
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.clearTimeout(wiggleTimerRef.current);
      window.clearTimeout(wiggleTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  const holdPointerRef = useRef(null);

  const startHold = (e) => {
    if (e && e.pointerId != null) holdPointerRef.current = e.pointerId;
    stateRef.current.holding = true;
    setHolding(true);
  };
  const endHold = useCallback((e) => {
    if (e && e.pointerId != null && holdPointerRef.current != null && e.pointerId !== holdPointerRef.current) return;
    holdPointerRef.current = null;
    stateRef.current.holding = false;
    setHolding(false);
  }, []);

  // Release only when the holding pointer lifts — so a second
  // finger (or a drag) can tap wiggles without dropping the hold.
  useEffect(() => {
    const up = (e) => endHold(e);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [endHold]);

  const tapWiggle = () => {
    if (!stateRef.current.wiggle) return;
    stateRef.current.wiggle = null;
    setWiggle(null);
    window.clearTimeout(wiggleTimeoutRef.current);
    bubblePop(true);
    scheduleWiggle();
  };

  return (
    <div className="sns-hold" data-testid="sns-hold">
      <p className="sns-game-hint">press and hold to keep steady — tap the wiggle when it pops!</p>
      <div className="sns-hold-field">
        {wiggle && (
          <button
            type="button"
            className="sns-wiggle"
            style={{ left: `${wiggle.x}%`, top: `${wiggle.y}%` }}
            aria-label="Tap the wiggle"
            data-testid="sns-wiggle"
            onPointerDown={tapWiggle}
            onPointerEnter={(e) => {
              if (e.buttons > 0) tapWiggle();
            }}
            onClick={tapWiggle}
          >
            wiggle!
          </button>
        )}
      </div>
      <div className="sns-hold-bar" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin="0" aria-valuemax="100">
        <div className="sns-hold-fill" style={{ width: `${progress}%` }} />
      </div>
      <button
        type="button"
        className={`sns-btn is-gold sns-hold-btn${holding ? " is-holding" : ""}`}
        data-testid="sns-hold-btn"
        onPointerDown={startHold}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            startHold();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") endHold();
        }}
        onClick={(e) => e.preventDefault()}
      >
        {holding ? "steady… steady…" : "press & hold — steady hands"}
      </button>
      {misses > 0 && <p className="sns-hint">wobbles missed: {misses}</p>}
    </div>
  );
}

// ------------------------------------------------------------
// Page
// ------------------------------------------------------------

export default function SnipsAndSpells() {
  const { profile, recordWorldDiscovery } = useSave();
  const [save, setSave] = useState(loadSnsSave);
  // menu | reception | book | booking | addClient | card | groom | done
  const [phase, setPhase] = useState("menu");
  const [mode, setMode] = useState("salon");
  const [book, setBook] = useState([]);
  const [bookTab, setBookTab] = useState("schedule"); // schedule | clients
  const [search, setSearch] = useState("");
  const [profileId, setProfileId] = useState(null);
  const [client, setClient] = useState(null);
  const [activeSteps, setActiveSteps] = useState([]);
  const [activeAppointment, setActiveAppointment] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [scores, setScores] = useState([]);
  const [stepResult, setStepResult] = useState(null);
  const [zionShown, setZionShown] = useState(false);
  const [result, setResult] = useState(null); // {avg, hearts, tip, unfinished, newUnlocks}
  const [toast, setToast] = useState(null);
  // booking form
  const [bkClientId, setBkClientId] = useState("");
  const [bkService, setBkService] = useState("full");
  const [bkDay, setBkDay] = useState("today");
  const [bkSlot, setBkSlot] = useState("");
  // add-client form
  const [ncName, setNcName] = useState("");
  const [ncSprite, setNcSprite] = useState(NEW_CLIENT_SPECIES[0].sprite);
  const [ncCoat, setNcCoat] = useState(NEW_CLIENT_COATS[0]);
  const [ncTemp, setNcTemp] = useState(NEW_CLIENT_TEMPERAMENTS[0]);
  const [ncWarning, setNcWarning] = useState(NEW_CLIENT_WARNINGS[0]);

  const groomer = GROOMERS[mode];
  const unlockIds = useMemo(
    () => unlocksForGroomed(save.groomed).map((u) => u.id),
    [save.groomed]
  );
  const day = dayForGroomed(save.groomed);
  const allClients = useMemo(() => [...CLIENTS, ...save.customClients], [save.customClients]);
  const clientById = useCallback(
    (id) => allClients.find((c) => c.id === id) || null,
    [allClients]
  );
  const step = activeSteps[stepIdx];
  const lastScore = scores.length ? scores[scores.length - 1] : null;
  const mood = stepResult ? moodForScore(stepResult.score) : lastScore != null ? moodForScore(lastScore) : "neutral";
  const romeoAssists = mode === "van" && step?.kind === "bath";
  const todaysAppointments = useMemo(
    () =>
      save.appointments
        .filter((a) => a.day === day && a.mode === mode)
        .sort((a, b) => TIME_SLOTS.indexOf(a.slot) - TIME_SLOTS.indexOf(b.slot)),
    [save.appointments, day, mode]
  );
  const tomorrowsAppointments = useMemo(
    () =>
      save.appointments
        .filter((a) => a.day === day + 1 && a.mode === mode)
        .sort((a, b) => TIME_SLOTS.indexOf(a.slot) - TIME_SLOTS.indexOf(b.slot)),
    [save.appointments, day, mode]
  );
  const showMemorial =
    mode === "salon" && phase === "reception" && !save.romeoMemorialSeen && save.groomed >= 1;
  const showSalonPopIn =
    mode === "salon" && phase === "reception" && !showMemorial && save.groomed % 3 === 2;

  const persist = useCallback((next) => {
    setSave(next);
    writeSnsSave(next);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4200);
  }, []);

  const pickWalkIns = useCallback(() => {
    const pool = allClients.filter((c) => !save.recent.includes(c.id));
    const source = pool.length >= 3 ? pool : allClients;
    const shuffled = [...source];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 3);
  }, [allClients, save.recent]);

  const openReception = useCallback((nextMode) => {
    setMode(nextMode);
    setPhase("reception");
    iconBlip();
  }, []);

  const openBook = useCallback(
    (tab = "schedule") => {
      setBookTab(tab);
      setBook(pickWalkIns());
      setPhase("book");
      iconBlip();
    },
    [pickWalkIns]
  );

  const chooseClient = useCallback(
    (c, appointment = null) => {
      const serviceId = appointment?.serviceId || "full";
      if (appointment?.mode) setMode(appointment.mode);
      setClient(c);
      setActiveAppointment(appointment);
      setActiveSteps(stepsForService(c, serviceId));
      setStepIdx(0);
      setScores([]);
      setStepResult(null);
      setResult(null);
      setZionShown(false);
      setPhase("card");
      uiClick();
    },
    []
  );

  const slotTaken = useCallback(
    (forDay, slot, forMode) =>
      save.appointments.some(
        (a) => a.day === forDay && a.slot === slot && a.mode === forMode && !a.done
      ),
    [save.appointments]
  );

  const confirmBooking = useCallback(() => {
    const c = clientById(bkClientId);
    if (!c || !bkSlot) return;
    const svc = SERVICES.find((s) => s.id === bkService);
    const apptMode = svc?.van ? "van" : mode;
    const apptDay = bkDay === "tomorrow" ? day + 1 : day;
    const appointment = {
      id: `appt-${Date.now()}-${Math.floor(Math.random() * 1e6)}`,
      clientId: c.id,
      serviceId: bkService,
      day: apptDay,
      slot: bkSlot,
      mode: apptMode,
      done: false,
    };
    persist({ ...save, appointments: [...save.appointments, appointment] });
    showToast(
      `✦ booked: ${c.name} · ${svc?.label} · ${bkDay === "tomorrow" ? "tomorrow" : "today"} ${bkSlot}`
    );
    setBkSlot("");
    openBook("schedule");
  }, [bkClientId, bkService, bkDay, bkSlot, clientById, day, mode, openBook, persist, save, showToast]);

  const confirmAddClient = useCallback(() => {
    const c = buildCustomClient({
      name: ncName,
      sprite: ncSprite,
      coat: ncCoat,
      temperament: ncTemp,
      warning: ncWarning,
    });
    persist({ ...save, customClients: [...save.customClients, c] });
    showToast(`✦ ${c.name} added to the book`);
    setNcName("");
    setProfileId(c.id);
    openBook("clients");
  }, [ncName, ncSprite, ncCoat, ncTemp, ncWarning, openBook, persist, save, showToast]);

  const dismissMemorial = useCallback(() => {
    persist({ ...save, romeoMemorialSeen: true });
    uiClick();
  }, [persist, save]);

  const startGroom = useCallback(() => {
    setPhase("groom");
    sprayPssht();
  }, []);

  const finishClient = useCallback(
    (finalScores) => {
      const avg = Math.round(finalScores.reduce((a, b) => a + b, 0) / finalScores.length);
      const hearts = heartsForScore(avg);
      const unfinished = isUnfinished(avg);
      const newStreak = hearts >= 4 && !unfinished ? save.streak + 1 : 0;
      const tip = tipFor(client, hearts, newStreak, unfinished);
      const beforeUnlocks = unlocksForGroomed(save.groomed).map((u) => u.id);
      const groomed = save.groomed + 1;
      const afterUnlocks = unlocksForGroomed(groomed);
      const newUnlocks = afterUnlocks.filter((u) => !beforeUnlocks.includes(u.id));

      const next = {
        ...save,
        glimmer: save.glimmer + tip,
        groomed,
        streak: newStreak,
        bestStreak: Math.max(save.bestStreak, newStreak),
        perfects: save.perfects + (hearts === 5 ? 1 : 0),
        seen: [...new Set([...save.seen, client.id])],
        recent: [...save.recent, client.id].slice(-3),
        history: {
          ...save.history,
          [client.id]: {
            count: (save.history[client.id]?.count || 0) + 1,
            lastHearts: hearts,
            bestHearts: Math.max(save.history[client.id]?.bestHearts || 0, hearts),
            lastDay: day,
          },
        },
        appointments: activeAppointment
          ? save.appointments.map((a) =>
              a.id === activeAppointment.id ? { ...a, done: true } : a
            )
          : save.appointments,
      };
      persist(next);
      setResult({ avg, hearts, tip, unfinished, newUnlocks });

      if (recordWorldDiscovery(SNS_DISCOVERIES.firstGroom)) discoveryChime();
      if (hearts === 5 && recordWorldDiscovery(SNS_DISCOVERIES.firstPerfect)) discoveryChime();
      if (mode === "van" && recordWorldDiscovery(SNS_DISCOVERIES.firstVan)) discoveryChime();
      if (afterUnlocks.length === UNLOCKS.length && recordWorldDiscovery(SNS_DISCOVERIES.allTools)) {
        discoveryChime();
      }
      if (newUnlocks.length) {
        unlockFanfare();
        showToast(`✦ toolbelt unlocked: ${newUnlocks.map((u) => u.name).join(", ")}`);
      } else if (!unfinished) {
        glimmerSparkle();
        chaChing();
      }
      setPhase("done");
    },
    [activeAppointment, client, day, mode, persist, recordWorldDiscovery, save, showToast]
  );

  const handleStepDone = useCallback(
    (rawScore, react) => {
      let score = applyUnlockBonus(step, rawScore, unlockIds);
      let assist = null;
      if (romeoAssists) {
        assist = pickLine(ROMEO.bathAssist);
        if (step.game === "tool") score = Math.min(100, score + 5);
      }
      if (step.kind === "trim") snipSnip();
      if (score >= 75) happyChirp();
      setStepResult({ score, react, line: groomerLineFor(groomer, score), assist });
      setScores((prev) => [...prev, score]);
    },
    [groomer, romeoAssists, step, unlockIds]
  );

  const continueStep = useCallback(() => {
    uiClick();
    setStepResult(null);
    if (stepIdx + 1 >= activeSteps.length) {
      finishClient(scores);
    } else {
      setStepIdx(stepIdx + 1);
    }
  }, [activeSteps.length, finishClient, scores, stepIdx]);

  const nextAppointment = useCallback(() => {
    setClient(null);
    setActiveAppointment(null);
    openBook("schedule");
  }, [openBook]);

  const heartsRow = (n) => (
    <span className="sns-hearts" data-testid="sns-hearts" aria-label={`${n} of 5 hearts`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= n ? "is-full" : "is-empty"}>
          ♥
        </span>
      ))}
    </span>
  );

  const stage = (
    <div className="sns-stage" data-testid="sns-stage">
      {mode === "salon" ? <SalonScene className="sns-scene" /> : <VanScene className="sns-scene" />}
      {client && (
        <div className={`sns-client-pos is-${mode}`}>
          <ClientSprite
            sprite={client.sprite}
            palette={client.palette}
            mood={phase === "done" ? (result?.unfinished ? "neutral" : "happy") : mood}
            wet={phase === "groom" && step?.kind === "bath"}
            sparkle={phase === "done" && !result?.unfinished}
            className="sns-client-sprite"
          />
        </div>
      )}
      <div className={`sns-groomer-pos is-${mode}`}>
        {mode === "salon" ? (
          <RiSprite mood={mood === "happy" ? "happy" : "neutral"} className="sns-groomer-sprite" />
        ) : (
          <KatSprite mood={mood === "happy" ? "happy" : "neutral"} className="sns-groomer-sprite" />
        )}
      </div>
      {mode === "van" && (
        <div className="sns-romeo-pos is-van" data-testid="sns-romeo">
          <RomeoSprite
            mood={mood === "happy" ? "happy" : "neutral"}
            duty={romeoAssists ? "bath" : phase === "reception" || phase === "book" ? "pa" : "drive"}
            className="sns-groomer-sprite"
          />
        </div>
      )}
      {mode === "salon" && (showMemorial || showSalonPopIn) && (
        <div className="sns-romeo-pos is-salon" data-testid="sns-romeo">
          <RomeoSprite mood="happy" duty="pa" className="sns-groomer-sprite" />
        </div>
      )}
      <div className={`sns-zion-pos is-${mode}`}>
        <ZionSprite className="sns-zion-sprite" />
      </div>
      {client && (
        <p className="sns-stage-name">
          {client.name} · {client.species}
        </p>
      )}
    </div>
  );

  return (
    <div className="sns-page">
      <header className="sns-hero">
        <p className="sns-kicker">the Hexchange's finest magical grooming</p>
        <h1 className="sns-title">{LINES.title}</h1>
        <p className="sns-subtitle">{LINES.subtitle}</p>
        {profile && (
          <p className="sns-for">
            shift for {profile.sigil} {profile.name}
          </p>
        )}
      </header>

      <div className="sns-hud" role="status" aria-label="Salon status">
        <span className="sns-hud-item">
          day <strong>{day}</strong>
        </span>
        <span className="sns-hud-item" data-testid="sns-glimmer">
          ✦ glimmer <strong>{save.glimmer}</strong>
        </span>
        <span className="sns-hud-item">
          groomed <strong>{save.groomed}</strong>
        </span>
        <span className="sns-hud-item">
          streak <strong>{save.streak}</strong>
          {save.bestStreak > 0 ? ` (best ${save.bestStreak})` : ""}
        </span>
        <span className="sns-hud-item">
          perfects <strong>{save.perfects}</strong>
        </span>
      </div>

      {toast && (
        <p className="sns-toast" role="status">
          {toast}
        </p>
      )}

      {phase === "menu" && (
        <section className="sns-panel">
          <p className="sns-intro">{LINES.intro}</p>
          <div className="sns-mode-grid">
            <button
              type="button"
              className="sns-mode-card"
              data-testid="sns-mode-salon"
              onClick={() => openReception("salon")}
            >
              <RiSprite className="sns-mode-sprite" />
              <span className="sns-mode-name">{LINES.salonCard}</span>
              <span className="sns-mode-sub">{LINES.salonCardSub}</span>
              <span className="sns-mode-tag">“{GROOMERS.salon.tagline}”</span>
            </button>
            <button
              type="button"
              className="sns-mode-card"
              data-testid="sns-mode-van"
              onClick={() => openReception("van")}
            >
              <span className="sns-mode-duo">
                <KatSprite className="sns-mode-sprite" />
                <RomeoSprite duty="drive" className="sns-mode-sprite" />
              </span>
              <span className="sns-mode-name">{LINES.vanCard}</span>
              <span className="sns-mode-sub">{LINES.vanCardSub}</span>
              <span className="sns-mode-tag">“{GROOMERS.van.tagline}”</span>
            </button>
          </div>

          <h2 className="sns-h2">✦ the toolbelt</h2>
          <ul className="sns-toolbelt">
            {UNLOCKS.map((u) => {
              const got = unlockIds.includes(u.id);
              return (
                <li key={u.id} className={got ? "is-got" : "is-locked"}>
                  <strong>{got ? u.name : "?????"}</strong>
                  <span>{got ? u.effect : `unlocks at ${u.at} grooms`}</span>
                  {got && <em>{u.flavor}</em>}
                </li>
              );
            })}
          </ul>
          <p className="sns-controls-note">{LINES.controls}</p>
        </section>
      )}

      {phase === "reception" && (
        <section className="sns-panel">
          {stage}
          <h2 className="sns-h2">
            {mode === "salon" ? LINES.receptionTitleSalon : LINES.receptionTitleVan}
          </h2>
          {mode === "salon" ? (
            <p className="sns-groomer-line" role="status">
              <strong>Ri:</strong> {LINES.receptionRi[save.groomed % LINES.receptionRi.length]}
            </p>
          ) : (
            <>
              <p className="sns-groomer-line" role="status">
                <strong>Romeo:</strong> {ROMEO.driveIn[save.groomed % ROMEO.driveIn.length]}
              </p>
              <p className="sns-groomer-line" role="status">
                <strong>Romeo:</strong> {ROMEO.reception[save.groomed % ROMEO.reception.length]}
              </p>
            </>
          )}
          <p className="sns-zion-senior" role="status">
            🐾 <strong>{groomer.name}:</strong>{" "}
            {groomer.zionLine[save.groomed % groomer.zionLine.length]}
          </p>
          {showMemorial && (
            <div className="sns-memorial-card" data-testid="sns-memorial-beat">
              <p role="status">{ROMEO.memorial}</p>
              <button type="button" className="sns-btn" onClick={dismissMemorial}>
                carry on ✦
              </button>
            </div>
          )}
          {showSalonPopIn && (
            <p className="sns-groomer-line" role="status">
              {ROMEO.salonPopIn[save.groomed % ROMEO.salonPopIn.length]}
            </p>
          )}
          <div className="sns-reception-actions">
            <button
              type="button"
              className="sns-btn is-gold"
              data-testid="sns-reception-book"
              onClick={() => {
                setBkClientId(allClients[0]?.id || "");
                setBkSlot("");
                setPhase("booking");
                uiClick();
              }}
            >
              📅 {LINES.bookAppointment}
            </button>
            <button
              type="button"
              className="sns-btn is-gold"
              data-testid="sns-reception-look"
              onClick={() => openBook("schedule")}
            >
              📖 {LINES.lookAtBook}
            </button>
            <button
              type="button"
              className="sns-btn is-gold"
              data-testid="sns-reception-add"
              onClick={() => {
                setPhase("addClient");
                uiClick();
              }}
            >
              ✚ {LINES.addClient}
            </button>
          </div>
          <div className="sns-row">
            <button type="button" className="sns-btn" onClick={() => openReception(mode === "salon" ? "van" : "salon")}>
              {LINES.switchMode}
            </button>
            <button type="button" className="sns-btn" onClick={() => setPhase("menu")}>
              front desk
            </button>
          </div>
        </section>
      )}

      {phase === "book" && (
        <section className="sns-panel">
          {stage}
          <p className="sns-groomer-line" role="status">
            <strong>{groomer.name}:</strong> {pickLine(groomer.intro)}
          </p>
          {mode === "van" && (
            <p className="sns-groomer-line" role="status">
              <strong>Romeo:</strong> {ROMEO.pa[save.groomed % ROMEO.pa.length]}
            </p>
          )}
          <div className="sns-tabs" role="tablist" aria-label="Groomer book">
            <button
              type="button"
              role="tab"
              aria-selected={bookTab === "schedule"}
              className={`sns-tab${bookTab === "schedule" ? " is-on" : ""}`}
              data-testid="sns-tab-schedule"
              onClick={() => setBookTab("schedule")}
            >
              📅 {LINES.scheduleTitle}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={bookTab === "clients"}
              className={`sns-tab${bookTab === "clients" ? " is-on" : ""}`}
              data-testid="sns-tab-clients"
              onClick={() => setBookTab("clients")}
            >
              📖 {LINES.clientsTitle}
            </button>
          </div>

          {bookTab === "schedule" && (
            <>
              <h2 className="sns-h2">
                {mode === "salon" ? LINES.bookTitleSalon : LINES.bookTitleVan} — day {day}
              </h2>
              {todaysAppointments.length === 0 && (
                <p className="sns-book-empty">
                  no bookings yet today — walk-ins below, or book somebody from reception.
                </p>
              )}
              <div className="sns-schedule" data-testid="sns-schedule">
                {todaysAppointments.map((a) => {
                  const c = clientById(a.clientId);
                  if (!c) return null;
                  const svc = SERVICES.find((s) => s.id === a.serviceId);
                  return (
                    <article key={a.id} className={`sns-appt${a.done ? " is-done" : ""}`} data-testid="sns-appt">
                      <span className="sns-appt-slot">{a.slot}</span>
                      <ClientSprite sprite={c.sprite} palette={c.palette} className="sns-appt-sprite" />
                      <span className="sns-appt-main">
                        <strong>
                          {c.name} · {c.species}
                        </strong>
                        <span>
                          {svc?.label} · {a.mode === "van" ? "Butter Van" : "salon"}
                          {a.done ? " · ✓ done" : ""}
                        </span>
                        {c.warnings[0] && <span className="sns-appt-warn">⚠ {c.warnings[0]}</span>}
                      </span>
                      {!a.done && (
                        <button
                          type="button"
                          className="sns-btn is-gold"
                          data-testid="sns-groom-booked"
                          onClick={() => chooseClient(c, a)}
                        >
                          groom
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>
              {tomorrowsAppointments.length > 0 && (
                <p className="sns-book-empty">
                  tomorrow:{" "}
                  {tomorrowsAppointments
                    .map((a) => `${a.slot} ${clientById(a.clientId)?.name || ""}`)
                    .join(" · ")}
                </p>
              )}
              <h3 className="sns-h3">🚶 {LINES.walkIns}</h3>
              <div className="sns-book-grid">
                {book.map((c) => (
                  <article key={c.id} className="sns-book-card" data-testid="sns-book-card">
                    <ClientSprite sprite={c.sprite} palette={c.palette} className="sns-book-sprite" />
                    <h3>
                      {c.name} <span>· {c.species}</span>
                    </h3>
                    <p className="sns-book-when">{mode === "salon" ? c.salonTime : c.vanSpot}</p>
                    <p className="sns-book-temp">{c.temperament}</p>
                    {save.seen.includes(c.id) && <p className="sns-book-seen">✦ regular</p>}
                    <button
                      type="button"
                      className="sns-btn is-gold"
                      data-testid="sns-choose-client"
                      onClick={() => chooseClient(c)}
                    >
                      groom {c.name}
                    </button>
                  </article>
                ))}
              </div>
            </>
          )}

          {bookTab === "clients" && (
            <>
              <input
                type="search"
                className="sns-search"
                placeholder={LINES.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-testid="sns-search"
                aria-label="Search clients"
              />
              <div className="sns-clients" data-testid="sns-clients">
                {allClients
                  .filter(
                    (c) =>
                      !search ||
                      `${c.name} ${c.species}`.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((c) => {
                    const h = save.history[c.id];
                    const open = profileId === c.id;
                    return (
                      <article key={c.id} className="sns-profile" data-testid="sns-profile">
                        <button
                          type="button"
                          className="sns-profile-head"
                          onClick={() => setProfileId(open ? null : c.id)}
                          aria-expanded={open}
                        >
                          <ClientSprite sprite={c.sprite} palette={c.palette} className="sns-appt-sprite" />
                          <span className="sns-appt-main">
                            <strong>
                              {c.name} · {c.species}
                            </strong>
                            <span>
                              {h
                                ? `${h.count} groom${h.count === 1 ? "" : "s"} · last ${"♥".repeat(h.lastHearts)}${"♡".repeat(5 - h.lastHearts)} (day ${h.lastDay})`
                                : "new to the book"}
                            </span>
                          </span>
                          <span aria-hidden="true">{open ? "▾" : "▸"}</span>
                        </button>
                        {open && (
                          <div className="sns-profile-body">
                            <p>
                              <strong>coat:</strong> {c.coat}
                            </p>
                            <p>
                              <strong>temperament:</strong> {c.temperament}
                            </p>
                            <p>
                              <strong>notes:</strong> {c.requests.join(" · ")}
                            </p>
                            <ul className="sns-profile-warnings">
                              {c.warnings.map((w) => (
                                <li key={w}>⚠ {w}</li>
                              ))}
                            </ul>
                            {h && (
                              <p>
                                <strong>best groom:</strong> {"♥".repeat(h.bestHearts)}
                                {"♡".repeat(5 - h.bestHearts)} · <strong>groom count:</strong>{" "}
                                {h.count}
                              </p>
                            )}
                            <div className="sns-row">
                              <button
                                type="button"
                                className="sns-btn is-gold"
                                data-testid="sns-profile-groom"
                                onClick={() => chooseClient(c)}
                              >
                                groom now
                              </button>
                              <button
                                type="button"
                                className="sns-btn"
                                data-testid="sns-profile-book"
                                onClick={() => {
                                  setBkClientId(c.id);
                                  setBkSlot("");
                                  setPhase("booking");
                                }}
                              >
                                book appointment
                              </button>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
              </div>
            </>
          )}

          <div className="sns-row">
            <button type="button" className="sns-btn" onClick={() => setPhase("reception")}>
              ← reception
            </button>
            <button type="button" className="sns-btn" onClick={() => openReception(mode === "salon" ? "van" : "salon")}>
              {LINES.switchMode}
            </button>
            <button type="button" className="sns-btn" onClick={() => setPhase("menu")}>
              front desk
            </button>
          </div>
        </section>
      )}

      {phase === "booking" && (
        <section className="sns-panel">
          <h2 className="sns-h2">📅 {LINES.bookAppointment}</h2>
          <p className="sns-groomer-line" role="status">
            {mode === "salon" ? (
              <>
                <strong>Ri:</strong> Name, service, time. The book does the rest. I do the rest.
                Same thing.
              </>
            ) : (
              <>
                <strong>Romeo:</strong> Van book's open. Pick a client and a time — I will have
                the route, the towels, and the van warm.
              </>
            )}
          </p>
          <label className="sns-field">
            client
            <select
              className="sns-select"
              value={bkClientId}
              onChange={(e) => setBkClientId(e.target.value)}
              data-testid="sns-bk-client"
            >
              {allClients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} · {c.species}
                </option>
              ))}
            </select>
          </label>
          <div className="sns-field">
            <span>service</span>
            <div className="sns-tool-grid">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`sns-btn sns-tool${bkService === s.id ? " is-picked" : ""}`}
                  data-testid="sns-bk-service"
                  onClick={() => setBkService(s.id)}
                >
                  {s.label}
                  <span className="sns-service-sub">{s.sub}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="sns-field">
            <span>day</span>
            <div className="sns-row">
              <button
                type="button"
                className={`sns-btn${bkDay === "today" ? " is-gold" : ""}`}
                onClick={() => {
                  setBkDay("today");
                  setBkSlot("");
                }}
              >
                today (day {day})
              </button>
              <button
                type="button"
                className={`sns-btn${bkDay === "tomorrow" ? " is-gold" : ""}`}
                onClick={() => {
                  setBkDay("tomorrow");
                  setBkSlot("");
                }}
              >
                tomorrow (day {day + 1})
              </button>
            </div>
          </div>
          <div className="sns-field">
            <span>time slot</span>
            <div className="sns-tool-grid">
              {TIME_SLOTS.map((slot) => {
                const svc = SERVICES.find((s) => s.id === bkService);
                const taken = slotTaken(bkDay === "tomorrow" ? day + 1 : day, slot, svc?.van ? "van" : mode);
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={taken}
                    className={`sns-btn sns-tool${bkSlot === slot ? " is-picked" : ""}${taken ? " is-tried" : ""}`}
                    data-testid="sns-bk-slot"
                    onClick={() => setBkSlot(slot)}
                  >
                    {slot}
                    {taken ? " · booked" : ""}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="sns-row">
            <button
              type="button"
              className="sns-btn is-gold"
              data-testid="sns-bk-confirm"
              disabled={!bkClientId || !bkSlot}
              onClick={confirmBooking}
            >
              confirm booking ✦
            </button>
            <button type="button" className="sns-btn" onClick={() => setPhase("reception")}>
              ← reception
            </button>
          </div>
        </section>
      )}

      {phase === "addClient" && (
        <section className="sns-panel">
          <h2 className="sns-h2">✚ {LINES.addClient}</h2>
          <p className="sns-groomer-line" role="status">
            <strong>Ri:</strong> New client? Card first, groom second. Name them or the book
            names them. The book has taste.
          </p>
          <label className="sns-field">
            pet name (blank = book picks)
            <input
              type="text"
              className="sns-input"
              value={ncName}
              maxLength={24}
              placeholder="e.g. Pickle"
              onChange={(e) => setNcName(e.target.value)}
              data-testid="sns-nc-name"
            />
          </label>
          <div className="sns-field">
            <span>species</span>
            <div className="sns-species-grid">
              {NEW_CLIENT_SPECIES.map((s) => (
                <button
                  key={s.sprite}
                  type="button"
                  className={`sns-species${ncSprite === s.sprite ? " is-picked" : ""}`}
                  data-testid="sns-nc-species"
                  onClick={() => setNcSprite(s.sprite)}
                  aria-pressed={ncSprite === s.sprite}
                >
                  <ClientSprite
                    sprite={s.sprite}
                    palette={{ body: "#cdbcf0", belly: "#e8dcff", accent: "#ffd94d" }}
                    className="sns-appt-sprite"
                  />
                  <span>{s.label}</span>
                </button>
              ))}
            </div>
          </div>
          <label className="sns-field">
            coat notes
            <select className="sns-select" value={ncCoat} onChange={(e) => setNcCoat(e.target.value)} data-testid="sns-nc-coat">
              {NEW_CLIENT_COATS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>
          <label className="sns-field">
            temperament
            <select className="sns-select" value={ncTemp} onChange={(e) => setNcTemp(e.target.value)} data-testid="sns-nc-temp">
              {NEW_CLIENT_TEMPERAMENTS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>
          <label className="sns-field">
            ⚠ warning for the card
            <select className="sns-select" value={ncWarning} onChange={(e) => setNcWarning(e.target.value)} data-testid="sns-nc-warning">
              {NEW_CLIENT_WARNINGS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>
          <div className="sns-row">
            <button type="button" className="sns-btn is-gold" data-testid="sns-nc-confirm" onClick={confirmAddClient}>
              add to the book ✦
            </button>
            <button type="button" className="sns-btn" onClick={() => setPhase("reception")}>
              ← reception
            </button>
          </div>
        </section>
      )}

      {phase === "card" && client && (
        <section className="sns-panel">
          {stage}
          {mode === "van" && (
            <p className="sns-groomer-line" role="status">
              <strong>Romeo:</strong> {ROMEO.driveIn[save.groomed % ROMEO.driveIn.length]}
            </p>
          )}
          <p className="sns-groomer-line" role="status">
            {mode === "salon" ? client.introSalon : client.introVan}
          </p>
          {activeAppointment && (
            <p className="sns-appt-banner" data-testid="sns-appt-banner">
              📅 booked: {SERVICES.find((s) => s.id === activeAppointment.serviceId)?.label} ·{" "}
              {activeAppointment.slot}
            </p>
          )}
          <article className="sns-intake" data-testid="sns-intake">
            <h2 className="sns-h2">
              intake card — {client.name} <span>· {client.species}</span>
            </h2>
            <dl>
              <div>
                <dt>temperament</dt>
                <dd>{client.temperament}</dd>
              </div>
              <div>
                <dt>coat condition</dt>
                <dd>{client.coat}</dd>
              </div>
              <div>
                <dt>requests</dt>
                <dd>
                  <ul>
                    {client.requests.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="is-warning">
                <dt>⚠ warnings</dt>
                <dd>
                  <ul>
                    {client.warnings.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>groom plan</dt>
                <dd>{activeSteps.map((s) => STEP_LABELS[s.kind]).join(" → ")}</dd>
              </div>
            </dl>
            {!zionShown ? (
              <button
                type="button"
                className="sns-btn"
                data-testid="sns-zion"
                onClick={() => {
                  bark();
                  setZionShown(true);
                }}
              >
                🐾 {LINES.zionAura}
              </button>
            ) : (
              <>
                <p className="sns-aura" style={{ "--aura": client.aura.color }} role="status">
                  {client.aura.line}
                </p>
                <p className="sns-zion-senior" role="status">
                  🐾 {ZION_SENIOR_NOTES[allClients.findIndex((c) => c.id === client.id) % ZION_SENIOR_NOTES.length]}
                </p>
              </>
            )}
          </article>
          <div className="sns-row">
            <button type="button" className="sns-btn is-gold" data-testid="sns-start-groom" onClick={startGroom}>
              {LINES.startGroom}
            </button>
            <button type="button" className="sns-btn" onClick={() => openBook("schedule")}>
              {LINES.backToBook}
            </button>
          </div>
        </section>
      )}

      {phase === "groom" && client && step && (
        <section className="sns-panel">
          {stage}
          <div className="sns-steps" aria-label="Groom progress">
            {activeSteps.map((s, i) => (
              <span
                key={i}
                className={`sns-step-dot${i < scores.length ? " is-done" : ""}${i === stepIdx ? " is-now" : ""}`}
              >
                {STEP_LABELS[s.kind]}
              </span>
            ))}
          </div>
          <h2 className="sns-h2">
            step {stepIdx + 1}/{activeSteps.length} — {STEP_LABELS[step.kind]}
          </h2>
          <p className="sns-prompt" role="status">
            <strong>{groomer.name}:</strong> {step.prompt}
          </p>
          {romeoAssists && !stepResult && (
            <p className="sns-assist-chip" data-testid="sns-romeo-assist">
              🦎 {LINES.romeoAssist}
              {step.game === "timing" ? " — glow zone widened" : " — steady claws, +5"}
            </p>
          )}

          {!stepResult && step.game === "mats" && (
            <div className="sns-stage-game">
              <MatsGame key={`${client.id}-${stepIdx}`} step={step} unlockIds={unlockIds} onDone={handleStepDone} />
            </div>
          )}
          {!stepResult && step.game === "timing" && (
            <TimingGame
              key={`${client.id}-${stepIdx}`}
              step={step}
              unlockIds={unlockIds}
              onDone={handleStepDone}
              zoneMult={romeoAssists ? 1.25 : 1}
            />
          )}
          {!stepResult && step.game === "tool" && (
            <ToolGame key={`${client.id}-${stepIdx}`} step={step} onDone={handleStepDone} />
          )}
          {!stepResult && step.game === "choice" && (
            <ChoiceGame key={`${client.id}-${stepIdx}`} step={step} onDone={handleStepDone} />
          )}
          {!stepResult && step.game === "hold" && (
            <HoldGame key={`${client.id}-${stepIdx}`} step={step} onDone={handleStepDone} />
          )}

          {stepResult && (
            <div className="sns-result" data-testid="sns-step-result">
              <p className="sns-react" role="status">
                {stepResult.react}
              </p>
              <p className="sns-groomer-line">
                <strong>{groomer.name}:</strong> {stepResult.line}
              </p>
              {stepResult.assist && (
                <p className="sns-groomer-line" data-testid="sns-assist-line">
                  <strong>Romeo:</strong> {stepResult.assist}
                </p>
              )}
              <p className="sns-score-line">
                step score <strong>{stepResult.score}</strong>
              </p>
              <button type="button" className="sns-btn is-gold" data-testid="sns-step-continue" onClick={continueStep}>
                {stepIdx + 1 >= activeSteps.length ? "finish the groom ✂" : LINES.continue}
              </button>
            </div>
          )}
        </section>
      )}

      {phase === "done" && client && result && (
        <section className="sns-panel">
          {stage}
          <h2 className="sns-h2">{result.unfinished ? "fluffy, but unfinished" : `${client.name} is GLOWING`}</h2>
          <p className="sns-done-hearts">{heartsRow(result.hearts)}</p>
          <p className="sns-react" role="status">
            {result.unfinished ? LINES.unfinished : result.hearts >= 4 ? client.happy : client.meh}
          </p>
          <p className="sns-groomer-line">
            <strong>{groomer.name}:</strong> {groomerLineFor(groomer, result.avg)}
          </p>
          {mode === "van" && (
            <p className="sns-groomer-line" role="status">
              <strong>Romeo:</strong> {ROMEO.pa[(save.groomed + 1) % ROMEO.pa.length]}
            </p>
          )}
          <p className="sns-tip" data-testid="sns-tip">
            tip: <strong>✦ {result.tip} glimmer</strong>
            {save.streak > 1 ? ` · streak x${save.streak}` : ""}
          </p>
          {result.newUnlocks.length > 0 && (
            <div className="sns-unlock" data-testid="sns-unlock">
              <p>
                <strong>{groomer.name}:</strong> {pickLine(groomer.unlock)}
              </p>
              {result.newUnlocks.map((u) => (
                <p key={u.id}>
                  ✦ <strong>{u.name}</strong> — {u.effect} <em>{u.flavor}</em>
                </p>
              ))}
            </div>
          )}
          {save.groomed % 3 === 0 && <p className="sns-day-note">{LINES.dayDone(day - 1)}</p>}
          <div className="sns-row">
            <button type="button" className="sns-btn is-gold" data-testid="sns-next" onClick={nextAppointment}>
              {LINES.nextClient}
            </button>
            <button type="button" className="sns-btn" onClick={() => openReception(mode === "salon" ? "van" : "salon")}>
              {LINES.switchMode}
            </button>
            <button type="button" className="sns-btn" onClick={() => setPhase("menu")}>
              front desk
            </button>
          </div>
        </section>
      )}

      <footer className="sns-foot">
        <p>
          Snips &amp; Spells sits on the Hexchange, next to Witch Better Have My Hex. The Butter Van
          makes house calls — Romeo drives, Kat grooms, Zion supervises both from his cushion.
          Thirteen years of aura duty and he has never once been wrong.
        </p>
        {KAT_REAL_PAGE_URL && (
          <p>
            <a
              className="sns-kat-real-link"
              href={KAT_REAL_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="sns-kat-real-link"
            >
              🚐 {LINES.katRealVan}
            </a>{" "}
            — Kat's actual van, in the actual world. Book her for real.
          </p>
        )}
        <p className="sns-memorial">
          the framed photo by the tub: Luna &amp; Romeo — {LINES.memorial}
        </p>
        <p>
          more of the Verse:{" "}
          <Link to="/hexchange" onClick={uiClick}>
            Hexchange District
          </Link>{" "}
          ·{" "}
          <Link to="/shop" onClick={uiClick}>
            Cosmic Chaos Shop
          </Link>{" "}
          ·{" "}
          <Link to="/apps/book-vibe-check" onClick={uiClick}>
            Book Vibe Check
          </Link>
        </p>
      </footer>
    </div>
  );
}
