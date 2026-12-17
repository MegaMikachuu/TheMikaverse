import { Link } from "react-router-dom";
import { hoverTick, iconBlip } from "../audio/sound.js";
import { LOCATIONS, RADIO } from "../data/locations.js";
import PixelIcon from "./PixelIcon.jsx";

// The Mikaverse map — the centerpiece. Click a marker to open that
// location; whatever you do there becomes part of your story.
// Placeholder terrain for now: when Mikachu's real map art lands,
// swap the .map-terrain background and the x/y coords in
// src/data/locations.js. Markers are real links/buttons.
export default function MikaverseMap({ onOpenRadio }) {
  return (
    <div className="map" role="group" aria-label="Map of the Mikaverse">
      {/* Stylized placeholder terrain: starfield, the Rift river, paths */}
      <svg
        className="map-terrain"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="mapSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2a0a4a" />
            <stop offset="55%" stopColor="#160833" />
            <stop offset="100%" stopColor="#07222e" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#mapSky)" />
        {/* pixel terrain blocks */}
        <g fill="#3b1470" opacity="0.55">
          <rect x="4" y="8" width="14" height="8" />
          <rect x="40" y="4" width="10" height="6" />
          <rect x="82" y="24" width="12" height="9" />
          <rect x="8" y="52" width="10" height="7" />
          <rect x="58" y="70" width="14" height="8" />
          <rect x="24" y="90" width="12" height="6" />
        </g>
        <g fill="#0e5c46" opacity="0.5">
          <rect x="66" y="52" width="9" height="6" />
          <rect x="14" y="34" width="8" height="5" />
          <rect x="44" y="38" width="7" height="5" />
        </g>
        {/* the Velvet Rift river */}
        <path
          d="M70 0 C 64 18, 76 30, 68 46 C 61 60, 72 74, 66 100"
          fill="none"
          stroke="#2ee6a8"
          strokeWidth="1.6"
          opacity="0.75"
        />
        <path
          d="M70 0 C 64 18, 76 30, 68 46 C 61 60, 72 74, 66 100"
          fill="none"
          stroke="#ff4fd8"
          strokeWidth="0.5"
          opacity="0.6"
        />
        {/* dashed story paths */}
        <g stroke="#ffd94d" strokeWidth="0.45" strokeDasharray="1.6 1.4" opacity="0.65" fill="none">
          <path d="M50 62 L33 47 L20 26" />
          <path d="M33 47 L40 30 L55 20" />
          <path d="M50 62 L55 20 L70 14" />
          <path d="M50 62 L79 40" />
          <path d="M50 62 L16 68 L30 84" />
          <path d="M50 62 L62 82 L88 86" />
          <path d="M79 40 L84 68" />
        </g>
        {/* stars */}
        <g fill="#ffe9a8">
          <circle cx="10" cy="14" r="0.7" />
          <circle cx="28" cy="8" r="0.5" />
          <circle cx="48" cy="30" r="0.6" />
          <circle cx="90" cy="10" r="0.7" />
          <circle cx="6" cy="44" r="0.5" />
          <circle cx="94" cy="52" r="0.6" />
          <circle cx="40" cy="58" r="0.5" />
          <circle cx="74" cy="90" r="0.6" />
          <circle cx="18" cy="94" r="0.5" />
        </g>
      </svg>

      {LOCATIONS.map((loc) => (
        <Link
          key={loc.path}
          to={loc.path}
          className="map-marker"
          onClick={iconBlip}
          onMouseEnter={hoverTick}
          onFocus={hoverTick}
          style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
          aria-label={`Open ${loc.label}`}
        >
          <span className="map-marker-pin">
            <PixelIcon glyph={loc.glyph} size={20} />
          </span>
          <span className="map-marker-label">{loc.shortLabel || loc.label}</span>
        </Link>
      ))}

      <button
        type="button"
        className="map-marker is-radio"
        style={{ left: `${RADIO.x}%`, top: `${RADIO.y}%` }}
        onClick={() => { iconBlip(); onOpenRadio(); }}
        onMouseEnter={hoverTick}
        onFocus={hoverTick}
        aria-label={`Open ${RADIO.label} ${RADIO.sublabel}`}
      >
        <span className="map-marker-pin">
          <PixelIcon glyph={RADIO.glyph} size={20} />
        </span>
        <span className="map-marker-label">
          {RADIO.label} {RADIO.sublabel}
        </span>
      </button>

      <p className="map-caption">
        click a location to open it — whatever you do there becomes part of
        your story.
      </p>
    </div>
  );
}
