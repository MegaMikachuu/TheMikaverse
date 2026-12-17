// ============================================================
// SceneArt — hand-authored SVG backdrops for the visual
// locations (Phase 5). Palette: deep purple, black, antique
// gold, emerald, candlelight, neon magical signage, pixel
// accents. No external images; when Mikachu's real art is
// uploaded it can swap in per-scene.
//
// Every backdrop uses viewBox 0 0 800 550 and the stage keeps
// a 16/11 aspect, so hotspot percentages in data/scenes.js
// land on the art they describe.
// ============================================================

const VB = "0 0 800 550";

function Stars({ seed = 0 }) {
  const pts = [
    [60, 50], [150, 90], [240, 40], [330, 80], [430, 45], [520, 95],
    [610, 55], [700, 85], [760, 40], [110, 150], [390, 140], [660, 150],
    [200, 120], [560, 130], [730, 130],
  ];
  return (
    <g fill="#ffe9a8">
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x + (seed % 3) * 7}
          cy={y}
          r={i % 3 === 0 ? 3 : 2}
          opacity={i % 2 === 0 ? 0.9 : 0.55}
        />
      ))}
    </g>
  );
}

function MoonCrescent({ x = 690, y = 70, r = 26 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 14} fill="#ffd94d" opacity="0.14" />
      <path
        d={`M${x + r * 0.55} ${y - r} a${r} ${r} 0 11-${r * 0.55} ${r * 1.55} a${r * 1.18} ${r * 1.18} 0 00${r * 0.55} -${r * 1.55}z`}
        fill="#ffd94d"
      />
    </g>
  );
}

function Cobblestones({ y = 430 }) {
  const rows = [0, 1, 2, 3];
  return (
    <g>
      <rect x="0" y={y} width="800" height={550 - y} fill="#241047" />
      {rows.map((r) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
          <ellipse
            key={`${r}-${c}`}
            cx={c * 104 + (r % 2 ? 60 : 12)}
            cy={y + 22 + r * 30}
            rx="46"
            ry="13"
            fill={r % 2 ? "#31205e" : "#3b2a6b"}
            opacity="0.85"
          />
        ))
      )}
      <g fill="#ff4fd8" opacity="0.35">
        <circle cx="180" cy={y + 40} r="4" />
        <circle cx="470" cy={y + 70} r="4" />
        <circle cx="660" cy={y + 36} r="4" />
      </g>
    </g>
  );
}

function Lamp({ x, y = 300, h = 130 }) {
  return (
    <g>
      <rect x={x - 3} y={y} width="6" height={h} fill="#12081f" />
      <circle cx={x} cy={y - 8} r="16" fill="#ffd94d" opacity="0.22" />
      <rect x={x - 8} y={y - 20} width="16" height="20" fill="#ffe9a8" stroke="#8a6d00" strokeWidth="2" />
      <path d={`M${x - 11} ${y - 20} L${x} ${y - 30} L${x + 11} ${y - 20} Z`} fill="#3b1470" />
    </g>
  );
}

// ------------------------------------------------------------
// HEXCHANGE STREET — crooked storefronts, Grudge Library
// looming at the end, The Check Out's neon corner.
// ------------------------------------------------------------
export function HexchangeStreetArt() {
  const shops = [
    { x: 30, w: 150, h: 210, color: "#2a0a4a", trim: "#ff4fd8", sign: "WITCH BETTER", sign2: "HAVE MY HEX", roof: "#7b2ff7" },
    { x: 200, w: 130, h: 250, color: "#1b0640", trim: "#ffd94d", sign: "VELVET", sign2: "HEXCHANGE", roof: "#3b1470" },
    { x: 350, w: 140, h: 200, color: "#123a2e", trim: "#2ee6a8", sign: "RIFT", sign2: "CAFÉ", roof: "#0e5c46" },
    { x: 510, w: 125, h: 240, color: "#2a0a4a", trim: "#ffd94d", sign: "HEX &", sign2: "DAGGER", roof: "#7b2ff7" },
    { x: 655, w: 130, h: 205, color: "#1b0640", trim: "#ff4fd8", sign: "CURIO", sign2: "CRADLE", roof: "#3b1470" },
  ];
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="hexSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b0640" />
          <stop offset="60%" stopColor="#2a0a4a" />
          <stop offset="100%" stopColor="#123a4a" />
        </linearGradient>
      </defs>
      <rect width="800" height="550" fill="url(#hexSky)" />
      <Stars />
      <MoonCrescent x={96} y={62} r={24} />

      {/* Grudge Library looming at the end of the street */}
      <g opacity="0.95">
        <rect x="330" y="120" width="140" height="190" fill="#160833" stroke="#6b5b95" strokeWidth="3" />
        <rect x="306" y="86" width="44" height="224" fill="#160833" stroke="#6b5b95" strokeWidth="3" />
        <rect x="450" y="86" width="44" height="224" fill="#160833" stroke="#6b5b95" strokeWidth="3" />
        <path d="M300 86 L328 52 L356 86 Z" fill="#7b2ff7" />
        <path d="M444 86 L472 52 L500 86 Z" fill="#7b2ff7" />
        <path d="M330 120 L400 82 L470 120 Z" fill="#7b2ff7" />
        <g fill="#ffd94d">
          <rect x="320" y="120" width="14" height="20" />
          <rect x="466" y="120" width="14" height="20" />
          <rect x="356" y="150" width="16" height="22" />
          <rect x="428" y="150" width="16" height="22" />
        </g>
        <rect x="392" y="132" width="16" height="22" fill="#ff4fd8" />
        <path d="M382 310 V262 a18 18 0 0 1 36 0 V310 Z" fill="#2ee6a8" opacity="0.8" className="art-glow-pulse" />
        <path d="M390 310 V268 a10 10 0 0 1 20 0 V310 Z" fill="#b98cff" opacity="0.9" />
      </g>

      {/* crooked storefronts */}
      {shops.map((s, i) => {
        const top = 430 - s.h;
        const lean = i % 2 === 0 ? -3 : 3;
        return (
          <g key={s.sign} transform={`rotate(${lean} ${s.x + s.w / 2} 430)`}>
            <rect x={s.x} y={top} width={s.w} height={s.h} fill={s.color} stroke="#cdbcf0" strokeWidth="2.5" />
            <path d={`M${s.x - 8} ${top} L${s.x + s.w / 2} ${top - 34} L${s.x + s.w + 8} ${top} Z`} fill={s.roof} />
            {/* neon sign */}
            <rect x={s.x + 10} y={top + 14} width={s.w - 20} height="44" fill="#12081f" stroke={s.trim} strokeWidth="2" className={i === 0 ? "art-flicker" : undefined} />
            <text x={s.x + s.w / 2} y={top + 34} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill={s.trim}>
              {s.sign}
            </text>
            <text x={s.x + s.w / 2} y={top + 52} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill={s.trim}>
              {s.sign2}
            </text>
            {/* window + door */}
            <rect x={s.x + 14} y={top + 78} width={s.w * 0.42} height={s.h - 120} fill="#ffe9a8" opacity="0.82" />
            <rect x={s.x + s.w * 0.62} y={top + 92} width={s.w * 0.26} height={s.h - 92} fill="#12081f" stroke={s.trim} strokeWidth="2" />
            <circle cx={s.x + s.w * 0.62 + 8} cy={top + 92 + (s.h - 92) / 2} r="3" fill={s.trim} />
            <rect x={s.x + 14} y={top + 78} width={s.w * 0.42} height="10" fill={s.trim} opacity="0.7" />
          </g>
        );
      })}

      {/* The Check Out neon corner, far right */}
      <g>
        <rect x="742" y="250" width="58" height="180" fill="#1b2b2b" stroke="#9ff5dd" strokeWidth="2" />
        <rect x="736" y="224" width="70" height="26" fill="#12081f" stroke="#2ee6a8" strokeWidth="2" className="art-flicker" />
        <text x="771" y="243" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#2ee6a8">
          CHECK OUT
        </text>
        <rect x="752" y="280" width="38" height="46" fill="#9ff5dd" opacity="0.65" />
        <rect x="756" y="370" width="30" height="60" fill="#ffd94d" opacity="0.9" />
      </g>

      {/* mirror with a Threadlight shimmer, far left */}
      <g className="art-glow-pulse">
        <rect x="8" y="150" width="34" height="64" fill="#b98cff" opacity="0.35" stroke="#ffd94d" strokeWidth="2" />
        <path d="M14 200 C 20 180, 30 175, 36 160" stroke="#ffd94d" strokeWidth="2" fill="none" opacity="0.8" />
      </g>

      <Lamp x={190} y={300} />
      <Lamp x={500} y={310} />
      <Lamp x={700} y={300} />
      <Cobblestones y={430} />
    </svg>
  );
}

