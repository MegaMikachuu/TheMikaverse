import { useCallback, useEffect, useRef, useState } from "react";
import PortalsLogo from "./PortalsLogo.jsx";
import GlitchLogin from "./GlitchLogin.jsx";
import SoundToggle from "./SoundToggle.jsx";
import { useSave } from "../save/SaveContext.jsx";
import { pcBeep, diskBlip, readyChime, modemHandshake } from "../audio/sound.js";
import "./StartupSequence.css";

// ============================================================
// Mikaverse OS startup — power on like it's 1999.
//   BIOS/POST  → memory check, Velvet Rift signal, Luna's
//                badge verified, disk chatter + PC beep
//   OS splash  → Portals logo, loading bar, dial-up tones
//                (1-1-2-9, obviously)
//   Login      → name / color / sigil, or "Welcome back"
// Full mode (landing on /) runs all three. Brief mode (deep
// links like /world or /shop) is a quick splash only — no
// login wall. Skippable by click, key, or the skip button.
// Reduced motion gets a calm, shortened version.
// ============================================================

const BIOS_LINES = [
  "detecting Velvet Rift signal… 112.9 FM FOUND",
  "detecting Grudge Library locks… OK",
  "detecting dachshund… LUNA (badge verified)",
  "allocating stars… OK",
  "loading Mikaverse OS…",
];

const SPLASH_STATUSES = [
  "warming up the stars…",
  "dialing 1-1-2-9…",
  "loading your save file…",
  "watering the Velvet Rift…",
  "almost there, Glitch…",
];

export default function StartupSequence({ mode = "full", onDone }) {
  const { hasProfile } = useSave();
  const [phase, setPhase] = useState("bios"); // bios -> splash -> login
  const [memory, setMemory] = useState(0);
  const [lineCount, setLineCount] = useState(0);
  const [splashProgress, setSplashProgress] = useState(0);
  const doneRef = useRef(false);
  const reducedRef = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const brief = mode === "brief";
  const reduced = reducedRef.current;

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  const toLogin = useCallback(() => {
    if (brief) finish();
    else setPhase("login");
  }, [brief, finish]);

  const skip = useCallback(() => {
    if (phase === "login") return;
    toLogin();
  }, [phase, toLogin]);

  // PC beep as the BIOS wakes (audible once audio unlocks;
  // the first click/key anywhere unlocks it — see App.jsx).
  useEffect(() => {
    pcBeep();
  }, []);

  // Memory check counts up, then BIOS lines type out.
  useEffect(() => {
    if (phase !== "bios") return;
    if (reduced) {
      setMemory(112900);
      setLineCount(BIOS_LINES.length);
      const t = setTimeout(() => setPhase("splash"), brief ? 250 : 450);
      return () => clearTimeout(t);
    }
    if (memory < 112900) {
      const t = setTimeout(
        () => setMemory((m) => Math.min(112900, m + 11290)),
        brief ? 18 : 55
      );
      return () => clearTimeout(t);
    }
    if (lineCount < BIOS_LINES.length) {
      const t = setTimeout(() => {
        diskBlip();
        setLineCount((c) => c + 1);
      }, brief ? 60 : 240);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      readyChime();
      setPhase("splash");
    }, brief ? 120 : 350);
    return () => clearTimeout(t);
  }, [phase, memory, lineCount, brief, reduced]);

  // Splash: loading bar + dial-up tones, then login (or done).
  useEffect(() => {
    if (phase !== "splash") return;
    modemHandshake();
    if (reduced) {
      setSplashProgress(100);
      const t = setTimeout(toLogin, brief ? 250 : 500);
      return () => clearTimeout(t);
    }
    const totalMs = brief ? 900 : 2400;
    const started = performance.now();
    const id = setInterval(() => {
      const pct = Math.min(100, Math.round(((performance.now() - started) / totalMs) * 100));
      setSplashProgress(pct);
      if (pct >= 100) {
        clearInterval(id);
        setTimeout(toLogin, 200);
      }
    }, 60);
    return () => clearInterval(id);
  }, [phase, brief, reduced, toLogin]);

  // Skip by keypress (not while typing in the login form).
  useEffect(() => {
    function onKey(e) {
      if (phase === "login") return;
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        skip();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, skip]);

  const statusIndex = Math.min(
    SPLASH_STATUSES.length - 1,
    Math.floor((splashProgress / 100) * SPLASH_STATUSES.length)
  );

  return (
    <div
      className="startup"
      role="dialog"
      aria-modal="true"
      aria-label="Mikaverse OS startup"
      onPointerDown={(e) => {
        if (phase !== "login" && !e.target.closest("button")) skip();
      }}
    >
      <div className="startup-corner">
        <SoundToggle />
        {phase !== "login" && (
          <button type="button" className="startup-skip" onClick={skip}>
            skip ▸
          </button>
        )}
      </div>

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
            press any key to skip<span className="startup-cursor">_</span>
          </p>
        </div>
      )}

      {phase === "splash" && (
        <div className="startup-splash">
          <PortalsLogo className="startup-logo" />
          <p className="startup-os-name">Mikaverse OS</p>
          <div
            className="startup-bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={splashProgress}
            aria-label="Starting Mikaverse OS"
          >
            <div className="startup-bar-fill" style={{ width: `${splashProgress}%` }} />
          </div>
          <p className="startup-status" role="status">
            {SPLASH_STATUSES[statusIndex]}
          </p>
        </div>
      )}

      {phase === "login" && (
        <div className="startup-login">
          <PortalsLogo className="startup-logo is-small" />
          <GlitchLogin
            mode={hasProfile ? "returning" : "create"}
            onDone={() => finish()}
          />
        </div>
      )}
    </div>
  );
}
