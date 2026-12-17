// Tiny pixel-style SVG glyphs for desktop icons, taskbar, and start menu.
// Drawn on a 24x24 grid with chunky shapes so they read "retro" at any size.

const GLYPHS = {
  portal: (
    <>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M12 7l1.4 3.6L17 12l-3.6 1.4L12 17l-1.4-3.6L7 12l3.6-1.4z" fill="currentColor" />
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
    <path d="M19 14.5A8 8 0 019.5 5 8.5 8.5 0 1020 15z" fill="currentColor" />
  ),
  paw: (
    <>
      <ellipse cx="12" cy="16" rx="4.5" ry="3.6" fill="currentColor" />
      <circle cx="5.5" cy="10.5" r="2" fill="currentColor" />
      <circle cx="9.5" cy="7.5" r="2.1" fill="currentColor" />
      <circle cx="14.5" cy="7.5" r="2.1" fill="currentColor" />
      <circle cx="18.5" cy="10.5" r="2" fill="currentColor" />
    </>
  ),
  star: (
    <path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z" fill="currentColor" />
  ),
  bulb: (
    <>
      <circle cx="12" cy="10" r="5.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M9.5 19h5M10.5 21.5h3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 6.5v3M9.8 8l1.4 1.6M14.2 8l-1.4 1.6" stroke="currentColor" strokeWidth="1.6" />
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