// ------------------------------------------------------------
// Character sprites (styled SVG shapes, no emoji).
// ------------------------------------------------------------
export function PettyLaBelleArt({ x = 400, y = 180 }) {
  return (
    <g transform={`translate(${x} ${y})`} className="art-float">
      <ellipse cx="0" cy="52" rx="30" ry="7" fill="#000" opacity="0.35" />
      {/* skull */}
      <path d="M-26 -6 a26 24 0 1 1 52 0 l-4 18 h-12 l-3 -8 h-14 l-3 8 h-12 Z" fill="#f3e9dc" stroke="#8a6d00" strokeWidth="2.5" />
      <circle cx="-10" cy="-4" r="6.5" fill="#12081f" />
      <circle cx="10" cy="-4" r="6.5" fill="#12081f" />
      <circle cx="-10" cy="-4" r="2.4" fill="#ff4fd8" className="art-glow-pulse" />
      <circle cx="10" cy="-4" r="2.4" fill="#ff4fd8" className="art-glow-pulse" />
      <path d="M-3 6 h6 l-3 6 Z" fill="#12081f" />
      <path d="M-14 22 h28" stroke="#8a6d00" strokeWidth="2" />
      {/* dramatic bow + lashes */}
      <path d="M14 -26 l16 -10 -2 16 Z M14 -26 l-2 -16 14 8 Z" fill="#ff4fd8" />
      <path d="M-18 -12 l-6 -4 M18 -12 l6 -4" stroke="#12081f" strokeWidth="2.4" />
      {/* sparkle trail */}
      <path d="M-34 26 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffd94d" />
      <path d="M30 32 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" fill="#2ee6a8" />
    </g>
  );
}

export function HexaArt({ x = 190, y = 320 }) {
  return (
    <g transform={`translate(${x} ${y})`} className="art-bob">
      <ellipse cx="0" cy="96" rx="30" ry="7" fill="#000" opacity="0.35" />
      {/* robe */}
      <path d="M-20 92 L-12 18 h24 L20 92 Z" fill="#3b1470" stroke="#cdbcf0" strokeWidth="2.5" />
      <path d="M-20 92 h40 l-3 -12 h-34 Z" fill="#7b2ff7" />
      {/* face */}
      <circle cx="0" cy="2" r="15" fill="#c98d64" stroke="#2a0a4a" strokeWidth="2" />
      <circle cx="-5" cy="0" r="2" fill="#12081f" />
      <circle cx="5" cy="0" r="2" fill="#12081f" />
      <path d="M-4 7 q4 3 8 0" stroke="#12081f" strokeWidth="2" fill="none" />
      <circle cx="-9" cy="5" r="2.6" fill="#ff4fd8" opacity="0.7" />
      <circle cx="9" cy="5" r="2.6" fill="#ff4fd8" opacity="0.7" />
      {/* crooked hat + intern badge */}
      <path d="M-22 -8 L6 -44 L16 -10 Z" fill="#12081f" stroke="#ffd94d" strokeWidth="2" />
      <rect x="-24" y="-12" width="48" height="7" fill="#12081f" stroke="#ffd94d" strokeWidth="2" />
      <rect x="6" y="34" width="18" height="12" fill="#ffd94d" stroke="#8a6d00" strokeWidth="1.6" />
      <text x="15" y="44" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="11" fill="#12081f">#17</text>
      {/* wand with incident sparkles */}
      <path d="M18 40 L40 10" stroke="#8a6d00" strokeWidth="3" />
      <path d="M44 2 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 Z" fill="#2ee6a8" className="art-glow-pulse" />
      <circle cx="34" cy="24" r="2.4" fill="#ff4fd8" />
      <circle cx="50" cy="26" r="2" fill="#ffd94d" />
    </g>
  );
}

