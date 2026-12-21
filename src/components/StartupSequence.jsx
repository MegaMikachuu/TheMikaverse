import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import PortalsLogo from "./PortalsLogo.jsx";
import GlitchLogin from "./GlitchLogin.jsx";
import SoundToggle from "./SoundToggle.jsx";
import PixelIcon from "./PixelIcon.jsx";
import DigitalRain from "./DigitalRain.jsx";
import { useSave } from "../save/SaveContext.jsx";
import {
  unlockAudio,
  pcBeep,
  diskBlip,
  readyChime,
  modemHandshake,
} from "../audio/sound.js";
import "./StartupSequence.css";

// ============================================================
// Mikaverse OS startup — THE FRONT DOOR (Dec 21, 2026).
// Mikachu: "the matrix part must be seeeeenn and the dial
// must be heard before desktop." So the homepage now opens
// on the full ritual instead of hiding it behind an icon:
//
//   POWER   → "ENTER THE MIKAVERSE" (one click = the user
//             gesture browsers need before audio can play)
//   BIOS    → memory test to 112,900K, Luna's badge line
//   DIAL-UP → Portals splash + the full 56k handshake,
//             dialing 1-1-2-9, HEARD this time
//   LOGIN   → name / color / sigil, or "Welcome back"
//   RAIN    → purple/gold matrix rain into the desktop
//
// Returning Glitches get a shorter BIOS but the same dial
// and rain — it plays every visit. A "skip intro →" link
// appears 1s into BIOS/dial/rain, and the Start menu holds
// a persistent skip-intro toggle (default: show the intro).
// Deep links never see this — App.jsx only arms it on "/".
// Reduced motion: BIOS text still shows, the dial still
// sounds, the rain becomes a calm static fade.
// ============================================================

const BIOS_LINES = [
  "detecting Velvet Rift signal… 112.9 FM FOUND",
  "detecting Grudge Library locks… OK",
  "detecting dachshund… LUNA (badge verified)",
  "allocating stars… OK",
  "loading Mikaverse OS…",
];

// Dial statuses track the handshake stages in sound.js:
// dial tone → DTMF 1-1-2-9 → ringback → warble → connect.
const DIAL_STATUSES = [
  { until: 14, text: "dial tone… ☎" },
  { until: 34, text: "connecting… dialing 1-1-2-9" },
  { until: 52, text: "ringing the Velvet Rift…" },
  { until: 86, text: "handshake… screech of destiny" },
  { until: 100, text: "connected ✦ 56k of pure magic" },
];

const DIAL_MS = 3700; // the handshake lands at ~3.6s
const RAIN_MS = 2600;
const RAIN_REDUCED_MS = 1400;
const SKIP_AFTER_MS = 1000;
// The rain must be SEEN (Mikachu, Dec 21): no skip — link
// or keyboard — may cut it before this long on screen.
const RAIN_MIN_MS = 1800;
const RAIN_REDUCED_MIN_MS = 900;
// Luna's badge line is beloved canon: BIOS can't be skipped
// until it has typed out, in either BIOS variant. Typing
// alone isn't enough — under an Enter mash the gate used
// to open the same frame Luna appeared, so she was never
// actually SEEN. She now dwells on screen for a minimum
// stretch before any input (or the natural timer) may
// move past BIOS.
const LUNA_LINE_INDEX = BIOS_LINES.findIndex((l) => l.includes("LUNA"));
const LUNA_DWELL_MS = 700;
// The natural BIOS->dial advance waits this long past
// the dwell so the gate observably opens (dwell state
// paints, skip link appears) before the handover —
// otherwise advance and dwell-flip fire in the same
// millisecond and the gate never visibly opens.
const LUNA_DWELL_GRACE_MS = 80;

const STEP_LABELS = {
  power: "step 1 of 5 · power",
  bios: "step 2 of 5 · BIOS",
  dial: "step 3 of 5 · dial-up",
  login: "step 4 of 5 · login",
  rain: "step 5 of 5 · entering",
};

