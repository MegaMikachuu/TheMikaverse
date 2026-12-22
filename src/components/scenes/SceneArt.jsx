// ============================================================
// SceneArt — hand-authored SVG backdrops for the visual
// locations (Phase 5). Palette: deep purple, black, antique
// gold, emerald, candlelight, neon magical signage, pixel
// accents. No external images; when Mikachu's real art is
// uploaded it can swap in per-scene.
//
// Phase 8 — spacious scenes: backdrops are wider than the
// stage (1040–1280 units, still 550 tall) and the stage pans
// across them. Each art keeps its original 800-wide heart,
// shifted by (width-800)/2, with new scenery in the margins.
// Hotspot percentages in data/scenes.js are authored against
// the full canvas width.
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

// Stars scattered across a wider canvas (Phase 8 margins).
function WideStars({ span = 1280, seed = 0 }) {
  const pts = [];
  for (let i = 0; i < 42; i++) {
    const x = ((i * 173 + seed * 61) % (span - 40)) + 20;
    const y = 24 + ((i * 97 + seed * 31) % 150);
    pts.push([x, y, i]);
  }
  return (
    <g fill="#ffe9a8">
      {pts.map(([x, y, i]) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 4 === 0 ? 3 : 2}
          opacity={i % 2 === 0 ? 0.9 : 0.5}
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

function Cobblestones({ y = 430, width = 800 }) {
  const rows = [0, 1, 2, 3];
  const cols = Math.ceil(width / 104) + 1;
  return (
    <g>
      <rect x="0" y={y} width={width} height={550 - y} fill="#241047" />
      {rows.map((r) =>
        Array.from({ length: cols }, (_, c) => (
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
        <circle cx={width * 0.22} cy={y + 40} r="4" />
        <circle cx={width * 0.55} cy={y + 70} r="4" />
        <circle cx={width * 0.82} cy={y + 36} r="4" />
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
    <svg viewBox="0 0 1280 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="hexSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b0640" />
          <stop offset="60%" stopColor="#2a0a4a" />
          <stop offset="100%" stopColor="#123a4a" />
        </linearGradient>
      </defs>
      <rect width="1280" height="550" fill="url(#hexSky)" />
      <WideStars span={1280} seed={1} />

      {/* left margin: Snips & Spells + a bench for watching the street */}
      <g>
        <rect x="36" y="238" width="172" height="192" fill="#241047" stroke="#cdbcf0" strokeWidth="2.5" />
        <path d="M28 238 L122 200 L216 238 Z" fill="#0e5c46" />
        <rect x="52" y="254" width="140" height="44" fill="#12081f" stroke="#2ee6a8" strokeWidth="2" />
        <text x="122" y="274" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#2ee6a8">SNIPS &amp;</text>
        <text x="122" y="292" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#2ee6a8">SPELLS</text>
        <rect x="56" y="316" width="62" height="84" fill="#ffe9a8" opacity="0.82" />
        <path d="M66 382 l14 -22 M80 360 l-14 22" stroke="#12081f" strokeWidth="3" />
        <circle cx="62" cy="386" r="5" fill="none" stroke="#12081f" strokeWidth="2.4" />
        <circle cx="84" cy="386" r="5" fill="none" stroke="#12081f" strokeWidth="2.4" />
        <rect x="136" y="330" width="44" height="100" fill="#12081f" stroke="#2ee6a8" strokeWidth="2" />
        <circle cx="146" cy="382" r="3" fill="#2ee6a8" />
        {/* bench */}
        <rect x="52" y="446" width="120" height="10" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <rect x="60" y="456" width="10" height="22" fill="#241047" />
        <rect x="154" y="456" width="10" height="22" fill="#241047" />
        <rect x="52" y="422" width="120" height="8" fill="#3b1470" stroke="#ffd94d" strokeWidth="1.6" />
      </g>
      <Lamp x={228} y={312} />

      {/* right margin: the alley past The Check Out */}
      <g>
        <path d="M1064 430 V300 l60 -40 v170 Z" fill="#160833" stroke="#6b5b95" strokeWidth="2.5" />
        <path d="M1180 430 V330 l56 -30 v130 Z" fill="#1b0640" stroke="#6b5b95" strokeWidth="2.5" />
        <g fill="#ffd94d" opacity="0.85">
          <rect x="1084" y="330" width="11" height="15" />
          <rect x="1196" y="356" width="11" height="15" />
        </g>
        <path d="M1124 430 v-54 a16 16 0 0 1 32 0 v54 Z" fill="#2ee6a8" opacity="0.3" className="art-glow-pulse" />
        <text x="1140" y="306" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#9ff5dd">the alley hums</text>
      </g>
      <Lamp x={1046} y={312} />

      <g transform="translate(240 0)">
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
      </g>
      <Cobblestones y={430} width={1280} />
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
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="witchWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a0a4a" />
          <stop offset="100%" stopColor="#160833" />
        </linearGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#witchWall)" />
      <WideStars span={1120} seed={2} />
      {/* left margin: more shelves + a hat stand */}
      {shelf(18, 150, ["#2ee6a8", "#ffd94d", "#ff4fd8"])}
      {shelf(18, 250, ["#ffd94d", "#7b2ff7", "#2ee6a8"])}
      <g>
        <rect x="76" y="330" width="8" height="150" fill="#241047" stroke="#ffd94d" strokeWidth="1.6" />
        <path d="M52 356 L84 318 L98 352 Z" fill="#12081f" stroke="#ff4fd8" strokeWidth="2" />
        <rect x="48" y="352" width="54" height="7" fill="#12081f" stroke="#ff4fd8" strokeWidth="1.6" />
        <path d="M92 392 L116 364 L124 390 Z" fill="#0e5c46" stroke="#ffd94d" strokeWidth="2" />
        <rect x="88" y="388" width="42" height="6" fill="#0e5c46" stroke="#ffd94d" strokeWidth="1.6" />
        <text x="80" y="502" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">try one on</text>
      </g>
      {/* right margin: the fitting mirror (Threadlight shimmer) */}
      <g>
        <path d="M988 470 V210 a52 52 0 0 1 104 0 V470 Z" fill="#241047" stroke="#ffd94d" strokeWidth="3" />
        <path d="M1000 458 V222 a40 40 0 0 1 80 0 V458 Z" fill="#b98cff" opacity="0.3" className="art-glow-pulse" />
        <path d="M1016 430 C 1030 360, 1052 320, 1066 262" stroke="#ffd94d" strokeWidth="2.4" fill="none" opacity="0.85" />
        <path d="M1040 240 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#fff7d6" />
        <rect x="978" y="470" width="124" height="10" fill="#3b1470" stroke="#ffd94d" strokeWidth="1.6" />
        <text x="1040" y="502" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">the fitting mirror</text>
      </g>
      <g transform="translate(160 0)">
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
      <rect x="-160" y="490" width="1120" height="60" fill="#12081f" />
      <g fill="#3b1470" opacity="0.7">
        <rect x="60" y="504" width="90" height="10" />
        <rect x="300" y="516" width="110" height="10" />
        <rect x="580" y="504" width="90" height="10" />
      </g>
      <PettyLaBelleArt x={400} y={180} />
      <HexaArt x={190} y={300} />
      <SnappyArt x={610} y={320} />
      </g>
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
    <svg viewBox="0 0 1040 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="cafeWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123a2e" />
          <stop offset="100%" stopColor="#0b241c" />
        </linearGradient>
      </defs>
      <rect width="1040" height="550" fill="url(#cafeWall)" />
      {/* left margin: the reading nook */}
      <g>
        <rect x="16" y="120" width="92" height="210" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x="22" y={158 + r * 46} width="80" height="6" fill="#3b1470" />
            {[0, 1, 2, 3].map((c) => (
              <rect key={c} x={28 + c * 19} y={128 + r * 46} width="13" height="30" fill={["#7b2ff7", "#0e5c46", "#8a6d00", "#5c1a4a"][(c + r) % 4]} stroke="#12081f" strokeWidth="1.2" />
            ))}
          </g>
        ))}
        {/* armchair + lamp */}
        <path d="M28 420 v-52 a14 14 0 0 1 28 0 v52 Z" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <rect x="20" y="402" width="52" height="26" fill="#241047" stroke="#ffd94d" strokeWidth="2" />
        <rect x="88" y="350" width="5" height="80" fill="#12081f" />
        <path d="M76 350 l14 -22 14 22 Z" fill="#ffe9a8" stroke="#8a6d00" strokeWidth="1.6" />
        <circle cx="90" cy="344" r="16" fill="#ffd94d" opacity="0.22" className="art-glow-pulse" />
        <text x="62" y="462" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">reading nook</text>
      </g>
      {/* right margin: the pastry case */}
      <g>
        <rect x="924" y="300" width="104" height="120" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="916" y="288" width="120" height="14" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <rect x="936" y="318" width="80" height="52" fill="#9ff5dd" opacity="0.3" stroke="#2ee6a8" strokeWidth="1.6" />
        <g>
          <path d="M948 356 a10 8 0 0 1 20 0 Z" fill="#ff7ac3" />
          <path d="M976 356 a10 8 0 0 1 20 0 Z" fill="#ffd94d" />
          <circle cx="958" cy="340" r="4" fill="#ff4fd8" className="art-glow-pulse" />
          <circle cx="986" cy="340" r="4" fill="#2ee6a8" className="art-glow-pulse" />
        </g>
        <text x="976" y="398" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">pastries?</text>
      </g>
      <g transform="translate(120 0)">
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
      <rect x="-120" y="440" width="1040" height="110" fill="#0a1f18" />
      <g stroke="#2ee6a8" strokeWidth="2" opacity="0.55" className="art-glow-pulse">
        <path d="M-120 470 h1040 M-120 510 h1040" />
        <path d="M160 440 v110 M400 440 v110 M640 440 v110" />
      </g>
      {table(140, 330, 1.05)}
      {table(300, 400, 1.15)}
      {table(480, 340, 0.95)}
      </g>
    </svg>
  );
}

// ------------------------------------------------------------
// GRUDGE LIBRARY — EXTERIOR (Dec 17, 2026 expansion).
// Mikachu is re-choosing between two finalist looks from her
// art: "cliff" (grudge222 — cliff city, waterfalls, blue
// portal) and "plaza" (grudge1 — cobblestone plaza, market
// stalls, purple portal). Both are built; the single config
// spot is GRUDGE_EXTERIOR in data/scenes.js. SVG stand-ins
// until her real PNG is uploaded to /art/grudge-library.png.
// ------------------------------------------------------------
const PORTAL_COLORS = {
  blue: { core: "#eaf7ff", mid: "#7fd4ff", deep: "#2b7fff", edge: "#122a6b", inner: "#bfe9ff" },
  purple: { core: "#fff7d6", mid: "#b98cff", deep: "#7b2ff7", edge: "#2a0a4a", inner: "#2ee6a8" },
};

function VrfmTower({ x, y }) {
  return (
    <g>
      {/* concentric signal rings */}
      <g fill="none" strokeWidth="3" className="art-glow-pulse">
        <ellipse cx={x} cy={y} rx="150" ry="34" stroke="#ff4fd8" opacity="0.75" />
        <ellipse cx={x} cy={y} rx="112" ry="25" stroke="#b98cff" opacity="0.8" />
        <ellipse cx={x} cy={y} rx="74" ry="16" stroke="#7fd4ff" opacity="0.85" />
      </g>
      {/* floating tower */}
      <g>
        <path d={`M${x - 46} ${y + 96} h92 l-12 20 h-68 Z`} fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x={x - 26} y={y + 34} width="52" height="62" fill="#1b0640" stroke="#6b5b95" strokeWidth="2.5" />
        <rect x={x - 14} y={y + 44} width="10" height="14" fill="#ffd94d" />
        <rect x={x + 4} y={y + 44} width="10" height="14" fill="#ff4fd8" />
        <rect x={x - 5} y={y + 66} width="10" height="14" fill="#ffd94d" />
        <path d={`M${x - 20} ${y + 34} L${x} ${y + 8} L${x + 20} ${y + 34} Z`} fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <path d={`M${x} ${y + 8} v-16`} stroke="#ffd94d" strokeWidth="3" />
        <circle cx={x} cy={y - 12} r="5" fill="#ff4fd8" className="art-glow-pulse" />
        {/* spires + under-glow */}
        <path d={`M${x - 40} ${y + 96} l-8 -26 h16 Z M${x + 40} ${y + 96} l8 -26 h-16 Z`} fill="#2a0a4a" stroke="#6b5b95" strokeWidth="2" />
        <path d={`M${x - 30} ${y + 116} h60 l-14 22 h-32 Z`} fill="#7b2ff7" opacity="0.55" className="art-glow-pulse" />
      </g>
      {/* signal beam down */}
      <rect x={x - 3} y={y + 138} width="6" height="300" fill="#ff4fd8" opacity="0.5" className="art-glow-pulse" />
      <text x={x} y={y - 34} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="24" fill="#ffd94d">VRFM 112.9</text>
      <text x={x} y={y - 14} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#cdbcf0">The Velvet Rift</text>
    </g>
  );
}

function FlyingBook({ x, y, s = 1, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} className="art-float">
      <path d="M0 0 c10 -6 22 -6 30 0 c8 -6 20 -6 30 0 v12 c-10 -5 -22 -5 -30 0 c-8 -5 -20 -5 -30 0 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
      <path d="M30 0 v12" stroke="#2a0a4a" strokeWidth="2" />
      <path d="M8 3 h16 M36 3 h16" stroke="#6b5b95" strokeWidth="1.6" />
    </g>
  );
}

function CrystalBall({ x, y, r = 20 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 8} fill="#7fd4ff" opacity="0.16" className="art-glow-pulse" />
      <circle cx={x} cy={y} r={r} fill="#2a0a4a" stroke="#7fd4ff" strokeWidth="2.5" />
      <path d={`M${x - r * 0.5} ${y + 2} q${r * 0.5} -${r * 0.9} ${r} -2 q-${r * 0.5} ${r * 0.7} -${r} 2`} fill="#b98cff" opacity="0.8" className="art-spin-slow" />
      <path d={`M${x - r * 0.8} ${y + r + 2} h${r * 1.6} l-6 10 h-${r * 1.6 - 12} Z`} fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
    </g>
  );
}

function MarketStall({ x, y, w = 250 }) {
  return (
    <g>
      {/* posts + canopy */}
      <rect x={x + 8} y={y + 60} width="9" height="110" fill="#241047" />
      <rect x={x + w - 17} y={y + 60} width="9" height="110" fill="#241047" />
      <path d={`M${x - 10} ${y + 62} L${x + w / 2} ${y + 6} L${x + w + 10} ${y + 62} Z`} fill="#5c1a4a" stroke="#ff4fd8" strokeWidth="2.5" />
      <path d={`M${x - 10} ${y + 62} q${w / 4} 16 ${w / 2} 0 q${w / 4} 16 ${w / 2} 0`} fill="none" stroke="#ff4fd8" strokeWidth="2" />
      {/* counter + shelves of wonders */}
      <rect x={x} y={y + 132} width={w} height="14" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
      <rect x={x + 6} y={y + 146} width={w - 12} height="30" fill="#1b0640" stroke="#6b5b95" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((c) => (
        <rect key={c} x={x + 18 + c * ((w - 36) / 6)} y={y + 150} width="14" height="22" fill={["#7b2ff7", "#0e5c46", "#8a6d00", "#5c1a4a", "#123a4a", "#ff4fd8"][c]} stroke="#12081f" strokeWidth="1.4" />
      ))}
      {/* lanterns */}
      {[x + 26, x + w - 26].map((lx) => (
        <g key={lx}>
          <rect x={lx - 7} y={y + 74} width="14" height="18" fill="#ffe9a8" stroke="#8a6d00" strokeWidth="2" />
          <circle cx={lx} cy={y + 83} r="14" fill="#ffd94d" opacity="0.2" className="art-glow-pulse" />
        </g>
      ))}
      <CrystalBall x={x + w / 2} y={y + 104} r={19} />
    </g>
  );
}

function GiantBook({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-90 0 c30 -16 62 -16 90 0 c28 -16 60 -16 90 0 v34 c-30 -14 -62 -14 -90 0 c-28 -14 -60 -14 -90 0 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="3.5" />
      <path d="M0 0 v34" stroke="#2a0a4a" strokeWidth="3" />
      <path d="M-70 6 h52 M-70 16 h44 M18 6 h52 M18 16 h40" stroke="#6b5b95" strokeWidth="2.4" />
      <path d="M44 -6 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#7b2ff7" />
      <path d="M-44 -6 l2.4 6.4 6.4 2.4 -6.4 2.4 -2.4 6.4 -2.4 -6.4 -6.4 -2.4 6.4 -2.4 Z" fill="#ff4fd8" />
      <path d="M-96 36 h192 l-10 12 h-172 Z" fill="#5c1a4a" stroke="#ffd94d" strokeWidth="2.5" />
    </g>
  );
}

function RuneCircle({ x, y, r = 44 }) {
  return (
    <g className="art-glow-pulse">
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.34} fill="none" stroke="#ff4fd8" strokeWidth="2.5" opacity="0.8" />
      <ellipse cx={x} cy={y} rx={r * 0.62} ry={r * 0.21} fill="none" stroke="#b98cff" strokeWidth="2" opacity="0.8" />
      <path d={`M${x} ${y - r * 0.3} l${r * 0.26} ${r * 0.2} l-${r * 0.52} 0 Z M${x} ${y + r * 0.3} l${r * 0.26} -${r * 0.2} l-${r * 0.52} 0 Z`} fill="none" stroke="#ff4fd8" strokeWidth="1.8" opacity="0.85" />
    </g>
  );
}

