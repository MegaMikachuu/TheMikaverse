// Pixel Mika sprite — one base Glitch, recolored per variant.
// Drawn on a 24x36 grid with crisp rects (Phase 7 pixel pass
// rules). Each variant's palette + accessory comes from
// src/data/codexCitizens.js. `silhouette` renders her as a
// mystery outline for citizens whose look Mikachu hasn't
// given yet (Fifth / Eternal / Ink).
import "./MikaSprite.css";

const PANTS = "#2a2140";
const SHOE = "#171221";
const EYE = "#1a0f24";
const BLUSH = "#ff8fb3";

function Accessory({ kind, accent, hair, skin }) {
  const kinds = Array.isArray(kind) ? kind : [kind];
  return (
    <>
      {kinds.map((k) => (
        <AccessoryOne key={k} kind={k} accent={accent} hair={hair} skin={skin} />
      ))}
    </>
  );
}

function AccessoryOne({ kind, accent, hair, skin }) {
  switch (kind) {
    case "elfEars":
      return (
        <g fill={skin}>
          <rect x="1" y="7" width="2" height="2" />
          <rect x="0" y="6" width="1" height="2" />
          <rect x="21" y="7" width="2" height="2" />
          <rect x="23" y="6" width="1" height="2" />
        </g>
      );
    case "glasses":
      return (
        <g fill="none" stroke={accent} strokeWidth="0.9">
          <rect x="8" y="9" width="3.4" height="3" />
          <rect x="12.6" y="9" width="3.4" height="3" />
          <path d="M11.4 10.2h1.2" />
        </g>
      );
    case "headphones":
      return (
        <g>
          <rect x="6" y="0" width="12" height="2" fill={accent} />
          <rect x="4" y="1" width="2" height="3" fill={accent} />
          <rect x="18" y="1" width="2" height="3" fill={accent} />
          <rect x="3" y="7" width="3" height="6" fill={accent} />
          <rect x="18" y="7" width="3" height="6" fill={accent} />
          <rect x="4" y="9" width="1" height="2" fill={EYE} />
          <rect x="19" y="9" width="1" height="2" fill={EYE} />
        </g>
      );
    case "hat":
      return (
        <g>
          <rect x="10" y="-2" width="4" height="2" fill={hair} />
          <rect x="9" y="0" width="6" height="2" fill={hair} />
          <rect x="8" y="2" width="8" height="2" fill={hair} />
          <rect x="8" y="3" width="8" height="1" fill={accent} />
          <rect x="3" y="4" width="18" height="2" fill={hair} />
        </g>
      );
    case "dragonBeard":
      // Bearded-dragon spikes around the jaw (Romeo).
      return (
        <g fill={hair}>
          <path d="M36 58 l-8 4 8 3 M38 66 l-8 5 9 2 M45 72 l-5 8 9 0 M54 75 l-2 9 8 -2 M65 75 l2 9 7 -3 M74 72 l5 8 6 -4 M81 66 l8 5 3 -7 M83 58 l8 3 -3 -8" />
          <path d="M44 36 l-3 -9 8 5 M56 32 l-1 -10 7 7 M68 32 l2 -10 6 8 M78 38 l6 -7 3 9" />
        </g>
      );
    case "driverCap":
      return (
        <g>
          <path d="M35 42 a25 17 0 0 1 50 0 Z" fill="#241733" />
          <rect x="33" y="40" width="54" height="5" rx="2" fill="#241733" />
          <path d="M51 44 h18 l4 5 h-26 Z" fill="#171221" />
          <circle cx="60" cy="35" r="3.4" fill={accent} />
          <path d="M37 42 h46" stroke={accent} strokeWidth="2" />
        </g>
      );
    case "apron":
      return (
        <g>
          <rect x="8" y="17" width="8" height="8" fill={accent} />
          <rect x="10" y="21" width="4" height="2" fill={EYE} opacity="0.35" />
          <rect x="8" y="16" width="8" height="1" fill={accent} />
        </g>
      );
    case "scarf":
      return (
        <g>
          <rect x="6" y="15" width="12" height="2" fill={accent} />
          <rect x="15" y="17" width="3" height="5" fill={accent} />
          <rect x="15" y="21" width="3" height="1" fill={EYE} opacity="0.3" />
        </g>
      );
    case "clip":
      return (
        <g fill={accent}>
          <rect x="18" y="2" width="2" height="2" />
          <rect x="17" y="3" width="4" height="2" />
          <rect x="18" y="5" width="2" height="1" />
        </g>
      );
    case "map":
      return (
        <g>
          <rect x="18" y="21" width="4" height="6" fill="#f3e5cf" />
          <rect x="18" y="23" width="4" height="1" fill={accent} />
          <rect x="19" y="25" width="2" height="1" fill={accent} />
        </g>
      );
    case "cup":
      return (
        <g>
          <rect x="2" y="21" width="4" height="5" fill="#f3e5cf" />
          <rect x="2" y="23" width="4" height="1" fill={accent} />
          <rect x="3" y="20" width="2" height="1" fill="#fff" />
        </g>
      );
    default:
      return null;
  }
}

