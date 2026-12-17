import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import PixelIcon from "../components/PixelIcon.jsx";
import WindowFrame from "../components/WindowFrame.jsx";
import { CHECKOUT } from "../data/locations.js";
import "./CheckOut.css";

// ============================================================
// THE CHECK OUT — a haunted, liminal corner store in the
// Hexchange District. Mikachu's favorite place she's built:
// "a game I made with a crazy ass backstory... I can spend
// hours and days in there and I want other ppl to too."
//
// This is the explorable shell: aisles, freezer, counter,
// back door — all poke-able. Discoveries are placeholders
// clearly marked as hers to write; her real layout, rules,
// staff, and inventory drop into CHECKOUT in locations.js.
// ============================================================

const FOUND_KEY = "mikaverse-checkout-discoveries";

function loadFound() {
  try {
    const raw = window.localStorage.getItem(FOUND_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveFound(set) {
  try {
    window.localStorage.setItem(FOUND_KEY, JSON.stringify([...set]));
  } catch {
    /* private mode — discoveries just won't persist */
  }
}

// Pixel shelf rows for the aisles (placeholder stock).
function ShelfRows({ seed }) {
  const rows = [0, 1, 2, 3];
  return (
    <g>
      {rows.map((r) => (
        <g key={r}>
          <rect x="0" y={r * 22 + 16} width="100" height="4" fill="#3a4a4a" />
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <rect
              key={c}
              x={c * 16 + 3}
              y={r * 22 + 4 + ((seed + c + r) % 3)}
              width="10"
              height={12 - ((seed + c) % 3)}
              fill={["#2ee6a8", "#ff4fd8", "#ffd94d", "#7b2ff7", "#9ff5dd"][(seed + c + r) % 5]}
              opacity="0.8"
            />
          ))}
        </g>
      ))}
    </g>
  );
}

