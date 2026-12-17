import { Link, useLocation } from "react-router-dom";
import { LOCATIONS, RADIO } from "./locations.js";
import PixelIcon from "./PixelIcon.jsx";

// The desktop itself: a grid of location icons over the starfield.
// Single click opens the location window (double-click energy, single-click reality).
export default function Desktop({ onOpenRadio }) {
  const { pathname } = useLocation();

  return (
    <div className="desktop" aria-label="Mikaverse desktop">
      <div className="desktop-icons">
        {LOCATIONS.map((loc) => (
          <Link
            key={loc.path}
            to={loc.path}
            className={`desktop-icon${pathname === loc.path ? " is-open" : ""}`}
            aria-current={pathname === loc.path ? "page" : undefined}
          >
            <span className="desktop-icon-tile">
              <PixelIcon glyph={loc.glyph} />
            </span>
            <span className="desktop-icon-label">{loc.label}</span>
          </Link>
        ))}

        <button type="button" className="desktop-icon" onClick={onOpenRadio}>
          <span className="desktop-icon-tile is-radio">
            <PixelIcon glyph={RADIO.glyph} />
          </span>
          <span className="desktop-icon-label">
            {RADIO.label}
            <span className="desktop-icon-sub">{RADIO.sublabel}</span>
          </span>
        </button>
      </div>

      <p className="desktop-hint">
        welcome to the Mikaverse — a safe place. pick a location, glitch.
      </p>
    </div>
  );
}
