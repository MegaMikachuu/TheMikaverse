import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PixelIcon from "../components/PixelIcon.jsx";
import WindowFrame from "../components/WindowFrame.jsx";
import { useSave } from "../save/SaveContext.jsx";
import { CHECKOUT, LOCATIONS } from "../data/locations.js";
import {
  doorBell,
  dialBlip,
  chaChing,
  paChime,
  freezerThunk,
  glitchZap,
  uiClick,
  freezerHum,
} from "../audio/sound.js";
import "./CheckOut.css";

// ============================================================
// THE CHECK OUT — a supernatural convenience store in the
// Hexchange District. Mikachu's favorite place she's built:
// "a game I made with a crazy ass backstory... I can spend
// hours and days in there and I want other ppl to too."
//
// Foundational lore (her Check Out handoff): the store simply
// appeared one day; it is alive and runs itself; its unseen
// manager is known only through overhead announcements; the
// longer a Glitch stays inside, the stranger things become.
// "You can find anything inside The Check Out. Everything
// has a price."
//
// Phase 3 wires that lore in: door bell, freezer hum, register,
// PA announcements from the unseen manager, and a playful
// reality-distortion escalation (sign flicker, security-screen
// glitch, aisle label swap, impossible displays, wandering
// exits). Layout/rules/staff/inventory remain hers to document
// in CHECKOUT data (locations.js).
// ============================================================

