// ============================================================
// NoxSprite — emo vampire who RUNS the Rift Café (Mikachu
// canon Dec 22, 2026): Marceline-inspired, original design.
// Long black hair w/ purple + red streaks, pale lavender
// skin, cute fang grin (CUTE, never scary — house rule),
// bass guitar, floating pose energy, black/purple/red.
// 6 expressions + anime reactions: sleepy neutral,
// music-note happy, star-eyes excited, blush shy,
// thinking …, startled ! + sweat.
// ============================================================

const SKIN = "#cdb8d9";
const SKIN_SHADE = "#b39cc4";
const HAIR = "#17101f";
const HAIR_HI = "#3a2450";
const STREAK_PURPLE = "#8b5cf6";
const STREAK_RED = "#e23a5e";
const TOP = "#241a30";
const FLANNEL = "#7a1f33";
const FLANNEL_DARK = "#5c1626";
const RED = "#e23a5e";
const PURPLE = "#8b5cf6";
const GOLD = "#ffd94d";
const LIP = "#8e2a4a";
const EYE = "#5c1626";

function Star({ x, y, r = 10, fill = GOLD, opacity = 1 }) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const ang = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${x + rad * Math.cos(ang)},${y + rad * Math.sin(ang)}`);
  }
  return <polygon points={pts.join(" ")} fill={fill} opacity={opacity} />;
}

function Note({ x, y, s = 1, fill = PURPLE, opacity = 1, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity} fill={fill}>
      <ellipse cx="0" cy="14" rx="7" ry="5" transform="rotate(-18 0 14)" />
      <rect x="5.5" y="-14" width="3" height="28" rx="1.5" />
      <path d="M8.5 -14 q12 3 10 14 q-2 -8 -10 -9 Z" />
    </g>
  );
}

// Cute fangs: two tiny rounded triangles peeking from the
// upper lip. Adorable, not scary. Non-negotiable.
function Fangs({ y = 202, spread = 15 }) {
  return (
    <g fill="#fff8ee">
      <path d={`M${180 - spread - 5} ${y} h10 l-5 11 Z`} />
      <path d={`M${180 + spread - 5} ${y} h10 l-5 11 Z`} />
    </g>
  );
}

// Tiny helpers from Nox's realm (Mikachu canon Dec 22):
// cute, loyal, extremely small. One carries a tray, one a
// cup, one runs the world's smallest spotlight.
function TinyHelper({ x, y, s = 1, kind = "cup", flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* bat wings */}
      <path d="M-6 0 q-16 -10 -22 2 q7 1 8 6 q6 -7 14 -4 Z" fill="#3a2450" />
      <path d="M6 0 q16 -10 22 2 q-7 1 -8 6 q-6 -7 -14 -4 Z" fill="#3a2450" />
      {/* round body */}
      <circle cx="0" cy="2" r="11" fill="#8b5cf6" />
      <circle cx="0" cy="5" r="7.5" fill="#cdb8d9" />
      {/* ears */}
      <path d="M-8 -6 L-13 -15 L-3 -10 Z" fill="#8b5cf6" />
      <path d="M8 -6 L13 -15 L3 -10 Z" fill="#8b5cf6" />
      {/* face: dot eyes + tiny fang */}
      <circle cx="-3.5" cy="1" r="1.7" fill="#241207" />
      <circle cx="3.5" cy="1" r="1.7" fill="#241207" />
      <path d="M-3 6 Q0 8.5 3 6" stroke="#5c1626" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M1 7.4 h3 l-1.5 3.4 Z" fill="#fff8ee" />
      <ellipse cx="-6.5" cy="5" rx="3" ry="1.8" fill="#ff7d9c" opacity="0.8" />
      <ellipse cx="6.5" cy="5" rx="3" ry="1.8" fill="#ff7d9c" opacity="0.8" />
      {kind === "cup" && (
        <g>
          <rect x="9" y="4" width="10" height="8" rx="2" fill="#e23a5e" />
          <path d="M19 6 q5 1 4 4 q-1 3 -5 2" stroke="#e23a5e" strokeWidth="2" fill="none" />
          <path d="M13 0 q2 -4 0 -7" stroke="#cdbcf0" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
      )}
      {kind === "tray" && (
        <g>
          <ellipse cx="-15" cy="8" rx="11" ry="2.6" fill="#ffd94d" />
          <rect x="-19" y="0" width="8" height="7" rx="1.6" fill="#2ee6a8" />
        </g>
      )}
      {kind === "spotlight" && (
        <g>
          <path d="M10 2 L34 16 L30 24 L8 10 Z" fill="#ffd94d" opacity="0.35" />
          <rect x="6" y="-2" width="8" height="9" rx="2" fill="#241a30" />
          <circle cx="12" cy="2.5" r="2.6" fill="#ffd94d" />
        </g>
      )}
    </g>
  );
}

export default function NoxSprite({ expr = "neutral", flustered = false }) {
  const blush =
    expr === "shy" || flustered ? 0.8 : expr === "happy" || expr === "excited" ? 0.45 : 0.25;

  const eyes = (() => {
    if (expr === "excited") {
      return (
        <g>
          <Star x={146} y={158} r={17} fill={RED} />
          <Star x={214} y={158} r={17} fill={RED} />
          <circle cx="146" cy="158" r="3.4" fill="#ffe3ec" />
          <circle cx="214" cy="158" r="3.4" fill="#ffe3ec" />
        </g>
      );
    }
    if (expr === "happy" || expr === "shy") {
      return (
        <g stroke="#241207" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M126 162 Q146 144 166 162" />
          <path d="M194 162 Q214 144 234 162" />
          <path d="M126 162 l-9 -6 M234 162 l9 -6" strokeWidth="4" />
        </g>
      );
    }
    const look = expr === "thinking" ? { dx: 7, dy: -4 } : { dx: 0, dy: 2 };
    const wide = expr === "startled" ? 1.25 : 1;
    const sleepy = expr === "neutral";
    return (
      <g>
        {[146, 214].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy={158} rx={15 * wide} ry={17 * wide} fill="#fff8ee" />
            <circle cx={cx + look.dx} cy={160 + look.dy} r={8.5 * wide} fill={EYE} />
            <circle cx={cx + look.dx} cy={160 + look.dy} r={4.2 * wide} fill="#2a0a14" />
            <circle cx={cx + look.dx - 3} cy={155 + look.dy} r="2.6" fill="#ffffff" />
            {/* winged liner lashes */}
            <path
              d={`M${cx - 16} 150 Q${cx} 136 ${cx + 16} 150`}
              stroke="#17101f"
              strokeWidth="5.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={`M${cx + (cx < 180 ? -16 : 16)} 150 l${cx < 180 ? -11 : 11} -8`}
              stroke="#17101f"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {sleepy && (
              // sleepy half-lids: she's been awake for centuries
              <path
                d={`M${cx - 16} 148 Q${cx} 158 ${cx + 16} 148 L${cx + 16} 138 Q${cx} 130 ${cx - 16} 138 Z`}
                fill={SKIN}
                opacity="0.92"
              />
            )}
          </g>
        ))}
      </g>
    );
  })();

  const brows = (() => {
    const y = expr === "startled" || expr === "excited" ? 124 : expr === "thinking" ? 130 : 128;
    const tilt = expr === "thinking" ? "M126 134 Q146 124 166 130 M194 126 Q214 120 234 128" : null;
    return (
      <path
        d={tilt || `M126 ${y + 4} Q146 ${y - 5} 166 ${y + 4} M194 ${y + 4} Q214 ${y - 5} 234 ${y + 4}`}
        stroke={HAIR}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    );
  })();

  const mouth = (() => {
    switch (expr) {
      case "excited":
        // soft open smile + tiny fangs, NO scary teeth
        return (
          <g>
            <path d="M156 196 Q180 228 204 196 Q180 207 156 196 Z" fill="#5c1626" />
            <path d="M166 210 Q180 220 194 210 Q180 215 166 210 Z" fill="#e56b8c" />
            <Fangs y={199} spread={16} />
            <path d="M156 196 Q180 207 204 196" stroke={LIP} strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
        );
      case "happy":
        return (
          <g>
            <path d="M158 198 Q180 218 202 198" stroke={LIP} strokeWidth="5" fill="none" strokeLinecap="round" />
            <Fangs y={203} spread={14} />
          </g>
        );
      case "shy":
        return (
          <g>
            <path d="M168 202 Q180 211 192 201" stroke={LIP} strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <Fangs y={204} spread={9} />
          </g>
        );
      case "startled":
        return (
          <g>
            <ellipse cx="180" cy="205" rx="9" ry="12" fill="#5c1626" stroke={LIP} strokeWidth="3" />
            <Fangs y={196} spread={8} />
          </g>
        );
      case "thinking":
        return (
          <g>
            <path d="M168 206 Q182 200 194 205" stroke={LIP} strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <Fangs y={204} spread={10} />
          </g>
      );
      default:
        // sleepy smirk, one fang energy
        return (
          <g>
            <path d="M162 200 Q182 213 198 198" stroke={LIP} strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <Fangs y={203} spread={13} />
          </g>
        );
    }
  })();

  return (
    <svg
      className="cafe-sprite nox-sprite"
      viewBox="0 0 360 430"
      role="img"
      aria-label={`Nox, ${expr}`}
    >
      {/* floating shadow — she hovers, obviously */}
      <ellipse cx="180" cy="418" rx="86" ry="10" fill="#000000" opacity="0.35" />
      <g transform="rotate(-2.5 180 230)">
        {/* back hair mass, long + wavy */}
        <path
          d="M180 30 C92 30 60 104 66 196 C70 262 52 330 74 396 L286 396 C308 330 290 262 294 196 C300 104 268 30 180 30 Z"
          fill={HAIR}
        />
        {/* purple + red streaks in back hair */}
        <path d="M92 120 C84 210 88 300 78 380 L98 380 C96 290 98 200 106 132 Z" fill={STREAK_PURPLE} opacity="0.85" />
        <path d="M262 110 C272 200 268 300 280 384 L260 384 C260 292 254 198 248 124 Z" fill={STREAK_RED} opacity="0.8" />
        {/* body: black top + red flannel overshirt */}
        <path d="M100 414 C100 340 126 298 180 298 C234 298 260 340 260 414 Z" fill={TOP} />
        <path d="M100 414 C100 340 126 298 156 292 L150 414 Z" fill={FLANNEL} />
        <path d="M260 414 C260 340 234 298 204 292 L210 414 Z" fill={FLANNEL} />
        <path d="M100 414 C100 340 126 298 156 292 L153 340 L104 352 Z" fill={FLANNEL_DARK} opacity="0.7" />
        <path d="M260 414 C260 340 234 298 204 292 L207 340 L256 352 Z" fill={FLANNEL_DARK} opacity="0.7" />
        {/* crescent moon tee print */}
        <path d="M192 344 a17 17 0 1 1 -12 -28 a13.5 13.5 0 1 0 12 28 Z" fill={GOLD} opacity="0.92" />
        {/* neck + face */}
        <rect x="156" y="248" width="48" height="62" rx="16" fill={SKIN_SHADE} />
        <ellipse cx="180" cy="168" rx="76" ry="88" fill={SKIN} />
        {/* pointy vampire ears */}
        <path d="M106 158 L66 128 L92 192 Z" fill={SKIN} />
        <path d="M254 158 L294 128 L268 192 Z" fill={SKIN} />
        <path d="M100 160 L78 142 L92 180 Z" fill={SKIN_SHADE} opacity="0.8" />
        <path d="M260 160 L282 142 L268 180 Z" fill={SKIN_SHADE} opacity="0.8" />
        {/* tiny bat earring */}
        <g fill={HAIR}>
          <circle cx="88" cy="198" r="4" />
          <path d="M88 198 q-14 -8 -20 2 q8 1 9 6 q5 -6 11 -4 Z" />
          <path d="M88 198 q14 -8 20 2 q-8 1 -9 6 q-5 -6 -11 -4 Z" />
        </g>
        {/* front hair: emo swoop fringe */}
        <path
          d="M100 176 C92 82 130 40 182 40 C234 40 268 84 260 176 C252 118 228 92 196 92 C150 92 116 122 100 176 Z"
          fill={HAIR}
        />
        <path d="M104 168 C140 104 196 84 252 104 C214 76 150 82 118 128 C106 144 102 156 104 168 Z" fill={HAIR_HI} opacity="0.85" />
        {/* fringe streak */}
        <path d="M128 96 C150 70 186 60 214 68 C186 72 156 84 138 106 Z" fill={STREAK_PURPLE} opacity="0.9" />
        {/* side hair strands */}
        <path d="M102 150 C94 232 98 304 86 362 L122 362 C116 294 118 222 124 168 Z" fill={HAIR} />
        <path d="M258 150 C266 232 262 304 274 362 L238 362 C244 294 242 222 236 168 Z" fill={HAIR} />
        {/* choker with crescent */}
        <rect x="150" y="272" width="60" height="11" rx="5.5" fill={HAIR} />
        <path d="M186 292 a8 8 0 1 1 -6 -13 a6.5 6.5 0 1 0 6 13 Z" fill={GOLD} />
        {/* blush */}
        <ellipse cx="126" cy="192" rx="17" ry="9" fill="#ff7d9c" opacity={blush} />
        <ellipse cx="234" cy="192" rx="17" ry="9" fill="#ff7d9c" opacity={blush} />
        {brows}
        {eyes}
        {/* nose */}
        <path d="M180 176 Q186 188 179 193" stroke={SKIN_SHADE} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {mouth}
        {/* bass guitar, slung diagonal */}
        <g transform="rotate(24 180 370)">
          <rect x="238" y="238" width="17" height="150" rx="6" fill="#3a2415" />
          <rect x="234" y="216" width="25" height="34" rx="7" fill={HAIR} />
          <circle cx="241" cy="226" r="3" fill={GOLD} />
          <circle cx="252" cy="226" r="3" fill={GOLD} />
          <circle cx="241" cy="240" r="3" fill={GOLD} />
          <circle cx="252" cy="240" r="3" fill={GOLD} />
          <path
            d="M196 340 C160 340 138 368 142 396 C145 420 168 434 196 432 C228 430 252 414 250 388 C248 364 230 340 196 340 Z"
            fill={RED}
          />
          <path
            d="M196 340 C160 340 138 368 142 396 C145 420 168 434 196 432 L196 340 Z"
            fill="#b81f42"
            opacity="0.75"
          />
          <ellipse cx="204" cy="384" rx="17" ry="12" fill="#2a0a14" />
          <g stroke="#ffe3ec" strokeWidth="1.6" opacity="0.9">
            <path d="M242 250 L188 404" />
            <path d="M247 250 L196 406" />
            <path d="M252 250 L204 404" />
          </g>
          <Star x={168} y={366} r={9} fill={GOLD} />
        </g>
        {/* hands on the bass */}
        <circle cx="238" cy="318" r="14" fill={SKIN} />
        <circle cx="146" cy="398" r="14" fill={SKIN} />
        {/* tiny helpers from her realm */}
        <g className={expr === "excited" || expr === "happy" ? "cafe-sprite-sparkles" : undefined}>
          <TinyHelper x={52} y={286} s={1.05} kind="tray" />
          <TinyHelper x={312} y={272} s={0.95} kind="cup" flip />
          <TinyHelper x={296} y={352} s={0.85} kind="spotlight" flip />
        </g>
        {/* anime reactions */}
        {(expr === "happy" || expr === "excited") && (
          <g className="cafe-sprite-sparkles">
            <Note x={58} y={118} s={1.15} fill={PURPLE} />
            <Note x={306} y={96} s={0.95} fill={RED} flip />
            <Note x={318} y={190} s={0.8} fill={GOLD} />
            <Note x={44} y={216} s={0.75} fill={RED} flip />
          </g>
        )}
        {expr === "excited" && (
          <g className="cafe-sprite-sparkles">
            <Star x={76} y={70} r={11} />
            <Star x={292} y={60} r={9} fill={PURPLE} />
          </g>
        )}
        {(expr === "shy" || expr === "startled") && (
          <path
            d="M284 128 q12 20 0 30 q-12 -10 0 -30"
            fill="#9fe8ff"
            opacity="0.95"
            className="cafe-sprite-sweat"
          />
        )}
        {expr === "thinking" && (
          <text x="284" y="116" fontFamily="'VT323', monospace" fontSize="44" fill={GOLD}>
            …
          </text>
        )}
        {expr === "startled" && (
          <text x="288" y="122" fontFamily="'Press Start 2P', monospace" fontSize="34" fill={GOLD}>
            !
          </text>
        )}
        {(expr === "shy" || flustered) && (
          <g fill="#ff7d9c" className="cafe-sprite-hearts">
            <path d="M62 150 c-8 -12 -28 -4 -24 10 c3 11 16 16 24 24 c8 -8 21 -13 24 -24 c4 -14 -16 -22 -24 -10" />
            <path d="M302 238 c-6 -9 -21 -3 -18 8 c2 8 12 12 18 18 c6 -6 16 -10 18 -18 c3 -11 -12 -17 -18 -8" opacity="0.85" />
          </g>
        )}
      </g>
    </svg>
  );
}
