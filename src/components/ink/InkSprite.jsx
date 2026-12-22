// ============================================================
// InkSprite — Ink, large in frame (dating-sim waist-up).
// Hot goth nerd restyle (Dec 21, 2026, Mikachu's direction:
// "she's a hot ass nerd in my head lol" + anime reactions,
// Colonel Sanders sim as the presentation bar): fitted
// cropped cardigan over a lace-trim top, choker with her
// crescent, high-waist skirt band, wavy volume hair, winged
// lashes, glossy plum lips — same canon markers (Black goth
// nerdy elf, gold glasses, elf ears, star clips, crescent
// brooch, book satchel) and the same shy-sweetheart
// expressions. Sexier styling, same shy personality.
//
// Expressions: neutral / talking / shy / excited /
// thinking / startled. Reaction accents ride along:
// sweat drop (flustered), sparkle burst + eye-glow
// (excited), "..." (thinking), "!" (startled), floating
// hearts (affinity fluster). Animations live in
// InkEncounter.css; reduced-motion turns them static.
// ============================================================

const SKIN = "#7a4a2b";
const SKIN_SHADE = "#633a20";
const SKIN_LIGHT = "#96603a";
const HAIR = "#241430";
const HAIR_SHEEN = "#5b2a86";
const HAIR_GLOW = "#8a4fd1";
const GOLD = "#ffd94d";
const PURPLE = "#5b2a86";
const PURPLE_DARK = "#3d1a5e";
const BLACK_CLOTH = "#171221";
const LACE = "#e8dcff";
const BLUSH = "#ff7aa8";
const EYE = "#1a0f24";
const IRIS = "#5b2a86";
const LIP = "#b03a5e";
const LIP_DARK = "#7a2440";