export default function StartupSequence({ onDone }) {
  const { profile, hasProfile, save, setSkipIntro } = useSave();
  const skipIntro = Boolean(save.preferences.skipIntro);
  const muted = Boolean(save.preferences.soundMuted);
  const [phase, setPhase] = useState("power"); // power -> bios -> dial -> login -> rain
  const [memory, setMemory] = useState(0);
  const [lineCount, setLineCount] = useState(0);
  const [dialProgress, setDialProgress] = useState(0);
  const [dialPlayed, setDialPlayed] = useState(false);
  const [skipReady, setSkipReady] = useState(false);
  const [rainReady, setRainReady] = useState(false);
  const [lunaDwellReady, setLunaDwellReady] = useState(false);
  const doneRef = useRef(false);
  const dialFiredRef = useRef(false);
  // Phase + entry-time refs: every advance path reads
  // these, never render-scope state, so no stale closure
  // and no passive-effect gap can admit an input early.
  // (Round 2, Dec 21: on the device browser an Enter at
  // BIOS start still skipped Luna — input tasks can run
  // before passive effects flush, leaving a stale
  // listener in charge. Layout-effect registration plus
  // ref-only guards close that window by construction.)
  const phaseRef = useRef("power");
  const phaseEnteredAtRef = useRef(performance.now());
  const goPhase = useCallback((p) => {
    phaseRef.current = p;
    phaseEnteredAtRef.current = performance.now();
    setPhase(p);
  }, []);
  // Luna gate refs: the skip path checks these directly so
  // no stale render closure can ever let an input through
  // before her line has typed AND dwelled.
  const lunaAtRef = useRef(null); // performance.now() when her line typed
  const lunaShownRef = useRef(false);
  const reducedRef = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const reduced = reducedRef.current;
  const returning = hasProfile;

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  // The power click IS the audio unlock: everything after
  // this is heard, not just seen. Guarded by phaseRef so
  // a stray second activation (native click racing the
  // keyboard path) can never re-enter.
  const powerOn = useCallback(() => {
    if (phaseRef.current !== "power") return;
    unlockAudio();
    // No control keeps focus into BIOS: a focused button
    // is an activation path, and BIOS takes no input
    // until Luna has had her moment.
    document.activeElement?.blur?.();
    if (skipIntro) {
      goPhase("login");
      return;
    }
    pcBeep();
    goPhase("bios");
  }, [skipIntro, goPhase]);

  // One gate for every skip route (link AND keyboard):
  // BIOS waits for Luna's line plus her minimum dwell,
  // rain waits out its minimum on-screen time. A stray
  // Enter can no longer blow through the show Mikachu
  // wants seen and heard.
  const lunaShown = lineCount > LUNA_LINE_INDEX;

  // Stamp the moment Luna's line types; her dwell clock
  // runs from there. Reset whenever BIOS is (re)entered.
  useEffect(() => {
    if (phase !== "bios") {
      lunaAtRef.current = null;
      lunaShownRef.current = false;
      setLunaDwellReady(false);
      return;
    }
    if (lunaShown && lunaAtRef.current === null) {
      lunaAtRef.current = performance.now();
      lunaShownRef.current = true;
      const t = setTimeout(() => setLunaDwellReady(true), LUNA_DWELL_MS);
      return () => clearTimeout(t);
    }
  }, [phase, lunaShown]);

  const skipAllowed =
    phase === "bios"
      ? skipReady && lunaShown && lunaDwellReady
      : phase === "dial"
        ? skipReady
        : phase === "rain"
          ? rainReady
          : false;

  // BIOS is LOCKED from the moment it mounts until
  // Luna's line has typed AND dwelled LUNA_DWELL_MS.
  // While locked, every advance input is inert.
  const biosLocked = useCallback(() => {
    if (phaseRef.current !== "bios") return false;
    if (!lunaShownRef.current || lunaAtRef.current === null) return true;
    return performance.now() - lunaAtRef.current < LUNA_DWELL_MS;
  }, []);

  const skip = useCallback(() => {
    // Ref-only guard: phase, entry time, and Luna's
    // stamp are read live, so this can never act on a
    // stale render. In BIOS, NOTHING advances until
    // Luna's line has typed and dwelled.
    const p = phaseRef.current;
    const now = performance.now();
    const enteredFor = now - phaseEnteredAtRef.current;
    if (p === "bios") {
      if (biosLocked()) return;
      if (enteredFor < SKIP_AFTER_MS) return;
      goPhase("login");
    } else if (p === "dial") {
      if (enteredFor < SKIP_AFTER_MS) return;
      goPhase("login");
    } else if (p === "rain") {
      const min = reducedRef.current ? RAIN_REDUCED_MIN_MS : RAIN_MIN_MS;
      if (enteredFor < min) return;
      finish();
    }
  }, [biosLocked, finish, goPhase]);

  // The skip link shows 1s into BIOS / dial / rain — long
  // enough to register the show, soon enough to never trap.
  useEffect(() => {
    if (phase !== "bios" && phase !== "dial" && phase !== "rain") {
      setSkipReady(false);
      return;
    }
    setSkipReady(false);
    const t = setTimeout(() => setSkipReady(true), SKIP_AFTER_MS);
    return () => clearTimeout(t);
  }, [phase]);

  // Memory check counts up, then BIOS lines type out.
  // Returning Glitches run the same checks at double speed.
  // The natural advance to dial also respects Luna's
  // dwell: her line stays on screen at least
  // LUNA_DWELL_MS no matter how fast the checks run.
  useEffect(() => {
    if (phase !== "bios") return;
    if (reduced) {
      setMemory(112900);
      setLineCount(BIOS_LINES.length);
      let t;
      const advance = () => {
        if (biosLocked()) { t = setTimeout(advance, 50); return; }
        goPhase("dial");
      };
      t = setTimeout(advance, LUNA_DWELL_MS + LUNA_DWELL_GRACE_MS);
      return () => clearTimeout(t);
    }
    if (memory < 112900) {
      const t = setTimeout(
        () => setMemory((m) => Math.min(112900, m + 11290)),
        returning ? 22 : 55
      );
      return () => clearTimeout(t);
    }
    if (lineCount < BIOS_LINES.length) {
      const t = setTimeout(() => {
        diskBlip();
        setLineCount((c) => c + 1);
      }, returning ? 90 : 240);
      return () => clearTimeout(t);
    }
    const hold = returning ? 160 : 350;
    const dwellLeft =
      lunaAtRef.current === null
        ? LUNA_DWELL_MS
        : LUNA_DWELL_MS - (performance.now() - lunaAtRef.current);
    // Fire-time recheck: even if a timer was scheduled
    // early, BIOS cannot hand over to dial while Luna's
    // dwell is still running.
    let t;
    const advance = () => {
      if (biosLocked()) { t = setTimeout(advance, 50); return; }
      readyChime();
      goPhase("dial");
    };
    t = setTimeout(advance, Math.max(hold, dwellLeft) + LUNA_DWELL_GRACE_MS);
    return () => clearTimeout(t);
  }, [phase, memory, lineCount, returning, reduced, biosLocked, goPhase]);

  // Dial-up: the handshake sounds while the bar fills.
  // data-dial-played records whether it truly sounded
  // (audio unlocked) — the harness checks it.
  useEffect(() => {
    if (phase !== "dial") return;
    if (!dialFiredRef.current) {
      dialFiredRef.current = true;
      setDialPlayed(modemHandshake() === true);
    }
    const started = performance.now();
    const id = setInterval(() => {
      const pct = Math.min(
        100,
        Math.round(((performance.now() - started) / DIAL_MS) * 100)
      );
      setDialProgress(pct);
      if (pct >= 100) {
        clearInterval(id);
        setTimeout(() => goPhase("login"), 250);
      }
    }, 50);
    return () => clearInterval(id);
  }, [phase, goPhase]);

  // Rain carries the Glitch into the desktop. It plays on
  // EVERY entry path (fresh, returning, new-Glitch) and
  // can't be skipped until it has been seen for its
  // minimum stretch.
  useEffect(() => {
    if (phase !== "rain") {
      setRainReady(false);
      return;
    }
    setRainReady(false);
    const gate = setTimeout(
      () => setRainReady(true),
      reduced ? RAIN_REDUCED_MIN_MS : RAIN_MIN_MS
    );
    const t = setTimeout(finish, reduced ? RAIN_REDUCED_MS : RAIN_MS);
    return () => {
      clearTimeout(gate);
      clearTimeout(t);
    };
  }, [phase, reduced, finish]);

  // Input guard. Registered in a LAYOUT effect so the
  // handlers swap synchronously with every commit —
  // there is no passive-effect window where a stale
  // listener (or a focused button's native activation)
  // can advance the ritual. Capture phase +
  // preventDefault + stopPropagation on keydown, keyup,
  // and keypress: Space activates buttons on keyUP, so
  // keydown alone was never the whole story.
  //
  //   power       Enter/Space jack in (unless focus is
  //               on the sound/intro toggles — those keep
  //               their native activation).
  //   bios        LOCKED until Luna types + dwells:
  //               advance keys, Tab, and clicks (except
  //               the sound toggle) are inert.
  //   dial / rain advance keys route through skip(),
  //               which ref-guards the minimum times.
  //   login       hands off — GlitchLogin owns its keys.
  useLayoutEffect(() => {
    const isAdvanceKey = (e) =>
      e.key === "Escape" || e.key === "Enter" || e.key === " ";
    const onToggle = (e) =>
      e.target?.closest?.(".sound-toggle, .startup-intro-toggle");

    function onKeyDown(e) {
      const p = phaseRef.current;
      if (p === "login") return;
      if (p === "power") {
        if (!isAdvanceKey(e) || e.key === "Escape") return;
        if (onToggle(e)) return;
        e.preventDefault();
        e.stopPropagation();
        powerOn();
        return;
      }
      if (isAdvanceKey(e)) {
        e.preventDefault();
        e.stopPropagation();
        skip();
        return;
      }
      if (e.key === "Tab" && biosLocked()) {
        e.preventDefault();
        e.stopPropagation();
      }
    }

    function onKeyUp(e) {
      const p = phaseRef.current;
      if (p === "login") return;
      if (!isAdvanceKey(e)) return;
      if (p === "power" && onToggle(e)) return;
      // A Space release must never fire a focused
      // control mid-ritual.
      e.preventDefault();
      e.stopPropagation();
    }

    function onKeyPress(e) {
      const p = phaseRef.current;
      if (p === "login" || p === "power") return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
      }
    }

    function onClickCapture(e) {
      if (!biosLocked()) return;
      if (e.target?.closest?.(".sound-toggle")) return;
      e.preventDefault();
      e.stopPropagation();
    }

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onKeyUp, true);
    window.addEventListener("keypress", onKeyPress, true);
    window.addEventListener("click", onClickCapture, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("keyup", onKeyUp, true);
      window.removeEventListener("keypress", onKeyPress, true);
      window.removeEventListener("click", onClickCapture, true);
    };
  }, [powerOn, skip, biosLocked]);

  // Belt and braces: entering BIOS drops any focus a
  // control was holding, so no button sits armed while
  // Luna's line is still on its way.
  useLayoutEffect(() => {
    if (phase === "bios") document.activeElement?.blur?.();
  }, [phase]);

  const dialStatus =
    DIAL_STATUSES.find((s) => dialProgress <= s.until)?.text ||
    DIAL_STATUSES[DIAL_STATUSES.length - 1].text;

  const showSkip = skipAllowed;

  return (
    <div
      className="startup"
      role="dialog"
      aria-modal="true"
      aria-label="Mikaverse OS startup"
      data-phase={phase}
      data-dial-played={dialPlayed ? "true" : "false"}
      data-returning={returning ? "true" : "false"}
      data-luna-shown={lunaShown ? "true" : "false"}
      data-luna-dwell-ready={lunaDwellReady ? "true" : "false"}
      data-bios-locked={phase === "bios" && !lunaDwellReady ? "true" : "false"}
      data-skip-allowed={skipAllowed ? "true" : "false"}
    >
      {phase === "rain" && <DigitalRain className="startup-rain" />}

      <div className="startup-corner">
        <SoundToggle />
        {showSkip && (
          <button type="button" className="startup-skip" onClick={skip}>
            skip intro →
          </button>
        )}
      </div>

      <p className="startup-steps" aria-hidden="true">
        {STEP_LABELS[phase]}
      </p>

      {phase === "power" && (
        <div className="startup-power">
          <PortalsLogo className="startup-logo" />
          <p className="startup-power-moon" aria-hidden="true">
            <PixelIcon glyph="moon" size={34} />
            <span>XVIII</span>
          </p>
          {returning ? (
            <>
              <h1 className="startup-power-title">
                welcome back, {profile.sigil} {profile.name}
              </h1>
              <p className="startup-power-sub">
                your save is right where you left it, Glitch
              </p>
            </>
          ) : (
            <>
              <h1 className="startup-power-title">THE MIKAVERSE</h1>
              <p className="startup-power-sub">
                a whole world is loading behind this button
              </p>
            </>
          )}
          <button
            type="button"
            className="startup-power-btn"
            onClick={powerOn}
            autoFocus
          >
            {returning ? "▶ JACK IN" : "ENTER THE MIKAVERSE"}
          </button>
          <p className="startup-power-hint">
            {muted
              ? "sound is off — unmute up top, the dial-up is half the magic 📞"
              : "sound on for the full dial-up 📞"}
          </p>
          <p className="startup-power-note">
            {skipIntro
              ? "intro skipped — straight to login"
              : "BIOS + dial-up + matrix rain, about 8 seconds"}
          </p>
          <button
            type="button"
            className="startup-intro-toggle"
            aria-pressed={skipIntro}
            onClick={() => setSkipIntro(!skipIntro)}
          >
            {skipIntro
              ? "intro: skipped — tap to bring back the show"
              : "skip the intro next time"}
          </button>
        </div>
      )}

      {phase === "bios" && (
        <div className="startup-bios">
          <p className="startup-bios-brand">
            MIKAVERSE BIOS v2.9 — Glitch Systems
          </p>
          <p className="startup-bios-line">
            Memory Test: {memory.toLocaleString()}K
            {memory >= 112900 ? " OK" : "…"}
          </p>
          <div aria-live="polite">
            {BIOS_LINES.slice(0, lineCount).map((line) => (
              <p key={line} className="startup-bios-line">
                {line}
              </p>
            ))}
          </div>
          <p className="startup-bios-hint">
            dialing the Velvet Rift next<span className="startup-cursor">_</span>
          </p>
        </div>
      )}

      {phase === "dial" && (
        <div className="startup-splash">
          <PortalsLogo className="startup-logo" />
          <p className="startup-os-name">Mikaverse OS</p>
          <div
            className="startup-bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={dialProgress}
            aria-label="Dialing into the Mikaverse"
          >
            <div
              className="startup-bar-fill"
              style={{ width: `${dialProgress}%` }}
            />
          </div>
          <p className="startup-status" role="status">
            {dialStatus}
          </p>
        </div>
      )}

      {phase === "login" && (
        <div className="startup-login">
          <PortalsLogo className="startup-logo is-small" />
          <GlitchLogin
            mode={hasProfile ? "returning" : "create"}
            onDone={() => (skipIntro ? finish() : goPhase("rain"))}
          />
        </div>
      )}

      {phase === "rain" && (
        <div className="startup-entering-wrap">
          <p className="startup-entering" role="status">
            ENTERING THE MIKAVERSE
          </p>
          <p className="startup-entering-sub">
            {profile ? `welcome home, ${profile.name} ✦` : "welcome home, Glitch ✦"}
          </p>
        </div>
      )}
    </div>
  );
}
