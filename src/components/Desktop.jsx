import { Link, useLocation } from "react-router-dom";
import { LOCATIONS, RADIO, MAP, EXE, BOOK_VIBE, GLITCH_SERPENT } from "../data/locations.js";
import PixelIcon from "./PixelIcon.jsx";
import { iconBlip, doubleClick, hoverTick } from "../audio/sound.js";

// The desktop itself: a grid of location icons over the starfield.
// Single click opens the location window (double-click energy, single-click reality).
// Phase 5: the radio icon steps into the studio scene (/radio);
// the mini radio window remains available from the taskbar.
export default function Desktop() {
  const { pathname } = useLocation();

  return (
    <div className="desktop" aria-label="Mikaverse desktop">
      <div className="desktop-icons">
        <Link
          to={EXE.path}
          state={{ boot: true }}
          className="desktop-icon"
          onClick={doubleClick}
          onMouseEnter={hoverTick}
          onFocus={hoverTick}
          aria-label="Run Mikaverse.exe — enter the world"
        >
          <span className="desktop-icon-tile is-exe">
            <PixelIcon glyph={EXE.glyph} size={34} />
          </span>
          <span className="desktop-icon-label is-exe">
            {EXE.label}
            <span className="desktop-icon-sub">{EXE.sublabel}</span>
          </span>
        </Link>

        <Link to="/" className="desktop-icon" onClick={iconBlip} onMouseEnter={hoverTick} onFocus={hoverTick} aria-label="Open the Mikaverse Map">
          <span className="desktop-icon-tile is-map">
            <PixelIcon glyph={MAP.glyph} />
          </span>
          <span className="desktop-icon-label">{MAP.label}</span>
        </Link>

        {LOCATIONS.map((loc) => (
          <Link
            key={loc.path}
            to={loc.path}
            className={`desktop-icon${pathname === loc.path ? " is-open" : ""}`}
            onClick={iconBlip}
            onMouseEnter={hoverTick}
            onFocus={hoverTick}
            aria-current={pathname === loc.path ? "page" : undefined}
          >
            <span className="desktop-icon-tile">
              <PixelIcon glyph={loc.glyph} />
            </span>
            <span className="desktop-icon-label">{loc.shortLabel || loc.label}</span>
          </Link>
        ))}

        <Link to={RADIO.path} className="desktop-icon" onClick={iconBlip} onMouseEnter={hoverTick} onFocus={hoverTick} aria-label="Enter the Velvet Rift Radio studio">
          <span className="desktop-icon-tile is-radio">
            <PixelIcon glyph={RADIO.glyph} />
          </span>
          <span className="desktop-icon-label">
            {RADIO.label}
            <span className="desktop-icon-sub">{RADIO.sublabel}</span>
          </span>
        </Link>

        <Link
          to={BOOK_VIBE.path}
          className={`desktop-icon${pathname === BOOK_VIBE.path ? " is-open" : ""}`}
          onClick={iconBlip}
          onMouseEnter={hoverTick}
          onFocus={hoverTick}
          aria-label="Open Book Vibe Check — LIT VIBES"
          aria-current={pathname === BOOK_VIBE.path ? "page" : undefined}
        >
          <span className="desktop-icon-tile">
            <PixelIcon glyph={BOOK_VIBE.glyph} />
          </span>
          <span className="desktop-icon-label">
            {BOOK_VIBE.label}
            <span className="desktop-icon-sub">{BOOK_VIBE.sublabel}</span>
          </span>
        </Link>

        <Link
          to={GLITCH_SERPENT.path}
          className={`desktop-icon${pathname === GLITCH_SERPENT.path ? " is-open" : ""}`}
          onClick={iconBlip}
          onMouseEnter={hoverTick}
          onFocus={hoverTick}
          aria-label="Play Glitch Serpent — Cosmic Serpent Snack Run"
          aria-current={pathname === GLITCH_SERPENT.path ? "page" : undefined}
        >
          <span className="desktop-icon-tile">
            <PixelIcon glyph={GLITCH_SERPENT.glyph} />
          </span>
          <span className="desktop-icon-label">
            {GLITCH_SERPENT.label}
            <span className="desktop-icon-sub">{GLITCH_SERPENT.sublabel}</span>
          </span>
        </Link>
      </div>

      <p className="desktop-hint">
        welcome to the Mikaverse — a safe place. run Mikaverse.exe to enter
        the world, or pick a location, Glitch.
      </p>
    </div>
  );
}