// The castle-library itself, centered at cx with its base at
// baseY. Shared by both exterior variants.
function GrudgeCastle({ cx, baseY, portal = "blue" }) {
  const pc = PORTAL_COLORS[portal] || PORTAL_COLORS.blue;
  const tower = (tx, tw, th) => (
    <g key={tx}>
      <rect x={tx} y={baseY - th} width={tw} height={th} fill="#241047" stroke="#6b5b95" strokeWidth="2.5" />
      <path d={`M${tx - 8} ${baseY - th} L${tx + tw / 2} ${baseY - th - 62} L${tx + tw + 8} ${baseY - th} Z`} fill="#3b1470" stroke="#b98cff" strokeWidth="2" />
      <path d={`M${tx + tw / 2} ${baseY - th - 62} v-18`} stroke="#ffd94d" strokeWidth="3" />
      <circle cx={tx + tw / 2} cy={baseY - th - 84} r="4" fill="#ffd94d" className="art-glow-pulse" />
      {[0, 1, 2].map((r) => (
        <rect key={r} x={tx + tw / 2 - 7} y={baseY - th + 26 + r * 44} width="14" height="20" fill={r === 1 ? "#ff4fd8" : "#ffd94d"} opacity="0.95" />
      ))}
    </g>
  );
  return (
    <g>
      {tower(cx - 330, 84, 300)}
      {tower(cx + 246, 84, 300)}
      {tower(cx - 150, 64, 372)}
      {tower(cx + 86, 64, 372)}
      {/* main body */}
      <rect x={cx - 260} y={baseY - 250} width="520" height="250" fill="#1b0640" stroke="#6b5b95" strokeWidth="3" />
      <path d={`M${cx - 272} ${baseY - 250} L${cx} ${baseY - 348} L${cx + 272} ${baseY - 250} Z`} fill="#2a0a4a" stroke="#b98cff" strokeWidth="2.5" />
      {/* stained glass */}
      <g>
        <path d={`M${cx - 62} ${baseY - 168} v-84 a62 52 0 0 1 124 0 v84 Z`} fill="#3b1470" stroke="#ffd94d" strokeWidth="3" />
        <path d={`M${cx - 48} ${baseY - 168} v-76 a48 40 0 0 1 96 0 v76 Z`} fill="#ff9a3d" opacity="0.85" className="art-glow-pulse" />
        <path d={`M${cx} ${baseY - 252} v84 M${cx - 48} ${baseY - 204} h96`} stroke="#ffd94d" strokeWidth="2.4" />
        <path d={`M${cx} ${baseY - 228} l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 Z`} fill="#ff4fd8" />
      </g>
      {/* lit windows */}
      <g fill="#ffd94d">
        {[-210, -150, 130, 190].map((dx) => (
          <rect key={dx} x={cx + dx} y={baseY - 210} width="16" height="24" />
        ))}
        {[-210, -150, 130, 190].map((dx) => (
          <rect key={dx} x={cx + dx} y={baseY - 150} width="16" height="24" opacity="0.85" />
        ))}
      </g>
      {/* sign */}
      <g>
        <rect x={cx - 190} y={baseY - 158} width="380" height="42" fill="#12081f" stroke="#ffd94d" strokeWidth="3" />
        <text x={cx} y={baseY - 129} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="30" fill="#ffd94d">THE GRUDGE LIBRARY</text>
      </g>
      {/* portal doorway */}
      <g>
        <path d={`M${cx - 72} ${baseY} V${baseY - 96} a72 60 0 0 1 144 0 V${baseY} Z`} fill="#12081f" stroke="#ffd94d" strokeWidth="3.5" />
        <ellipse cx={cx} cy={baseY - 62} rx="46" ry="58" fill={pc.deep} className="art-glow-pulse" />
        <ellipse cx={cx} cy={baseY - 62} rx="32" ry="44" fill={pc.mid} opacity="0.85" className="art-glow-pulse" />
        <ellipse cx={cx} cy={baseY - 62} rx="17" ry="26" fill={pc.core} opacity="0.9" />
        <g className="art-spin-slow">
          <path d={`M${cx} ${baseY - 96} l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z`} fill="#fff7d6" />
        </g>
        {/* steps + lanterns */}
        <g fill="#241047" stroke="#ffd94d" strokeWidth="2">
          <rect x={cx - 96} y={baseY} width="192" height="12" />
          <rect x={cx - 116} y={baseY + 12} width="232" height="12" />
        </g>
        {[cx - 120, cx + 120].map((lx) => (
          <g key={lx}>
            <rect x={lx - 3} y={baseY - 54} width="6" height="54" fill="#12081f" />
            <rect x={lx - 9} y={baseY - 76} width="18" height="22" fill="#ffe9a8" stroke="#8a6d00" strokeWidth="2" />
            <circle cx={lx} cy={baseY - 65} r="17" fill="#ffd94d" opacity="0.22" className="art-glow-pulse" />
          </g>
        ))}
      </g>
      {/* ivy + candles at the base */}
      <g fill="#0e5c46" opacity="0.8">
        <ellipse cx={cx - 240} cy={baseY - 30} rx="36" ry="20" />
        <ellipse cx={cx + 240} cy={baseY - 30} rx="36" ry="20" />
        <ellipse cx={cx - 200} cy={baseY - 120} rx="22" ry="30" />
        <ellipse cx={cx + 200} cy={baseY - 120} rx="22" ry="30" />
      </g>
    </g>
  );
}