const SPOT_SOUNDS = {
  "door-bell": doorBell,
  freezer: freezerThunk,
  counter: chaChing,
  "back-door": glitchZap,
};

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
  const navigate = useNavigate();
  const {
    save,
    profile,
    recordCheckoutDiscovery,
    recordCheckoutVisit,
    recordCheckoutStage,
  } = useSave();
  const found = new Set(save.progress.checkoutDiscoveries);
  const [card, setCard] = useState(null);
  const [announcement, setAnnouncement] = useState(null);
  const [stage, setStage] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [aisleSwapped, setAisleSwapped] = useState(false);
  const [registerDisplay, setRegisterDisplay] = useState("TOTAL: $0.00");
  const [clockDisplay, setClockDisplay] = useState("OPEN");
  const announceIndex = useRef(0);
  const reducedMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const stages = CHECKOUT.distortion.stages;

  const announce = useCallback((text) => {
    paChime();
    setAnnouncement(text);
  }, []);

  // The bell rings a half-second before you touch the door.
  // The freezer hums the whole time you're inside. The store
  // remembers every visit in the save file.
  const visitRecordedRef = useRef(false);
  useEffect(() => {
    if (!visitRecordedRef.current) {
      visitRecordedRef.current = true;
      recordCheckoutVisit();
    }
    // The store connects to you first: a short dial-up chirp,
    // then the bell that rings before you touch the door.
    dialBlip();
    const bell = setTimeout(doorBell, 750);
    freezerHum.start();
    return () => {
      clearTimeout(bell);
      freezerHum.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Time inside drives the distortion (her lore: the longer
  // someone remains, the stranger things become).
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let next = 0;
    stages.forEach((st, i) => {
      if (seconds >= st.at) next = i;
    });
    if (next !== stage) {
      setStage(next);
      const st = stages[next];
      recordCheckoutStage(next, st.id, seconds);
      if (st.announcement) announce(st.announcement);
      if (st.id === "warping") {
        setAisleSwapped(true);
        setRegisterDisplay(
          CHECKOUT.distortion.registerDisplays[
            Math.floor(Math.random() * CHECKOUT.distortion.registerDisplays.length)
          ]
        );
        setClockDisplay(
          CHECKOUT.distortion.clockDisplays[
            Math.floor(Math.random() * CHECKOUT.distortion.clockDisplays.length)
          ]
        );
        if (!reducedMotion.current) glitchZap();
      }
      if (st.id === "stirring" && !reducedMotion.current) glitchZap();
    }
  }, [seconds, stage, stages, announce, recordCheckoutStage]);

  // Leaving the store writes your longest stay to the save.
  const secondsRef = useRef(0);
  useEffect(() => {
    secondsRef.current = seconds;
  }, [seconds]);
  useEffect(
    () => () => {
      recordCheckoutStage(stageRef.current, stages[stageRef.current]?.id || "calm", secondsRef.current);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // The unseen manager, on the PA: first announcement ~10s
  // after entry, then rotating every ~30s. Timers run off a
  // stage ref so distortion stage changes never reset them
  // (that reset was pushing the first announcement late).
  const stageRef = useRef(0);
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    const first = setTimeout(() => {
      const a = CHECKOUT.announcements[announceIndex.current % CHECKOUT.announcements.length];
      announceIndex.current += 1;
      announce(a.text);
    }, 10000);
    const rotate = setInterval(() => {
      const pool = CHECKOUT.announcements;
      const offset = stageRef.current >= 2 ? Math.floor(pool.length / 2) : 0;
      const a = pool[(announceIndex.current + offset) % pool.length];
      announceIndex.current += 1;
      announce(a.text);
    }, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(rotate);
    };
  }, [announce]);

  // Announcements dismiss themselves; the manager never waits.
  useEffect(() => {
    if (!announcement) return;
    const t = setTimeout(() => setAnnouncement(null), 12000);
    return () => clearTimeout(t);
  }, [announcement]);

  const poke = useCallback(
    (spot) => {
      const sfx = SPOT_SOUNDS[spot.id] || uiClick;
      sfx();
      const isNew = recordCheckoutDiscovery(spot.id);
      if (isNew && found.size + 1 === CHECKOUT.spots.length) {
        setTimeout(() => {
          setCard({
            title: "C:\\Mikaverse\\TheCheckOut\\Receipt.txt",
            heading: "you poked everything in the store ✦",
            body: `The register prints a receipt nobody asked for. Everything has a price — yours reads: one (1) story, paid in full, no refunds, store credit in memories. Come back soon${profile ? `, ${profile.name}` : ", Glitch"}.`,
          });
        }, 400);
      }
      setCard({
        title: `C:\\Mikaverse\\TheCheckOut\\${spot.id}.txt`,
        heading: spot.heading,
        body: spot.body,
      });
    },
    [recordCheckoutDiscovery, found.size, profile]
  );

  // At the unstable stage the world door gets ideas: it may
  // deposit the Glitch somewhere completely different. The
  // Hexchange exit below always behaves. Never trapped.
  const unstable = stages[stage]?.id === "unstable";
  function leaveToWorld() {
    uiClick();
    if (unstable) {
      const routes = CHECKOUT.distortion.exitRoutes;
      const dest = routes[Math.floor(Math.random() * routes.length)];
      const destLabel =
        LOCATIONS.find((l) => l.path === dest)?.shortLabel ||
        LOCATIONS.find((l) => l.path === dest)?.label ||
        "somewhere else";
      setCard({
        title: "C:\\Mikaverse\\TheCheckOut\\Exit.txt",
        heading: "the door had other plans ✦",
        body: `You push out into the night and arrive at ${destLabel} — not where you entered. The store does that sometimes. (The Hexchange exit still behaves, if you'd rather walk.)`,
        exitTo: dest,
      });
      return;
    }
    navigate("/world3d");
  }

  const stageClass = `is-stage-${stages[stage]?.id || "calm"}`;

  return (
    <div className={`CheckOut ${stageClass}`}>
      <div className="checkout-sign" aria-hidden="true">
        <span className="checkout-sign-text">THE CHECK OUT</span>
        <span className="checkout-sign-open">open (probably)</span>
      </div>

      <p className="checkout-status">
        ✦ {CHECKOUT.status} · discoveries {found.size}/{CHECKOUT.spots.length}
        {save.progress.checkoutVisits > 0
          ? ` · visit #${save.progress.checkoutVisits}`
          : ""}
        {save.progress.checkoutMaxStage > 0
          ? ` · deepest warp: ${save.progress.checkoutMaxStageId}`
          : ""}
      </p>
      <p className="checkout-promise">{CHECKOUT.promise}</p>
      <p className="checkout-intro">{CHECKOUT.intro}</p>

      <div className="checkout-game-cta">
        <p className="checkout-game-cta-head">🛎 now hiring: night shift, 22:00 → dawn</p>
        <p className="checkout-game-cta-body">
          The store is taking applications. Work the shift in the visual
          novel: Don's three rules, Rosa, the Nurse, sketchy employee mail,
          and a dawn you have to earn. Everything has a price.
        </p>
        <Link to="/apps/the-check-out" className="retro-btn is-gold" onClick={uiClick}>
          ▶ clock in — play The Check Out
        </Link>
      </div>

      {announcement && (
        <div className="checkout-pa" role="status" aria-live="polite">
          <span className="checkout-pa-tag" aria-hidden="true">
            ♪ PA
          </span>
          <p>
            <span className="checkout-pa-who">overhead, a voice nobody can place:</span>{" "}
            “{announcement}”
          </p>
          <button
            type="button"
            className="checkout-pa-dismiss"
            onClick={() => setAnnouncement(null)}
            aria-label="Dismiss announcement"
          >
            ×
          </button>
        </div>
      )}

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
          {/* security monitor — distorts as the store stirs */}
          <g className="checkout-monitor">
            <rect x="636" y="44" width="120" height="82" fill="#0a1210" stroke="#3a4a4a" strokeWidth="3" />
            <rect x="644" y="52" width="104" height="58" fill="#123a2e" />
            <g className="checkout-monitor-feed">
              <rect x="652" y="60" width="40" height="30" fill="#2ee6a8" opacity="0.35" />
              <rect x="700" y="66" width="34" height="24" fill="#ffd94d" opacity="0.3" />
              <circle cx="672" cy="96" r="5" fill="#eafff6" opacity="0.6" />
            </g>
            <text x="648" y="122" fill="#9ff5dd" fontSize="11" fontFamily="monospace">
              CAM 01
            </text>
          </g>
          {/* wall clock — shows impossible info when warping */}
          <g>
            <circle cx="150" cy="78" r="26" fill="#0c1614" stroke="#ffd94d" strokeWidth="3" />
            <text
              x="150"
              y="84"
              textAnchor="middle"
              fill="#ffd94d"
              fontSize="13"
              fontFamily="monospace"
              className="checkout-clock-text"
            >
              {clockDisplay}
            </text>
          </g>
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

        <p className="checkout-register-display" aria-hidden="true">
          {registerDisplay}
        </p>

        {CHECKOUT.spots.map((spot) => {
          const label =
            aisleSwapped && spot.id === "aisle-2"
              ? "Aisle 3?"
              : aisleSwapped && spot.id === "aisle-3"
                ? "Aisle 2?"
                : spot.label;
          return (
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
              <span className="checkout-spot-name">{label}</span>
            </button>
          );
        })}
      </div>

      <p className="checkout-distortion" role="status">
        {stages[stage]?.label}
        {stage > 0 ? ` · inside for ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : ""}
      </p>
      <p className="checkout-note">{CHECKOUT.note}</p>

      <div className="checkout-exits">
        <Link to="/hexchange" className="retro-btn" onClick={uiClick}>
          ← back to Hexchange District
        </Link>
        <button type="button" className="retro-btn is-gold" onClick={leaveToWorld}>
          ✦ out to the world{unstable ? " (probably)" : ""}
        </button>
      </div>

      {card && (
        <div className="checkout-card-dock">
          <WindowFrame
            title={card.title}
            glyph="store"
            onClose={() => setCard(null)}
            small
            static
          >
            <div className="checkout-card">
              <p className="checkout-card-heading">{card.heading}</p>
              <p className="checkout-card-body">{card.body}</p>
              {card.exitTo ? (
                <button
                  type="button"
                  className="retro-btn is-gold"
                  onClick={() => navigate(card.exitTo)}
                  autoFocus
                >
                  step out anyway
                </button>
              ) : (
                <button
                  type="button"
                  className="retro-btn is-gold"
                  onClick={() => setCard(null)}
                  autoFocus
                >
                  keep poking around
                </button>
              )}
            </div>
          </WindowFrame>
        </div>
      )}
    </div>
  );
}
