// ============================================================
// InkSpriteV1 — PRESERVED ASSET (Dec 21, 2026).
// Mikachu: "do remember this version you have cause she's
// cute and can be used elsewhere." This is the original
// cute Ink sprite exactly as shipped in the Ink VN build
// (commit 135ac88c), kept in the codebase for reuse in
// other scenes/cameos. The VN now uses InkSprite (v2, the
// hot goth nerd restyle). Do not delete or restyle this
// file — copy it if a variant is needed.
//
// A cute Black goth nerdy elf: rich brown skin, long
// plum-black hair with star clips, pointed elf ears with a
// gold cuff, round gold glasses, black turtleneck + lace
// collar, purple cardigan, crescent brooch, book satchel.
// Expressions: neutral / talking / shy / excited /
// thinking / startled — eyes, brows, mouth, blush, and
// pose (book clutched, hand on chin, hands clasped) swap.
// ============================================================

const SKIN = "#7a4a2b";
const SKIN_SHADE = "#633a20";
const HAIR = "#241430";
const HAIR_SHEEN = "#4b2566";
const GOLD = "#ffd94d";
const PURPLE = "#5b2a86";
const BLACK_CLOTH = "#171221";
const LACE = "#e8dcff";
const BLUSH = "#ff8fb3";
const EYE = "#1a0f24";