function GrudgeCliffExterior({ portal }) {
  const pc = PORTAL_COLORS[portal] || PORTAL_COLORS.blue;
  return (
    <svg viewBox="0 0 1600 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="grudgeSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12083a" />
          <stop offset="60%" stopColor="#2a0a5e" />
          <stop offset="100%" stopColor="#4a1470" />
        </linearGradient>
      </defs>
      <rect width="1600" height="550" fill="url(#grudgeSky)" />
      <WideStars span={1600} seed={11} />
      <MoonCrescent x={380} y={92} r={30} />
      <g stroke="#ffd94d" strokeWidth="2.4" opacity="0.7">
        <path d="M366 116 v14 M380 120 v18 M394 116 v12" />
      </g>
      {/* clouds */}
      <g fill="#3b1470" opacity="0.55">
        <ellipse cx="180" cy="70" rx="150" ry="30" />
        <ellipse cx="1150" cy="60" rx="180" ry="32" />
        <ellipse cx="640" cy="46" rx="130" ry="24" />
      </g>
      {/* floating island annex, left */}
      <g>
        <path d="M60 210 h240 l-40 90 h-160 Z" fill="#241047" stroke="#6b5b95" strokeWidth="2.5" />
        <rect x="92" y="120" width="176" height="92" fill="#1b0640" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M82 120 L180 74 L278 120 Z" fill="#3b1470" stroke="#b98cff" strokeWidth="2" />
        <g fill="#ffd94d">
          <rect x="116" y="140" width="18" height="26" />
          <rect x="168" y="140" width="18" height="26" />
          <rect x="220" y="140" width="18" height="26" fill="#ff4fd8" />
          <rect x="168" y="178" width="18" height="34" />
        </g>
        {/* purple waterfalls off the island */}
        <g stroke="#b98cff" strokeWidth="5" opacity="0.75" className="art-glow-pulse">
          <path d="M120 300 v84" />
          <path d="M180 300 v110" />
          <path d="M240 300 v74" />
        </g>
      </g>
      {/* small floating isles */}
      {[[1050, 150], [480, 180], [1240, 240]].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x - 44} ${y} h88 l-20 34 h-48 Z`} fill="#241047" stroke="#6b5b95" strokeWidth="2" />
          <circle cx={x} cy={y - 12} r="13" fill="#7fd4ff" opacity="0.8" className="art-glow-pulse" />
          <path d={`M${x} ${y + 34} v40`} stroke="#b98cff" strokeWidth="4" opacity="0.7" className="art-glow-pulse" />
        </g>
      ))}
      <FlyingBook x={560} y={120} s={0.9} />
      <FlyingBook x={1020} y={96} s={0.8} flip />
      <FlyingBook x={300} y={240} s={0.7} />
      {/* the cliff + castle */}
      <path d="M470 550 L540 452 h520 L1130 550 Z" fill="#1b0640" stroke="#6b5b95" strokeWidth="2.5" />
      <path d="M540 452 h520 l14 26 H526 Z" fill="#241047" />
      <GrudgeCastle cx={800} baseY={452} portal={portal} />
      {/* cliff waterfalls */}
      <g stroke={pc.mid} strokeWidth="7" opacity="0.8" className="art-glow-pulse">
        <path d="M560 478 v72" />
        <path d="M1040 478 v72" />
      </g>
      <g stroke="#b98cff" strokeWidth="4" opacity="0.6">
        <path d="M600 478 v60" />
        <path d="M1000 478 v60" />
      </g>
      {/* plaza foreground */}
      <Cobblestones y={492} width={1600} />
      <MarketStall x={30} y={300} w={260} />
      <GiantBook x={430} y={492} s={0.95} />
      <RuneCircle x={700} y={524} r={46} />
      <RuneCircle x={950} y={532} r={38} />
      <CrystalBall x={1250} y={468} r={22} />
      <g>
        <rect x="1180" y="492" width="90" height="16" fill="#5c1a4a" stroke="#ffd94d" strokeWidth="2" />
        <rect x="1192" y="476" width="66" height="16" fill="#123a4a" stroke="#7fd4ff" strokeWidth="2" />
        <rect x="1296" y="492" width="90" height="16" fill="#8a6d00" stroke="#ffd94d" strokeWidth="2" />
      </g>
      {/* candles along the plaza */}
      {[320, 640, 1120, 1420].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="500" width="8" height="20" fill="#efe7ff" />
          <path d={`M${x} 490 q4 7 0 12 q-4 -5 0 -12`} fill="#ffb84d" className="art-glow-pulse" />
          <circle cx={x} cy="496" r="12" fill="#ffd94d" opacity="0.2" />
        </g>
      ))}
      {/* far mountains, right */}
      <path d="M1440 550 L1520 400 L1600 470 V550 Z" fill="#160833" opacity="0.9" />
      <VrfmTower x={1380} y={118} />
      <text x="800" y="542" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#cdbcf0">
        the Grudge Library — mind how you enter
      </text>
    </svg>
  );
}

function GrudgePlazaExterior({ portal }) {
  return (
    <svg viewBox="0 0 1600 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="grudgePlazaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12083a" />
          <stop offset="60%" stopColor="#2a0a5e" />
          <stop offset="100%" stopColor="#3b1470" />
        </linearGradient>
      </defs>
      <rect width="1600" height="550" fill="url(#grudgePlazaSky)" />
      <WideStars span={1600} seed={13} />
      <MoonCrescent x={220} y={92} r={30} />
      <g fill="#3b1470" opacity="0.55">
        <ellipse cx="520" cy="58" rx="160" ry="28" />
        <ellipse cx="1080" cy="70" rx="150" ry="26" />
      </g>
      <FlyingBook x={420} y={130} s={0.9} />
      <FlyingBook x={1150} y={110} s={0.8} flip />
      <FlyingBook x={700} y={80} s={0.7} />
      {/* side rooftops framing the plaza */}
      <g fill="#1b0640" stroke="#6b5b95" strokeWidth="2.5">
        <path d="M0 470 V300 l60 -40 60 40 V470 Z" />
        <path d="M1600 470 V300 l-60 -40 -60 40 V470 Z" />
      </g>
      <g fill="#ffd94d">
        <rect x="40" y="330" width="16" height="22" />
        <rect x="1544" y="330" width="16" height="22" />
      </g>
      <GrudgeCastle cx={800} baseY={452} portal={portal} />
      {/* plaza */}
      <Cobblestones y={470} width={1600} />
      <MarketStall x={70} y={290} w={250} />
      <MarketStall x={1280} y={290} w={250} />
      <GiantBook x={560} y={500} s={0.95} />
      <RuneCircle x={990} y={520} r={48} />
      <RuneCircle x={380} y={528} r={36} />
      <CrystalBall x={1170} y={472} r={20} />
      <g>
        <rect x="1080" y="496" width="90" height="16" fill="#5c1a4a" stroke="#ffd94d" strokeWidth="2" />
        <rect x="1092" y="480" width="66" height="16" fill="#123a4a" stroke="#7fd4ff" strokeWidth="2" />
      </g>
      {[300, 720, 1240, 1480].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="502" width="8" height="20" fill="#efe7ff" />
          <path d={`M${x} 492 q4 7 0 12 q-4 -5 0 -12`} fill="#ffb84d" className="art-glow-pulse" />
          <circle cx={x} cy="498" r="12" fill="#ffd94d" opacity="0.2" />
        </g>
      ))}
      <VrfmTower x={1380} y={128} />
      <text x="800" y="542" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#cdbcf0">
        the Grudge Library — mind how you enter
      </text>
    </svg>
  );
}

export function GrudgeExteriorArt({ variant = "cliff", portal = "blue" }) {
  return variant === "plaza" ? (
    <GrudgePlazaExterior portal={portal} />
  ) : (
    <GrudgeCliffExterior portal={portal} />
  );
}

// ------------------------------------------------------------
// GRUDGE LIBRARY — interior: towering shelves, portal, window.
// ------------------------------------------------------------
export function GrudgeLibraryArt({ portal = "blue" }) {
  const pc = PORTAL_COLORS[portal] || PORTAL_COLORS.blue;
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
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="libWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#160833" />
          <stop offset="100%" stopColor="#0a0518" />
        </linearGradient>
        <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pc.core} />
          <stop offset="55%" stopColor={pc.mid} />
          <stop offset="100%" stopColor={pc.edge} />
        </radialGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#libWall)" />
      <WideStars span={1120} seed={3} />
      {/* margins: more shelves, and the doorways to the other rooms */}
      {shelfWall(14, 128)}
      {shelfWall(978, 128)}
      <g>
        <path d="M44 440 V300 a38 38 0 0 1 76 0 V440 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M56 440 V312 a26 26 0 0 1 52 0 V440 Z" fill="#ffe9a8" opacity="0.35" className="art-glow-pulse" />
        <text x="82" y="282" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#ffd94d">READING ROOM</text>
        {/* the little plaque — formerly a school? records disagree */}
        <rect x="34" y="226" width="96" height="34" fill="#241047" stroke="#ffd94d" strokeWidth="2" />
        <text x="82" y="240" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="12" fill="#ffd94d">formerly a school?</text>
        <text x="82" y="254" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="12" fill="#cdbcf0">records disagree</text>
      </g>
      <g>
        <path d="M1000 440 V300 a38 38 0 0 1 76 0 V440 Z" fill="#241047" stroke="#b98cff" strokeWidth="2.5" />
        <path d="M1012 440 V312 a26 26 0 0 1 52 0 V440 Z" fill="#7b2ff7" opacity="0.5" className="art-glow-pulse" />
        <text x="1038" y="282" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#cdbcf0">PORTAL ALCOVE</text>
      </g>
      <g transform="translate(160 0)">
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
        <path d="M358 440 V264 a42 42 0 0 1 84 0 V440 Z" fill={pc.inner} opacity="0.35" />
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
      {/* dust motes in the window light */}
      <g fill="#ffe9a8" className="art-glow-pulse">
        <circle cx="640" cy="196" r="3" opacity="0.9" />
        <circle cx="668" cy="222" r="2.4" opacity="0.7" />
        <circle cx="696" cy="204" r="2.8" opacity="0.85" />
        <circle cx="656" cy="248" r="2.2" opacity="0.6" />
        <circle cx="688" cy="240" r="3.2" opacity="0.8" />
        <circle cx="628" cy="228" r="2" opacity="0.55" />
      </g>
      {/* the drifting book */}
      <g transform="translate(318 128) scale(0.85)" className="art-float">
        <path d="M0 0 c10 -6 22 -6 30 0 c8 -6 20 -6 30 0 v12 c-10 -5 -22 -5 -30 0 c-8 -5 -20 -5 -30 0 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
        <path d="M30 0 v12" stroke="#2a0a4a" strokeWidth="2" />
        <path d="M30 -12 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 Z" fill="#ffd94d" />
      </g>
      {/* the checkout card, on the reading table */}
      <g transform="rotate(-6 668 380)">
        <rect x="646" y="368" width="44" height="26" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
        <path d="M652 376 h32 M652 383 h24 M652 390 h28" stroke="#6b5b95" strokeWidth="1.8" />
        <circle cx="682" cy="388" r="5" fill="none" stroke="#ff4fd8" strokeWidth="1.8" />
      </g>
      {/* front steps down to outside */}
      <g fill="#241047" stroke="#ffd94d" strokeWidth="2">
        <rect x="330" y="442" width="140" height="11" />
        <rect x="318" y="453" width="164" height="11" />
        <rect x="306" y="464" width="188" height="11" />
      </g>
      <text x="400" y="496" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#6b5b95">↓ outside</text>
      {/* floor */}
      <rect x="-160" y="440" width="1120" height="110" fill="#0d0620" />
      <g fill="#241047" opacity="0.8">
        <rect x="80" y="470" width="130" height="10" />
        <rect x="340" y="490" width="140" height="10" />
        <rect x="600" y="470" width="120" height="10" />
      </g>
      <text x="400" y="528" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
        shhh… the shelves are listening
      </text>
      </g>
    </svg>
  );
}

// ------------------------------------------------------------
// GRUDGE LIBRARY — Reading Room (Phase 8): long tables,
// green lamps, one whisper that answers.
// ------------------------------------------------------------
export function GrudgeReadingRoomArt({ inkPresent = false } = {}) {
  const lamp = (x, y) => (
    <g key={x}>
      <rect x={x - 3} y={y} width="6" height="34" fill="#12081f" />
      <path d={`M${x - 20} ${y} a20 14 0 0 1 40 0 Z`} fill="#0e5c46" stroke="#2ee6a8" strokeWidth="2" />
      <circle cx={x} cy={y + 6} r="17" fill="#ffd94d" opacity="0.22" className="art-glow-pulse" />
    </g>
  );
  const longTable = (x, y, w) => (
    <g key={x}>
      <rect x={x} y={y} width={w} height="12" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
      <rect x={x + 14} y={y + 12} width="12" height="44" fill="#241047" />
      <rect x={x + w - 26} y={y + 12} width="12" height="44" fill="#241047" />
      {[0.22, 0.5, 0.78].map((f, i) => (
        <g key={i}>
          <path
            d={`M${x + w * f - 20} ${y} c8 -5 16 -5 22 0 c6 -5 14 -5 22 0 v9 c-8 -4 -16 -4 -22 0 c-6 -4 -14 -4 -22 0 Z`}
            fill="#efe7ff"
            stroke="#2a0a4a"
            strokeWidth="1.6"
          />
        </g>
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="readWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b0640" />
          <stop offset="100%" stopColor="#0d0620" />
        </linearGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#readWall)" />
      <WideStars span={1120} seed={7} />
      {/* back shelves */}
      {[40, 300, 560, 820].map((x) => (
        <g key={x}>
          <rect x={x} y="70" width="220" height="240" fill="#160833" stroke="#6b5b95" strokeWidth="2.5" />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x={x + 8} y={122 + r * 50} width="204" height="6" fill="#3b1470" />
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((c) => (
                <rect key={c} x={x + 16 + c * 22} y={92 + r * 50 + ((c + r) % 3) * 3} width="15" height={28 - ((c + r) % 3) * 3} fill={["#7b2ff7", "#0e5c46", "#8a6d00", "#5c1a4a", "#123a4a"][(c + r) % 5]} stroke="#12081f" strokeWidth="1.2" />
              ))}
            </g>
          ))}
        </g>
      ))}
      {/* doorway back to the Main Hall */}
      <g>
        <path d="M1024 440 V310 a34 34 0 0 1 68 0 V440 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M1035 440 V322 a23 23 0 0 1 46 0 V440 Z" fill="#ffe9a8" opacity="0.3" className="art-glow-pulse" />
        <text x="1058" y="292" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">MAIN HALL</text>
      </g>
      {/* long tables + lamps */}
      {longTable(90, 380, 420)}
      {longTable(600, 380, 380)}
      {lamp(190, 346)}
      {lamp(410, 346)}
      {lamp(700, 346)}
      {lamp(890, 346)}
      {/* the Vibe Check desk sign, on the second table */}
      <g>
        <rect x="812" y="330" width="104" height="40" fill="#12081f" stroke="#ffd94d" strokeWidth="2.5" />
        <text x="864" y="347" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#ffd94d">LIT VIBES</text>
        <text x="864" y="363" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="12" fill="#cdbcf0">vibe check desk</text>
        <path d="M838 370 v10 M890 370 v10" stroke="#ffd94d" strokeWidth="2.4" />
      </g>
      {/* margin notes — an open book mid-argument */}
      <g>
        <path d="M300 380 c12 -7 26 -7 36 0 c10 -7 24 -7 36 0 v12 c-12 -6 -26 -6 -36 0 c-10 -6 -24 -6 -36 0 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
        <path d="M336 380 v12" stroke="#2a0a4a" strokeWidth="2" />
        <path d="M308 384 h20 M308 389 h16 M344 384 h20" stroke="#6b5b95" strokeWidth="1.8" />
        <path d="M344 389 h14" stroke="#ff4fd8" strokeWidth="2" />
        <path d="M352 374 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffd94d" />
      </g>
      {/* the sleeping book, back shelf */}
      <g>
        <rect x="788" y="142" width="26" height="36" fill="#5c1a4a" stroke="#12081f" strokeWidth="1.6" transform="rotate(-7 801 160)" />
        <text x="822" y="150" fontFamily="'VT323', monospace" fontSize="18" fill="#7fd4ff" className="art-float">z</text>
        <text x="834" y="138" fontFamily="'VT323', monospace" fontSize="22" fill="#7fd4ff" className="art-float">z</text>
        <text x="850" y="124" fontFamily="'VT323', monospace" fontSize="26" fill="#7fd4ff" className="art-float">z</text>
      </g>
      {/* Ink's nook — empty chair, warm drink, a note.
          Presence only; Ink's details are Mikachu's to give. */}
      <g>
        <path d="M22 486 V420 a26 26 0 0 1 52 0 V486 Z" fill="#5c1a4a" stroke="#ff4fd8" strokeWidth="2.5" />
        <rect x="16" y="452" width="64" height="16" fill="#3b1470" stroke="#ff4fd8" strokeWidth="2" />
        <rect x="22" y="468" width="10" height="22" fill="#241047" />
        <rect x="64" y="468" width="10" height="22" fill="#241047" />
        {/* side table + warm drink */}
        <rect x="86" y="450" width="34" height="8" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <rect x="99" y="458" width="8" height="32" fill="#241047" />
        <path d="M94 436 h18 l-3 14 h-12 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
        <path d="M99 430 q3 -6 0 -11 M107 430 q3 -6 0 -11" stroke="#7fd4ff" strokeWidth="2" fill="none" className="art-glow-pulse" />
        {/* the note, under a smooth stone */}
        <rect x="84" y="486" width="40" height="24" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" transform="rotate(-4 104 498)" />
        <ellipse cx="104" cy="494" rx="9" ry="6" fill="#6b5b95" stroke="#12081f" strokeWidth="1.6" />
        <circle cx="48" cy="416" r="20" fill="#ffd94d" opacity="0.14" className="art-glow-pulse" />
        {inkPresent && (
          <g aria-hidden="true">
            {/* Ink, in her chair: glasses, book, elf ears */}
            <path d="M28 452 V428 a20 20 0 0 1 40 0 V452 Z" fill="#241430" />
            <path d="M26 424 L14 414 l10 18 Z M70 424 L82 414 l-10 18 Z" fill="#7a4a2b" stroke="#633a20" strokeWidth="1.6" />
            <circle cx="48" cy="430" r="15" fill="#7a4a2b" />
            <path d="M33 428 q0 -16 15 -16 q15 0 15 16 q-6 -9 -15 -9 q-9 0 -15 9 Z" fill="#241430" />
            <g fill="none" stroke="#ffd94d" strokeWidth="2">
              <circle cx="42" cy="431" r="5.5" />
              <circle cx="54" cy="431" r="5.5" />
            </g>
            <circle cx="42" cy="431" r="1.8" fill="#1a0f24" />
            <circle cx="54" cy="431" r="1.8" fill="#1a0f24" />
            <path d="M44 440 q4 3 8 0" fill="none" stroke="#4a1f2b" strokeWidth="2" />
            <path d="M32 470 q16 -10 32 0 v-14 q-16 -8 -32 0 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="1.8" />
            <path d="M48 456 v14" stroke="#2a0a4a" strokeWidth="1.6" />
          </g>
        )}
      </g>
      {/* a lone candle at the far end */}
      <g>
        <rect x="548" y="352" width="9" height="28" fill="#efe7ff" />
        <path d="M552 340 q4 7 0 12 q-4 -5 0 -12" fill="#ffb84d" className="art-glow-pulse" />
        <circle cx="552" cy="348" r="15" fill="#ffd94d" opacity="0.2" />
      </g>
      <rect y="440" width="1120" height="110" fill="#0d0620" />
      <g fill="#241047" opacity="0.8">
        <rect x="120" y="472" width="160" height="10" />
        <rect x="480" y="492" width="180" height="10" />
        <rect x="820" y="472" width="140" height="10" />
      </g>
      <text x="560" y="530" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
        the lamps hum at reading volume
      </text>
    </svg>
  );
}

// ------------------------------------------------------------
// GRUDGE LIBRARY — Portal Alcove (Phase 8): the portal, up
// close. Plaques, steps, a thread of gold light.
// ------------------------------------------------------------
export function GrudgePortalAlcoveArt({ portal = "blue" }) {
  const pc = PORTAL_COLORS[portal] || PORTAL_COLORS.blue;
  return (
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="alcoveWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#160833" />
          <stop offset="100%" stopColor="#0a0518" />
        </linearGradient>
        <radialGradient id="alcoveGlow" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor={pc.core} />
          <stop offset="35%" stopColor={pc.mid} />
          <stop offset="70%" stopColor={pc.deep} />
          <stop offset="100%" stopColor={pc.edge} />
        </radialGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#alcoveWall)" />
      <WideStars span={1120} seed={8} />
      {/* stone arch framing */}
      <path d="M330 470 V210 a230 190 0 0 1 460 0 V470" fill="none" stroke="#6b5b95" strokeWidth="14" />
      <path d="M330 470 V210 a230 190 0 0 1 460 0 V470" fill="none" stroke="#3b1470" strokeWidth="6" />
      {/* the portal, close */}
      <g>
        <ellipse cx="560" cy="300" rx="150" ry="185" fill="url(#alcoveGlow)" className="art-glow-pulse" />
        <ellipse cx="560" cy="300" rx="104" ry="140" fill={pc.inner} opacity="0.22" />
        {/* the glimpse shimmer — the portal almost showing something */}
        <ellipse cx="560" cy="252" rx="58" ry="74" fill="#ffffff" opacity="0.16" className="art-glow-pulse" />
        <path d="M528 214 q32 -18 64 0 q-32 14 -64 0" fill="#ffffff" opacity="0.35" className="art-glow-pulse" />
        {/* echo rings off the portal's edge */}
        <g fill="none" stroke={pc.mid} strokeWidth="2.4" className="art-glow-pulse">
          <path d="M690 260 a70 90 0 0 1 0 90" opacity="0.8" />
          <path d="M716 244 a92 118 0 0 1 0 122" opacity="0.5" />
        </g>
        <g className="art-spin-slow" opacity="0.9">
          <path d="M560 190 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6 Z" fill="#fff7d6" />
        </g>
        <g className="art-spin-slow" opacity="0.7">
          <path d="M500 350 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4 Z" fill="#ffd94d" />
        </g>
        <path d="M470 430 C 520 360, 600 330, 650 240" stroke="#ffd94d" strokeWidth="3" fill="none" opacity="0.9" />
        <path d="M640 150 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#fff7d6" />
      </g>
      {/* steps */}
      <g fill="#241047" stroke="#ffd94d" strokeWidth="2">
        <rect x="430" y="470" width="260" height="16" />
        <rect x="452" y="452" width="216" height="16" />
        <rect x="474" y="434" width="172" height="16" />
      </g>
      {/* plaques */}
      <g>
        <rect x="120" y="230" width="150" height="96" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <text x="195" y="262" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#ffd94d">MIND HOW</text>
        <text x="195" y="284" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#ffd94d">YOU ENTER</text>
        <text x="195" y="308" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="14" fill="#cdbcf0">choices matter</text>
      </g>
      <g>
        <rect x="850" y="230" width="150" height="96" fill="#241047" stroke="#b98cff" strokeWidth="2.5" />
        <text x="925" y="262" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#cdbcf0">WHERE DOES</text>
        <text x="925" y="284" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill="#cdbcf0">IT LEAD?</text>
        <text x="925" y="308" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="14" fill="#6b5b95">ask the shelves</text>
      </g>
      {/* doorway back */}
      <g>
        <path d="M44 470 V340 a32 32 0 0 1 64 0 V470 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M54 470 V352 a22 22 0 0 1 44 0 V470 Z" fill="#ffe9a8" opacity="0.3" className="art-glow-pulse" />
        <text x="76" y="322" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">MAIN HALL</text>
      </g>
      {/* candle offerings at the foot of the steps */}
      <g>
        {[[356, 452], [374, 458], [392, 450], [366, 466], [384, 468]].map(([x, y]) => (
          <g key={x}>
            <rect x={x - 4} y={y} width="8" height="16" fill="#efe7ff" />
            <path d={`M${x} ${y - 8} q3.4 6 0 10 q-3.4 -4 0 -10`} fill="#ffb84d" className="art-glow-pulse" />
            <circle cx={x} cy={y - 3} r="10" fill="#ffd94d" opacity="0.18" />
          </g>
        ))}
      </g>
      {/* candles flanking the steps */}
      {[400, 720].map((x) => (
        <g key={x}>
          <rect x={x - 5} y="420" width="10" height="34" fill="#efe7ff" />
          <path d={`M${x} 408 q4 7 0 12 q-4 -5 0 -12`} fill="#ffb84d" className="art-glow-pulse" />
          <circle cx={x} cy="416" r="15" fill="#ffd94d" opacity="0.2" />
        </g>
      ))}
      <rect y="486" width="1120" height="64" fill="#0d0620" />
      <text x="560" y="530" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
        {`it hums the color ${portal}`}
      </text>
    </svg>
  );
}

// ------------------------------------------------------------
// GRUDGE LIBRARY — The Stacks (Phase 8): towering aisles, a
// rolling ladder, and a book that hums.
// ------------------------------------------------------------
export function GrudgeStacksArt() {
  const aisle = (x, flip = false) => (
    <g key={x} transform={flip ? `translate(${x + 300} 0) scale(-1 1)` : `translate(${x} 0)`}>
      <path d="M0 470 L90 120 h210 L300 470 Z" fill="#160833" stroke="#6b5b95" strokeWidth="2.5" />
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <path d={`M${18 + r * 4} ${190 + r * 62} L${282 - r * 4} ${190 + r * 62}`} stroke="#3b1470" strokeWidth="7" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <rect key={c} x={30 + c * 30 + r * 2} y={158 + r * 62 + ((c + r) % 3) * 3} width="20" height={30 - ((c + r) % 3) * 3} fill={["#7b2ff7", "#0e5c46", "#8a6d00", "#5c1a4a", "#123a4a", "#3b1470"][(c + r) % 6]} stroke="#12081f" strokeWidth="1.2" />
          ))}
        </g>
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="stacksWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d0620" />
          <stop offset="100%" stopColor="#160833" />
        </linearGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#stacksWall)" />
      <WideStars span={1120} seed={9} />
      {aisle(30)}
      {aisle(790, true)}
      {/* the aisle vanishing point */}
      <path d="M330 470 L520 200 h80 L790 470 Z" fill="#0a0518" />
      <path d="M520 200 h80 l14 60 h-108 Z" fill="#2a0a4a" opacity="0.7" />
      <circle cx="560" cy="252" r="10" fill="#b98cff" opacity="0.8" className="art-glow-pulse" />
      {/* rolling ladder */}
      <g stroke="#8a6d00" strokeWidth="5">
        <path d="M700 470 L742 190 M736 470 L778 190" />
        <path d="M716 400 h36 M726 320 h36 M736 244 h36" />
      </g>
      <circle cx="700" cy="478" r="9" fill="#12081f" stroke="#8a6d00" strokeWidth="3" />
      <circle cx="736" cy="478" r="9" fill="#12081f" stroke="#8a6d00" strokeWidth="3" />
      {/* the humming book, on a lectern */}
      <g>
        <rect x="536" y="392" width="48" height="60" fill="#241047" stroke="#ffd94d" strokeWidth="2" />
        <path d="M516 392 c14 -8 30 -8 44 0 c14 -8 30 -8 44 0 v14 c-14 -7 -30 -7 -44 0 c-14 -7 -30 -7 -44 0 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
        <path d="M560 392 v14" stroke="#2a0a4a" strokeWidth="2" />
        <g stroke="#2ee6a8" strokeWidth="2.4" fill="none" className="art-glow-pulse">
          <path d="M528 366 a34 22 0 0 1 64 0" />
          <path d="M516 356 a48 30 0 0 1 88 0" opacity="0.6" />
          <path d="M500 344 a64 42 0 0 1 120 0" opacity="0.4" />
          <path d="M484 332 a80 54 0 0 1 152 0" opacity="0.25" />
        </g>
        {/* the answering hum, deep in the aisle */}
        <g stroke="#7fd4ff" strokeWidth="2.2" fill="none" className="art-glow-pulse">
          <path d="M540 196 a22 14 0 0 1 40 0" opacity="0.85" />
          <path d="M530 188 a32 20 0 0 1 60 0" opacity="0.5" />
        </g>
        <path d="M560 344 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#2ee6a8" />
      </g>
      {/* whispering shelves — books leaning out, listening */}
      <g>
        <rect x="150" y="186" width="20" height="34" fill="#7b2ff7" stroke="#12081f" strokeWidth="1.6" transform="rotate(-12 160 203)" />
        <rect x="196" y="182" width="20" height="38" fill="#0e5c46" stroke="#12081f" strokeWidth="1.6" transform="rotate(9 206 201)" />
        <g fill="none" stroke="#cdbcf0" strokeWidth="2" className="art-glow-pulse">
          <path d="M138 176 a26 16 0 0 1 52 0" opacity="0.8" />
          <path d="M128 168 a38 24 0 0 1 72 0" opacity="0.45" />
        </g>
      </g>
      {/* height marks carved into the ladder rail */}
      <g stroke="#ffd94d" strokeWidth="2.2">
        <path d="M742 232 h12 M744 252 h9 M746 272 h12" />
      </g>
      <text x="772" y="238" fontFamily="'VT323', monospace" fontSize="14" fill="#ffd94d">M.</text>
      {/* the book cart, on its route */}
      <g>
        <path d="M852 428 h104 l-12 52 h-80 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="866" y="404" width="20" height="26" fill="#7b2ff7" stroke="#12081f" strokeWidth="1.6" transform="rotate(-6 876 417)" />
        <rect x="892" y="400" width="20" height="30" fill="#0e5c46" stroke="#12081f" strokeWidth="1.6" />
        <rect x="918" y="406" width="20" height="24" fill="#8a6d00" stroke="#12081f" strokeWidth="1.6" transform="rotate(5 928 418)" />
        <circle cx="878" cy="492" r="10" fill="#12081f" stroke="#ffd94d" strokeWidth="2.5" />
        <circle cx="932" cy="492" r="10" fill="#12081f" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M956 436 h22" stroke="#ffd94d" strokeWidth="3.5" />
      </g>
      {/* grudge index-card drawer */}
      <g>
        <rect x="120" y="396" width="170" height="74" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <g key={`${r}-${c}`}>
              <rect x={130 + c * 54} y={406 + r * 22} width="46" height="16" fill="#3b1470" stroke="#6b5b95" strokeWidth="1.4" />
              <rect x={146 + c * 54} y={411 + r * 22} width="14" height="5" fill="#ffd94d" />
            </g>
          ))
        )}
        <text x="205" y="492" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">grudge index</text>
      </g>
      {/* doorway back */}
      <g>
        <path d="M1010 470 V350 a30 30 0 0 1 60 0 V470 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M1020 470 V362 a20 20 0 0 1 40 0 V470 Z" fill="#ffe9a8" opacity="0.3" className="art-glow-pulse" />
        <text x="1040" y="332" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">MAIN HALL</text>
      </g>
      <rect y="470" width="1120" height="80" fill="#0d0620" />
      <text x="560" y="528" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
        every grudge, catalogued. allegedly.
      </text>
    </svg>
  );
}

// ------------------------------------------------------------
// GRUDGE LIBRARY — Ink's Penthouse (Dec 21, 2026): a nerd's
// dream penthouse. Telescope, star charts, game corner,
// lab bench, reading nest, window over the plaza.
// ------------------------------------------------------------
export function GrudgePenthouseArt({ portal = "purple" }) {
  const pc = PORTAL_COLORS[portal] || PORTAL_COLORS.purple;
  return (
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="penthouseWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b0640" />
          <stop offset="100%" stopColor="#2a0a4a" />
        </linearGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#penthouseWall)" />
      <WideStars span={1120} seed={21} />
      {/* big window over the plaza */}
      <g>
        <rect x="430" y="60" width="260" height="250" fill="#0a0518" stroke="#ffd94d" strokeWidth="4" />
        <path d="M560 60 v250 M430 185 h260" stroke="#ffd94d" strokeWidth="3" />
        <circle cx="612" cy="112" r="17" fill="#ffe9a8" />
        <path d="M612 96 a17 17 0 1 0 10 30 a13 13 0 1 1 -10 -30 Z" fill="#0a0518" opacity="0.35" />
        <path d="M470 290 q30 -34 60 0 q30 -34 60 0 q30 -34 60 0" fill="none" stroke={pc.mid} strokeWidth="4" className="art-glow-pulse" />
        <path d="M648 250 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#ffd94d" />
        <text x="560" y="334" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">the plaza, from above</text>
      </g>
      {/* telescope */}
      <g>
        <path d="M392 330 L330 210 l22 -10 L414 318 Z" fill="#3b1470" stroke="#ffd94d" strokeWidth="3" />
        <circle cx="338" cy="204" r="13" fill="#7fd4ff" stroke="#ffd94d" strokeWidth="3" />
        <path d="M392 330 L366 440 M392 330 L418 440 M392 330 L392 440" stroke="#8a6d00" strokeWidth="5" />
        <circle cx="392" cy="330" r="8" fill="#ffd94d" />
      </g>
      {/* star charts */}
      <g>
        <rect x="96" y="90" width="180" height="150" fill="#efe7ff" stroke="#ffd94d" strokeWidth="3" />
        <circle cx="150" cy="140" r="4" fill="#3b1470" />
        <circle cx="210" cy="120" r="3" fill="#3b1470" />
        <circle cx="236" cy="176" r="4" fill="#3b1470" />
        <circle cx="170" cy="200" r="3" fill="#3b1470" />
        <path d="M150 140 L210 120 L236 176 L170 200 Z" fill="none" stroke="#7b2ff7" strokeWidth="2.4" />
        <path d="M110 224 h60 M110 232 h44" stroke="#6b5b95" strokeWidth="2" />
        <text x="186" y="262" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">star charts</text>
      </g>
      {/* lab bench */}
      <g>
        <rect x="96" y="360" width="250" height="16" fill="#3b1470" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="110" y="376" width="12" height="64" fill="#241047" />
        <rect x="320" y="376" width="12" height="64" fill="#241047" />
        <path d="M150 360 l8 -34 h16 l8 34 Z" fill="#2ee6a8" opacity="0.75" stroke="#0e5c46" strokeWidth="2" />
        <circle cx="166" cy="344" r="4" fill="#fff" opacity="0.8" className="art-glow-pulse" />
        <path d="M216 360 v-26 h10 v-10 h14 v10 h10 v26 Z" fill="#ff4fd8" opacity="0.7" stroke="#5c1a4a" strokeWidth="2" />
        <path d="M282 360 q-8 -22 6 -34 q14 12 6 34 Z" fill="#7fd4ff" opacity="0.75" stroke="#123a4a" strokeWidth="2" />
        <text x="221" y="462" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">the lab bench</text>
      </g>
      {/* game corner */}
      <g>
        <rect x="760" y="120" width="170" height="130" fill="#12081f" stroke="#ffd94d" strokeWidth="3" />
        <rect x="776" y="136" width="138" height="84" fill="#0e5c46" />
        <path d="M790 200 l24 -30 l18 18 l26 -34 l20 24" fill="none" stroke="#2ee6a8" strokeWidth="3.5" />
        <circle cx="880" cy="160" r="7" fill="#ffd94d" />
        <rect x="812" y="232" width="66" height="10" fill="#3b1470" />
        <path d="M820 262 h50" stroke="#ff4fd8" strokeWidth="4" />
        <circle cx="826" cy="262" r="5" fill="#ff4fd8" />
        <circle cx="864" cy="262" r="5" fill="#ffd94d" />
        <text x="845" y="292" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">game corner</text>
      </g>
      {/* Ink's building desk */}
      <g>
        <rect x="740" y="360" width="270" height="16" fill="#3b1470" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="756" y="376" width="12" height="64" fill="#241047" />
        <rect x="982" y="376" width="12" height="64" fill="#241047" />
        <rect x="790" y="318" width="110" height="42" fill="#efe7ff" stroke="#6b5b95" strokeWidth="2" transform="rotate(-3 845 339)" />
        <path d="M802 332 h80 M802 342 h64" stroke="#6b5b95" strokeWidth="2" transform="rotate(-3 845 339)" />
        <circle cx="940" cy="338" r="16" fill="none" stroke="#ffd94d" strokeWidth="3" />
        <path d="M940 322 v32 M924 338 h32" stroke="#ffd94d" strokeWidth="2.4" />
        <text x="875" y="462" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">the building desk</text>
      </g>
      {/* reading nest */}
      <g>
        <ellipse cx="560" cy="440" rx="120" ry="30" fill="#5c1a4a" stroke="#ff4fd8" strokeWidth="2.5" />
        <ellipse cx="512" cy="428" rx="34" ry="16" fill="#7b2ff7" />
        <ellipse cx="606" cy="428" rx="34" ry="16" fill="#ffd94d" />
        <path d="M536 424 c10 -6 20 -6 28 0 c8 -6 18 -6 28 0 v10 c-10 -5 -20 -5 -28 0 c-8 -5 -18 -5 -28 0 Z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
        <text x="560" y="492" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">the reading nest</text>
      </g>
      {/* door back down */}
      <g>
        <path d="M1018 470 V356 a26 26 0 0 1 52 0 V470 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M1028 470 V366 a16 16 0 0 1 32 0 V470 Z" fill="#ffe9a8" opacity="0.3" className="art-glow-pulse" />
        <text x="1044" y="340" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="14" fill="#ffd94d">DOWN</text>
      </g>
      <rect y="470" width="1120" height="80" fill="#0d0620" />
      <text x="560" y="528" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
        a nerd's dream, with a telescope
      </text>
    </svg>
  );
}

// ------------------------------------------------------------
// GRUDGE LIBRARY — the shifting room (Dec 21, 2026): one
// room that wasn't here yesterday. Three variants rotate
// by date seed: cartography / conservatory / listening.
// ------------------------------------------------------------
export function GrudgeShiftingArt({ variant = "cartography" }) {
  return (
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="shiftingWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12081f" />
          <stop offset="100%" stopColor="#241047" />
        </linearGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#shiftingWall)" />
      <WideStars span={1120} seed={33} />
      {variant === "cartography" && (
        <g>
          {/* globe of impossible coastlines */}
          <circle cx="330" cy="260" r="120" fill="#123a4a" stroke="#ffd94d" strokeWidth="3.5" />
          <path d="M250 210 q40 -30 80 -6 q36 22 70 4 M236 300 q50 34 104 12 q44 -18 84 8" fill="none" stroke="#2ee6a8" strokeWidth="4" />
          <path d="M330 140 v240 M226 260 h208" stroke="#7fd4ff" strokeWidth="2" opacity="0.6" />
          <path d="M286 380 h88 l10 60 h-108 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
          {/* map drawer */}
          <rect x="560" y="330" width="300" height="110" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x="574" y={342 + r * 32} width="272" height="24" fill="#3b1470" stroke="#6b5b95" strokeWidth="1.6" />
              <rect x="694" y={350 + r * 32} width="32" height="7" fill="#ffd94d" />
            </g>
          ))}
          {/* compass rose window */}
          <circle cx="930" cy="180" r="64" fill="#0a0518" stroke="#ffd94d" strokeWidth="3" />
          <path d="M930 124 v112 M874 180 h112 M890 140 l80 80 M970 140 l-80 80" stroke="#ffd94d" strokeWidth="2.4" />
          <path d="M930 138 l8 42 -8 42 -8 -42 Z" fill="#ff4fd8" />
          <text x="560" y="528" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
            the cartography nook — coastlines pending
          </text>
        </g>
      )}
      {variant === "conservatory" && (
        <g>
          {/* paper fern */}
          <path d="M330 440 v-90 M330 380 q-60 -40 -84 -96 M330 366 q60 -44 84 -100 M330 396 q-76 -18 -108 -60 M330 396 q76 -18 108 -60" fill="none" stroke="#2ee6a8" strokeWidth="6" strokeLinecap="round" />
          <path d="M292 440 h76 l-10 44 h-56 Z" fill="#5c1a4a" stroke="#ffd94d" strokeWidth="2.5" />
          <path d="M252 292 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z M410 272 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#ffd94d" />
          {/* self-watering can */}
          <g className="art-float">
            <path d="M620 300 h64 l10 44 h-84 Z" fill="#3b1470" stroke="#ffd94d" strokeWidth="2.5" />
            <path d="M694 312 l36 -18 M620 312 l-30 14" stroke="#ffd94d" strokeWidth="4" />
            <path d="M724 300 q6 12 0 22 M712 304 q6 12 0 22" stroke="#7fd4ff" strokeWidth="3" fill="none" className="art-glow-pulse" />
          </g>
          {/* seed packets */}
          <g>
            <rect x="830" y="330" width="180" height="110" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
            {[0, 1, 2].map((c) => (
              <g key={c}>
                <rect x={846 + c * 54} y="352" width="42" height="66" fill={["#efe7ff", "#ffe9a8", "#c9f5e3"][c]} stroke="#6b5b95" strokeWidth="1.6" />
                <circle cx={867 + c * 54} cy="374" r="8" fill="#5c1a4a" />
                <path d={`M${856 + c * 54} 396 h22 M${856 + c * 54} 404 h16`} stroke="#6b5b95" strokeWidth="2" />
              </g>
            ))}
          </g>
          <text x="560" y="528" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
            the conservatory of paper plants
          </text>
        </g>
      )}
      {variant === "listening" && (
        <g>
          {/* the humming wall */}
          <rect x="180" y="110" width="430" height="300" fill="#160833" stroke="#2ee6a8" strokeWidth="3" />
          <g stroke="#2ee6a8" strokeWidth="3" fill="none" className="art-glow-pulse">
            <path d="M250 260 a60 44 0 0 1 120 0" />
            <path d="M226 260 a84 62 0 0 1 168 0" opacity="0.6" />
            <path d="M202 260 a108 80 0 0 1 216 0" opacity="0.35" />
          </g>
          <circle cx="310" cy="272" r="10" fill="#2ee6a8" />
          <text x="395" y="150" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="20" fill="#2ee6a8">112.9, through the wall</text>
          {/* ear trumpet */}
          <path d="M700 380 L820 250 l26 22 L726 402 Z" fill="#3b1470" stroke="#ffd94d" strokeWidth="3" />
          <ellipse cx="834" cy="260" rx="20" ry="30" fill="#ffd94d" transform="rotate(38 834 260)" />
          <path d="M700 380 q-14 30 4 52" fill="none" stroke="#ffd94d" strokeWidth="5" />
          {/* vinyl of silence */}
          <circle cx="930" cy="380" r="62" fill="#12081f" stroke="#ffd94d" strokeWidth="3" className="art-spin-slow" />
          <circle cx="930" cy="380" r="20" fill="#5c1a4a" stroke="#ffd94d" strokeWidth="2" />
          <path d="M930 330 v100 M880 380 h100" stroke="#6b5b95" strokeWidth="1.6" opacity="0.7" />
          <text x="560" y="528" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill="#6b5b95">
            the listening room — shhh, it's humming
          </text>
        </g>
      )}
      {/* door back */}
      <g>
        <path d="M1018 470 V356 a26 26 0 0 1 52 0 V470 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <path d="M1028 470 V366 a16 16 0 0 1 32 0 V470 Z" fill="#ffe9a8" opacity="0.3" className="art-glow-pulse" />
        <text x="1044" y="340" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="14" fill="#ffd94d">MAIN HALL</text>
      </g>
      <rect y="470" width="1120" height="80" fill="#0d0620" />
    </svg>
  );
}

// ------------------------------------------------------------
// COSMIC CHAOS SHOP — interior: storm cloud, Kat, shelves.
// ------------------------------------------------------------
export function ChaosShopArt() {
  return (
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="shopWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b0640" />
          <stop offset="100%" stopColor="#2a0a4a" />
        </linearGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#shopWall)" />
      <WideStars span={1120} seed={4} />
      {/* left margin: the bargain bin */}
      <g>
        <path d="M28 420 h120 l-14 70 H42 Z" fill="#241047" stroke="#ff7ac3" strokeWidth="2.5" />
        <g>
          <circle cx="58" cy="414" r="13" fill="#ffd94d" stroke="#12081f" strokeWidth="1.6" />
          <rect x="80" y="400" width="24" height="22" fill="#2ee6a8" stroke="#12081f" strokeWidth="1.6" transform="rotate(-8 92 411)" />
          <path d="M118 398 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#ff4fd8" />
        </g>
        <text x="88" y="518" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#cdbcf0">bargain bin</text>
        <text x="88" y="240" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#ff7ac3">wonders,</text>
        <text x="88" y="260" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#ff7ac3">discounted</text>
      </g>
      {/* right margin: the storm window */}
      <g>
        <rect x="972" y="120" width="124" height="180" fill="#1b0640" stroke="#ff7ac3" strokeWidth="3" />
        <path d="M1010 160 a20 20 0 1 1 -12 30 a24 24 0 0 0 12 -30z" fill="#7b2ff7" />
        <path d="M1024 188 l-12 22 h9 l-7 18 20 -26 h-9 l7 -14z" fill="#ffd94d" className="art-flicker" />
        <g stroke="#9ff5dd" strokeWidth="2" opacity="0.7">
          <path d="M990 240 l-6 16 M1010 246 l-6 16 M1030 240 l-6 16 M1050 246 l-6 16 M1070 240 l-6 16" />
        </g>
        <rect x="1030" y="120" width="5" height="180" fill="#ff7ac3" />
        <text x="1034" y="330" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">storm's in</text>
      </g>
      <g transform="translate(160 0)">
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
      <rect x="-160" y="486" width="1120" height="64" fill="#12081f" />
      <KatArt x={400} y={258} />
      <ZionArt x={240} y={368} />
      <RomeoArt x={560} y={392} />
      </g>
    </svg>
  );
}

// ------------------------------------------------------------
// VELVET RIFT RADIO — the studio.
// ------------------------------------------------------------
export function RadioStudioArt({ playing = false }) {
  return (
    <svg viewBox="0 0 1120 550" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="studioWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123a4a" />
          <stop offset="100%" stopColor="#0b2b3a" />
        </linearGradient>
      </defs>
      <rect width="1120" height="550" fill="url(#studioWall)" />
      {/* left margin: vinyl crates */}
      <g>
        {[0, 1].map((r) => (
          <g key={r}>
            <rect x="22" y={300 + r * 84} width="118" height="72" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
            {[0, 1, 2, 3, 4].map((c) => (
              <rect key={c} x={32 + c * 21} y={310 + r * 84} width="15" height="52" fill={["#ff4fd8", "#2ee6a8", "#ffd94d", "#7b2ff7", "#ff7ac3"][(c + r) % 5]} stroke="#12081f" strokeWidth="1.4" transform={`rotate(${c % 2 ? 3 : -3} ${40 + c * 21} ${336 + r * 84})`} />
            ))}
          </g>
        ))}
        <text x="81" y="486" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#cdbcf0">the crates</text>
        <text x="81" y="262" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#2ee6a8">deep cuts</text>
      </g>
      {/* right margin: listener mail board + couch */}
      <g>
        <rect x="968" y="120" width="130" height="150" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="980" y="134" width="48" height="36" fill="#efe7ff" transform="rotate(-3 1004 152)" />
        <rect x="1036" y="138" width="48" height="36" fill="#ffe9a8" transform="rotate(2 1060 156)" />
        <rect x="1002" y="186" width="56" height="40" fill="#ffd7f2" transform="rotate(-1 1030 206)" />
        <g fill="#ff4fd8">
          <circle cx="1004" cy="138" r="4" />
          <circle cx="1060" cy="142" r="4" />
          <circle cx="1030" cy="190" r="4" />
        </g>
        <g stroke="#6b5b95" strokeWidth="1.6">
          <path d="M986 150 h36 M986 160 h28 M1042 154 h36 M1042 164 h26 M1010 202 h40 M1010 212 h30" />
        </g>
        <text x="1033" y="296" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#ffd94d">listener mail</text>
        {/* couch */}
        <rect x="962" y="392" width="140" height="52" rx="12" fill="#3b1470" stroke="#2ee6a8" strokeWidth="2.5" />
        <rect x="952" y="408" width="26" height="40" rx="10" fill="#241047" stroke="#2ee6a8" strokeWidth="2" />
        <rect x="1086" y="408" width="26" height="40" rx="10" fill="#241047" stroke="#2ee6a8" strokeWidth="2" />
        <rect x="982" y="402" width="44" height="30" rx="8" fill="#7b2ff7" opacity="0.8" />
        <rect x="1036" y="402" width="44" height="30" rx="8" fill="#ff4fd8" opacity="0.7" />
        <text x="1032" y="472" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#cdbcf0">the listening couch</text>
      </g>
      <g transform="translate(160 0)">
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
      {/* ON AIR sign — Phase 8: it's a switch. Flip it and the
          signal follows you everywhere. */}
      <g>
        {playing && <rect x="300" y="34" width="200" height="76" fill="#ff4fd8" opacity="0.16" className="art-glow-pulse" />}
        <rect x="310" y="44" width="180" height="56" fill="#12081f" stroke={playing ? "#ff4fd8" : "#6b5b95"} strokeWidth="3" />
        <text x="400" y="82" textAnchor="middle" fontFamily="'Press Start 2P', monospace" fontSize="22" fill={playing ? "#ff4fd8" : "#6b5b95"} className={playing ? "art-flicker" : undefined}>
          ON AIR
        </text>
        {/* the switch lever */}
        <rect x="502" y="52" width="16" height="40" fill="#241047" stroke="#ffd94d" strokeWidth="2" />
        <circle cx="510" cy={playing ? 60 : 84} r="8" fill={playing ? "#2ee6a8" : "#ff4fd8"} stroke="#12081f" strokeWidth="1.6" />
        <text x="510" y="112" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="14" fill="#cdbcf0">{playing ? "ON" : "flip me"}</text>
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
        <text x="400" y="470" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#6b5b95">the DJ chair — mic warm, name in the static</text>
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
      <rect x="-160" y="480" width="1120" height="70" fill="#06121f" />
      <text x="400" y="524" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="20" fill="#2ee6a8">
        signal: imaginary but immaculate
      </text>
      </g>
    </svg>
  );
}

// ------------------------------------------------------------
// SPAWN POINT — arrival plaza with the Portals doorway.
// ------------------------------------------------------------
export function SpawnPlazaArt() {
  return (
    <svg viewBox="0 0 1280 550" preserveAspectRatio="xMidYMid slice" focusable="false">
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
      <rect width="1280" height="550" fill="url(#spawnSky)" />
      <WideStars span={1280} seed={6} />
      {/* plaza floor, full width */}
      <rect y="448" width="1280" height="102" fill="#160833" />
      <g fill="#3b1470" opacity="0.75">
        <ellipse cx="640" cy="486" rx="180" ry="20" />
        <ellipse cx="150" cy="510" rx="110" ry="14" />
        <ellipse cx="1130" cy="510" rx="110" ry="14" />
      </g>
      {/* left margin: telescope + bench */}
      <g>
        <path d="M96 448 L76 372 M96 448 L118 372 M96 448 L96 384" stroke="#8a6d00" strokeWidth="5" />
        <g transform="rotate(-24 96 360)">
          <rect x="56" y="348" width="86" height="22" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
          <rect x="134" y="352" width="16" height="14" fill="#2ee6a8" />
          <circle cx="56" cy="359" r="7" fill="#b98cff" />
        </g>
        <path d="M150 300 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#fff7d6" className="art-glow-pulse" />
        <text x="96" y="492" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#cdbcf0">the telescope</text>
        <rect x="150" y="452" width="96" height="9" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
        <rect x="158" y="461" width="9" height="20" fill="#241047" />
        <rect x="230" y="461" width="9" height="20" fill="#241047" />
      </g>
      {/* right margin: the mailbox + the path out */}
      <g>
        <rect x="1136" y="392" width="9" height="62" fill="#3b1470" stroke="#ffd94d" strokeWidth="1.6" />
        <path d="M1108 392 v-26 a32 20 0 0 1 64 0 v26 Z" fill="#241047" stroke="#ffd94d" strokeWidth="2.5" />
        <rect x="1164" y="352" width="6" height="26" fill="#ff4fd8" />
        <path d="M1170 352 h18 l-5 6 5 6 h-18 Z" fill="#ff4fd8" className="art-glow-pulse" />
        <rect x="1118" y="382" width="44" height="10" fill="#12081f" stroke="#ffd94d" strokeWidth="1.4" />
        <text x="1140" y="492" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill="#cdbcf0">the mailbox</text>
        <path d="M1180 550 L1230 448 h40 L1240 550 Z" fill="#241047" opacity="0.8" />
        <path d="M1216 540 L1240 458" stroke="#ffd94d" strokeWidth="3" strokeDasharray="10 10" opacity="0.6" />
      </g>
      <g transform="translate(240 0)">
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
      {/* plaza floor details */}
      <g fill="#3b1470" opacity="0.75">
        <ellipse cx="400" cy="486" rx="180" ry="20" />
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
      </g>
    </svg>
  );
}