function Eyes({ expr }) {
  // Full winged lashes in every expression (Mikachu, Dec 22:
  // "She needs lashes") — thick upper line + fanned flicks
  // that read clearly at VN size, lower-lash ticks beneath.
  if (expr === "excited") {
    // glowing star eyes — the "eyes glowing up" beat
    return (
      <g className="ink-eyes-glow">
        <path d="M118 122 l4.5 10 10 4.5 -10 4.5 -4.5 10 -4.5 -10 -10 -4.5 10 -4.5 Z" fill={GOLD} />
        <path d="M182 122 l4.5 10 10 4.5 -10 4.5 -4.5 10 -4.5 -10 -10 -4.5 10 -4.5 Z" fill={GOLD} />
        <circle cx="118" cy="136" r="3" fill="#fff7d6" />
        <circle cx="182" cy="136" r="3" fill="#fff7d6" />
        <path d="M103 126 q15 -9 30 -2 M167 124 q15 -7 30 2" fill="none" stroke={EYE} strokeWidth="5" strokeLinecap="round" />
        <path d="M106 124 l-8 -6 M112 120 l-5 -8 M120 118 l-1 -8 M194 124 l8 -6 M188 120 l5 -8 M180 118 l1 -8" fill="none" stroke={EYE} strokeWidth="3.6" strokeLinecap="round" />
      </g>
    );
  }
  if (expr === "shy") {
    // downcast, lashes low — looking anywhere but at you
    return (
      <g fill="none" stroke={EYE} strokeLinecap="round">
        <path d="M104 136 q14 10 28 1" strokeWidth="5.5" />
        <path d="M168 137 q14 9 28 -1" strokeWidth="5.5" />
        <path d="M106 140 l-6 7 M114 144 l-3 8 M124 145 l1 8 M194 140 l6 7 M186 144 l3 8 M176 145 l-1 8" strokeWidth="3.6" />
      </g>
    );
  }
  if (expr === "startled") {
    return (
      <g>
        <ellipse cx="118" cy="137" rx="10" ry="11" fill="#fff" />
        <ellipse cx="182" cy="137" rx="10" ry="11" fill="#fff" />
        <circle cx="118" cy="139" r="4.5" fill={EYE} />
        <circle cx="182" cy="139" r="4.5" fill={EYE} />
        <circle cx="120" cy="136" r="1.6" fill="#fff" />
        <circle cx="184" cy="136" r="1.6" fill="#fff" />
        <path d="M105 127 q13 -8 26 -2 M169 125 q13 -6 26 2" fill="none" stroke={EYE} strokeWidth="5" strokeLinecap="round" />
        <path d="M108 125 l-8 -6 M114 121 l-5 -8 M122 120 l-1 -8 M192 125 l8 -6 M186 121 l5 -8 M178 120 l1 -8" fill="none" stroke={EYE} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M110 147 l-3 5 M126 147 l3 5 M174 147 l-3 5 M190 147 l3 5" fill="none" stroke={EYE} strokeWidth="2.8" strokeLinecap="round" />
      </g>
    );
  }
  if (expr === "thinking") {
    // glancing up-sideways, glasses glint
    return (
      <g>
        <ellipse cx="118" cy="137" rx="8.5" ry="10" fill="#fff" />
        <ellipse cx="182" cy="137" rx="8.5" ry="10" fill="#fff" />
        <circle cx="122" cy="133" r="5" fill={IRIS} />
        <circle cx="186" cy="133" r="5" fill={IRIS} />
        <circle cx="122" cy="133" r="2.4" fill={EYE} />
        <circle cx="186" cy="133" r="2.4" fill={EYE} />
        <circle cx="124" cy="130" r="1.7" fill="#fff" />
        <circle cx="188" cy="130" r="1.7" fill="#fff" />
        <path d="M106 129 q12 -8 24 -2 M170 127 q12 -6 24 2" fill="none" stroke={EYE} strokeWidth="5" strokeLinecap="round" />
        <path d="M108 127 l-8 -6 M114 123 l-5 -8 M122 122 l-1 -8 M192 127 l8 -6 M186 123 l5 -8 M178 122 l1 -8" fill="none" stroke={EYE} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M110 146 l-3 5 M126 146 l3 5 M174 146 l-3 5 M190 146 l3 5" fill="none" stroke={EYE} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M196 116 l14 28" stroke="#fff" strokeWidth="5" opacity="0.7" strokeLinecap="round" />
        <path d="M207 116 l10 20" stroke="#fff" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
      </g>
    );
  }
  // neutral / talking — big anime eyes, full winged lashes
  return (
    <g>
      <ellipse cx="118" cy="137" rx="9" ry="11" fill="#fff" />
      <ellipse cx="182" cy="137" rx="9" ry="11" fill="#fff" />
      <circle cx="118" cy="138" r="6" fill={IRIS} />
      <circle cx="182" cy="138" r="6" fill={IRIS} />
      <circle cx="118" cy="138" r="3" fill={EYE} />
      <circle cx="182" cy="138" r="3" fill={EYE} />
      <circle cx="121" cy="134" r="2.2" fill="#fff" />
      <circle cx="185" cy="134" r="2.2" fill="#fff" />
      <circle cx="115" cy="142" r="1.2" fill="#d9c9f5" />
      <circle cx="179" cy="142" r="1.2" fill="#d9c9f5" />
      <path d="M105 130 q13 -9 26 -2 M169 128 q13 -7 26 2" fill="none" stroke={EYE} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M108 128 l-9 -6 M114 124 l-5 -9 M122 122 l-1 -9 M192 128 l9 -6 M186 124 l5 -9 M178 122 l1 -9" fill="none" stroke={EYE} strokeWidth="3.8" strokeLinecap="round" />
      <path d="M109 146 q9 4 18 0 M173 146 q9 4 18 0" fill="none" stroke={EYE} strokeWidth="2.6" strokeLinecap="round" opacity="0.75" />
      <path d="M111 148 l-3 5 M125 148 l3 5 M175 148 l-3 5 M189 148 l3 5" fill="none" stroke={EYE} strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

function Brows({ expr }) {
  const d =
    expr === "shy"
      ? "M104 117 q14 -9 28 -3 M168 114 q14 -6 28 3"
      : expr === "thinking"
        ? "M104 113 q14 -5 28 2 M168 111 q14 -7 28 -2"
        : expr === "startled"
          ? "M104 109 q14 -7 28 -3 M168 106 q14 -4 28 3"
          : expr === "excited"
            ? "M104 111 q14 -8 28 -3 M168 108 q14 -5 28 3"
            : "M104 113 q14 -7 28 -2 M168 111 q14 -5 28 2";
  return <path d={d} fill="none" stroke={HAIR} strokeWidth="4" strokeLinecap="round" />;
}

function Mouth({ expr }) {
  switch (expr) {
    case "talking":
      // Soft open smile, glossy plum lips, NO teeth
      // (Dec 22 playtest: toothy mouth read scary).
      return (
        <g>
          <path d="M141 167 q9 6 18 0 q-1.5 10 -9 10 q-7.5 0 -9 -10 Z" fill="#6b2438" stroke={LIP_DARK} strokeWidth="1.8" />
          <ellipse cx="150" cy="175" rx="4.6" ry="2.4" fill="#d96a8a" opacity="0.9" />
          <path d="M143 178.5 q7 3.5 14 0" fill="none" stroke={LIP} strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="150" cy="180" rx="2.8" ry="1.1" fill="#ffb9cd" opacity="0.9" />
        </g>
      );
    case "excited":
      // Cute open smile — rounded, tongue, gloss, no teeth.
      return (
        <g>
          <path d="M136 166 q14 9 28 0 q-2.5 14 -14 14 q-11.5 0 -14 -14 Z" fill="#6b2438" stroke={LIP_DARK} strokeWidth="2" />
          <path d="M142 177 q8 -4.5 16 0 q-2 3.5 -8 3.5 q-6 0 -8 -3.5 Z" fill="#d96a8a" />
          <path d="M140 180 q10 4.5 20 0" fill="none" stroke={LIP} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="150" cy="182" rx="3.4" ry="1.3" fill="#ffb9cd" opacity="0.95" />
        </g>
      );
    case "shy":
      return (
        <g>
          <path d="M140 171 q10 6 20 0" fill="none" stroke={LIP_DARK} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M144 174 q6 2.5 12 0" fill="none" stroke={LIP} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <ellipse cx="150" cy="175" rx="3" ry="1.2" fill="#ffb9cd" opacity="0.85" />
        </g>
      );
    case "startled":
      return (
        <g>
          <ellipse cx="150" cy="173" rx="6" ry="8" fill="#6b2438" stroke={LIP_DARK} strokeWidth="1.8" />
          <ellipse cx="150" cy="178" rx="3" ry="1.8" fill="#d96a8a" opacity="0.85" />
        </g>
      );
    case "thinking":
      return (
        <g>
          <path d="M140 173 q10 -3 20 1" fill="none" stroke={LIP_DARK} strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="150" cy="175" rx="2.6" ry="1.1" fill="#ffb9cd" opacity="0.8" />
        </g>
      );
    default:
      return (
        <g>
          <path d="M138 169 q12 8 24 0" fill="none" stroke={LIP_DARK} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M142 173 q8 4 16 0" fill="none" stroke={LIP} strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
          <ellipse cx="150" cy="175" rx="3.2" ry="1.3" fill="#ffb9cd" opacity="0.85" />
        </g>
      );
  }
}

function Reactions({ expr, flustered }) {
  const showSweat = expr === "shy" || expr === "startled" || flustered;
  return (
    <g aria-hidden="true">
      {expr === "excited" && (
        <g className="ink-react-sparkles" fill={GOLD}>
          <path d="M52 84 l3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5 9 -3.5 Z" />
          <path d="M248 76 l3 7.5 7.5 3 -7.5 3 -3 7.5 -3 -7.5 -7.5 -3 7.5 -3 Z" />
          <path d="M238 150 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 Z" />
          <path d="M60 168 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 Z" />
        </g>
      )}
      {showSweat && (
        <path
          className="ink-react-sweat"
          data-react="sweat"
          d="M226 96 q9 13 9 20 a9 9 0 1 1 -18 0 q0 -7 9 -20 Z"
          fill="#9fd8ff"
          stroke="#5aa7d6"
          strokeWidth="2"
        />
      )}
      {expr === "startled" && (
        <text className="ink-react-exclaim" x="246" y="70" fontSize="30" fontWeight="bold" fill={GOLD} fontFamily="'Press Start 2P', monospace">!</text>
      )}
      {expr === "thinking" && (
        <g className="ink-react-ellipsis" fill="#d9c9f5">
          <circle cx="232" cy="64" r="4.5" />
          <circle cx="248" cy="58" r="5.5" />
          <circle cx="266" cy="50" r="7" />
        </g>
      )}
      {(flustered || expr === "excited") && (
        <g className="ink-react-hearts" fill="#ff4fd8">
          <path d="M56 128 c-5 -7 -16 -2 -16 5 c0 7 8 11 16 17 c8 -6 16 -10 16 -17 c0 -7 -11 -12 -16 -5 Z" />
          <path d="M252 118 c-4 -6 -13 -2 -13 4 c0 6 7 9 13 14 c6 -5 13 -8 13 -14 c0 -6 -9 -10 -13 -4 Z" opacity="0.85" />
        </g>
      )}
    </g>
  );
}

function Pose({ expr }) {
  if (expr === "thinking") {
    // hand on chin, other arm crossed — the scientist pose
    return (
      <g>
        <path d="M98 306 q-8 -66 26 -100" fill="none" stroke={PURPLE} strokeWidth="24" strokeLinecap="round" />
        <circle cx="131" cy="194" r="12" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
        <path d="M206 312 q6 -30 -16 -46" fill="none" stroke={PURPLE} strokeWidth="24" strokeLinecap="round" />
        <circle cx="186" cy="264" r="10" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      </g>
    );
  }
  if (expr === "excited" || expr === "startled") {
    // book clutched to chest (startled: tilted, shoulders up)
    return (
      <g>
        <path d="M94 310 q2 -58 32 -82 M206 310 q-2 -58 -32 -82" fill="none" stroke={PURPLE} strokeWidth="24" strokeLinecap="round" />
        <g transform={`rotate(${expr === "startled" ? -9 : -4} 150 262)`}>
          <rect x="112" y="224" width="76" height="82" rx="5" fill="#5c1a4a" stroke={GOLD} strokeWidth="3" />
          <rect x="122" y="234" width="56" height="62" fill="#efe7ff" />
          <path d="M130 248 h40 M130 260 h34 M130 272 h38" stroke="#6b5b95" strokeWidth="3" />
          <path d="M150 283 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill={GOLD} />
        </g>
        <circle cx="119" cy="263" r="10.5" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
        <circle cx="181" cy="263" r="10.5" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      </g>
    );
  }
  if (expr === "shy") {
    // hands clasped, fidgeting — shy-sweetheart signature
    return (
      <g>
        <path d="M96 310 q6 -42 34 -60 M204 310 q-6 -42 -34 -60" fill="none" stroke={PURPLE} strokeWidth="24" strokeLinecap="round" />
        <circle cx="141" cy="254" r="10.5" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
        <circle cx="161" cy="254" r="10.5" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      </g>
    );
  }
  // neutral / talking — confident: one hand on hip, book at side
  return (
    <g>
      <path d="M92 262 q-14 26 8 44" fill="none" stroke={PURPLE} strokeWidth="24" strokeLinecap="round" />
      <circle cx="103" cy="308" r="10.5" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      <path d="M208 262 q10 34 -4 58" fill="none" stroke={PURPLE} strokeWidth="24" strokeLinecap="round" />
      <g transform="rotate(6 200 336)">
        <rect x="182" y="310" width="38" height="52" rx="4" fill="#2a4d3a" stroke={GOLD} strokeWidth="2.5" />
        <path d="M190 324 h22 M190 334 h18" stroke="#cfe8d8" strokeWidth="2.5" />
      </g>
      <circle cx="200" cy="318" r="10" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
    </g>
  );
}

export default function InkSprite({ expr = "neutral", flustered = false, className = "" }) {
  const blushBase = expr === "shy" ? 0.95 : expr === "startled" ? 0.85 : expr === "excited" ? 0.55 : 0.3;
  const blush = flustered ? 1 : blushBase;
  return (
    <svg
      viewBox="0 0 300 400"
      className={`ink-sprite ${className}`}
      role="img"
      aria-label={`Ink, ${expr}`}
      focusable="false"
    >
      <defs>
        <radialGradient id="ink-blush-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={BLUSH} stopOpacity="0.95" />
          <stop offset="100%" stopColor={BLUSH} stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* back hair — wavy volume, scalloped ends */}
      <path
        d="M58 400 V158 q-4 -118 92 -120 q96 2 92 120 V400 q-10 -12 -20 0 q-10 -12 -20 0 q-10 -12 -20 0 q-10 -12 -20 0 q-10 -12 -20 0 q-10 -12 -20 0 q-10 -12 -20 0 q-10 -12 -20 0 q-10 -12 -20 0 q-8 -8 -16 0 Z"
        fill={HAIR}
      />
      <path d="M80 400 V180 q-2 -80 26 -106 M220 400 V180 q2 -80 -26 -106" fill="none" stroke={HAIR_SHEEN} strokeWidth="8" opacity="0.75" strokeLinecap="round" />
      <path d="M92 396 V210 q0 -56 14 -82 M208 396 V210 q0 -56 -14 -82" fill="none" stroke={HAIR_GLOW} strokeWidth="3.5" opacity="0.5" strokeLinecap="round" />
      {/* elf ears + gold cuff */}
      <path d="M66 128 L24 102 q-7 -4 -3 6 l24 44 q8 12 21 7 Z" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      <path d="M234 128 L276 102 q7 -4 3 6 l-24 44 q-8 12 -21 7 Z" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      <path d="M58 128 L36 114 M242 128 L264 114" stroke={SKIN_SHADE} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="254" cy="144" r="5.5" fill="none" stroke={GOLD} strokeWidth="3" />
      <circle cx="46" cy="144" r="4" fill="none" stroke={GOLD} strokeWidth="2.5" />
      {/* neck + face (soft jaw) */}
      <path d="M135 192 h30 v36 q-15 8 -30 0 Z" fill={SKIN_SHADE} />
      <path d="M88 138 q-2 -72 62 -74 q64 2 62 74 q-2 44 -26 62 q-16 12 -36 12 q-20 0 -36 -12 q-24 -18 -26 -62 Z" fill={SKIN} />
      <ellipse cx="150" cy="196" rx="20" ry="7" fill={SKIN_LIGHT} opacity="0.35" />
      {/* plum eyeshadow */}
      <path d="M104 124 q14 -8 28 -2 M168 122 q14 -6 28 2" fill="none" stroke={PURPLE} strokeWidth="6" strokeLinecap="round" opacity="0.45" />
      {/* front hair — side-swept bangs + face-framing waves */}
      <path d="M84 142 q-8 -92 66 -94 q74 2 66 94 q-6 -34 -24 -50 q6 14 2 26 q-10 -24 -30 -30 q-24 -6 -42 8 q-14 12 -18 34 q-2 -12 2 -24 q-14 12 -22 36 Z" fill={HAIR} />
      <path d="M86 150 q-6 44 4 76 q8 -34 2 -74 Z M214 150 q6 44 -4 76 q-8 -34 -2 -74 Z" fill={HAIR} />
      <path d="M102 82 q22 -20 50 -20 M196 78 q12 8 16 24" fill="none" stroke={HAIR_SHEEN} strokeWidth="6" strokeLinecap="round" />
      {/* star clips + crescent clip */}
      <path d="M94 94 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill={GOLD} />
      <path d="M206 94 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill={GOLD} />
      <path d="M156 60 a8 8 0 1 0 5 14 a6.5 6.5 0 1 1 -5 -14 Z" fill={GOLD} />
      {/* face */}
      <Brows expr={expr} />
      <Eyes expr={expr} />
      {/* round gold glasses */}
      <g fill="none" stroke={GOLD} strokeWidth="4">
        <circle cx="118" cy="137" r="24" />
        <circle cx="182" cy="137" r="24" />
        <path d="M142 133 q8 -5 16 0" />
        <path d="M94 131 L79 122 M206 131 L221 122" />
      </g>
      <path d="M150 147 q4 8 -2 12" fill="none" stroke={SKIN_SHADE} strokeWidth="3" strokeLinecap="round" />
      <Mouth expr={expr} />
      {/* blush — deepens on shy/flustered beats */}
      <g opacity={blush}>
        <ellipse cx="99" cy="162" rx="16" ry="9" fill="url(#ink-blush-grad)" />
        <ellipse cx="201" cy="162" rx="16" ry="9" fill="url(#ink-blush-grad)" />
        {(expr === "shy" || flustered) && (
          <g stroke={BLUSH} strokeWidth="2" strokeLinecap="round" opacity="0.8">
            <path d="M90 158 l8 5 M92 166 l8 4 M210 158 l-8 5 M208 166 l-8 4" />
          </g>
        )}
      </g>
      <Reactions expr={expr} flustered={flustered} />
      {/* choker with crescent pendant */}
      <path d="M128 220 h44 v11 h-44 Z" fill={BLACK_CLOTH} stroke={PURPLE} strokeWidth="1.5" />
      <path d="M153 232 a7 7 0 1 0 4 12 a5.5 5.5 0 1 1 -4 -12 Z" fill={GOLD} />
      {/* outfit — fitted lace-trim top, cropped cardigan,
          high-waist skirt band (waist-up frame) */}
      <path d="M82 400 q-4 -96 22 -132 q16 -22 46 -24 q30 2 46 24 q26 36 22 132 Z" fill={BLACK_CLOTH} />
      <path d="M116 244 q34 20 68 0 q-6 14 -34 16 q-28 -2 -34 -16 Z" fill={SKIN} />
      <path d="M114 246 q9 11 18 1 q9 11 18 1 q9 11 18 1 q9 11 18 1" fill="none" stroke={LACE} strokeWidth="4" />
      {/* cropped cardigan panels */}
      <path d="M70 400 q-2 -104 30 -140 l16 6 q-20 52 -14 134 Z" fill={PURPLE} />
      <path d="M230 400 q2 -104 -30 -140 l-16 6 q20 52 14 134 Z" fill={PURPLE} />
      <path d="M100 262 q-14 60 -8 120 M200 262 q14 60 8 120" fill="none" stroke={PURPLE_DARK} strokeWidth="4" opacity="0.7" />
      <circle cx="112" cy="300" r="3.5" fill={GOLD} />
      <circle cx="188" cy="300" r="3.5" fill={GOLD} />
      {/* cardigan ribbed hem + waist */}
      <path d="M84 356 h132 v10 h-132 Z" fill={PURPLE_DARK} opacity="0.85" />
      {/* high-waist skirt band + belt */}
      <path d="M80 400 q2 -20 6 -34 h128 q4 14 6 34 Z" fill="#2a1030" />
      <path d="M86 372 h128" stroke={GOLD} strokeWidth="3" />
      <rect x="140" y="366" width="20" height="13" fill="none" stroke={GOLD} strokeWidth="3" />
      <path d="M104 384 v16 M128 384 v16 M172 384 v16 M196 384 v16" stroke={PURPLE} strokeWidth="4" opacity="0.8" />
      {/* crescent brooch + satchel strap */}
      <path d="M106 252 L192 332" stroke="#8a6d00" strokeWidth="7" opacity="0.9" />
      <path d="M168 274 a12 12 0 1 0 7 20 a9.5 9.5 0 1 1 -7 -20 Z" fill={GOLD} />
      <Pose expr={expr} />
    </svg>
  );
}