export function SnappyArt({ x = 610, y = 330 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="82" rx="44" ry="8" fill="#000" opacity="0.35" />
      {/* register body */}
      <rect x="-38" y="6" width="76" height="62" fill="#3b1470" stroke="#ffd94d" strokeWidth="2.5" />
      <rect x="-44" y="62" width="88" height="16" fill="#2a0a4a" stroke="#ffd94d" strokeWidth="2" />
      {/* display with a face */}
      <rect x="-28" y="-26" width="56" height="32" fill="#12081f" stroke="#2ee6a8" strokeWidth="2.5" />
      <circle cx="-10" cy="-12" r="3" fill="#2ee6a8" />
      <circle cx="10" cy="-12" r="3" fill="#2ee6a8" />
      <path d="M-10 -2 q10 6 20 0" stroke="#2ee6a8" strokeWidth="2.4" fill="none" />
      <text x="0" y="-30" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill="#2ee6a8">SNAPPY</text>
      {/* keys + receipt */}
      <g fill="#cdbcf0">
        <rect x="-28" y="20" width="12" height="9" />
        <rect x="-12" y="20" width="12" height="9" />
        <rect x="4" y="20" width="12" height="9" />
        <rect x="-28" y="34" width="12" height="9" />
        <rect x="-12" y="34" width="12" height="9" />
        <rect x="4" y="34" width="12" height="9" fill="#ffd94d" />
      </g>
      <path d="M22 8 q8 -16 2 -26 l14 4 q4 12 -2 24 Z" fill="#efe7ff" stroke="#8a6d00" strokeWidth="1.6" />
      <path d="M26 -6 h10 M27 0 h8" stroke="#6b5b95" strokeWidth="1.6" />
      <text x="0" y="74" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill="#ffd94d">$4.44</text>
    </g>
  );
}

export function KatArt({ x = 400, y = 230 }) {
  return (
    <g transform={`translate(${x} ${y})`} className="art-bob">
      <ellipse cx="0" cy="118" rx="36" ry="8" fill="#000" opacity="0.35" />
      {/* gown */}
      <path d="M-26 114 L-14 22 h28 L26 114 Z" fill="#0e5c46" stroke="#ffd94d" strokeWidth="2.5" />
      <path d="M-26 114 h52 l-4 -16 h-44 Z" fill="#ffd94d" opacity="0.85" />
      {/* face + hair */}
      <circle cx="0" cy="4" r="17" fill="#8a5a3b" stroke="#2a0a4a" strokeWidth="2" />
      <path d="M-18 2 a18 16 0 0 1 36 0 l4 26 h-8 l-2 -18 h-24 l-2 18 h-8 Z" fill="#12081f" />
      <circle cx="-6" cy="2" r="2.2" fill="#12081f" />
      <circle cx="6" cy="2" r="2.2" fill="#12081f" />
      <path d="M-4 10 q4 3 8 0" stroke="#ff4fd8" strokeWidth="2.2" fill="none" />
      {/* money-witch hat + coin */}
      <path d="M-20 -10 L0 -48 L20 -10 Z" fill="#12081f" stroke="#ffd94d" strokeWidth="2" />
      <rect x="-24" y="-14" width="48" height="8" fill="#12081f" stroke="#ffd94d" strokeWidth="2" />
      <circle cx="30" cy="34" r="11" fill="#ffd94d" stroke="#8a6d00" strokeWidth="2" className="art-glow-pulse" />
      <text x="30" y="40" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#8a6d00">$</text>
      {/* scissors, do not touch */}
      <path d="M-30 40 l-12 16 M-30 40 l-16 6" stroke="#cdbcf0" strokeWidth="2.6" />
      <circle cx="-44" cy="60" r="4" fill="none" stroke="#cdbcf0" strokeWidth="2.2" />
      <circle cx="-48" cy="48" r="4" fill="none" stroke="#cdbcf0" strokeWidth="2.2" />
    </g>
  );
}

export function ZionArt({ x = 240, y = 360 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="52" rx="42" ry="7" fill="#000" opacity="0.35" />
      <rect x="-36" y="6" width="66" height="26" rx="10" fill="#6b4a2f" stroke="#2a0a4a" strokeWidth="2" />
      <circle cx="-40" cy="10" r="14" fill="#6b4a2f" stroke="#2a0a4a" strokeWidth="2" />
      <path d="M-50 -2 l-4 -16 12 6 Z M-34 -4 l2 -16 8 10 Z" fill="#4a3220" />
      <ellipse cx="-52" cy="16" rx="8" ry="5" fill="#4a3220" />
      <circle cx="-42" cy="8" r="2.4" fill="#12081f" />
      <path d="M28 10 q16 -8 20 4" stroke="#6b4a2f" strokeWidth="6" fill="none" />
      <rect x="-26" y="30" width="8" height="20" fill="#4a3220" />
      <rect x="16" y="30" width="8" height="20" fill="#4a3220" />
      <path d="M-38 22 h22" stroke="#ff4fd8" strokeWidth="4" />
      <circle cx="-28" cy="27" r="3.4" fill="#ffd94d" />
    </g>
  );
}

