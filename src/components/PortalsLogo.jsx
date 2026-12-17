import { LOGO } from "../data/locations.js";

// SVG recreation of Mikachu's "Mikaverse PORTALS" logo
// (gold crescent, purple script, glowing doorway).
// When her real PNG is uploaded, set LOGO.image in
// src/data/locations.js and this swaps to the file.
export default function PortalsLogo({ className = "" }) {
  if (LOGO.image) {
    return <img src={LOGO.image} alt={LOGO.alt} className={`portals-logo ${className}`} />;
  }

  return (
    <svg
      className={`portals-logo ${className}`}
      viewBox="0 0 640 220"
      role="img"
      aria-label="Mikaverse Portals"
    >
      <defs>
        <linearGradient id="plMoon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="55%" stopColor="#ffd94d" />
          <stop offset="100%" stopColor="#ff9d5c" />
        </linearGradient>
        <linearGradient id="plDoor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="55%" stopColor="#ffd94d" />
          <stop offset="100%" stopColor="#ff9d5c" />
        </linearGradient>
        <linearGradient id="plScript" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b98cff" />
          <stop offset="60%" stopColor="#9b4dff" />
          <stop offset="100%" stopColor="#c9a7ff" />
        </linearGradient>
        <radialGradient id="plGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffd94d" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffd94d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* sparkle trail */}
      <path
        d="M120 60 C 240 18, 420 14, 520 52"
        fill="none"
        stroke="#ffd94d"
        strokeWidth="2"
        strokeDasharray="1 7"
        strokeLinecap="round"
        opacity="0.8"
      />
      <g fill="#ffd94d">
        <path d="M150 44l2.2 5.6 5.6 2.2-5.6 2.2L150 60l-2.2-6-5.6-2.2 5.6-2.2z" />
        <path d="M492 40l2.6 6.4 6.4 2.6-6.4 2.6L492 58l-2.6-6.4L483 49l6.4-2.6z" />
        <path d="M112 78l1.8 4.4 4.4 1.8-4.4 1.8L112 91l-1.8-4.4L106 85l4.4-1.8z" />
        <circle cx="196" cy="30" r="2.4" />
        <circle cx="548" cy="86" r="2.2" />
        <circle cx="470" cy="22" r="2" />
      </g>

      {/* gold crescent moon */}
      <path
        d="M118 38a72 72 0 1026 116 84 84 0 01-26-116z"
        fill="url(#plMoon)"
      />

      {/* glowing doorway */}
      <circle cx="548" cy="108" r="86" fill="url(#plGlow)" />
      <path
        d="M512 176V96a36 36 0 0172 0v80z"
        fill="#2a0a4a"
        stroke="#c9a7ff"
        strokeWidth="4"
      />
      <path d="M522 176V98a26 26 0 0152 0v78z" fill="url(#plDoor)" />
      <path
        d="M548 96l2.4 6 6 2.4-6 2.4L548 113l-2.4-6.2-6-2.4 6-2.4z"
        fill="#fff"
        opacity="0.9"
      />
      <rect x="504" y="176" width="88" height="6" fill="#ffd94d" opacity="0.85" />
      <ellipse cx="548" cy="190" rx="58" ry="7" fill="#7b2ff7" opacity="0.35" />

      {/* wordmark */}
      <text
        x="118"
        y="128"
        fontFamily="'Great Vibes', cursive"
        fontSize="92"
        fill="url(#plScript)"
      >
        Mikaverse
      </text>
      <line x1="150" y1="162" x2="216" y2="162" stroke="#ffd94d" strokeWidth="2" />
      <text
        x="318"
        y="172"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="30"
        letterSpacing="14"
        fill="#ffd94d"
      >
        PORTALS
      </text>
      <line x1="420" y1="162" x2="486" y2="162" stroke="#ffd94d" strokeWidth="2" />
    </svg>
  );
}
