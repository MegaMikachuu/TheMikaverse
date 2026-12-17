import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LOCATIONS, RADIO, MAP, EXE } from "../data/locations.js";
import PixelIcon from "./PixelIcon.jsx";
import SoundToggle from "./SoundToggle.jsx";
import OnAirIndicator from "./OnAirIndicator.jsx";
import { useSave, colorById } from "../save/SaveContext.jsx";
import { startPop, taskPress, iconBlip, hoverTick } from "../audio/sound.js";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

// The taskbar: Start button + menu, open-window buttons, tray clock.
export default function Taskbar({
  current,
  minimized,
  onToggleMinimize,
  radioOpen,
  onOpenRadio,
  onCloseRadio,
  onOpenProfile,
}) {
  const [startOpen, setStartOpen] = useState(false);
  const clock = useClock();
  const barRef = useRef(null);
  const { profile } = useSave();
  const profileColor = colorById(profile?.color);

  useEffect(() => {
    if (!startOpen) return;
    function onDocClick(e) {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setStartOpen(false);
      }
    }
    function onKey(e) {
      if (e.key === "Escape") setStartOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [startOpen]);

  return (
    <div className="taskbar" ref={barRef}>
      {startOpen && (
        <nav className="start-menu" aria-label="Start menu">
          <div className="start-menu-banner" aria-hidden="true">
            <span>Mikaverse&nbsp;OS</span>
          </div>
          <ul className="start-menu-list">
            <li>
              <Link
                to={EXE.path}
                state={{ boot: true }}
                onClick={() => { iconBlip(); setStartOpen(false); }} onMouseEnter={hoverTick} onFocus={hoverTick}
                className="start-menu-exe"
              >
                <PixelIcon glyph={EXE.glyph} size={20} />
                {EXE.label} — {EXE.sublabel}
              </Link>
            </li>
            <li className="start-menu-sep" aria-hidden="true" />
            <li>
              <Link to="/" onClick={() => { iconBlip(); setStartOpen(false); }} onMouseEnter={hoverTick} onFocus={hoverTick}>
                <PixelIcon glyph={MAP.glyph} size={20} />
                {MAP.label}
              </Link>
            </li>
            {LOCATIONS.map((loc) => (
              <li key={loc.path}>
                <Link to={loc.path} onClick={() => { iconBlip(); setStartOpen(false); }} onMouseEnter={hoverTick} onFocus={hoverTick}>
                  <PixelIcon glyph={loc.glyph} size={20} />
                  {loc.shortLabel || loc.label}
                </Link>
              </li>
            ))}
            <li className="start-menu-sep" aria-hidden="true" />
            <li>
              <button
                type="button"
                onClick={() => {
                  iconBlip();
                  onOpenRadio();
                  setStartOpen(false);
                }}
              >
                <PixelIcon glyph={RADIO.glyph} size={20} />
                {RADIO.label} {RADIO.sublabel}
              </button>
            </li>
            <li>
              <Link to="/about" onClick={() => { iconBlip(); setStartOpen(false); }} onMouseEnter={hoverTick} onFocus={hoverTick}>
                <PixelIcon glyph="id" size={20} />
                About this PC
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => { iconBlip(); setStartOpen(false); onOpenProfile?.(); }}
                onMouseEnter={hoverTick} onFocus={hoverTick}
              >
                <PixelIcon glyph="floppy" size={20} />
                {profile ? `Glitch profile — ${profile.name}` : "Log in as a Glitch"}
              </button>
            </li>
          </ul>
        </nav>
      )}

      <button
        type="button"
        className={`start-btn${startOpen ? " is-open" : ""}`}
        onClick={() => { startPop(); setStartOpen((v) => !v); }} onMouseEnter={hoverTick} onFocus={hoverTick}
        aria-expanded={startOpen}
        aria-haspopup="true"
      >
        <PixelIcon glyph="moon" size={18} />
        Start
      </button>

      <span className="taskbar-divider" aria-hidden="true" />

      <button
        type="button"
        className={`task-btn${minimized ? "" : " is-active"}`}
        onClick={() => { taskPress(); onToggleMinimize(); }} onMouseEnter={hoverTick} onFocus={hoverTick}
        aria-pressed={!minimized}
        title={minimized ? "Restore window" : "Minimize window"}
      >
        <PixelIcon glyph={current.glyph} size={16} />
        <span className="task-btn-label">{current.shortLabel || current.label}</span>
      </button>

      {radioOpen && (
        <button
          type="button"
          className="task-btn is-active"
          onClick={() => { taskPress(); onCloseRadio(); }} onMouseEnter={hoverTick} onFocus={hoverTick}
          title="Close Velvet Rift Radio"
        >
          <PixelIcon glyph={RADIO.glyph} size={16} />
          <span className="task-btn-label">{RADIO.sublabel}</span>
        </button>
      )}

      <span className="taskbar-spacer" />

      <button
        type="button"
        className="glitch-chip"
        onClick={() => { taskPress(); onOpenProfile?.(); }}
        onMouseEnter={hoverTick} onFocus={hoverTick}
        style={profile ? { borderColor: profileColor.accent } : undefined}
        title={profile ? `${profile.name}'s Glitch profile — progress saved on this device` : "Log in as a Glitch to save progress"}
      >
        <span
          className="glitch-chip-sigil"
          style={profile ? { color: profileColor.accent } : undefined}
          aria-hidden="true"
        >
          {profile ? profile.sigil : "☾"}
        </span>
        <span className="glitch-chip-name">{profile ? profile.name : "guest Glitch"}</span>
      </button>

      <span className="taskbar-tray" aria-label={`Current time ${clock}`}>
        <OnAirIndicator variant="tray" />
        <SoundToggle />
        <span className="tray-station" aria-hidden="true">
          VRFM 112.9
        </span>
        <time>{clock}</time>
      </span>
    </div>
  );
}