export function RomeoArt({ x = 560, y = 380 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="34" rx="34" ry="6" fill="#000" opacity="0.35" />
      <path d="M-26 22 q-16 4 -22 12 q14 2 24 -4 Z" fill="#b5763a" />
      <ellipse cx="0" cy="16" rx="28" ry="13" fill="#c98d4b" stroke="#2a0a4a" strokeWidth="2" />
      <path d="M22 10 q14 -4 18 4 q-6 8 -18 6 Z" fill="#c98d4b" stroke="#2a0a4a" strokeWidth="2" />
      <circle cx="30" cy="12" r="2.6" fill="#12081f" />
      <g fill="#8a5a2b">
        <path d="M-16 4 l4 -8 4 8 Z" />
        <path d="M-4 2 l4 -8 4 8 Z" />
        <path d="M8 3 l4 -8 4 8 Z" />
      </g>
      <rect x="-16" y="26" width="7" height="8" fill="#8a5a2b" />
      <rect x="10" y="26" width="7" height="8" fill="#8a5a2b" />
      <path d="M-8 14 h16" stroke="#ffd94d" strokeWidth="2.4" />
    </g>
  );
}

export function ChicaArt({ x = 610, y = 330 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.5)`} className="art-drift">
      <path
        d="M14 30c-3-1-5-4-4-7 2 1 4 1 5 0-1-4 1-7 4-8l-1-5 4 3c3-2 8-2 11 1l10-6-2 8c4 1 7 4 8 8l6 2-5 4c1 4-1 8-4 9l1 7h-5l-2-6H24l-2 6h-5l1-7c-3-1-4-3-4-6z"
        fill="#fff3f9"
        stroke="#ff4fd8"
        strokeWidth="2"
      />
      <path d="M30 14l-8-9 3 11zM38 13l10-8-4 11z" fill="#ffd94d" opacity="0.9" />
      <path d="M20 9l-2-6 5 3z" fill="#2ee6a8" />
      <circle cx="24" cy="16" r="1.8" fill="#2a0a4a" />
    </g>
  );
}

// Interior backdrops (Phase 5), appended to SceneArt.jsx exports.
// viewBox 0 0 800 550 — hotspot percentages live in data/scenes.js.

// ------------------------------------------------------------
// WITCH BETTER HAVE MY HEX — interior: shelves, counter, staff.
// ------------------------------------------------------------
export function WitchHexArt() {
  const shelf = (x, y, items) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y + 44} width="170" height="8" fill="#3b1470" stroke="#ffd94d" strokeWidth="1.6" />
      {items.map((c, i) => (
        <g key={i}>
          <rect x={x + 12 + i * 40} y={y + 14} width="22" height="30" fill={c} stroke="#12081f" strokeWidth="1.6" />
          <rect x={x + 18 + i * 40} y={y + 4} width="10" height="12" fill="#ffd94d" />
        </g>
      ))}
    </g>
  );
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="witchWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a0a4a" />
          <stop offset="100%" stopColor="#160833" />
        </linearGradient>
      </defs>
      <rect width="800" height="550" fill="url(#witchWall)" />
      <Stars seed={1} />
      {/* hanging sign */}
      <g className="art-flicker">
        <rect x="240" y="26" width="320" height="52" fill="#12081f" stroke="#ff4fd8" strokeWidth="2.5" />
        <text x="400" y="60" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="30" fill="#ff4fd8">
          WITCH BETTER HAVE MY HEX
        </text>
      </g>
      <path d="M280 26 L260 0 M520 26 L540 0" stroke="#ffd94d" strokeWidth="2" />
      {/* shelves of petty enchantments */}
      {shelf(40, 150, ["#ff4fd8", "#7b2ff7", "#2ee6a8", "#ffd94d"])}
      {shelf(590, 150, ["#ffd94d", "#ff4fd8", "#7b2ff7", "#2ee6a8"])}
      {shelf(40, 250, ["#7b2ff7", "#ffd94d", "#ff4fd8", "#2ee6a8"])}
      {shelf(590, 250, ["#2ee6a8", "#7b2ff7", "#ffd94d", "#ff4fd8"])}
      {/* hoodie + choker display, center back */}
      <g>
        <path d="M330 150 q20 -18 40 0 l14 34 -16 6 v44 h-36 v-44 l-16 -6 Z" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <text x="350" y="196" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill="#ffd94d">RTS</text>
        <path d="M430 160 q22 18 44 0" stroke="#12081f" strokeWidth="7" fill="none" />
        <path d="M452 176 l7 10 -7 12 -7 -12 Z" fill="#ff4fd8" className="art-glow-pulse" />
      </g>
      {/* counter */}
      <rect x="180" y="400" width="440" height="90" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
      <rect x="170" y="388" width="460" height="16" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
      <g fill="#ff4fd8" opacity="0.8">
        <circle cx="240" cy="440" r="5" />
        <circle cx="400" cy="452" r="5" />
        <circle cx="560" cy="440" r="5" />
      </g>
      <text x="400" y="470" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="20" fill="#ffd94d">
        petty enchantments · emotional recovery · supernatural beauty
      </text>
      {/* floor */}
      <rect y="490" width="800" height="60" fill="#12081f" />
      <g fill="#3b1470" opacity="0.7">
        <rect x="60" y="504" width="90" height="10" />
        <rect x="300" y="516" width="110" height="10" />
        <rect x="580" y="504" width="90" height="10" />
      </g>
      <PettyLaBelleArt x={400} y={180} />
      <HexaArt x={190} y={300} />
      <SnappyArt x={610} y={320} />
    </svg>
  );
}

// ------------------------------------------------------------
// RIFT CAFÉ — interior: candlelit tables, menu board, Rift glow.
// ------------------------------------------------------------
export function RiftCafeArt() {
  const table = (x, y, s = 1) => (
    <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="58" rx="52" ry="8" fill="#000" opacity="0.35" />
      <rect x="-46" y="18" width="92" height="10" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
      <rect x="-5" y="28" width="10" height="26" fill="#241047" />
      {/* candle + cup */}
      <rect x="-20" y="2" width="8" height="16" fill="#efe7ff" />
      <circle cx="-16" cy="-4" r="7" fill="#ffd94d" opacity="0.35" className="art-glow-pulse" />
      <path d="M-16 -10 q3 5 0 9 q-3 -4 0 -9" fill="#ffb84d" />
      <path d="M8 8 h22 v10 h-22 Z" fill="#2ee6a8" stroke="#12081f" strokeWidth="1.6" />
      <path d="M30 10 q8 2 0 7" stroke="#2ee6a8" strokeWidth="2.4" fill="none" />
      <path d="M14 -2 q2 -6 0 -10 M22 -2 q2 -6 0 -10" stroke="#cdbcf0" strokeWidth="1.8" fill="none" opacity="0.8" />
      {/* chairs */}
      <rect x="-64" y="24" width="12" height="30" fill="#241047" stroke="#6b5b95" strokeWidth="1.6" />
      <rect x="52" y="24" width="12" height="30" fill="#241047" stroke="#6b5b95" strokeWidth="1.6" />
    </g>
  );
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="cafeWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123a2e" />
          <stop offset="100%" stopColor="#0b241c" />
        </linearGradient>
      </defs>
      <rect width="800" height="550" fill="url(#cafeWall)" />
      {/* window with Hexchange outside */}
      <g>
        <rect x="40" y="70" width="190" height="220" fill="#1b0640" stroke="#ffd94d" strokeWidth="3" />
        <Stars seed={2} />
        <path d="M60 290 v-70 a20 16 0 0 1 40 0 v70 Z M140 290 v-56 a16 13 0 0 1 32 0 v56 Z" fill="#2a0a4a" />
        <g fill="#ffd94d"><rect x="76" y="238" width="8" height="10" /><rect x="152" y="250" width="8" height="10" /></g>
        <MoonCrescent x={196} y={104} r={16} />
        <rect x="128" y="70" width="6" height="220" fill="#ffd94d" />
        <rect x="40" y="176" width="190" height="6" fill="#ffd94d" />
      </g>
      {/* menu board */}
      <g>
        <rect x="300" y="56" width="220" height="120" fill="#12081f" stroke="#2ee6a8" strokeWidth="2.5" />
        <text x="410" y="88" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="24" fill="#2ee6a8">RIFT CAFÉ</text>
        <g stroke="#cdbcf0" strokeWidth="2" opacity="0.8">
          <path d="M322 106 h120 M322 124 h96 M322 142 h132" />
        </g>
        <text x="474" y="110" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">✦?</text>
        <text x="458" y="128" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">✦✦</text>
        <text x="478" y="146" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">112.9</text>
        <text x="410" y="166" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="14" fill="#ff4fd8">prices vary with the Rift's mood</text>
      </g>
      {/* counter */}
      <g>
        <rect x="580" y="300" width="190" height="120" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="570" y="288" width="210" height="14" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <g>
          <path d="M610 288 v-26 h26 v26 Z" fill="#2ee6a8" stroke="#12081f" strokeWidth="1.6" />
          <path d="M616 262 q3 -8 0 -14 M628 262 q3 -8 0 -14" stroke="#cdbcf0" strokeWidth="1.8" fill="none" />
          <rect x="660" y="258" width="34" height="30" fill="#12081f" stroke="#ff4fd8" strokeWidth="2" />
          <circle cx="677" cy="270" r="5" fill="#ff4fd8" className="art-glow-pulse" />
          <rect x="712" y="266" width="10" height="22" fill="#efe7ff" />
          <path d="M717 254 q3 6 0 10 q-3 -4 0 -10" fill="#ffb84d" />
        </g>
        <text x="675" y="356" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#ffd94d">the counter</text>
      </g>
      {/* string lights */}
      <path d="M0 40 Q 200 90 400 46 T 800 40" stroke="#ffd94d" strokeWidth="2" fill="none" opacity="0.7" />
      <g fill="#ffe9a8">
        {[70, 170, 280, 400, 520, 640, 740].map((x, i) => (
          <circle key={x} cx={x} cy={i % 2 ? 62 : 52} r="5" className="art-glow-pulse" />
        ))}
      </g>
      {/* floor with Rift glow at the seams */}
      <rect y="440" width="800" height="110" fill="#0a1f18" />
      <g stroke="#2ee6a8" strokeWidth="2" opacity="0.55" className="art-glow-pulse">
        <path d="M0 470 h800 M0 510 h800" />
        <path d="M160 440 v110 M400 440 v110 M640 440 v110" />
      </g>
      {table(140, 330, 1.05)}
      {table(300, 400, 1.15)}
      {table(480, 340, 0.95)}
    </svg>
  );
}

// ------------------------------------------------------------
// GRUDGE LIBRARY — interior: towering shelves, portal, window.
// ------------------------------------------------------------
export function GrudgeLibraryArt() {
  const shelfWall = (x, w) => (
    <g key={x}>
      <rect x={x} y="60" width={w} height="380" fill="#1b0640" stroke="#6b5b95" strokeWidth="2.5" />
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <g key={r}>
          <rect x={x + 6} y={112 + r * 58} width={w - 12} height="7" fill="#3b1470" />
          {[0, 1, 2, 3, 4, 5, 6].map((c) => (
            <rect
              key={c}
              x={x + 12 + c * ((w - 24) / 7)}
              y={76 + r * 58 + ((c + r) % 3) * 3}
              width="13"
              height={34 - ((c + r) % 3) * 3}
              fill={["#7b2ff7", "#0e5c46", "#8a6d00", "#5c1a4a", "#123a4a", "#3b1470", "#6b2d5b"][(c + r) % 7]}
              stroke="#12081f"
              strokeWidth="1.2"
            />
          ))}
        </g>
      ))}
    </g>
  );
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="libWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#160833" />
          <stop offset="100%" stopColor="#0a0518" />
        </linearGradient>
        <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b98cff" />
          <stop offset="55%" stopColor="#7b2ff7" />
          <stop offset="100%" stopColor="#2a0a4a" />
        </radialGradient>
      </defs>
      <rect width="800" height="550" fill="url(#libWall)" />
      <Stars seed={3} />
      {shelfWall(24, 180)}
      {shelfWall(596, 180)}
      {/* tall window, top right of center */}
      <g>
        <path d="M612 60 v110 h110 v-110 a55 40 0 0 0 -110 0 Z" fill="#1b0640" stroke="#ffd94d" strokeWidth="3" />
        <MoonCrescent x={694} y={100} r={15} />
        <g fill="#ffd94d"><circle cx="636" cy="120" r="2.4" /><circle cx="700" cy="140" r="2.4" /><circle cx="660" cy="86" r="2" /></g>
        <path d="M667 60 v110 M612 120 h110" stroke="#ffd94d" strokeWidth="2.4" />
      </g>
      {/* the purple portal door, center */}
      <g>
        <path d="M336 440 V250 a64 64 0 0 1 128 0 V440 Z" fill="url(#portalGlow)" stroke="#ffd94d" strokeWidth="3" className="art-glow-pulse" />
        <path d="M358 440 V264 a42 42 0 0 1 84 0 V440 Z" fill="#2ee6a8" opacity="0.35" />
        <g className="art-spin-slow" opacity="0.8">
          <path d="M400 250 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#fff7d6" />
        </g>
        <path d="M330 440 h140" stroke="#ffd94d" strokeWidth="4" />
        <text x="400" y="232" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="20" fill="#cdbcf0">portal doors</text>
      </g>
      {/* reading table + candle + open book */}
      <g>
        <rect x="540" y="392" width="190" height="12" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <rect x="560" y="404" width="12" height="40" fill="#241047" />
        <rect x="698" y="404" width="12" height="40" fill="#241047" />
        <path d="M596 392 c14 -7 30 -7 42 1 c12 -8 28 -8 42 -1 v12 c-14 -6 -30 -6 -42 1 c-12 -7 -28 -7 -42 -1 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
        <path d="M638 393 v12" stroke="#2a0a4a" strokeWidth="2" />
        <rect x="560" y="368" width="9" height="24" fill="#efe7ff" />
        <path d="M564 356 q4 7 0 12 q-4 -5 0 -12" fill="#ffb84d" className="art-glow-pulse" />
        <circle cx="564" cy="362" r="13" fill="#ffd94d" opacity="0.2" />
      </g>
      {/* ladder */}
      <g stroke="#8a6d00" strokeWidth="4">
        <path d="M196 440 L228 120 M224 440 L256 120" />
        <path d="M208 360 h26 M216 280 h26 M224 200 h26" />
      </g>
      {/* floor */}
      <rect y="440" width="800" height="110" fill="#0d0620" />
      <g fill="#241047" opacity="0.8">
        <rect x="80" y="470" width="130" height="10" />
        <rect x="340" y="490" width="140" height="10" />
        <rect x="600" y="470" width="120" height="10" />
      </g>
      <text x="400" y="528" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
        shhh… the shelves are listening
      </text>
    </svg>
  );
}

// ------------------------------------------------------------
// COSMIC CHAOS SHOP — interior: storm cloud, Kat, shelves.
// ------------------------------------------------------------
export function ChaosShopArt() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="shopWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b0640" />
          <stop offset="100%" stopColor="#2a0a4a" />
        </linearGradient>
      </defs>
      <rect width="800" height="550" fill="url(#shopWall)" />
      <Stars seed={4} />
      {/* storm cloud logo over the counter */}
      <g transform="translate(400 92)">
        <path d="M52 -34 a26 26 0 1 0 12 38 a30 30 0 0 0 -12 -38z" fill="#7b2ff7" />
        <path d="M60 -30 l-14 24 h10 l-8 20 22 -28 h-10 l8 -16z" fill="#ffd94d" stroke="#ff7a1a" strokeWidth="2" className="art-flicker" />
        <g fill="#ff7a1a">
          <circle cx="-44" cy="10" r="20" />
          <circle cx="-16" cy="-4" r="24" />
          <circle cx="14" cy="10" r="18" />
          <rect x="-58" y="4" width="76" height="20" rx="10" />
        </g>
        <circle cx="-28" cy="16" r="10" fill="#8a2be2" opacity="0.55" />
        <text x="0" y="58" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="24" fill="#ff7ac3">
          Mikachu's Cosmic Chaos Shop of Wonders
        </text>
      </g>
      {/* wonder shelves, left */}
      <g>
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x="30" y={200 + r * 84} width="150" height="8" fill="#3b1470" stroke="#ff7ac3" strokeWidth="1.6" />
            {[0, 1, 2].map((c) => (
              <g key={c}>
                <rect x={44 + c * 48} y={164 + r * 84} width="30" height="36" fill={["#7b2ff7", "#2ee6a8", "#ffd94d"][(c + r) % 3]} stroke="#12081f" strokeWidth="1.6" />
                <path d={`M${59 + c * 48} ${170 + r * 84} l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z`} fill="#fff7d6" />
              </g>
            ))}
          </g>
        ))}
        <text x="105" y="470" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#cdbcf0">wonders, loading in</text>
      </g>
      {/* book corner, right */}
      <g>
        <rect x="620" y="180" width="150" height="230" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="648" y="206" width="94" height="128" fill="#12081f" stroke="#cdbcf0" strokeWidth="2" />
        <path d="M712 226 a18 18 0 1 1 -10 26 a22 22 0 0 0 10 -26z" fill="#ffd94d" />
        <text x="695" y="292" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#efe7ff">silly little</text>
        <text x="695" y="312" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#efe7ff">feelings</text>
        <text x="695" y="366" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#ff7ac3">the book corner</text>
        <path d="M648 384 h94" stroke="#ffd94d" strokeWidth="3" />
      </g>
      {/* counter */}
      <rect x="250" y="420" width="300" height="66" fill="#241047" stroke="#ff7ac3" strokeWidth="2.5" />
      <rect x="242" y="408" width="316" height="14" fill="#3b1470" stroke="#ff7ac3" strokeWidth="2" />
      <text x="400" y="462" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#ffd94d">cosmic chaos · wonders included</text>
      <rect y="486" width="800" height="64" fill="#12081f" />
      <KatArt x={400} y={258} />
      <ZionArt x={240} y={368} />
      <RomeoArt x={560} y={392} />
    </svg>
  );
}

// ------------------------------------------------------------
// VELVET RIFT RADIO — the studio.
// ------------------------------------------------------------
export function RadioStudioArt({ playing = false }) {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="studioWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123a4a" />
          <stop offset="100%" stopColor="#0b2b3a" />
        </linearGradient>
      </defs>
      <rect width="800" height="550" fill="url(#studioWall)" />
      {/* studio window onto the Mikaverse */}
      <g>
        <rect x="596" y="60" width="170" height="170" fill="#1b0640" stroke="#2ee6a8" strokeWidth="3" />
        <Stars seed={5} />
        <MoonCrescent x={728} y={96} r={15} />
        <path d="M596 230 L640 180 L690 210 L730 176 L766 230 Z" fill="#2a0a4a" />
        <g fill="#ffd94d"><rect x="632" y="202" width="7" height="9" /><rect x="706" y="196" width="7" height="9" /></g>
        <rect x="676" y="60" width="5" height="170" fill="#2ee6a8" />
      </g>
      {/* tower light through a left window */}
      <g>
        <rect x="36" y="60" width="130" height="170" fill="#1b0640" stroke="#2ee6a8" strokeWidth="3" />
        <path d="M101 110 L76 230 M101 110 L126 230 M86 180 h30 M92 150 h18" stroke="#cdbcf0" strokeWidth="3" fill="none" />
        <circle cx="101" cy="102" r="7" fill="#ff4fd8" className={playing ? "art-glow-pulse" : undefined} />
        <path d="M82 84 a26 26 0 0 1 38 0 M90 94 a14 14 0 0 1 22 0" stroke="#2ee6a8" strokeWidth="2.4" fill="none" opacity={playing ? 1 : 0.4} />
      </g>
      {/* ON AIR sign */}
      <g>
        <rect x="310" y="44" width="180" height="56" fill="#12081f" stroke={playing ? "#ff4fd8" : "#6b5b95"} strokeWidth="3" />
        <text x="400" y="82" textAnchor="middle" fontFamily="'Press Start 2P', monospace" fontSize="22" fill={playing ? "#ff4fd8" : "#6b5b95"} className={playing ? "art-flicker" : undefined}>
          ON AIR
        </text>
        <text x="400" y="122" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="20" fill="#2ee6a8">
          VRFM · 112.9 FM · The Velvet Rift
        </text>
      </g>
      {/* desk */}
      <rect x="120" y="390" width="560" height="90" fill="#241047" stroke="#2ee6a8" strokeWidth="2.5" />
      <rect x="112" y="378" width="576" height="14" fill="#3b1470" stroke="#2ee6a8" strokeWidth="2" />
      {/* turntable */}
      <g>
        <rect x="150" y="330" width="150" height="48" fill="#12081f" stroke="#ffd94d" strokeWidth="2.5" />
        <g className={playing ? "art-spin-slow" : undefined}>
          <circle cx="198" cy="354" r="21" fill="#241047" stroke="#cdbcf0" strokeWidth="2" />
          <circle cx="198" cy="354" r="7" fill="#ff4fd8" />
          <circle cx="210" cy="344" r="2.4" fill="#ffd94d" />
        </g>
        <path d="M286 336 L240 356" stroke="#cdbcf0" strokeWidth="3.4" />
        <circle cx="286" cy="336" r="6" fill="#ffd94d" />
        <text x="225" y="402" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#cdbcf0">side B: truths</text>
      </g>
      {/* mic + empty DJ chair */}
      <g>
        <path d="M400 378 v-84" stroke="#cdbcf0" strokeWidth="4" />
        <rect x="388" y="252" width="24" height="44" rx="12" fill="#3b1470" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M392 264 h16 M392 274 h16 M392 284 h16" stroke="#ffd94d" strokeWidth="2" />
        <circle cx="400" cy="246" r="16" fill="#ffd94d" opacity={playing ? 0.3 : 0.12} className={playing ? "art-glow-pulse" : undefined} />
        <rect x="356" y="398" width="88" height="14" fill="#12081f" stroke="#6b5b95" strokeWidth="2" />
        <rect x="392" y="412" width="16" height="30" fill="#12081f" />
        <text x="400" y="470" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#6b5b95">the DJ chair — story loading…</text>
      </g>
      {/* mixtape desk: cassettes + sharpie */}
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${540 + i * 44} ${338 + (i % 2) * 8}) rotate(${i * 7 - 7})`}>
            <rect width="38" height="26" fill={["#ff4fd8", "#2ee6a8", "#ffd94d"][i]} stroke="#12081f" strokeWidth="1.8" />
            <circle cx="11" cy="13" r="4" fill="#12081f" />
            <circle cx="27" cy="13" r="4" fill="#12081f" />
            <rect x="7" y="4" width="24" height="5" fill="#efe7ff" />
          </g>
        ))}
        <path d="M560 384 l44 -10 4 8 -44 10 Z" fill="#12081f" stroke="#cdbcf0" strokeWidth="1.8" />
        <text x="612" y="402" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#cdbcf0">sharpie station</text>
      </g>
      {/* EQ bars on the desk */}
      <g fill="#2ee6a8">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect
            key={i}
            x={330 + i * 20}
            y={playing ? 356 - ((i * 7) % 18) : 366}
            width="12"
            height={playing ? 12 + ((i * 7) % 18) : 4}
            opacity="0.85"
          />
        ))}
      </g>
      <rect y="480" width="800" height="70" fill="#06121f" />
      <text x="400" y="524" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="20" fill="#2ee6a8">
        signal: imaginary but immaculate
      </text>
    </svg>
  );
}

