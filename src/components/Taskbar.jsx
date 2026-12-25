import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LOCATIONS,
  RADIO,
  MAP,
  EXE,
  BOOK_VIBE,
  GLITCH_SERPENT,
  SNIPS_SPELLS,
  CHECKOUT_GAME,
} from "../data/locations.js";
import PixelIcon from "./PixelIcon.jsx";
import SoundToggle from "./SoundToggle.jsx";
import OnAirIndicator from "./OnAirIndicator.jsx";
import { useSave, colorById } from "../save/SaveContext.jsx";
import { startPop, taskPress, iconBlip, hoverTick, windowClose } from "../audio/sound.js";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

const APPS = [CHECKOUT_GAME, BOOK_VIBE, GLITCH_SERPENT, SNIPS_SPELLS];

// The taskbar: Start button + menu (apps, places, toggles,
// jack out), open-window buttons with real active states
// (click = focus/minimize, right-click = close), tray clock.
export default function Taskbar({
  current,
  minimized,
  closed,
  onToggleMinimize,
  onOpenWindow,
  onCloseWindow,
  mainActive,
  radioOpen,
  radioActive,
  onOpenRadio,
  onFocusRadio,
  onCloseRadio,
  onOpenProfile,
  onJackOut,
  isFullscreen = false,
  fullscreenSupported = false,
  onToggleFullscreen,
}) {
  const [startOpen, setStartOpen] = useState(false);
  const clock = useClock();
  const barRef = useRef(null);
  const { profile, save, setSkipIntro } = useSave();
  const skipIntro = Boolean(save.preferences.skipIntro);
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

  const menuLink = () => {
    iconBlip();
    onOpenWindow?.();
    setStartOpen(false);
  };

  return (
    <div className="taskbar" ref={barRef}>
      {startOpen && (
        <nav className="start-menu" aria-label="Start menu">
          <div className="start-menu-banner" aria-hidden="true">
            <span>Mikaverse&nbsp;OS</span>
          </div>
          <button
            type="button"
            className="start-menu-close"
            onClick={() => setStartOpen(false)}
            aria-label="Close Start menu"
          >
            close ×
          </button>
          <ul className="start-menu-list">
            <li>
              <Link
                to={EXE.path}
                state={{ boot: true }}
                onClick={menuLink}
                onMouseEnter={hoverTick}
                onFocus={hoverTick}
                className="start-menu-exe"
              >
                <PixelIcon glyph={EXE.glyph} size={20} />
                {EXE.label} — {EXE.sublabel}
              </Link>
            </li>
            <li className="start-menu-heading" aria-hidden="true">✦ apps</li>
            {APPS.map((app) => (
              <li key={app.path}>
                <Link to={app.path} onClick={menuLink} onMouseEnter={hoverTick} onFocus={hoverTick}>
                  <PixelIcon glyph={app.glyph} size={20} />
                  {app.label} — {app.sublabel}
                </Link>
              </li>
            ))}
            <li className="start-menu-heading" aria-hidden="true">✦ places</li>
            <li>
              <Link to={MAP.path} onClick={menuLink} onMouseEnter={hoverTick} onFocus={hoverTick}>
                <PixelIcon glyph={MAP.glyph} size={20} />
                {MAP.label} — Hexchange 3D ☾
              </Link>
            </li>
            {LOCATIONS.map((loc) => (
              <li key={loc.path}>
                <Link to={loc.path} onClick={menuLink} onMouseEnter={hoverTick} onFocus={hoverTick}>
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
                {RADIO.label} {RADIO.sublabel} (mini player)
              </button>
            </li>
            <li>
              <Link to="/about" onClick={menuLink} onMouseEnter={hoverTick} onFocus={hoverTick}>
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
            <li className="start-menu-sep" aria-hidden="true" />
            <li className="start-menu-toggles">
              <SoundToggle />
            </li>
            <li>
              <button
                type="button"
                aria-pressed={skipIntro}
                onClick={() => { iconBlip(); setSkipIntro(!skipIntro); }}
                onMouseEnter={hoverTick}
                onFocus={hoverTick}
                title={
                  skipIntro
                    ? "Startup goes straight to login — tap to bring back BIOS + dial-up + rain"
                    : "Startup plays BIOS + dial-up + rain — tap to skip it next time"
                }
              >
                <PixelIcon glyph="portal" size={20} />
                {skipIntro ? "Startup intro: skipped" : "Startup intro: full"}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  iconBlip();
                  setStartOpen(false);
                  onToggleFullscreen?.();
                }}
                onMouseEnter={hoverTick}
                onFocus={hoverTick}
                disabled={!fullscreenSupported}
                aria-pressed={isFullscreen}
                title={
                  fullscreenSupported
                    ? isFullscreen
                      ? "Exit fullscreen (Esc)"
                      : "Fullscreen (F)"
                    : "Fullscreen isn't available in this browser"
                }
              >
                <PixelIcon glyph={isFullscreen ? "fullscreenExit" : "fullscreen"} size={20} />
                {fullscreenSupported
                  ? isFullscreen
                    ? "Exit fullscreen"
                    : "Fullscreen"
                  : "Fullscreen (not in this browser)"}
              </button>
            </li>
            <li>
              <button
                type="button"
                className="start-menu-jackout"
                onClick={() => {
                  windowClose();
                  setStartOpen(false);
                  onJackOut?.();
                }}
                onMouseEnter={hoverTick}
                onFocus={hoverTick}
              >
                <PixelIcon glyph="portal" size={20} />
                Jack out — back to startup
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

      {/* Open-window chips: a scrollable strip on phones so the
          dock never squeezes Start/tray off-screen. */}
      <span className="taskbar-windows">
      <button
        type="button"
        className={`task-btn${mainActive ? " is-active" : ""}${closed ? " is-closed" : ""}`}
        onClick={() => {
          taskPress();
          if (closed) onOpenWindow?.();
          else onToggleMinimize();
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          if (!closed) {
            windowClose();
            onCloseWindow?.();
          }
        }}
        onMouseEnter={hoverTick}
        onFocus={hoverTick}
        aria-pressed={!closed && !minimized}
        title={
          closed
            ? `Reopen ${current.shortLabel || current.label}`
            : `${minimized ? "Restore" : "Minimize"} window — right-click to close`
        }
      >
        <PixelIcon glyph={current.glyph} size={16} />
        <span className="task-btn-label">{current.shortLabel || current.label}</span>
        {closed && <span className="task-btn-closed-tag" aria-hidden="true">closed</span>}
      </button>

      {radioOpen && (
        <button
          type="button"
          className={`task-btn${radioActive ? " is-active" : ""}`}
          onClick={() => { taskPress(); onFocusRadio?.(); }}
          onContextMenu={(e) => {
            e.preventDefault();
            windowClose();
            onCloseRadio();
          }}
          onMouseEnter={hoverTick}
          onFocus={hoverTick}
          title="Velvet Rift Radio — click to bring to front, right-click to close"
        >
          <PixelIcon glyph={RADIO.glyph} size={16} />
          <span className="task-btn-label">{RADIO.sublabel}</span>
        </button>
      )}
      </span>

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
