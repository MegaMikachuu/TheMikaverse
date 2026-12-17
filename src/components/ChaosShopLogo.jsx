// SVG recreation of Mikachu's "Mikachu's Cosmic Chaos Shop of
// Wonders" logo (orange storm cloud, crescent + lightning bolt,
// pink pixel type). When her real PNG is uploaded, the shop
// location's `image` field in src/data/locations.js swaps in.
export default function ChaosShopLogo({ className = "" }) {
  return (
    <svg
      className={`chaos-logo ${className}`}
      viewBox="0 0 520 360"
      role="img"
      aria-label="Mikachu's Cosmic Chaos Shop of Wonders"
    >
      <defs>
        <linearGradient id="csCloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb347" />
          <stop offset="55%" stopColor="#ff7a1a" />
          <stop offset="100%" stopColor="#8a2be2" />
        </linearGradient>
        <linearGradient id="csBolt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe97a" />
          <stop offset="100%" stopColor="#ff9d1a" />
        </linearGradient>
      </defs>

      <rect width="520" height="360" fill="#160833" />
      {/* stars */}
      <g fill="#ffd94d">
        <path d="M70 40l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
        <path d="M150 90l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        <path d="M90 250l2.4 6 6 2.4-6 2.4L90 267l-2.4-6.2-6-2.4 6-2.4z" />
        <path d="M430 260l2.4 6 6 2.4-6 2.4L430 277l-2.4-6.2-6-2.4 6-2.4z" />
        <circle cx="200" cy="40" r="2.4" />
        <circle cx="330" cy="30" r="2" />
        <circle cx="470" cy="150" r="2.4" />
        <circle cx="40" cy="170" r="2" />
        <circle cx="260" cy="300" r="2.2" />
      </g>
      <g fill="#ff4fd8">
        <circle cx="120" cy="150" r="2" />
        <circle cx="400" cy="90" r="2" />
        <circle cx="350" cy="310" r="2" />
      </g>

      {/* crescent moon + lightning bolt */}
      <path d="M452 30a58 58 0 10-22 92 68 68 0 0022-92z" fill="#7b2ff7" />
      <path
        d="M470 34l-26 52h16l-14 44 40-58h-18l16-38z"
        fill="url(#csBolt)"
        stroke="#ff7a1a"
        strokeWidth="2"
      />

      {/* storm cloud */}
      <g fill="url(#csCloud)">
        <circle cx="170" cy="150" r="46" />
        <circle cx="235" cy="118" r="56" />
        <circle cx="310" cy="128" r="50" />
        <circle cx="365" cy="158" r="38" />
        <rect x="130" y="140" width="270" height="46" rx="20" />
      </g>
      <g fill="#8a2be2" opacity="0.55">
        <circle cx="205" cy="168" r="26" />
        <circle cx="330" cy="172" r="22" />
      </g>

      {/* mountains */}
      <path
        d="M0 360 L70 292 L130 332 L210 282 L290 336 L370 290 L450 334 L520 296 L520 360 Z"
        fill="#2a0a4a"
      />
      <path d="M210 282 L290 336 L252 336 L196 300 Z" fill="#ff4fd8" opacity="0.35" />
      <path d="M370 290 L450 334 L412 334 L356 306 Z" fill="#ff4fd8" opacity="0.3" />

      {/* wordmark */}
      <text
        x="260"
        y="196"
        textAnchor="middle"
        fontFamily="'VT323', monospace"
        fontSize="52"
        fill="#ff7ac3"
        stroke="#12081f"
        strokeWidth="6"
        paintOrder="stroke"
      >
        Mikachu's
      </text>
      <text
        x="260"
        y="240"
        textAnchor="middle"
        fontFamily="'VT323', monospace"
        fontSize="52"
        fill="#ff7ac3"
        stroke="#12081f"
        strokeWidth="6"
        paintOrder="stroke"
      >
        Cosmic Chaos
      </text>
      <text
        x="260"
        y="284"
        textAnchor="middle"
        fontFamily="'VT323', monospace"
        fontSize="52"
        fill="#ff7ac3"
        stroke="#12081f"
        strokeWidth="6"
        paintOrder="stroke"
      >
        Shop of Wonders
      </text>
    </svg>
  );
}
