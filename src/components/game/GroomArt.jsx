// ============================================================
// SNIPS & SPELLS art — pixel-flavored SVG scenes + sprites.
// Salon (Ri), Butter Van (Kat + Romeo driving), Zion on aura
// duty (13 now — gray muzzle, birthday bandana), and one
// cute critter system for the magical clientele. Romeo the
// humanoid bearded dragon drives, assists, and bathes; Luna
// & Romeo (the originals) watch from the framed photo on
// the salon wall — memorial, always.
// ============================================================

function Eyes({ x1, x2, y, mood }) {
  if (mood === "happy") {
    return (
      <g stroke="#241733" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d={`M ${x1 - 5} ${y} Q ${x1} ${y - 6} ${x1 + 5} ${y}`} />
        <path d={`M ${x2 - 5} ${y} Q ${x2} ${y - 6} ${x2 + 5} ${y}`} />
      </g>
    );
  }
  if (mood === "worried") {
    return (
      <g fill="#241733">
        <circle cx={x1} cy={y} r="3.2" />
        <circle cx={x2} cy={y} r="3.2" />
        <path d={`M ${x1 - 6} ${y - 8} L ${x1 + 5} ${y - 5}`} stroke="#241733" strokeWidth="2.4" strokeLinecap="round" />
        <path d={`M ${x2 + 6} ${y - 8} L ${x2 - 5} ${y - 5}`} stroke="#241733" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g fill="#241733">
      <circle cx={x1} cy={y} r="3.4" />
      <circle cx={x2} cy={y} r="3.4" />
      <circle cx={x1 + 1.2} cy={y - 1.2} r="1.1" fill="#fff" />
      <circle cx={x2 + 1.2} cy={y - 1.2} r="1.1" fill="#fff" />
    </g>
  );
}

function Mouth({ x, y, mood }) {
  if (mood === "happy") {
    return <path d={`M ${x - 7} ${y} Q ${x} ${y + 7} ${x + 7} ${y}`} stroke="#241733" strokeWidth="2.6" fill="none" strokeLinecap="round" />;
  }
  if (mood === "worried") {
    return <path d={`M ${x - 5} ${y + 2} Q ${x} ${y - 2} ${x + 5} ${y + 2}`} stroke="#241733" strokeWidth="2.4" fill="none" strokeLinecap="round" />;
  }
  return <path d={`M ${x - 4} ${y} Q ${x} ${y + 3} ${x + 4} ${y}`} stroke="#241733" strokeWidth="2.4" fill="none" strokeLinecap="round" />;
}

function Blush({ x1, x2, y }) {
  return (
    <g fill="#ff9db8" opacity="0.55">
      <ellipse cx={x1} cy={y} rx="6" ry="3.4" />
      <ellipse cx={x2} cy={y} rx="6" ry="3.4" />
    </g>
  );
}

const SPECIES = {
  dragon: (p, mood) => (
    <g>
      <path d="M168 118 Q 214 108 222 76 Q 196 92 178 96 Z" fill={p.accent} opacity="0.9" />
      <path d="M74 118 Q 34 106 28 78 Q 52 92 66 96 Z" fill={p.accent} opacity="0.9" />
      <path d="M176 140 Q 216 146 226 128 Q 232 152 206 158 Q 186 160 176 150 Z" fill={p.body} />
      <ellipse cx="122" cy="126" rx="52" ry="40" fill={p.body} />
      <ellipse cx="122" cy="134" rx="30" ry="28" fill={p.belly} />
      <path d="M102 122 h40 M100 134 h44 M104 146 h36" stroke={p.body} strokeWidth="3" opacity="0.5" />
      <circle cx="122" cy="74" r="34" fill={p.body} />
      <path d="M98 48 L90 28 L106 40 Z" fill={p.accent} />
      <path d="M146 48 L154 28 L138 40 Z" fill={p.accent} />
      <ellipse cx="122" cy="86" rx="16" ry="11" fill={p.belly} />
      <circle cx="116" cy="83" r="2" fill="#241733" />
      <circle cx="128" cy="83" r="2" fill="#241733" />
      <Eyes x1={108} x2={136} y={70} mood={mood} />
      <Mouth x={122} y={92} mood={mood} />
      <Blush x1={96} x2={148} y={82} />
      <path d="M108 44 l5 -8 5 8 M126 44 l5 -8 5 8" stroke={p.accent} strokeWidth="3" fill="none" />
      <ellipse cx="92" cy="162" rx="12" ry="6" fill={p.body} />
      <ellipse cx="152" cy="162" rx="12" ry="6" fill={p.body} />
    </g>
  ),
  slime: (p, mood) => (
    <g>
      <path d="M120 34 C 168 34 196 84 196 122 C 196 152 164 166 120 166 C 76 166 44 152 44 122 C 44 84 72 34 120 34 Z" fill={p.body} opacity="0.92" />
      <path d="M120 48 C 152 48 176 86 178 116 C 150 100 92 100 64 118 C 68 84 88 48 120 48 Z" fill={p.belly} opacity="0.55" />
      <ellipse cx="88" cy="70" rx="14" ry="8" fill="#fff" opacity="0.5" transform="rotate(-24 88 70)" />
      <Eyes x1={102} x2={138} y={108} mood={mood} />
      <Mouth x={120} y={122} mood={mood} />
      <Blush x1={82} x2={158} y={120} />
      <path d="M120 34 q4 -12 14 -14" stroke={p.accent} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="137" cy="19" r="5" fill={p.accent} />
    </g>
  ),
  unicorn: (p, mood) => (
    <g>
      <path d="M60 150 Q 40 110 58 84 L 84 96 Q 74 124 82 150 Z" fill="#9b4dff" />
      <ellipse cx="118" cy="122" rx="56" ry="34" fill={p.body} />
      <rect x="82" y="140" width="12" height="26" rx="5" fill={p.body} />
      <rect x="104" y="140" width="12" height="26" rx="5" fill={p.body} />
      <rect x="138" y="140" width="12" height="26" rx="5" fill={p.body} />
      <rect x="158" y="140" width="12" height="26" rx="5" fill={p.body} />
      <path d="M150 104 Q 158 66 176 52 L 196 64 Q 182 88 180 108 Z" fill={p.body} />
      <ellipse cx="188" cy="66" rx="20" ry="15" fill={p.body} transform="rotate(24 188 66)" />
      <path d="M176 40 L186 12 L194 40 Z" fill={p.accent} />
      <path d="M150 100 Q 140 62 158 44 Q 166 66 164 92 Q 172 66 184 54 Q 182 84 176 100 Z" fill="#9b4dff" />
      <path d="M160 48 l-4 -12 10 6 Z" fill={p.body} />
      <Eyes x1={182} x2={196} y={62} mood={mood} />
      <circle cx="200" cy="74" r="2.2" fill="#241733" />
      <Mouth x={194} y={80} mood={mood} />
      <Blush x1={172} x2={206} y={74} />
      <path d="M96 100 l3 6 6 1 -4 4 1 6 -6 -3 -5 3 1 -6 -4 -4 6 -1 Z" fill={p.accent} />
    </g>
  ),
  ghostdog: (p, mood) => (
    <g opacity="0.94">
      <path d="M120 36 C 162 36 186 66 186 104 L 186 140 q-10 -10 -20 0 q-10 -10 -20 0 q-10 -10 -20 0 q-10 -10 -20 0 q-10 -10 -20 0 q-10 -10 -20 0 q-10 -10 -20 0 L 54 104 C 54 66 78 36 120 36 Z" fill={p.body} />
      <path d="M62 62 q-16 26 -6 48 q12 -6 14 -26 Z" fill={p.body} />
      <path d="M178 62 q16 26 6 48 q-12 -6 -14 -26 Z" fill={p.body} />
      <ellipse cx="120" cy="102" rx="20" ry="14" fill={p.belly} />
      <ellipse cx="120" cy="96" rx="7" ry="5" fill="#241733" />
      <Eyes x1={100} x2={140} y={82} mood={mood} />
      <Mouth x={120} y={108} mood={mood} />
      <Blush x1={84} x2={156} y={96} />
      <circle cx="120" cy="52" r="4" fill={p.accent} opacity="0.8" />
    </g>
  ),
  cerberus: (p, mood) => {
    const head = (cx, cy, s = 1) => (
      <g transform={`translate(${cx} ${cy}) scale(${s})`}>
        <path d="M-18 -14 L-24 -32 L-8 -22 Z" fill={p.body} />
        <path d="M18 -14 L24 -32 L8 -22 Z" fill={p.body} />
        <circle cx="0" cy="0" r="24" fill={p.body} />
        <ellipse cx="0" cy="10" rx="12" ry="8" fill={p.belly} />
        <ellipse cx="0" cy="6" rx="5" ry="3.6" fill="#241733" />
        <Eyes x1={-9} x2={9} y={-4} mood={mood} />
        <Mouth x={0} y={14} mood={mood} />
      </g>
    );
    return (
      <g>
        <path d="M186 128 Q 222 118 224 92" stroke={p.body} strokeWidth="10" fill="none" strokeLinecap="round" />
        <ellipse cx="120" cy="128" rx="58" ry="34" fill={p.body} />
        <rect x="84" y="146" width="13" height="22" rx="5" fill={p.body} />
        <rect x="110" y="146" width="13" height="22" rx="5" fill={p.body} />
        <rect x="140" y="146" width="13" height="22" rx="5" fill={p.body} />
        <rect x="162" y="146" width="13" height="22" rx="5" fill={p.body} />
        {head(66, 84, 0.92)}
        {head(120, 70, 1.05)}
        {head(174, 84, 0.92)}
        <path d="M120 30 l3 6 6 1 -4 4 1 6 -6 -3 -5 3 1 -6 -4 -4 6 -1 Z" fill={p.accent} />
      </g>
    );
  },
  phoenix: (p, mood) => (
    <g>
      <path d="M96 130 Q 70 160 44 166 Q 66 138 84 120 Z" fill="#e8542e" />
      <path d="M112 136 Q 100 168 78 176 Q 92 146 100 128 Z" fill={p.accent} />
      <path d="M128 136 Q 128 168 112 178 Q 116 146 118 128 Z" fill="#ff9d5c" />
      <path d="M144 130 Q 156 158 178 164 Q 156 138 150 120 Z" fill="#e8542e" />
      <ellipse cx="120" cy="112" rx="40" ry="34" fill={p.body} />
      <ellipse cx="120" cy="120" rx="22" ry="22" fill={p.belly} />
      <path d="M84 100 Q 58 88 52 62 Q 78 70 90 86 Z" fill="#e8542e" />
      <path d="M156 100 Q 182 88 188 62 Q 162 70 150 86 Z" fill="#e8542e" />
      <circle cx="120" cy="66" r="26" fill={p.body} />
      <path d="M104 46 q-4 -18 6 -26 q4 12 10 16 q2 -14 10 -20 q4 12 8 18 q8 -8 14 -8 q-6 12 -14 18" fill={p.accent} />
      <path d="M112 74 L120 86 L128 74 Z" fill="#ffb347" />
      <Eyes x1={108} x2={132} y={64} mood={mood} />
      <Blush x1={96} x2={144} y={76} />
      <path d="M60 150 q6 4 12 0 M180 140 q6 4 12 0" stroke={p.accent} strokeWidth="3" fill="none" opacity="0.7" />
    </g>
  ),
  kappa: (p, mood) => (
    <g>
      <ellipse cx="120" cy="128" rx="56" ry="38" fill="#3d7a4d" />
      <path d="M76 118 Q 120 96 164 118 Q 120 132 76 118 Z" fill="#2f613d" />
      <path d="M96 112 l8 10 M120 106 v12 M144 112 l-8 10" stroke="#2f613d" strokeWidth="3" />
      <ellipse cx="120" cy="140" rx="30" ry="20" fill={p.belly} />
      <circle cx="120" cy="76" r="30" fill={p.body} />
      <ellipse cx="120" cy="50" rx="20" ry="7" fill="#7be8c3" />
      <ellipse cx="120" cy="49" rx="15" ry="4.4" fill="#bff5e4" />
      <path d="M100 50 q20 -10 40 0" stroke="#2f613d" strokeWidth="3" fill="none" />
      <path d="M108 88 L120 98 L132 88 Z" fill="#ffb347" />
      <Eyes x1={106} x2={134} y={74} mood={mood} />
      <Blush x1={94} x2={146} y={86} />
      <path d="M66 128 q-16 8 -20 22 M174 128 q16 8 20 22" stroke={p.body} strokeWidth="9" fill="none" strokeLinecap="round" />
      <ellipse cx="92" cy="164" rx="12" ry="5" fill={p.body} />
      <ellipse cx="148" cy="164" rx="12" ry="5" fill={p.body} />
    </g>
  ),
  griffin: (p, mood) => (
    <g>
      <path d="M64 108 Q 34 84 36 48 Q 62 64 76 88 Z" fill="#b98cff" />
      <path d="M176 108 Q 206 84 204 48 Q 178 64 164 88 Z" fill="#b98cff" />
      <ellipse cx="120" cy="126" rx="54" ry="34" fill={p.body} />
      <rect x="86" y="146" width="12" height="22" rx="5" fill={p.body} />
      <rect x="108" y="146" width="12" height="22" rx="5" fill={p.body} />
      <rect x="138" y="146" width="12" height="22" rx="5" fill={p.body} />
      <rect x="158" y="146" width="12" height="22" rx="5" fill={p.body} />
      <path d="M176 140 Q 210 138 216 116" stroke={p.body} strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="216" cy="112" r="7" fill="#8a5a3b" />
      <circle cx="120" cy="74" r="30" fill="#f5e6c8" />
      <path d="M94 58 q-6 -14 4 -22 q4 10 12 14 M146 58 q6 -14 -4 -22 q-4 10 -12 14" fill="#f5e6c8" />
      <path d="M110 84 L120 98 L130 84 Z" fill="#ffb347" />
      <path d="M104 96 q16 10 32 0 l-4 14 q-12 6 -24 0 Z" fill={p.accent} />
      <Eyes x1={108} x2={132} y={70} mood={mood} />
      <path d="M100 58 q8 -4 14 0 M126 58 q8 -4 14 0" stroke="#241733" strokeWidth="2.4" fill="none" />
    </g>
  ),
  noodle: (p, mood) => (
    <g>
      <path d="M36 148 Q 84 118 120 140 Q 156 162 196 138" stroke={p.body} strokeWidth="26" fill="none" strokeLinecap="round" />
      <path d="M36 148 Q 84 118 120 140 Q 156 162 196 138" stroke={p.belly} strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M196 138 Q 214 116 202 96" stroke={p.body} strokeWidth="24" fill="none" strokeLinecap="round" />
      <circle cx="198" cy="84" r="26" fill={p.body} />
      <path d="M182 64 L174 46 L190 54 Z" fill={p.accent} />
      <path d="M212 62 L222 44 L228 62 Z" fill={p.accent} />
      <path d="M176 88 q-18 2 -26 12 M220 88 q18 2 26 12" stroke={p.accent} strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d="M70 124 l4 -12 6 10 M120 128 l4 -12 6 10 M168 140 l4 -12 6 10" stroke={p.accent} strokeWidth="3.4" fill="none" />
      <Eyes x1={188} x2={208} y={82} mood={mood} />
      <Mouth x={198} y={96} mood={mood} />
      <Blush x1={176} x2={220} y={92} />
      <circle cx="198" cy="58" r="5" fill="#fff" opacity="0.9" />
    </g>
  ),
  bat: (p, mood) => (
    <g>
      <path d="M84 96 Q 40 70 24 96 Q 44 104 40 122 Q 58 116 66 130 Q 76 112 88 112 Z" fill="#4a3566" />
      <path d="M156 96 Q 200 70 216 96 Q 196 104 200 122 Q 182 116 174 130 Q 164 112 152 112 Z" fill="#4a3566" />
      <ellipse cx="120" cy="112" rx="38" ry="40" fill={p.body} />
      <ellipse cx="120" cy="122" rx="20" ry="24" fill={p.belly} />
      <path d="M92 66 L84 34 L108 50 Z" fill={p.body} />
      <path d="M148 66 L156 34 L132 50 Z" fill={p.body} />
      <path d="M95 60 L90 42 L104 52 Z" fill={p.accent} opacity="0.8" />
      <path d="M145 60 L150 42 L136 52 Z" fill={p.accent} opacity="0.8" />
      <circle cx="120" cy="82" r="28" fill={p.body} />
      <Eyes x1={108} x2={132} y={80} mood={mood} />
      <path d="M112 94 l3 6 3 -6 M122 94 l3 6 3 -6" fill="#fff" />
      <Mouth x={120} y={94} mood={mood} />
      <Blush x1={96} x2={144} y={90} />
      <path d="M112 152 q8 6 16 0" stroke={p.body} strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  ),
  kraken: (p, mood) => (
    <g>
      {[58, 82, 104, 126, 148, 170, 188].map((x, i) => (
        <path key={x} d={`M${x} 138 q${i % 2 ? 8 : -8} 18 ${i % 2 ? 14 : -14} 26`} stroke={p.body} strokeWidth="11" fill="none" strokeLinecap="round" />
      ))}
      <path d="M120 30 C 164 30 188 66 188 104 C 188 132 160 146 120 146 C 80 146 52 132 52 104 C 52 66 76 30 120 30 Z" fill={p.body} />
      <path d="M120 44 C 148 44 168 70 170 98 C 144 86 96 86 70 98 C 72 70 92 44 120 44 Z" fill={p.belly} opacity="0.5" />
      <Eyes x1={100} x2={140} y={96} mood={mood} />
      <Mouth x={120} y={112} mood={mood} />
      <Blush x1={80} x2={160} y={108} />
      <circle cx="92" cy="62" r="4" fill={p.accent} />
      <circle cx="148" cy="58" r="3" fill={p.accent} />
      <circle cx="120" cy="50" r="3.4" fill={p.accent} />
    </g>
  ),
  moth: (p, mood) => (
    <g>
      <path d="M96 84 Q 40 44 30 84 Q 36 124 88 122 Z" fill="#cdbcf0" />
      <path d="M144 84 Q 200 44 210 84 Q 204 124 152 122 Z" fill="#cdbcf0" />
      <circle cx="62" cy="86" r="10" fill={p.accent} opacity="0.75" />
      <circle cx="178" cy="86" r="10" fill={p.accent} opacity="0.75" />
      <circle cx="76" cy="106" r="6" fill="#9b4dff" opacity="0.6" />
      <circle cx="164" cy="106" r="6" fill="#9b4dff" opacity="0.6" />
      <ellipse cx="120" cy="114" rx="26" ry="40" fill={p.body} />
      <path d="M100 96 q20 8 40 0 M98 114 q22 8 44 0 M100 132 q20 8 40 0" stroke={p.belly} strokeWidth="4" fill="none" opacity="0.7" />
      <circle cx="120" cy="72" r="24" fill={p.body} />
      <path d="M108 52 q-12 -20 -26 -22 M132 52 q12 -20 26 -22" stroke={p.body} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="80" cy="29" r="4.4" fill={p.accent} />
      <circle cx="160" cy="29" r="4.4" fill={p.accent} />
      <Eyes x1={110} x2={130} y={70} mood={mood} />
      <Mouth x={120} y={84} mood={mood} />
      <Blush x1={98} x2={142} y={80} />
    </g>
  ),
};

export function ClientSprite({ sprite, palette, mood = "neutral", wet = false, sparkle = false, className = "" }) {
  const draw = SPECIES[sprite] || SPECIES.slime;
  return (
    <svg viewBox="0 0 240 180" className={className} role="img" aria-label={`${sprite} client`}>
      {draw(palette, mood)}
      {wet && (
        <g fill="#bff5e4" opacity="0.85">
          <circle cx="70" cy="70" r="7" />
          <circle cx="88" cy="52" r="5" />
          <circle cx="160" cy="60" r="6" />
          <circle cx="176" cy="84" r="5" />
          <circle cx="120" cy="44" r="5.4" />
          <circle cx="54" cy="100" r="4.6" />
          <circle cx="188" cy="112" r="4.6" />
        </g>
      )}
      {sparkle && (
        <g fill="#ffd94d">
          <path d="M48 44 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 Z" />
          <path d="M196 36 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" />
          <path d="M206 130 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" />
          <path d="M34 130 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" />
          <circle cx="120" cy="24" r="3" />
        </g>
      )}
    </svg>
  );
}

// ------------------------------------------------------------
// Groomers
// ------------------------------------------------------------

export function RiSprite({ mood = "neutral", className = "" }) {
  // Ri: short, Mexican, soft butch, sleeve tattoos, type-A sweet.
  const skin = "#a06a42";
  const skinDark = "#8a5836";
  return (
    <svg viewBox="0 0 120 190" className={className} role="img" aria-label="Ri, salon groomer">
      {/* legs + shoes */}
      <rect x="42" y="138" width="14" height="38" rx="5" fill="#2a2138" />
      <rect x="64" y="138" width="14" height="38" rx="5" fill="#2a2138" />
      <rect x="38" y="172" width="20" height="8" rx="3" fill="#ffd94d" />
      <rect x="62" y="172" width="20" height="8" rx="3" fill="#ffd94d" />
      {/* torso: black tee + purple apron */}
      <rect x="36" y="76" width="48" height="66" rx="10" fill="#1d1626" />
      <path d="M44 84 h32 l4 58 h-40 Z" fill="#7b2ff7" />
      <rect x="52" y="112" width="16" height="12" rx="2" fill="#9b4dff" />
      <path d="M60 92 l2 4 4 .6 -3 3 .8 4.4 -3.8 -2 -3.8 2 .8 -4.4 -3 -3 4 -.6 Z" fill="#ffd94d" />
      {/* tattoo sleeves */}
      <g>
        <rect x="24" y="82" width="13" height="44" rx="6" fill={skin} />
        <rect x="24" y="88" width="13" height="7" fill="#ff4fd8" />
        <rect x="24" y="99" width="13" height="5" fill="#2ee6a8" />
        <circle cx="30" cy="112" r="3.4" fill="#ffd94d" />
        <rect x="24" y="118" width="13" height="5" fill="#9b4dff" />
        <rect x="83" y="82" width="13" height="44" rx="6" fill={skin} />
        <rect x="83" y="88" width="13" height="7" fill="#2ee6a8" />
        <rect x="83" y="99" width="13" height="5" fill="#ff4fd8" />
        <path d="M89 108 l2 4 4 .6 -3 3 .8 4.4 -3.8 -2 -3.8 2 .8 -4.4 -3 -3 4 -.6 Z" fill="#ffd94d" />
        <rect x="83" y="118" width="13" height="5" fill="#ffd94d" />
      </g>
      {/* clipboard in left hand */}
      <g transform="rotate(-8 30 128)">
        <rect x="18" y="116" width="24" height="30" rx="2" fill="#f5e6c8" stroke="#8a6a3b" strokeWidth="2" />
        <rect x="26" y="113" width="8" height="6" rx="2" fill="#8a6a3b" />
        <path d="M22 124 h16 M22 130 h16 M22 136 h11" stroke="#9b4dff" strokeWidth="2" />
        <path d="M22 124 l3 3 M25 124 l-3 3" stroke="#2ee6a8" strokeWidth="2" />
      </g>
      {/* head */}
      <circle cx="60" cy="50" r="26" fill={skin} />
      <path d="M34 50 a26 26 0 0 1 52 0 l0 -6 a26 20 0 0 0 -52 0 Z" fill="#171221" />
      <path d="M84 40 q14 16 8 44 l-8 -2 q4 -22 -4 -36 Z" fill="#171221" />
      <path d="M38 44 h8 M38 50 h8" stroke={skinDark} strokeWidth="2.4" />
      <circle cx="35" cy="60" r="3.4" fill="none" stroke="#ffd94d" strokeWidth="2.4" />
      <circle cx="85" cy="60" r="3.4" fill="none" stroke="#ffd94d" strokeWidth="2.4" />
      <Eyes x1={50} x2={70} y={52} mood={mood} />
      <Mouth x={60} y={64} mood={mood} />
      <Blush x1={42} x2={78} y={60} />
      <path d="M44 42 q6 -3 12 0 M64 42 q6 -3 12 0" stroke="#171221" strokeWidth="2.6" fill="none" />
    </svg>
  );
}

export function KatSprite({ mood = "neutral", className = "" }) {
  // Kat: glamorous witchy groomer, money-witch flair (version-neutral).
  const skin = "#7a4a2b";
  return (
    <svg viewBox="0 0 120 190" className={className} role="img" aria-label="Kat, van groomer">
      <path d="M36 30 Q 24 90 30 140 L 44 140 Q 40 84 44 44 Z" fill="#241733" />
      <path d="M84 30 Q 96 90 90 140 L 76 140 Q 80 84 76 44 Z" fill="#241733" />
      <rect x="44" y="140" width="13" height="36" rx="5" fill="#241733" />
      <rect x="63" y="140" width="13" height="36" rx="5" fill="#241733" />
      <rect x="40" y="172" width="19" height="8" rx="3" fill="#ff4fd8" />
      <rect x="61" y="172" width="19" height="8" rx="3" fill="#ff4fd8" />
      <path d="M38 78 h44 l6 64 h-56 Z" fill="#4a1f7a" />
      <path d="M38 78 h44 l2 14 h-48 Z" fill="#ffd94d" />
      <circle cx="60" cy="104" r="6" fill="#ffd94d" />
      <path d="M60 100 l1.6 3.2 3.4 .4 -2.6 2.4 .8 3.4 -3.2 -1.8 -3.2 1.8 .8 -3.4 -2.6 -2.4 3.4 -.4 Z" fill="#4a1f7a" />
      <rect x="26" y="82" width="12" height="42" rx="6" fill={skin} />
      <rect x="82" y="82" width="12" height="42" rx="6" fill={skin} />
      <circle cx="32" cy="100" r="4" fill="none" stroke="#ffd94d" strokeWidth="2.2" />
      <circle cx="88" cy="100" r="4" fill="none" stroke="#ffd94d" strokeWidth="2.2" />
      {/* scissors in right hand */}
      <g transform="translate(88 126) rotate(18)">
        <path d="M0 0 L14 -16 M0 0 L16 -6" stroke="#e8dcff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="-3" cy="3" r="3.6" fill="none" stroke="#ffd94d" strokeWidth="2.2" />
        <circle cx="3" cy="7" r="3.6" fill="none" stroke="#ffd94d" strokeWidth="2.2" />
      </g>
      <circle cx="60" cy="48" r="25" fill={skin} />
      <path d="M35 48 a25 25 0 0 1 50 0 l0 -8 a25 19 0 0 0 -50 0 Z" fill="#241733" />
      <path d="M70 26 q10 6 12 20 l-6 2 q-2 -12 -8 -18 Z" fill="#ffd94d" />
      <circle cx="36" cy="58" r="3.2" fill="#ffd94d" />
      <circle cx="84" cy="58" r="3.2" fill="#ffd94d" />
      <Eyes x1={50} x2={70} y={50} mood={mood} />
      <path d="M44 44 l-4 -3 M76 44 l4 -3" stroke="#241733" strokeWidth="2.2" strokeLinecap="round" />
      <Mouth x={60} y={62} mood={mood} />
      <Blush x1={42} x2={78} y={58} />
    </svg>
  );
}

export function ZionSprite({ className = "" }) {
  // Zion, Kat's aura-reading German Shepherd familiar — 13 now:
  // graying muzzle, birthday bandana, distinguished gentleman.
  return (
    <svg viewBox="0 0 140 110" className={className} role="img" aria-label="Zion the German Shepherd, thirteen and distinguished">
      <path d="M104 84 Q 130 78 132 56" stroke="#8a5a3b" strokeWidth="9" fill="none" strokeLinecap="round" />
      <ellipse cx="72" cy="76" rx="42" ry="24" fill="#a8733f" />
      <path d="M44 62 Q 72 48 100 62 Q 96 78 72 80 Q 48 78 44 62 Z" fill="#2a2138" />
      <rect x="44" y="88" width="11" height="18" rx="4" fill="#a8733f" />
      <rect x="92" y="88" width="11" height="18" rx="4" fill="#a8733f" />
      <circle cx="34" cy="52" r="20" fill="#a8733f" />
      <path d="M22 40 L16 18 L32 30 Z" fill="#2a2138" />
      <path d="M44 38 L48 16 L56 32 Z" fill="#2a2138" />
      {/* graying senior muzzle */}
      <ellipse cx="24" cy="60" rx="12" ry="8" fill="#d8d3e0" />
      <ellipse cx="16" cy="58" rx="4.4" ry="3.4" fill="#171221" />
      <path d="M20 66 q6 3 12 1" stroke="#b9b3c9" strokeWidth="2" fill="none" />
      <circle cx="34" cy="48" r="3.4" fill="#171221" />
      <path d="M28 42 q6 -2 11 1" stroke="#d8d3e0" strokeWidth="2.2" fill="none" />
      {/* gold collar + 13th-birthday bandana */}
      <path d="M40 64 q10 6 20 2" stroke="#ffd94d" strokeWidth="5" fill="none" />
      <circle cx="50" cy="70" r="3.6" fill="#ffd94d" />
      <path d="M38 68 L62 64 L52 84 Z" fill="#7b2ff7" />
      <text x="50" y="77" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="11" fill="#ffd94d">13</text>
      <g fill="#ffd94d" opacity="0.9">
        <path d="M104 30 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" />
        <path d="M122 52 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z" />
      </g>
    </svg>
  );
}

export function RomeoSprite({ mood = "neutral", duty = "drive", className = "" }) {
  // Romeo — humanoid bearded dragon. Kat's driver, personal
  // assistant, and bather. Scaled, kind-eyed, cap always
  // straight. duty: drive (cap) · bath (cap + apron) · pa
  // (cap + clipboard). The real Romeo passed this year;
  // this Romeo carries his name with love.
  const scale = "#c9a86a";
  const scaleDark = "#a8834f";
  const spike = "#6b7a3f";
  return (
    <svg viewBox="0 0 120 190" className={className} role="img" aria-label="Romeo, humanoid bearded dragon, driver and bather">
      {/* tail */}
      <path d="M84 150 Q 112 156 114 132" stroke={scaleDark} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M110 140 l8 -2 -4 8 Z" fill={spike} />
      {/* legs + shoes */}
      <rect x="44" y="140" width="13" height="34" rx="5" fill="#2a2138" />
      <rect x="63" y="140" width="13" height="34" rx="5" fill="#2a2138" />
      <rect x="40" y="170" width="20" height="8" rx="3" fill="#171221" />
      <rect x="60" y="170" width="20" height="8" rx="3" fill="#171221" />
      {/* torso: neat shirt */}
      <rect x="38" y="78" width="44" height="64" rx="10" fill="#2a6a5f" />
      <path d="M60 78 v64" stroke="#1e4d44" strokeWidth="3" />
      <circle cx="60" cy="92" r="2.2" fill="#ffd94d" />
      <circle cx="60" cy="104" r="2.2" fill="#ffd94d" />
      {/* belly scales peeking at the collar */}
      <path d="M52 78 q8 8 16 0 l-2 8 q-6 4 -12 0 Z" fill="#e8d9b0" />
      {duty === "bath" && (
        <g>
          <path d="M46 86 h28 l4 56 h-36 Z" fill="#7be8c3" />
          <rect x="54" y="112" width="14" height="11" rx="2" fill="#2ee6a8" />
          <path d="M60 94 l2 4 4 .6 -3 3 .8 4.4 -3.8 -2 -3.8 2 .8 -4.4 -3 -3 4 -.6 Z" fill="#ffd94d" />
        </g>
      )}
      {/* arms with scale texture */}
      <rect x="26" y="84" width="12" height="42" rx="6" fill={scale} />
      <rect x="82" y="84" width="12" height="42" rx="6" fill={scale} />
      <path d="M28 96 h8 M28 106 h8 M84 96 h8 M84 106 h8" stroke={scaleDark} strokeWidth="2" />
      {/* clawed hands */}
      <path d="M28 126 l-2 6 M32 127 l0 6 M36 126 l2 6" stroke={scaleDark} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M84 126 l-2 6 M88 127 l0 6 M92 126 l2 6" stroke={scaleDark} strokeWidth="2.2" strokeLinecap="round" />
      {duty === "pa" && (
        <g transform="rotate(8 90 130)">
          <rect x="78" y="118" width="24" height="30" rx="2" fill="#f5e6c8" stroke="#8a6a3b" strokeWidth="2" />
          <rect x="86" y="115" width="8" height="6" rx="2" fill="#8a6a3b" />
          <path d="M82 126 h16 M82 132 h16 M82 138 h11" stroke="#2a6a5f" strokeWidth="2" />
        </g>
      )}
      {/* head: bearded dragon */}
      <ellipse cx="60" cy="52" rx="25" ry="23" fill={scale} />
      {/* beard spikes */}
      <path d="M38 58 l-7 4 7 3 M40 66 l-7 5 8 2 M46 72 l-5 7 8 0 M54 75 l-2 8 7 -2 M64 75 l2 8 6 -3 M74 72 l5 7 5 -4 M80 66 l7 5 3 -6 M82 58 l7 3 -3 -7" fill={spike} />
      {/* head spikes */}
      <path d="M44 34 l-3 -8 7 4 M56 30 l-1 -9 6 6 M68 30 l2 -9 5 7 M78 36 l6 -6 2 8" fill={spike} />
      {/* snout */}
      <ellipse cx="60" cy="62" rx="13" ry="8" fill="#e8d9b0" />
      <circle cx="55" cy="60" r="1.8" fill="#241733" />
      <circle cx="65" cy="60" r="1.8" fill="#241733" />
      <Eyes x1={50} x2={70} y={50} mood={mood} />
      <Mouth x={60} y={67} mood={mood} />
      <Blush x1={42} x2={78} y={58} />
      {/* driver cap */}
      <g>
        <path d="M36 40 a24 16 0 0 1 48 0 Z" fill="#241733" />
        <rect x="34" y="38" width="52" height="5" rx="2" fill="#241733" />
        <path d="M52 42 h16 l4 5 h-24 Z" fill="#171221" />
        <circle cx="60" cy="34" r="3.4" fill="#ffd94d" />
        <path d="M38 40 h44" stroke="#ffd94d" strokeWidth="2" />
      </g>
    </svg>
  );
}

// ------------------------------------------------------------
// Scenes
// ------------------------------------------------------------

export function SalonScene({ className = "" }) {
  return (
    <svg viewBox="0 0 800 450" className={className} role="img" aria-label="Snips and Spells salon interior" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="450" fill="#241233" />
      <rect y="330" width="800" height="120" fill="#170b26" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={i * 80 + (i % 2 ? 0 : 40)} y="330" width="40" height="120" fill="#1e0f33" />
      ))}
      {/* window with moon */}
      <rect x="560" y="40" width="180" height="150" rx="8" fill="#12081f" stroke="#7b2ff7" strokeWidth="5" />
      <circle cx="690" cy="86" r="24" fill="#e8dcff" />
      <circle cx="700" cy="78" r="20" fill="#12081f" />
      <g fill="#e8dcff">
        <rect x="590" y="66" width="4" height="4" /><rect x="620" y="120" width="4" height="4" />
        <rect x="660" y="150" width="4" height="4" /><rect x="600" y="160" width="3" height="3" />
        <rect x="712" y="140" width="3" height="3" />
      </g>
      <path d="M650 40 v150 M560 115 h180" stroke="#7b2ff7" strokeWidth="4" />
      {/* sign */}
      <rect x="240" y="30" width="300" height="54" rx="8" fill="#12081f" stroke="#ffd94d" strokeWidth="4" />
      <text x="390" y="66" textAnchor="middle" fontFamily="'Press Start 2P', monospace" fontSize="19" fill="#ffd94d">SNIPS &amp; SPELLS</text>
      {/* string lights */}
      <path d="M0 24 Q 200 58 400 26 Q 600 58 800 24" stroke="#4a3566" strokeWidth="3" fill="none" />
      {[60, 140, 220, 300, 480, 560, 640, 720].map((x, i) => (
        <circle key={x} cx={x} cy={34 + (i % 2) * 10} r="5" fill={i % 2 ? "#ff4fd8" : "#ffd94d"} opacity="0.9" />
      ))}
      {/* shelf with bottles */}
      <rect x="40" y="120" width="150" height="10" fill="#4a3566" />
      <rect x="40" y="180" width="150" height="10" fill="#4a3566" />
      {[56, 84, 112, 140].map((x, i) => (
        <g key={x}>
          <rect x={x} y={92 - (i % 2) * 8} width="16" height={28 + (i % 2) * 8} rx="3" fill={["#2ee6a8", "#ff4fd8", "#ffd94d", "#9b4dff"][i]} />
          <rect x={x + 4} y={84 - (i % 2) * 8} width="8" height="8" fill="#e8dcff" />
        </g>
      ))}
      {[60, 96, 132].map((x, i) => (
        <rect key={x} x={x} y={152} width="18" height="28" rx="3" fill={["#9b4dff", "#2ee6a8", "#ff9d5c"][i]} />
      ))}
      {/* tub */}
      <path d="M60 300 h170 l-14 44 h-142 Z" fill="#cdbcf0" />
      <rect x="52" y="290" width="186" height="14" rx="6" fill="#e8dcff" />
      <g fill="#bff5e4" opacity="0.9">
        <circle cx="96" cy="288" r="9" /><circle cx="126" cy="282" r="7" /><circle cx="158" cy="288" r="8" /><circle cx="186" cy="284" r="6" />
      </g>
      {/* grooming table */}
      <rect x="330" y="300" width="220" height="16" rx="6" fill="#7b2ff7" />
      <rect x="352" y="316" width="14" height="52" fill="#4a3566" />
      <rect x="514" y="316" width="14" height="52" fill="#4a3566" />
      <path d="M440 300 v-66 M440 234 h44" stroke="#cdbcf0" strokeWidth="6" fill="none" />
      <circle cx="488" cy="238" r="6" fill="#ffd94d" />
      {/* memorial photo frame: Luna & Romeo */}
      <g>
        <rect x="596" y="216" width="118" height="88" rx="4" fill="#12081f" stroke="#ffd94d" strokeWidth="4" />
        <rect x="606" y="226" width="98" height="58" fill="#2a1745" />
        {/* Luna silhouette (dachshund) */}
        <g fill="#0d0618">
          <ellipse cx="636" cy="262" rx="18" ry="7" />
          <circle cx="620" cy="256" r="6" />
          <path d="M652 260 q10 -4 12 -10" stroke="#0d0618" strokeWidth="4" fill="none" />
          <rect x="624" y="266" width="4" height="8" /><rect x="644" y="266" width="4" height="8" />
        </g>
        {/* Romeo silhouette (bearded dragon) */}
        <g fill="#0d0618">
          <ellipse cx="678" cy="264" rx="13" ry="6" />
          <circle cx="668" cy="260" r="5" />
          <path d="M690 264 q12 0 16 -6" stroke="#0d0618" strokeWidth="3.4" fill="none" />
          <path d="M664 264 l-3 4 M672 266 l-2 4" stroke="#0d0618" strokeWidth="2.6" />
        </g>
        <path d="M655 240 c-3 -5 -12 -3 -12 3 c0 5 7 8 12 12 c5 -4 12 -7 12 -12 c0 -6 -9 -8 -12 -3 Z" fill="#ff9db8" />
        <text x="655" y="298" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#e8dcff">Luna &amp; Romeo</text>
      </g>
      {/* Zion's bed corner — senior cushion, 13th year */}
      <ellipse cx="690" cy="394" rx="78" ry="21" fill="#3a1a63" />
      <ellipse cx="690" cy="390" rx="66" ry="17" fill="#4a1f7a" />
      <ellipse cx="690" cy="386" rx="52" ry="12" fill="#7b2ff7" />
      <rect x="724" y="372" width="30" height="16" rx="6" fill="#ffd94d" />
      <text x="739" y="384" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill="#4a1f7a">13</text>
      <text x="682" y="392" textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill="#e8dcff">ZION'S SPOT</text>
    </svg>
  );
}