// ------------------------------------------------------------
// SPAWN POINT — arrival plaza with the Portals doorway.
// ------------------------------------------------------------
export function SpawnPlazaArt() {
  return (
    <svg viewBox={VB} preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="spawnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b0640" />
          <stop offset="55%" stopColor="#2a0a4a" />
          <stop offset="100%" stopColor="#123a4a" />
        </linearGradient>
        <radialGradient id="doorGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="45%" stopColor="#b98cff" />
          <stop offset="100%" stopColor="#7b2ff7" />
        </radialGradient>
      </defs>
      <rect width="800" height="550" fill="url(#spawnSky)" />
      <Stars seed={6} />
      <MoonCrescent x={110} y={76} r={28} />
      {/* distant landmarks silhouettes */}
      <g fill="#241047" opacity="0.9">
        <path d="M40 430 v-90 l30 -30 30 30 v90 Z" />
        <path d="M660 430 v-120 l26 -22 26 22 v120 Z" />
        <rect x="716" y="330" width="44" height="100" />
        <path d="M712 330 l26 -26 26 26 Z" />
      </g>
      <g fill="#ffd94d" opacity="0.85">
        <rect x="62" y="368" width="10" height="13" />
        <rect x="678" y="356" width="10" height="13" />
        <rect x="732" y="362" width="10" height="13" />
      </g>
      {/* the Portals doorway */}
      <g>
        <circle cx="400" cy="252" r="128" fill="#ffd94d" opacity="0.12" />
        <path d="M316 440 V236 a84 84 0 0 1 168 0 V440 Z" fill="url(#doorGlow)" stroke="#ffd94d" strokeWidth="4" className="art-glow-pulse" />
        <path d="M340 440 V250 a60 60 0 0 1 120 0 V440 Z" fill="#2a0a4a" opacity="0.55" />
        <path d="M400 196 l7 17 17 7 -17 7 -7 17 -7 -17 -17 -7 17 -7 Z" fill="#fff7d6" className="art-spin-slow" />
        <path d="M352 150 a44 44 0 1 1 -18 62 a52 52 0 0 0 18 -62z" fill="#ffd94d" transform="translate(96 -44)" />
        <rect x="300" y="438" width="200" height="10" fill="#ffd94d" />
        <text x="400" y="120" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="26" fill="#ff7ac3">
          Mikaverse PORTALS
        </text>
        <text x="400" y="478" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#cdbcf0">
          every Glitch arrives through a door like this
        </text>
      </g>
      {/* transmission orb */}
      <g className="art-float">
        <circle cx="196" cy="190" r="17" fill="#2ee6a8" opacity="0.9" />
        <circle cx="196" cy="190" r="27" fill="none" stroke="#2ee6a8" strokeWidth="2" opacity="0.55" />
        <circle cx="190" cy="184" r="5" fill="#fff7d6" />
      </g>
      {/* signpost */}
      <g>
        <rect x="650" y="220" width="9" height="190" fill="#3b1470" stroke="#ffd94d" strokeWidth="1.6" />
        <g fontFamily="'VT323', monospace" fontSize="16">
          <path d="M614 232 h96 l14 11 -14 11 h-96 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2" />
          <text x="662" y="248" textAnchor="middle" fill="#ffd94d">HEXCHANGE →</text>
          <path d="M596 266 h96 l-14 11 14 11 h-96 Z" fill="#241047" stroke="#2ee6a8" strokeWidth="2" />
          <text x="646" y="282" textAnchor="middle" fill="#2ee6a8">← RADIO 112.9</text>
          <path d="M614 300 h96 l14 11 -14 11 h-96 Z" fill="#241047" stroke="#ff7ac3" strokeWidth="2" />
          <text x="662" y="316" textAnchor="middle" fill="#ff7ac3">CHAOS SHOP →</text>
        </g>
      </g>
      {/* plaza floor */}
      <rect y="448" width="800" height="102" fill="#160833" />
      <g fill="#3b1470" opacity="0.75">
        <ellipse cx="400" cy="486" rx="180" ry="20" />
        <ellipse cx="150" cy="510" rx="110" ry="14" />
        <ellipse cx="660" cy="510" rx="110" ry="14" />
      </g>
      <path d="M400 448 L400 550" stroke="#ffd94d" strokeWidth="4" strokeDasharray="14 12" opacity="0.6" />
      {/* memorial candles + badge-star for Luna & Romeo */}
      <g transform="translate(288 452)">
        <circle cx="0" cy="-34" r="20" fill="#ffd94d" opacity="0.16" />
        <path d="M0 -52 l4.4 9 9.8 1.4 -7.1 6.9 1.7 9.8 L0 -29.5 l-8.8 4.6 1.7 -9.8 -7.1 -6.9 9.8 -1.4 Z" fill="#ffd94d" stroke="#8a6d00" strokeWidth="1.6" className="art-glow-pulse" />
        <rect x="-26" y="-8" width="10" height="26" fill="#efe7ff" />
        <rect x="16" y="-8" width="10" height="26" fill="#efe7ff" />
        <path d="M-21 -20 q4 7 0 12 q-4 -5 0 -12" fill="#ffb84d" className="art-glow-pulse" />
        <path d="M21 -20 q4 7 0 12 q-4 -5 0 -12" fill="#ffb84d" className="art-glow-pulse" />
        <rect x="-34" y="18" width="68" height="7" fill="#3b1470" stroke="#ffd94d" strokeWidth="1.6" />
      </g>
      {/* notice board — mystery dogs, cases wanted */}
      <g transform="translate(512 430)">
        <rect x="-4" y="0" width="8" height="62" fill="#3b1470" />
        <rect x="-52" y="-58" width="104" height="62" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="-44" y="-50" width="40" height="30" fill="#efe7ff" transform="rotate(-4 -24 -35)" />
        <rect x="4" y="-48" width="40" height="30" fill="#ffe9a8" transform="rotate(3 24 -33)" />
        <g fill="#ff4fd8">
          <circle cx="-24" cy="-38" r="4" />
          <circle cx="-30" cy="-30" r="2.4" />
          <circle cx="-18" cy="-30" r="2.4" />
          <circle cx="24" cy="-36" r="4" />
          <circle cx="18" cy="-28" r="2.4" />
          <circle cx="30" cy="-28" r="2.4" />
        </g>
        <text x="0" y="-8" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="14" fill="#ffd94d">CASES WANTED</text>
      </g>
      <ChicaArt x={580} y={330} />
    </svg>
  );
}