export default function MikaSprite({ look, size = 96, silhouette = false, bob = true, label }) {
  const { hair, skin, outfit, accent, accessory, sigil } = look;
  const skinShade = "#74482c";
  return (
    <svg
      className={`mika-sprite${bob ? " is-bobbing" : ""}${silhouette ? " is-silhouette" : ""}`}
      width={size}
      height={(size * 36) / 24}
      viewBox="0 0 24 36"
      shapeRendering="crispEdges"
      role="img"
      aria-label={label || "Mika variant sprite"}
    >
      {/* curly hair mass */}
      <g fill={hair}>
        <rect x="4" y="2" width="16" height="4" />
        <rect x="3" y="4" width="18" height="5" />
        <rect x="2" y="7" width="4" height="9" />
        <rect x="18" y="7" width="4" height="9" />
        <rect x="3" y="14" width="3" height="3" />
        <rect x="18" y="14" width="3" height="3" />
        <rect x="6" y="1" width="4" height="2" />
        <rect x="14" y="1" width="4" height="2" />
      </g>
      {/* face */}
      <rect x="7" y="6" width="10" height="9" fill={skin} />
      {/* fringe bumps */}
      <g fill={hair}>
        <rect x="7" y="5" width="3" height="2" />
        <rect x="11" y="5" width="2" height="1" />
        <rect x="14" y="5" width="3" height="2" />
      </g>
      {/* brows + eyes */}
      <g fill={EYE}>
        <rect x="9" y="9" width="2" height="1" />
        <rect x="13" y="9" width="2" height="1" />
        <rect x="9" y="10" width="2" height="2" />
        <rect x="13" y="10" width="2" height="2" />
      </g>
      <rect x="10" y="10" width="1" height="1" fill="#fff" />
      <rect x="14" y="10" width="1" height="1" fill="#fff" />
      {/* nose + smile + blush */}
      <rect x="12" y="12" width="1" height="1" fill={skinShade} />
      <g fill={EYE}>
        <rect x="10" y="13" width="1" height="1" />
        <rect x="11" y="14" width="2" height="1" />
        <rect x="13" y="13" width="1" height="1" />
      </g>
      <rect x="7" y="12" width="2" height="1" fill={BLUSH} opacity="0.8" />
      <rect x="15" y="12" width="2" height="1" fill={BLUSH} opacity="0.8" />
      {/* neck */}
      <rect x="11" y="15" width="2" height="2" fill={skinShade} />
      {/* arms */}
      <rect x="4" y="17" width="2" height="7" fill={outfit} />
      <rect x="18" y="17" width="2" height="7" fill={outfit} />
      <rect x="4" y="24" width="2" height="2" fill={skin} />
      <rect x="18" y="24" width="2" height="2" fill={skin} />
      {/* torso */}
      <rect x="6" y="16" width="12" height="9" fill={outfit} />
      <rect x="6" y="16" width="12" height="1" fill={accent} />
      <rect x="6" y="23" width="12" height="1" fill={accent} opacity="0.7" />
      {/* sigil badge */}
      <text
        x="12"
        y="21.5"
        textAnchor="middle"
        fontSize="5"
        fill={accent}
        fontFamily="'VT323', monospace"
      >
        {sigil}
      </text>
      {/* pants + shoes */}
      <rect x="7" y="25" width="4" height="7" fill={PANTS} />
      <rect x="13" y="25" width="4" height="7" fill={PANTS} />
      <rect x="8" y="28" width="2" height="1" fill={skin} />
      <rect x="6" y="32" width="5" height="2" fill={SHOE} />
      <rect x="13" y="32" width="5" height="2" fill={SHOE} />
      <rect x="6" y="34" width="5" height="1" fill={accent} />
      <rect x="13" y="34" width="5" height="1" fill={accent} />
      <Accessory kind={accessory} accent={accent} hair={hair} skin={skin} />
    </svg>
  );
}