function Eyes({ expr }) {
  if (expr === "excited") {
    // sparkle eyes
    return (
      <g fill={GOLD}>
        <path d="M118 128 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" />
        <path d="M182 128 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" />
      </g>
    );
  }
  if (expr === "shy") {
    // looking down-ish, happy-shy arcs
    return (
      <g fill="none" stroke={EYE} strokeWidth="4" strokeLinecap="round">
        <path d="M108 140 q10 7 20 0" />
        <path d="M172 140 q10 7 20 0" />
      </g>
    );
  }
  if (expr === "startled") {
    return (
      <g>
        <circle cx="118" cy="136" r="9" fill="#fff" />
        <circle cx="182" cy="136" r="9" fill="#fff" />
        <circle cx="118" cy="137" r="4" fill={EYE} />
        <circle cx="182" cy="137" r="4" fill={EYE} />
      </g>
    );
  }
  if (expr === "thinking") {
    // glancing up-sideways, glasses glint
    return (
      <g>
        <ellipse cx="118" cy="136" rx="7" ry="9" fill={EYE} />
        <ellipse cx="182" cy="136" rx="7" ry="9" fill={EYE} />
        <circle cx="121" cy="131" r="2.4" fill="#fff" />
        <circle cx="185" cy="131" r="2.4" fill="#fff" />
        <path d="M196 118 l14 26" stroke="#fff" strokeWidth="5" opacity="0.75" strokeLinecap="round" />
        <path d="M206 118 l10 20" stroke="#fff" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
      </g>
    );
  }
  // neutral / talking
  return (
    <g>
      <ellipse cx="118" cy="136" rx="7" ry="10" fill={EYE} />
      <ellipse cx="182" cy="136" rx="7" ry="10" fill={EYE} />
      <circle cx="121" cy="131" r="2.6" fill="#fff" />
      <circle cx="185" cy="131" r="2.6" fill="#fff" />
      <path d="M108 126 q10 -5 20 -1 M172 125 q10 -4 20 1" fill="none" stroke={EYE} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Brows({ expr }) {
  const y = expr === "startled" ? 108 : expr === "thinking" ? 114 : 112;
  const d =
    expr === "shy"
      ? "M104 116 q14 -8 28 -2 M168 114 q14 -6 28 2"
      : expr === "thinking"
        ? "M104 112 q14 -4 28 2 M168 110 q14 -6 28 -2"
        : `M104 ${y + 4} q14 -6 28 -2 M168 ${y + 2} q14 -4 28 2`;
  return <path d={d} fill="none" stroke={HAIR} strokeWidth="4.5" strokeLinecap="round" />;
}

function Mouth({ expr }) {
  switch (expr) {
    case "talking":
      return <ellipse cx="150" cy="172" rx="9" ry="11" fill="#4a1f2b" stroke={SKIN_SHADE} strokeWidth="2" />;
    case "excited":
      return <path d="M134 166 q16 16 32 0 q-4 14 -16 14 q-12 0 -16 -14 Z" fill="#4a1f2b" stroke={SKIN_SHADE} strokeWidth="2" />;
    case "shy":
      return <path d="M140 170 q10 6 20 0" fill="none" stroke="#4a1f2b" strokeWidth="3.5" strokeLinecap="round" />;
    case "startled":
      return <ellipse cx="150" cy="172" rx="6" ry="8" fill="#4a1f2b" />;
    case "thinking":
      return <path d="M140 172 q10 -3 20 1" fill="none" stroke="#4a1f2b" strokeWidth="3.5" strokeLinecap="round" />;
    default:
      return <path d="M138 168 q12 8 24 0" fill="none" stroke="#4a1f2b" strokeWidth="3.5" strokeLinecap="round" />;
  }
}

function Pose({ expr }) {
  if (expr === "thinking") {
    // hand on chin
    return (
      <g>
        <path d="M96 300 q-6 -70 30 -104" fill="none" stroke={PURPLE} strokeWidth="26" strokeLinecap="round" />
        <circle cx="132" cy="192" r="13" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
        <path d="M204 300 q10 -40 -6 -70" fill="none" stroke={PURPLE} strokeWidth="26" strokeLinecap="round" />
      </g>
    );
  }
  if (expr === "excited" || expr === "startled") {
    // book clutched to chest
    return (
      <g>
        <path d="M92 306 q2 -60 34 -84 M208 306 q-2 -60 -34 -84" fill="none" stroke={PURPLE} strokeWidth="26" strokeLinecap="round" />
        <g transform="rotate(-4 150 262)">
          <rect x="112" y="222" width="76" height="84" rx="5" fill="#5c1a4a" stroke={GOLD} strokeWidth="3" />
          <rect x="122" y="232" width="56" height="64" fill="#efe7ff" />
          <path d="M130 246 h40 M130 258 h34 M130 270 h38" stroke="#6b5b95" strokeWidth="3" />
          <path d="M150 282 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill={GOLD} />
        </g>
        <circle cx="118" cy="262" r="11" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
        <circle cx="182" cy="262" r="11" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      </g>
    );
  }
  // shy / neutral / talking: hands clasped low
  return (
    <g>
      <path d="M94 306 q6 -44 36 -62 M206 306 q-6 -44 -36 -62" fill="none" stroke={PURPLE} strokeWidth="26" strokeLinecap="round" />
      <circle cx="140" cy="252" r="11" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      <circle cx="162" cy="252" r="11" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
    </g>
  );
}

export default function InkSpriteV1({ expr = "neutral", className = "" }) {
  const blush = expr === "shy" || expr === "startled" ? 0.85 : expr === "excited" ? 0.4 : 0.18;
  return (
    <svg
      viewBox="0 0 300 400"
      className={`ink-sprite ink-sprite-v1 ${className}`}
      role="img"
      aria-label={`Ink (v1), ${expr}`}
      focusable="false"
    >
      {/* back hair */}
      <path d="M62 400 V150 q0 -110 88 -112 q88 2 88 112 V400 h-34 V190 q0 -70 -54 -72 q-54 2 -54 72 V400 Z" fill={HAIR} />
      <path d="M84 400 V170 q0 -84 30 -104 M216 400 V170 q0 -84 -30 -104" fill="none" stroke={HAIR_SHEEN} strokeWidth="7" opacity="0.7" />
      {/* elf ears */}
      <path d="M66 128 L26 104 q-6 -3 -3 5 l22 42 q8 12 21 8 Z" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      <path d="M234 128 L274 104 q6 -3 3 5 l-22 42 q-8 12 -21 8 Z" fill={SKIN} stroke={SKIN_SHADE} strokeWidth="2.5" />
      <circle cx="252" cy="142" r="5" fill="none" stroke={GOLD} strokeWidth="3" />
      {/* neck + face */}
      <rect x="134" y="196" width="32" height="34" fill={SKIN_SHADE} />
      <ellipse cx="150" cy="140" rx="62" ry="70" fill={SKIN} />
      {/* front hair / bangs */}
      <path d="M86 138 q-4 -84 64 -86 q68 2 64 86 q-10 -38 -30 -48 q4 16 -2 24 q-14 -22 -32 -24 q-18 2 -32 24 q-6 -8 -2 -24 q-20 10 -30 48 Z" fill={HAIR} />
      <path d="M104 84 q20 -18 46 -18" fill="none" stroke={HAIR_SHEEN} strokeWidth="6" strokeLinecap="round" />
      {/* star clips */}
      <path d="M96 96 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill={GOLD} />
      <path d="M204 96 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill={GOLD} />
      <circle cx="150" cy="66" r="5" fill={GOLD} />
      {/* face */}
      <Brows expr={expr} />
      <Eyes expr={expr} />
      {/* round gold glasses */}
      <g fill="none" stroke={GOLD} strokeWidth="4">
        <circle cx="118" cy="136" r="24" />
        <circle cx="182" cy="136" r="24" />
        <path d="M142 132 q8 -5 16 0" />
        <path d="M94 130 L80 122 M206 130 L220 122" />
      </g>
      <path d="M150 146 q4 8 -2 12" fill="none" stroke={SKIN_SHADE} strokeWidth="3" strokeLinecap="round" />
      <Mouth expr={expr} />
      <g fill={BLUSH} opacity={blush}>
        <ellipse cx="100" cy="162" rx="12" ry="6" />
        <ellipse cx="200" cy="162" rx="12" ry="6" />
      </g>
      {/* outfit: turtleneck + lace collar + cardigan */}
      <path d="M70 400 V300 q0 -58 80 -62 q80 4 80 62 V400 Z" fill={BLACK_CLOTH} />
      <path d="M70 400 V306 q0 -52 38 -62 l8 156 Z M230 400 V306 q0 -52 -38 -62 l-8 156 Z" fill={PURPLE} />
      <path d="M122 238 h56 v14 h-56 Z" fill={BLACK_CLOTH} stroke={SKIN_SHADE} strokeWidth="2" />
      <path d="M118 252 q8 10 16 0 q8 10 16 0 q8 10 16 0 q8 10 16 0" fill="none" stroke={LACE} strokeWidth="4" />
      {/* crescent brooch + satchel strap */}
      <path d="M104 246 L196 330" stroke="#8a6d00" strokeWidth="9" />
      <path d="M170 272 a13 13 0 1 0 8 22 a10 10 0 1 1 -8 -22 Z" fill={GOLD} />
      <Pose expr={expr} />
    </svg>
  );
}
