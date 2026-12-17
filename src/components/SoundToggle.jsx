import { useEffect, useState } from "react";
import { isMuted, setMuted, onMuteChange, iconBlip } from "../audio/sound.js";

// Mute toggle shared by the taskbar tray and the world HUD.
// Choice persists (localStorage) via the sound engine.
//
// Phase 7 pixel pass: also carries the CRT scanline toggle.
// The overlay itself is pure CSS (body.crt-on::after in pixel.css);
// this button flips the body class + persists the choice. Both
// mounted instances stay in sync via a window event.

const CRT_KEY = "mikaverse-crt";
const CRT_EVENT = "mikaverse-crt-change";

function readCrt() {
  try {
    return localStorage.getItem(CRT_KEY) !== "off"; // default: on (very light)
  } catch {
    return true;
  }
}

function applyCrt(on) {
  document.body.classList.toggle("crt-on", on);
}

export default function SoundToggle({ className = "" }) {
  const [muted, setMutedState] = useState(isMuted());
  const [crt, setCrtState] = useState(readCrt);

  useEffect(() => onMuteChange(setMutedState), []);

  useEffect(() => {
    applyCrt(readCrt());
    const sync = (e) => setCrtState(e.detail);
    window.addEventListener(CRT_EVENT, sync);
    return () => window.removeEventListener(CRT_EVENT, sync);
  }, []);

  const toggleCrt = () => {
    const next = !crt;
    setCrtState(next);
    applyCrt(next);
    try {
      localStorage.setItem(CRT_KEY, next ? "on" : "off");
    } catch {
      /* storage unavailable; class toggle still applies this session */
    }
    window.dispatchEvent(new CustomEvent(CRT_EVENT, { detail: next }));
    iconBlip();
  };

  return (
    <>
      <button
        type="button"
        className={`sound-toggle${className ? ` ${className}` : ""}`}
        onClick={() => {
          setMuted(!muted);
          if (muted) iconBlip(); // audible confirm when turning back on
        }}
        aria-pressed={!muted}
        aria-label={muted ? "Turn Mikaverse sounds on" : "Mute Mikaverse sounds"}
        title={muted ? "sounds: off — click to turn on" : "sounds: on — click to mute"}
      >
        <span aria-hidden="true">{muted ? "♪̸" : "♪"}</span>
        <span className="sound-toggle-label">{muted ? "sound off" : "sound on"}</span>
      </button>
      <button
        type="button"
        className={`sound-toggle crt-toggle${className ? ` ${className}` : ""}`}
        onClick={toggleCrt}
        aria-pressed={crt}
        aria-label={crt ? "Turn CRT scanlines off" : "Turn CRT scanlines on"}
        title={crt ? "CRT scanlines: on — click to turn off" : "CRT scanlines: off — click to turn on"}
      >
        <span aria-hidden="true">▦</span>
        <span className="sound-toggle-label">{crt ? "crt on" : "crt off"}</span>
      </button>
    </>
  );
}
