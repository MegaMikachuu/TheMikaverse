// Tiny pixel-style SVG glyphs for desktop icons, taskbar, and start menu.
// Drawn on a 24x24 grid. Phase 7 pixel pass: hero glyphs are true
// blocky pixel art (rects + staircase paths, H/V lines only); the rest
// get square stroke caps + crispEdges from pixel.css.

const GLYPHS = {
  portal: (
    <>
      <path
        fillRule="evenodd"
        d="M8 3h8v2h2v2h2v10h-2v2h-2v2H8v-2H6v-2H4V7h2V5h2z M9 7h6v2h2v6h-2v2H9v-2H7V9h2z"
        fill="currentColor"
      />
      <path d="M11 9h2v2h2v2h-2v2h-2v-2H9v-2h2z" fill="currentColor" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h3l2.2 10h9.6l1.7-7H7" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="9" cy="19" r="1.8" fill="currentColor" />
      <circle cx="17" cy="19" r="1.8" fill="currentColor" />
    </>
  ),
  book: (
    <>
      <path d="M5 3h13v18H5z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M8 3v18" stroke="currentColor" strokeWidth="2" />
      <path d="M11 8h4M11 12h4" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  scroll: (
    <>
      <path d="M6 4h11a3 3 0 013 3v10a3 3 0 01-3 3H6z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M9 9h7M9 13h7" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  moon: (
    <path
      d="M9 3h5v2h-2v2h-2v2h-1v6h1v2h2v2h2v2H9v-2H7v-2H5V7h2V5h2z"
      fill="currentColor"
    />
  ),
  candle: (
    <>
      <rect x="11" y="2" width="2" height="3" fill="currentColor" />
      <rect x="10" y="5" width="4" height="3" fill="currentColor" opacity="0.75" />
      <rect x="8" y="9" width="8" height="11" fill="currentColor" />
      <rect x="6" y="20" width="12" height="2" fill="currentColor" opacity="0.75" />
    </>
  ),
  paw: (
    <>
      <rect x="4" y="9" width="3" height="4" fill="currentColor" />
      <rect x="8" y="5" width="3" height="4" fill="currentColor" />
      <rect x="13" y="5" width="3" height="4" fill="currentColor" />
      <rect x="17" y="9" width="3" height="4" fill="currentColor" />
      <rect x="7" y="13" width="10" height="3" fill="currentColor" />
      <rect x="6" y="16" width="12" height="3" fill="currentColor" />
      <rect x="8" y="19" width="8" height="2" fill="currentColor" />
    </>
  ),
  star: (
    <>
      <rect x="11" y="2" width="2" height="2" fill="currentColor" />
      <rect x="10" y="4" width="4" height="2" fill="currentColor" />
      <rect x="9" y="6" width="6" height="2" fill="currentColor" />
      <rect x="4" y="8" width="16" height="2" fill="currentColor" />
      <rect x="7" y="10" width="10" height="2" fill="currentColor" />
      <rect x="9" y="12" width="6" height="2" fill="currentColor" />
      <rect x="8" y="14" width="2" height="2" fill="currentColor" />
      <rect x="14" y="14" width="2" height="2" fill="currentColor" />
      <rect x="7" y="16" width="2" height="2" fill="currentColor" />
      <rect x="15" y="16" width="2" height="2" fill="currentColor" />
      <rect x="6" y="18" width="2" height="2" fill="currentColor" />
      <rect x="16" y="18" width="2" height="2" fill="currentColor" />
    </>
  ),
  // Glitch Serpent: an S-curve pixel snake, head up-right
  // with a forked tongue, chasing its own sparkle.
  serpent: (
    <>
      <rect x="16" y="3" width="5" height="4" fill="currentColor" />
      <rect x="14" y="5" width="4" height="3" fill="currentColor" />
      <rect x="11" y="7" width="4" height="3" fill="currentColor" />
      <rect x="8" y="9" width="4" height="3" fill="currentColor" />
      <rect x="6" y="12" width="4" height="3" fill="currentColor" />
      <rect x="8" y="15" width="4" height="3" fill="currentColor" />
      <rect x="11" y="17" width="4" height="3" fill="currentColor" />
      <rect x="15" y="18" width="4" height="2" fill="currentColor" />
      <rect x="19" y="17" width="2" height="2" fill="currentColor" />
      <rect x="21" y="4" width="2" height="1" fill="currentColor" />
      <rect x="22" y="3" width="1" height="1" fill="currentColor" />
      <rect x="22" y="5" width="1" height="1" fill="currentColor" />
    </>
  ),
  bulb: (
    <>
      <path
        fillRule="evenodd"
        d="M9 3h6v2h2v6h-2v2H9v-2H7V5h2z M10 6h4v4h-4z"
        fill="currentColor"
      />
      <rect x="11" y="7" width="2" height="3" fill="currentColor" />
      <rect x="9" y="15" width="6" height="2" fill="currentColor" />
      <rect x="10" y="18" width="4" height="2" fill="currentColor" />
    </>
  ),
  id: (
    <>
      <rect x="3" y="5" width="18" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="8.5" cy="11" r="2.2" fill="currentColor" />
      <path d="M5.5 16.5c.8-1.6 1.8-2.3 3-2.3s2.2.7 3 2.3M14.5 9.5h4M14.5 13h4" stroke="currentColor" strokeWidth="1.8" fill="none" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="6" width="18" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  radio: (
    <>
      <rect x="3" y="10" width="18" height="9" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M6 10L18 3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="8" cy="14.5" r="2.4" fill="currentColor" />
      <path d="M13.5 13h5M13.5 16.5h5" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  exe: (
    <>
      <path
        fillRule="evenodd"
        d="M4 4h16v12H4z M6 6h12v8H6z"
        fill="currentColor"
      />
      <path d="M10 7h3v2h2v2h-2v2h-3z" fill="currentColor" />
      <rect x="11" y="17" width="2" height="3" fill="currentColor" />
      <rect x="8" y="20" width="8" height="2" fill="currentColor" />
    </>
  ),
  signal: (
    <>
      <rect x="11" y="16" width="2" height="2" fill="currentColor" />
      <rect x="8" y="13" width="2" height="2" fill="currentColor" />
      <rect x="14" y="13" width="2" height="2" fill="currentColor" />
      <rect x="10" y="11" width="4" height="2" fill="currentColor" />
      <rect x="5" y="10" width="2" height="2" fill="currentColor" />
      <rect x="17" y="10" width="2" height="2" fill="currentColor" />
      <rect x="7" y="7" width="3" height="2" fill="currentColor" />
      <rect x="14" y="7" width="3" height="2" fill="currentColor" />
      <rect x="10" y="5" width="4" height="2" fill="currentColor" />
    </>
  ),
  castle: (
    <>
      <path d="M4 21V9h4V5h3v4h2V5h3v4h4v12z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M10 21v-5a2 2 0 014 0v5" fill="currentColor" />
    </>
  ),
  storm: (
    <>
      <path d="M7 18a4.5 4.5 0 01-.6-8.95A6 6 0 0118 8a4.8 4.8 0 011 9.4z" fill="none" stroke="currentColor" strokeWidth="2.1" />
      <path d="M12.5 13l-2.6 4.4h2.3L10.6 21l4-5.2h-2.4z" fill="currentColor" />
    </>
  ),
  coin: (
    <>
      <path
        fillRule="evenodd"
        d="M8 3h8v2h2v2h2v10h-2v2h-2v2H8v-2H6v-2H4V7h2V5h2z M9 7h6v2h2v6h-2v2H9v-2H7V9h2z"
        fill="currentColor"
      />
      <rect x="11" y="7" width="2" height="10" fill="currentColor" />
      <rect x="9" y="8" width="6" height="2" fill="currentColor" />
      <rect x="9" y="11" width="6" height="2" fill="currentColor" />
      <rect x="9" y="14" width="6" height="2" fill="currentColor" />
    </>
  ),
  magnifier: (
    <>
      <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M15 15l5.5 5.5" stroke="currentColor" strokeWidth="2.6" />
      <path d="M8 10.5h5M10.5 8v5" stroke="currentColor" strokeWidth="1.6" />
    </>
  ),
  hex: (
    <>
      <path d="M12 2.5l8 4.7v9.6l-8 4.7-8-4.7V7.2z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 8l3.4 2v4L12 16l-3.4-2v-4z" fill="currentColor" />
    </>
  ),
  store: (
    <>
      <path d="M4 9l1.5-4h13L20 9" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M4 9a2.7 2.7 0 005.3 0 2.7 2.7 0 005.4 0A2.7 2.7 0 0020 9" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M5.5 12v8h13v-8M10 20v-5h4v5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </>
  ),
  cup: (
    <>
      <path d="M5 9h12v6a5 5 0 01-5 5h-2a5 5 0 01-5-5z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M17 10.5h1.8a2.7 2.7 0 010 5.4H17M8.5 3.5c0 1.4 1 1.6 1 3M12.5 3.5c0 1.4 1 1.6 1 3" fill="none" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  frame: (
    <>
      <rect x="4" y="4" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <rect x="7.5" y="7.5" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 10l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5L11 12z" fill="currentColor" />
    </>
  ),
  thread: (
    <>
      <path d="M17 3l4 4-9.5 9.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="18.6" cy="5.4" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 16c-3 1-5 3-5.5 5.5M11 16c1.5 2.5 1 4.5-1 6" fill="none" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  maze: (
    <>
      <path d="M4 4h16v16H4z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M4 9h10M14 9v5M9 20v-6h7M9 14H4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="16.5" cy="16.5" r="1.6" fill="currentColor" />
    </>
  ),
  fox: (
    <>
      <path d="M5 4l5 3h4l5-3-1 7a7 7 0 01-6 6 7 7 0 01-6-6z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M8.5 12.5h.01M15.5 12.5h.01" stroke="currentColor" strokeWidth="2.8" />
      <path d="M10.8 15.2h2.4l-1.2 1.6z" fill="currentColor" />
    </>
  ),
  crystal: (
    <>
      <path d="M12 3l5 6-5 12L7 9z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M7 9h10M12 3v18" stroke="currentColor" strokeWidth="1.7" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="14" r="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M11.8 10.2L20 2M16.5 5.5l3 3M13.5 8.5l2.5 2.5" stroke="currentColor" strokeWidth="2.2" fill="none" />
    </>
  ),
  sparkle: (
    <>
      <path d="M11 3h2v3h2v2h3v2h-3v2h-2v3h-2v-3H9v-2H6v-2h3V8h2z" fill="currentColor" />
      <rect x="18" y="15" width="2" height="2" fill="currentColor" />
      <rect x="17" y="17" width="4" height="2" fill="currentColor" />
      <rect x="18" y="19" width="2" height="2" fill="currentColor" />
    </>
  ),
  floppy: (
    <>
      <path d="M5 3h11v3h3v15H5z" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <rect x="8" y="3" width="7" height="6" fill="currentColor" />
      <rect x="11" y="4" width="2" height="3" fill="var(--os-ink, #12081f)" />
      <rect x="8" y="13" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="10" y="16" width="4" height="2" fill="currentColor" />
    </>
  ),
  // Tiny planet under a crescent + stars — the 3D night world.
  planet: (
    <>
      <rect x="3" y="3" width="2" height="2" fill="currentColor" opacity="0.8" />
      <rect x="19" y="2" width="2" height="2" fill="currentColor" opacity="0.8" />
      <path d="M17 4h3v2h-2v2h-1v3h1v2h2v2h-3v-2h-2v-2h-1V8h1V6h2z" fill="currentColor" />
      <path d="M7 12h10v2h2v3h-2v2H7v-2H5v-3h2z" fill="currentColor" />
      <rect x="9" y="10" width="2" height="2" fill="currentColor" />
      <rect x="13" y="10" width="3" height="2" fill="currentColor" opacity="0.75" />
      <rect x="10" y="15" width="2" height="2" fill="#12081f" opacity="0.55" />
      <rect x="14" y="16" width="2" height="2" fill="#12081f" opacity="0.55" />
    </>
  ),
  // Fullscreen: four corner brackets reaching out.
  fullscreen: (
    <>
      <path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <rect x="10" y="10" width="4" height="4" fill="currentColor" />
    </>
  ),
  // Exit fullscreen: brackets folding back in.
  fullscreenExit: (
    <>
      <path d="M9 3v6H3M21 9h-6V3M15 21v-6h6M3 15h6v6" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <rect x="10" y="10" width="4" height="4" fill="currentColor" />
    </>
  ),
};

export default function PixelIcon({ glyph, size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className="pixel-icon"
    >
      {GLYPHS[glyph] || GLYPHS.star}
    </svg>
  );
}
