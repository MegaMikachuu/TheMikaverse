import { useRadio } from "../audio/useRadio.js";
import { taskPress, hoverTick } from "../audio/sound.js";
import "./RadioOnAir.css";

// The "112.9 ON AIR" indicator (Phase 8). Shows in the
// taskbar tray and the World HUD whenever the Velvet Rift
// signal is live; clicking it flips the sign off. The lo-fi
// keeps playing while the Glitch explores until then.
export default function OnAirIndicator({ variant = "tray" }) {
  const { onAir, trackName, setOnAir } = useRadio();
  if (!onAir) return null;
  return (
    <button
      type="button"
      className={`onair-indicator is-${variant}`}
      onClick={() => {
        taskPress();
        setOnAir(false);
      }}
      onMouseEnter={hoverTick}
      onFocus={hoverTick}
      aria-pressed={true}
      title={`VRFM 112.9 is ON AIR — now playing: ${trackName}. Click to flip the sign off.`}
    >
      <span className="onair-dot" aria-hidden="true" />
      <span className="onair-text">112.9 ON AIR</span>
    </button>
  );
}
