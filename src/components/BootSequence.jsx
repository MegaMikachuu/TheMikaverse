import { useCallback, useEffect, useRef, useState } from "react";
import DigitalRain from "./DigitalRain.jsx";
import PortalsLogo from "./PortalsLogo.jsx";
import { LOCATIONS } from "../data/locations.js";
import { pcBeep, diskBlip, readyChime, modemHandshake } from "../audio/sound.js";
import "./BootSequence.css";

// Mikaverse.exe boot sequence: a retro BIOS loads Mikachu's mind,
// then purple/gold digital rain jacks the Glitch into the world.
// Skippable (button, Esc, Enter). Reduced motion gets a calm fade.

const BOOT_LINES = [
  "MIKAVERSE BIOS v2.9 — memory check… OK",
  "loading Mikachu's mind…",
  "allocating stars… OK",
  "tuning VRFM 112.9… signal found",
  "watering the Velvet Rift… OK",
  "checking the locks on the Grudge Library… OK",
  "waking the dachshund… OK",
  `loading locations… ${LOCATIONS.length + 1} found`,
  "Glitch detected: welcome",
];

const LINE_MS = 340;
const RAIN_MS = 3100; // long enough for the full modem handshake to land

export default function BootSequence({ onDone }) {
  const [phase, setPhase] = useState("bios"); // bios -> rain
  const [lineCount, setLineCount] = useState(0);
  const [ready, setReady] = useState(false);
  const doneRef = useRef(false);
  const reducedRef = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  const jackIn = useCallback(() => {
    modemHandshake();
    if (reducedRef.current) {
      finish();
      return;
    }
    setPhase("rain");
  }, [finish]);

  // Retro PC beep as the BIOS wakes.
  useEffect(() => {
    pcBeep();
  }, []);

  // Type out the BIOS lines, disk chatter and all.
  useEffect(() => {
    if (phase !== "bios") return;
    if (reducedRef.current) {
      setLineCount(BOOT_LINES.length);
      setReady(true);
      return;
    }
    if (lineCount >= BOOT_LINES.length) {
      const t = setTimeout(() => {
        setReady(true);
        readyChime();
      }, 250);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      diskBlip();
      setLineCount((c) => c + 1);
    }, LINE_MS);
    return () => clearTimeout(t);
  }, [phase, lineCount]);

  // Rain phase auto-completes into the world.
  useEffect(() => {
    if (phase !== "rain") return;
    const t = setTimeout(finish, RAIN_MS);
    return () => clearTimeout(t);
  }, [phase, finish]);

  // Keyboard: Enter/Space jacks in when ready; Esc skips everything.
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        finish();
      } else if ((e.key === "Enter" || e.key === " ") && ready && phase === "bios") {
        e.preventDefault();
        jackIn();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, phase, jackIn, finish]);

  const progress = Math.round((lineCount / BOOT_LINES.length) * 100);

  return (
    <div
      className="boot"
      role="dialog"
      aria-modal="true"
      aria-label="Mikaverse.exe boot sequence"
    >
      {phase === "rain" && <DigitalRain className="boot-rain" />}

      <button type="button" className="boot-skip" onClick={finish}>
        skip boot ▸
      </button>

      {phase === "bios" && (
        <div className="boot-terminal">
          <PortalsLogo className="boot-logo" />
          <p className="boot-title">MIKAVERSE.EXE</p>
          <div className="boot-log" aria-live="polite">
            {BOOT_LINES.slice(0, lineCount).map((line) => (
              <p key={line} className="boot-line">
                <span aria-hidden="true">&gt; </span>
                {line}
              </p>
            ))}
          </div>

          <div
            className="boot-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label="Loading the Mikaverse"
          >
            <div className="boot-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          {ready ? (
            <button type="button" className="boot-jackin" onClick={jackIn} autoFocus>
              ▶ JACK IN<span className="boot-cursor" aria-hidden="true">_</span>
            </button>
          ) : (
            <p className="boot-wait" aria-hidden="true">
              please wait<span className="boot-cursor">_</span>
            </p>
          )}
        </div>
      )}

      {phase === "rain" && (
        <p className="boot-entering" role="status">
          ENTERING THE MIKAVERSE
        </p>
      )}
    </div>
  );
}
