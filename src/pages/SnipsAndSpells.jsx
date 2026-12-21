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
// Salon mode (Ri, appointment book) + Van mode (Kat, house
// calls) feed one progression: glimmer tips, streaks, days,
// and an unlockable toolbelt. Zion reads auras. Luna &
// Romeo watch from the framed photo on the salon wall.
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
  LINES,
  SNS_DISCOVERIES,
  SNS_SAVE_KEY,
  STEP_LABELS,
  UNLOCKS,
  applyUnlockBonus,
  dayForGroomed,
  heartsForScore,
  isUnfinished,
  matsNeeded,
  pickBook,
  pickLine,
  timingSpeed,
  timingZoneWidth,
  tipFor,
  unlocksForGroomed,
} from "../data/snipsAndSpells.js";
import {
  ClientSprite,
  KatSprite,
  RiSprite,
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
  };
  try {
    const raw = window.localStorage.getItem(SNS_SAVE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") return fresh;
    const num = (v) => (Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const arr = (v) =>
      Array.isArray(v) ? [...new Set(v.filter((x) => typeof x === "string"))] : [];
    return {
      glimmer: num(parsed.glimmer),
      groomed: num(parsed.groomed),
      streak: num(parsed.streak),
      bestStreak: num(parsed.bestStreak),
      perfects: num(parsed.perfects),
      seen: arr(parsed.seen),
      recent: arr(parsed.recent).slice(-3),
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

function TimingGame({ step, unlockIds, onDone }) {
  const rounds = step.rounds || 3;
  const zoneW = timingZoneWidth(step, unlockIds);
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
  const [phase, setPhase] = useState("menu"); // menu | book | card | groom | done
  const [mode, setMode] = useState("salon");
  const [book, setBook] = useState(() => pickBook([]));
  const [client, setClient] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [scores, setScores] = useState([]);
  const [stepResult, setStepResult] = useState(null);
  const [zionShown, setZionShown] = useState(false);
  const [result, setResult] = useState(null); // {avg, hearts, tip, unfinished, newUnlocks}
  const [toast, setToast] = useState(null);

  const groomer = GROOMERS[mode];
  const unlockIds = useMemo(
    () => unlocksForGroomed(save.groomed).map((u) => u.id),
    [save.groomed]
  );
  const day = dayForGroomed(save.groomed);
  const step = client?.steps[stepIdx];
  const lastScore = scores.length ? scores[scores.length - 1] : null;
  const mood = stepResult ? moodForScore(stepResult.score) : lastScore != null ? moodForScore(lastScore) : "neutral";

  const persist = useCallback((next) => {
    setSave(next);
    writeSnsSave(next);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4200);
  }, []);

  const openBook = useCallback(
    (nextMode) => {
      setMode(nextMode);
      setBook(pickBook(save.recent));
      setPhase("book");
      iconBlip();
    },
    [save.recent]
  );

  const chooseClient = useCallback((c) => {
    setClient(c);
    setStepIdx(0);
    setScores([]);
    setStepResult(null);
    setResult(null);
    setZionShown(false);
    setPhase("card");
    uiClick();
  }, []);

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
        glimmer: save.glimmer + tip,
        groomed,
        streak: newStreak,
        bestStreak: Math.max(save.bestStreak, newStreak),
        perfects: save.perfects + (hearts === 5 ? 1 : 0),
        seen: [...new Set([...save.seen, client.id])],
        recent: [...save.recent, client.id].slice(-3),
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
    [client, mode, persist, recordWorldDiscovery, save, showToast]
  );

  const handleStepDone = useCallback(
    (rawScore, react) => {
      const score = applyUnlockBonus(step, rawScore, unlockIds);
      if (step.kind === "trim") snipSnip();
      if (score >= 75) happyChirp();
      setStepResult({ score, react, line: groomerLineFor(groomer, score) });
      setScores((prev) => [...prev, score]);
    },
    [groomer, step, unlockIds]
  );

  const continueStep = useCallback(() => {
    uiClick();
    setStepResult(null);
    if (stepIdx + 1 >= client.steps.length) {
      finishClient(scores);
    } else {
      setStepIdx(stepIdx + 1);
    }
  }, [client, finishClient, scores, stepIdx]);

  const nextAppointment = useCallback(() => {
    setBook(pickBook(save.recent));
    setClient(null);
    setPhase("book");
    iconBlip();
  }, [save.recent]);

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
              onClick={() => openBook("salon")}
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
              onClick={() => openBook("van")}
            >
              <KatSprite className="sns-mode-sprite" />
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

      {phase === "book" && (
        <section className="sns-panel">
          {stage}
          <p className="sns-groomer-line" role="status">
            <strong>{groomer.name}:</strong> {pickLine(groomer.intro)}
          </p>
          <h2 className="sns-h2">{mode === "salon" ? LINES.bookTitleSalon : LINES.bookTitleVan}</h2>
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
          <div className="sns-row">
            <button type="button" className="sns-btn" onClick={() => openBook(mode === "salon" ? "van" : "salon")}>
              {LINES.switchMode}
            </button>
            <button type="button" className="sns-btn" onClick={() => setPhase("menu")}>
              back to the front desk
            </button>
          </div>
        </section>
      )}

      {phase === "card" && client && (
        <section className="sns-panel">
          {stage}
          <p className="sns-groomer-line" role="status">
            {mode === "salon" ? client.introSalon : client.introVan}
          </p>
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
                <dd>{client.steps.map((s) => STEP_LABELS[s.kind]).join(" → ")}</dd>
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
              <p className="sns-aura" style={{ "--aura": client.aura.color }} role="status">
                {client.aura.line}
              </p>
            )}
          </article>
          <div className="sns-row">
            <button type="button" className="sns-btn is-gold" data-testid="sns-start-groom" onClick={startGroom}>
              {LINES.startGroom}
            </button>
            <button type="button" className="sns-btn" onClick={() => setPhase("book")}>
              {LINES.backToBook}
            </button>
          </div>
        </section>
      )}

      {phase === "groom" && client && step && (
        <section className="sns-panel">
          {stage}
          <div className="sns-steps" aria-label="Groom progress">
            {client.steps.map((s, i) => (
              <span
                key={i}
                className={`sns-step-dot${i < scores.length ? " is-done" : ""}${i === stepIdx ? " is-now" : ""}`}
              >
                {STEP_LABELS[s.kind]}
              </span>
            ))}
          </div>
          <h2 className="sns-h2">
            step {stepIdx + 1}/{client.steps.length} — {STEP_LABELS[step.kind]}
          </h2>
          <p className="sns-prompt" role="status">
            <strong>{groomer.name}:</strong> {step.prompt}
          </p>

          {!stepResult && step.game === "mats" && (
            <div className="sns-stage-game">
              <MatsGame key={`${client.id}-${stepIdx}`} step={step} unlockIds={unlockIds} onDone={handleStepDone} />
            </div>
          )}
          {!stepResult && step.game === "timing" && (
            <TimingGame key={`${client.id}-${stepIdx}`} step={step} unlockIds={unlockIds} onDone={handleStepDone} />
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
              <p className="sns-score-line">
                step score <strong>{stepResult.score}</strong>
              </p>
              <button type="button" className="sns-btn is-gold" data-testid="sns-step-continue" onClick={continueStep}>
                {stepIdx + 1 >= client.steps.length ? "finish the groom ✂" : LINES.continue}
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
            <button type="button" className="sns-btn" onClick={() => openBook(mode === "salon" ? "van" : "salon")}>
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
          makes house calls. Zion supervises both. He has never once been wrong about an aura.
        </p>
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
