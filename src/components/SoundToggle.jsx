import { useEffect, useState } from "react";
import { isMuted, setMuted, onMuteChange, iconBlip } from "../audio/sound.js";

// Mute toggle shared by the taskbar tray and the world HUD.
// Choice persists (localStorage) via the sound engine.
export default function SoundToggle({ className = "" }) {
  const [muted, setMutedState] = useState(isMuted());

  useEffect(() => onMuteChange(setMutedState), []);

  return (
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
  );
}