export function VanScene({ className = "" }) {
  return (
    <svg viewBox="0 0 800 450" className={className} role="img" aria-label="The Butter Van on a Hexchange street" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="450" fill="#160a2e" />
      <circle cx="700" cy="66" r="30" fill="#e8dcff" />
      <circle cx="712" cy="56" r="25" fill="#160a2e" />
      <g fill="#e8dcff">
        {[[60, 50], [140, 90], [230, 40], [330, 70], [430, 44], [520, 84], [610, 40], [90, 140], [760, 130]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="4" height="4" />
        ))}
      </g>
      {/* Hexchange buildings */}
      <g fill="#241233">
        <rect x="0" y="150" width="110" height="220" />
        <rect x="120" y="110" width="90" height="260" />
        <rect x="620" y="130" width="80" height="240" />
        <rect x="710" y="170" width="90" height="200" />
      </g>
      <g fill="#ffd94d" opacity="0.85">
        {[[24, 180], [58, 220], [24, 260], [146, 150], [172, 200], [146, 260], [644, 170], [644, 230], [736, 210], [736, 270]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="14" height="18" />
        ))}
      </g>
      <rect y="370" width="800" height="80" fill="#12081f" />
      <path d="M0 392 h800" stroke="#4a3566" strokeWidth="4" strokeDasharray="26 18" />
      {/* lanterns */}
      {[70, 730].map((x) => (
        <g key={x}>
          <rect x={x} y="240" width="6" height="130" fill="#2a2138" />
          <circle cx={x + 3} cy="232" r="11" fill="#ffd94d" opacity="0.95" />
          <circle cx={x + 3} cy="232" r="20" fill="#ffd94d" opacity="0.18" />
        </g>
      ))}
      {/* Butter Van */}
      <g>
        <rect x="220" y="190" width="360" height="150" rx="26" fill="#ffd94d" />
        <path d="M220 216 a26 26 0 0 1 26 -26 h308 a26 26 0 0 1 26 26 v18 h-360 Z" fill="#ffe98a" />
        <rect x="492" y="212" width="66" height="52" rx="8" fill="#bff5e4" stroke="#8a6a00" strokeWidth="4" />
        {/* Romeo at the wheel */}
        <g>
          <ellipse cx="525" cy="242" rx="15" ry="14" fill="#c9a86a" />
          <path d="M512 248 l-4 3 4 2 M538 248 l4 3 -4 2 M518 254 l-2 4 4 0 M532 254 l2 4 3 -2" fill="#6b7a3f" />
          <path d="M510 234 a15 10 0 0 1 30 0 Z" fill="#241733" />
          <rect x="508" y="232" width="34" height="3.4" rx="1.6" fill="#241733" />
          <circle cx="525" cy="228" r="2.2" fill="#ffd94d" />
          <circle cx="519" cy="242" r="1.8" fill="#241733" />
          <circle cx="531" cy="242" r="1.8" fill="#241733" />
          <ellipse cx="525" cy="248" rx="6" ry="3.6" fill="#e8d9b0" />
          <path d="M506 260 a20 12 0 0 1 38 0" stroke="#241733" strokeWidth="4" fill="none" />
        </g>
        {/* open side door with tub inside */}
        <rect x="262" y="216" width="150" height="112" rx="8" fill="#2a1745" />
        <path d="M282 296 h110 l-10 24 h-90 Z" fill="#cdbcf0" />
        <rect x="276" y="288" width="122" height="10" rx="4" fill="#e8dcff" />
        <g fill="#bff5e4">
          <circle cx="310" cy="286" r="7" /><circle cx="340" cy="282" r="5.4" /><circle cx="366" cy="286" r="6" />
        </g>
        <circle cx="337" cy="238" r="10" fill="#ffd94d" opacity="0.95" />
        <circle cx="337" cy="238" r="19" fill="#ffd94d" opacity="0.2" />
        <rect x="412" y="216" width="8" height="112" fill="#8a6a00" />
        {/* sign */}
        <rect x="428" y="250" width="132" height="40" rx="6" fill="#2a1745" />
        <text x="494" y="277" textAnchor="middle" fontFamily="'Press Start 2P', monospace" fontSize="13" fill="#ffd94d">BUTTER VAN</text>
        <path d="M438 306 l4 8 8 1 -6 5 2 8 -8 -4 -7 4 2 -8 -6 -5 8 -1 Z" fill="#ff4fd8" />
        {/* wheels */}
        <circle cx="292" cy="344" r="24" fill="#171221" />
        <circle cx="292" cy="344" r="10" fill="#cdbcf0" />
        <circle cx="512" cy="344" r="24" fill="#171221" />
        <circle cx="512" cy="344" r="10" fill="#cdbcf0" />
        {/* string lights on van */}
        <path d="M230 196 Q 400 222 570 196" stroke="#8a6a00" strokeWidth="3" fill="none" />
        {[270, 330, 400, 470, 530].map((x, i) => (
          <circle key={x} cx={x} cy={204 + (i % 2) * 6} r="5" fill={i % 2 ? "#ff4fd8" : "#2ee6a8"} />
        ))}
      </g>
      {/* grooming platform by the door */}
      <rect x="250" y="352" width="180" height="12" rx="5" fill="#7b2ff7" />
    </svg>
  );
}