export default function CheckOut() {
  const [found, setFound] = useState(loadFound);
  const [card, setCard] = useState(null);

  const poke = useCallback((spot) => {
    setFound((prev) => {
      if (prev.has(spot.id)) return prev;
      const next = new Set(prev);
      next.add(spot.id);
      saveFound(next);
      if (next.size === CHECKOUT.spots.length) {
        setTimeout(() => {
          setCard({
            title: "C:\\Mikaverse\\TheCheckOut\\Receipt.txt",
            heading: "you poked everything in the store ✦",
            body: "The register prints a receipt nobody asked for. Mikachu is still writing what it says. Come back when the store grows, Glitch.",
          });
        }, 400);
      }
      return next;
    });
    setCard({
      title: `C:\\Mikaverse\\TheCheckOut\\${spot.id}.txt`,
      heading: spot.heading,
      body: spot.body,
    });
  }, []);

  return (
    <div className="CheckOut">
      <div className="checkout-sign" aria-hidden="true">
        <span className="checkout-sign-text">THE CHECK OUT</span>
        <span className="checkout-sign-open">open (probably)</span>
      </div>

      <p className="checkout-status">
        ✦ {CHECKOUT.status} · discoveries {found.size}/{CHECKOUT.spots.length}
      </p>
      <p className="checkout-intro">{CHECKOUT.intro}</p>

      <div
        className="checkout-scene"
        aria-label="Inside The Check Out. Activate a spot to poke around the store."
      >
        <div className="checkout-flicker" aria-hidden="true" />
        <svg
          className="checkout-art"
          viewBox="0 0 800 520"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="coWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b2b2b" />
              <stop offset="70%" stopColor="#14211f" />
              <stop offset="100%" stopColor="#0c1614" />
            </linearGradient>
          </defs>
          <rect width="800" height="520" fill="url(#coWall)" />
          {/* ceiling light strips */}
          <g fill="#9ff5dd" opacity="0.8">
            <rect x="90" y="26" width="180" height="8" />
            <rect x="310" y="26" width="180" height="8" />
            <rect x="530" y="26" width="180" height="8" />
          </g>
          {/* door + bell */}
          <rect x="360" y="46" width="80" height="110" fill="#0c1614" stroke="#2ee6a8" strokeWidth="3" />
          <circle cx="400" cy="40" r="7" fill="#ffd94d" />
          {/* aisles */}
          <g transform="translate(60,150)">
            <rect x="-6" y="-8" width="112" height="108" fill="#101d1b" stroke="#3a4a4a" strokeWidth="2" />
            <ShelfRows seed={1} />
          </g>
          <g transform="translate(230,170)">
            <rect x="-6" y="-8" width="112" height="108" fill="#101d1b" stroke="#3a4a4a" strokeWidth="2" />
            <ShelfRows seed={3} />
          </g>
          <g transform="translate(400,150)">
            <rect x="-6" y="-8" width="112" height="108" fill="#101d1b" stroke="#3a4a4a" strokeWidth="2" />
            <ShelfRows seed={5} />
          </g>
          {/* freezer case */}
          <g>
            <rect x="590" y="140" width="160" height="140" fill="#0e2a33" stroke="#9ff5dd" strokeWidth="3" />
            <rect x="602" y="152" width="64" height="116" fill="#bfefff" opacity="0.35" />
            <rect x="674" y="152" width="64" height="116" fill="#bfefff" opacity="0.22" />
            <path d="M610 160l40 90M690 160l30 70" stroke="#eaffff" strokeWidth="4" opacity="0.5" />
          </g>
          {/* floor */}
          <path d="M0 400 L800 400 L800 520 L0 520 Z" fill="#0a1210" />
          <g stroke="#1e3a36" strokeWidth="3">
            <path d="M0 440h800M0 480h800M120 400l-40 120M320 400l-10 120M520 400l10 120M700 400l40 120" />
          </g>
          {/* back door */}
          <rect x="40" y="330" width="70" height="120" fill="#0c1614" stroke="#ffd94d" strokeWidth="3" />
          <circle cx="98" cy="392" r="4" fill="#ffd94d" />
          {/* front window */}
          <g>
            <rect x="170" y="350" width="190" height="110" fill="#12081f" stroke="#7b2ff7" strokeWidth="3" />
            <path d="M265 350v110M170 405h190" stroke="#7b2ff7" strokeWidth="3" />
            <circle cx="210" cy="378" r="4" fill="#ffe9a8" />
            <circle cx="320" cy="382" r="3" fill="#ffe9a8" />
            <path d="M300 362a12 12 0 11-9 18 14 14 0 009-18z" fill="#ffd94d" />
          </g>
          {/* counter + register */}
          <g>
            <rect x="560" y="360" width="200" height="90" fill="#14211f" stroke="#2ee6a8" strokeWidth="3" />
            <rect x="610" y="322" width="70" height="40" fill="#0c1614" stroke="#ffd94d" strokeWidth="3" />
            <rect x="620" y="330" width="50" height="14" fill="#2ee6a8" opacity="0.8" />
            <path d="M660 322v-14h18" stroke="#ffd94d" strokeWidth="3" fill="none" />
          </g>
        </svg>

        {CHECKOUT.spots.map((spot) => (
          <button
            key={spot.id}
            type="button"
            className={`checkout-spot${found.has(spot.id) ? " is-found" : ""}`}
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            onClick={() => poke(spot)}
            aria-label={`Poke around: ${spot.label}`}
          >
            <span className="checkout-spot-badge" aria-hidden="true">
              <PixelIcon glyph={spot.glyph} size={22} />
            </span>
            <span className="checkout-spot-name">{spot.label}</span>
          </button>
        ))}
      </div>

      <p className="checkout-note">{CHECKOUT.note}</p>

      <div className="checkout-exits">
        <Link to="/hexchange" className="retro-btn">
          ← back to Hexchange District
        </Link>
        <Link to="/world" state={{ boot: true }} className="retro-btn is-gold">
          ✦ out to the world
        </Link>
      </div>

      {card && (
        <div className="checkout-card-dock">
          <WindowFrame
            title={card.title}
            glyph="store"
            onClose={() => setCard(null)}
            small
          >
            <div className="checkout-card">
              <p className="checkout-card-heading">{card.heading}</p>
              <p className="checkout-card-body">{card.body}</p>
              <button
                type="button"
                className="retro-btn is-gold"
                onClick={() => setCard(null)}
                autoFocus
              >
                keep poking around
              </button>
            </div>
          </WindowFrame>
        </div>
      )}
    </div>
  );
}
