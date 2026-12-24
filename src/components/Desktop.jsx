import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LOCATIONS,
  RADIO,
  MAP,
  EXE,
  WORLD3D,
  BOOK_VIBE,
  GLITCH_SERPENT,
  SNIPS_SPELLS,
  CHECKOUT_GAME,
  WORLD,
  CHARACTERS,
  CHECKOUT,
} from "../data/locations.js";
import { SCENE_LIST } from "../data/scenes.js";
import { SNS_DISCOVERIES } from "../data/snipsAndSpells.js";
import PixelIcon from "./PixelIcon.jsx";
import { useSave, colorById } from "../save/SaveContext.jsx";
import { useRadio } from "../audio/useRadio.js";
import { iconBlip, doubleClick, hoverTick, sparkle } from "../audio/sound.js";

// Rotating desktop transmissions — encouragement + OS tips.
// (Placeholder voice until Mikachu writes her own set.)
const TIPS = [
  "tip: double-click the empty desktop. something sparkles.",
  "transmission: you're doing better than you think, Glitch.",
  "tip: flip the ON AIR sign in the radio studio — the lo-fi follows you everywhere.",
  "transmission: drink some water. yes, you.",
  "tip: windows drag, maximize, and close for real now. Esc works too.",
  "transmission: rest is productive too.",
  "tip: Luna is judging you. she has a badge. it's fine.",
  "transmission: your story isn't over. keep clicking.",
];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// Every discoverable secret in the Mikaverse, counted from
// the same data the world/scenes/store count from — so the
// welcome widget's progress bar never lies. World eggs +
// characters + Luna, every scene hotspot that counts as a
// discovery, every Check Out spot, and the Snips & Spells
// grooming milestones.
const TOTAL_DISCOVERIES =
  WORLD.easterEggs.length +
  CHARACTERS.length +
  1 +
  CHECKOUT.spots.length +
  Object.keys(SNS_DISCOVERIES).length +
  SCENE_LIST.reduce((sum, scene) => {
    const hotspots = scene.rooms
      ? scene.rooms.flatMap((r) => r.hotspots)
      : scene.hotspots;
    return sum + hotspots.filter((h) => h.discovery !== false).length;
  }, 0);

// Tiny pixel Chica: chihuahua + pegasus wing + unicorn horn,
// drawn as chunky rects. She trots across the desktop rarely.
function ChicaSprite() {
  return (
    <svg viewBox="0 0 48 32" width="48" height="32" aria-hidden="true" shapeRendering="crispEdges">
      {/* wing */}
      <rect x="14" y="2" width="4" height="8" fill="#efe7ff" />
      <rect x="10" y="6" width="8" height="4" fill="#efe7ff" />
      <rect x="18" y="6" width="4" height="6" fill="#cdbcf0" />
      {/* body */}
      <rect x="8" y="14" width="22" height="10" fill="#e8b06a" />
      <rect x="8" y="14" width="22" height="3" fill="#f4c98a" />
      {/* tail */}
      <rect x="4" y="10" width="4" height="8" fill="#e8b06a" />
      {/* head */}
      <rect x="28" y="8" width="12" height="12" fill="#e8b06a" />
      <rect x="38" y="14" width="6" height="5" fill="#f4c98a" />
      <rect x="42" y="15" width="3" height="3" fill="#12081f" />
      {/* ears */}
      <rect x="28" y="2" width="4" height="7" fill="#d99a4e" />
      <rect x="34" y="2" width="4" height="7" fill="#d99a4e" />
      {/* horn */}
      <rect x="36" y="0" width="3" height="6" fill="#ffd94d" />
      {/* eye */}
      <rect x="34" y="12" width="3" height="3" fill="#12081f" />
      {/* collar */}
      <rect x="27" y="17" width="4" height="5" fill="#ff4fd8" />
      {/* legs */}
      <rect x="11" y="24" width="4" height="7" fill="#d99a4e" />
      <rect x="18" y="24" width="4" height="7" fill="#d99a4e" />
      <rect x="25" y="24" width="4" height="7" fill="#d99a4e" />
    </svg>
  );
}

// Moon Watch — a little desktop gadget: pixel moon phase,
// date, and a soft clock. The taskbar keeps the "real"
// clock; this one is furniture for moon lovers (XVIII).
const SYNODIC_DAYS = 29.530588853;
const NEW_MOON_EPOCH = Date.UTC(2000, 0, 6, 18, 14);

function moonPhaseName(p) {
  if (p < 0.033 || p > 0.967) return "new moon";
  if (p < 0.217) return "waxing crescent";
  if (p < 0.283) return "first quarter";
  if (p < 0.467) return "waxing gibbous";
  if (p < 0.533) return "full moon";
  if (p < 0.717) return "waning gibbous";
  if (p < 0.783) return "last quarter";
  return "waning crescent";
}

// Chunky pixel moon: a 13×13 grid of squares, lit by the
// real terminator for tonight's phase.
function MoonPhaseIcon({ phase }) {
  const cells = [];
  const r = 11.6;
  const cos = Math.cos(2 * Math.PI * phase);
  const waxing = phase < 0.5;
  for (let j = 0; j < 13; j++) {
    for (let i = 0; i < 13; i++) {
      const x = (i + 0.5) * 2 - 13;
      const y = 13 - (j + 0.5) * 2;
      if (x * x + y * y > r * r) continue;
      const yn = y / r;
      const s = Math.sqrt(Math.max(0, 1 - yn * yn));
      const xn = x / r;
      const lit = waxing ? xn > cos * s : xn < -cos * s;
      const crater =
        lit && ((i === 4 && j === 5) || (i === 8 && j === 8) || (i === 6 && j === 3));
      cells.push(
        <rect
          key={`${i}-${j}`}
          x={i * 2}
          y={j * 2}
          width="2"
          height="2"
          fill={crater ? "#e6c96e" : lit ? "#ffedb0" : "#2a1650"}
        />
      );
    }
  }
  return (
    <svg
      className="moon-clock-moon"
      viewBox="0 0 26 26"
      width="34"
      height="34"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {cells}
    </svg>
  );
}

function MoonClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const ageDays =
    (((now.getTime() - NEW_MOON_EPOCH) / 86400000) % SYNODIC_DAYS +
      SYNODIC_DAYS) %
    SYNODIC_DAYS;
  const phase = ageDays / SYNODIC_DAYS;
  const phaseName = moonPhaseName(phase);
  const hours12 = now.getHours() % 12 || 12;
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const ampm = now.getHours() < 12 ? "am" : "pm";
  const dateStr = now.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div
      className="moon-clock"
      role="img"
      aria-label={`Moon watch: ${dateStr}, ${phaseName}`}
    >
      <MoonPhaseIcon phase={phase} />
      <span className="moon-clock-readout" aria-hidden="true">
        <span className="moon-clock-time">
          {hours12}
          <span className="moon-clock-colon">:</span>
          {minutes}
          <span className="moon-clock-ampm"> {ampm}</span>
        </span>
        <span className="moon-clock-date">{dateStr}</span>
        <span className="moon-clock-phase">✦ {phaseName}</span>
      </span>
    </div>
  );
}
// The welcome widget: who you are, how far you've gotten,
// whether the radio is live, and a rotating transmission.
function WelcomeWidget({ onOpenProfile }) {
  const { profile, save } = useSave();
  const { onAir, trackName } = useRadio();
  const [tipIdx, setTipIdx] = useState(0);
  const discoveries =
    save.progress.worldDiscoveries.length +
    save.progress.sceneDiscoveries.length +
    save.progress.checkoutDiscoveries.length;
  const color = colorById(profile?.color);
  const progressPct =
    TOTAL_DISCOVERIES > 0
      ? Math.min(100, Math.round((discoveries / TOTAL_DISCOVERIES) * 100))
      : 0;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => setTipIdx((i) => (i + 1) % TIPS.length), 9000);
    return () => clearInterval(id);
  }, []);

  return (
    <button
      type="button"
      className="welcome-widget"
      onClick={onOpenProfile}
      onMouseEnter={hoverTick}
      onFocus={hoverTick}
      style={{ "--widget-accent": color.accent }}
      title="Open your Glitch profile"
    >
      <span className="welcome-widget-head">
        <span className="welcome-widget-sigil" aria-hidden="true">
          {profile ? profile.sigil : "☾"}
        </span>
        <span className="welcome-widget-title">
          {profile ? `welcome back, ${profile.name}` : "welcome, Glitch"}
        </span>
      </span>
      <span className="welcome-widget-stats">
        <span>
          ✦ {discoveries} of {TOTAL_DISCOVERIES} discoveries
        </span>
        <span className={`welcome-onair-chip${onAir ? " is-onair" : ""}`}>
          <span className="welcome-onair-dot" aria-hidden="true" />
          {onAir ? `♪ 112.9 ON AIR — ${trackName}` : "112.9 sign is dark"}
        </span>
      </span>
      <span className="welcome-progress" aria-hidden="true">
        <span
          className="welcome-progress-fill"
          style={{ width: `${progressPct}%` }}
        />
      </span>
      <span className="welcome-widget-tip">{TIPS[tipIdx]}</span>
      <span className="welcome-widget-cta">
        {profile ? "tap for your Glitch profile" : "tap to set your name + save progress"}
      </span>
    </button>
  );
}

function DesktopIcon({ to, glyph, label, sub, tileClass = "", state, ariaLabel, isOpen, onOpenWindow }) {
  return (
    <Link
      to={to}
      state={state}
      className={`desktop-icon${isOpen ? " is-open" : ""}`}
      onClick={() => {
        iconBlip();
        onOpenWindow?.();
      }}
      onMouseEnter={hoverTick}
      onFocus={hoverTick}
      aria-label={ariaLabel}
      aria-current={isOpen ? "page" : undefined}
    >
      <span className={`desktop-icon-tile ${tileClass}`}>
        <PixelIcon glyph={glyph} size={tileClass.includes("is-exe") || tileClass.includes("is-world3d") ? 38 : 30} />
      </span>
      <span className={`desktop-icon-label${tileClass.includes("is-exe") ? " is-exe" : ""}`}>
        {label}
        {sub && <span className="desktop-icon-sub">{sub}</span>}
      </span>
      {isOpen && <span className="desktop-icon-run-dot" aria-hidden="true" />}
    </Link>
  );
}

// The desktop itself: wallpaper sky, grouped icon columns,
// welcome widget, and two easter eggs (double-click sparkles,
// Chica's rare patrol). Single click opens (double-click
// energy, single-click reality).
export default function Desktop({ onOpenWindow, onOpenProfile }) {
  const { pathname } = useLocation();
  const [bursts, setBursts] = useState([]);
  const [chicaRun, setChicaRun] = useState(0);
  const burstId = useRef(0);

  // Chica patrols rarely (every ~50–110s), never under
  // reduced-motion. One element, transform-only animation.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let timer;
    let alive = true;
    const schedule = () => {
      timer = setTimeout(
        () => {
          if (!alive) return;
          setChicaRun((r) => r + 1);
          schedule();
        },
        50000 + Math.random() * 60000
      );
    };
    schedule();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  function onDesktopDoubleClick(e) {
    // Only on truly empty desktop, not on icons/widgets.
    if (e.target.closest("a, button")) return;
    sparkle();
    const id = ++burstId.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const burst = {
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setBursts((b) => [...b.slice(-5), burst]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1100);
  }

  const apps = [CHECKOUT_GAME, BOOK_VIBE, GLITCH_SERPENT, SNIPS_SPELLS];

  return (
    <div
      className="desktop"
      aria-label="Mikaverse desktop"
      onDoubleClick={onDesktopDoubleClick}
    >
      {/* Wallpaper sky: nebula + Moon XVIII + twinkles.
          Pure CSS layers (App.css .desktop-wallpaper). */}
      <div className="desktop-wallpaper" aria-hidden="true">
        <div className="wallpaper-nebula-drift" />
        <div className="wallpaper-starfield sf1" />
        <div className="wallpaper-starfield sf2" />
        <div className="wallpaper-moon-halo" />
        <div className="wallpaper-moon-ring" />
        <div className="wallpaper-moon">
          <span className="wallpaper-moon-label">XVIII</span>
        </div>
        <div className="wallpaper-shooting-star" />
        <div className="wallpaper-twinkle t1" />
        <div className="wallpaper-twinkle t2" />
        <div className="wallpaper-twinkle t3" />
        <div className="wallpaper-twinkle t4" />
        <div className="wallpaper-twinkle t5" />
        <div className="wallpaper-twinkle t6" />
        <div className="wallpaper-twinkle t7" />
        <div className="wallpaper-twinkle t8" />
        <div className="wallpaper-twinkle t9" />
        <div className="wallpaper-twinkle t10" />
        <div className="wallpaper-horizon" />
        <div className="wallpaper-mote m1" />
        <div className="wallpaper-mote m2" />
        <div className="wallpaper-mote m3" />
        <div className="wallpaper-mote m4" />
        <div className="wallpaper-mote m5" />
        <div className="wallpaper-mote m6" />
      </div>

      <div className="desktop-main">
        <div className="desktop-groups">
          <section className="desktop-group is-hero" aria-label="Enter the world">
            <DesktopIcon
              to={EXE.path}
              state={{ boot: true }}
              glyph={EXE.glyph}
              label={EXE.label}
              sub={EXE.sublabel}
              tileClass="is-exe"
              ariaLabel="Run Mikaverse.exe — enter the world"
              onOpenWindow={onOpenWindow}
            />
            <DesktopIcon
              to={WORLD3D.path}
              glyph={WORLD3D.glyph}
              label={WORLD3D.label}
              sub={WORLD3D.sublabel}
              tileClass="is-world3d"
              ariaLabel="Enter the 3D night world — walk the Hexchange under the stars"
              isOpen={pathname === WORLD3D.path}
              onOpenWindow={onOpenWindow}
            />
            <DesktopIcon
              to="/"
              glyph={MAP.glyph}
              label={MAP.label}
              tileClass="is-map"
              ariaLabel="Open the Mikaverse Map at the Spawn Point"
              isOpen={pathname === "/"}
              onOpenWindow={onOpenWindow}
            />
          </section>

          <section className="desktop-group" aria-label="Apps">
            <h2 className="desktop-group-title">✦ apps</h2>
            <div className="desktop-icons">
              {apps.map((app) => (
                <DesktopIcon
                  key={app.path}
                  to={app.path}
                  glyph={app.glyph}
                  label={app.label}
                  sub={app.sublabel}
                  isOpen={pathname === app.path}
                  onOpenWindow={onOpenWindow}
                />
              ))}
            </div>
          </section>

          <section className="desktop-group" aria-label="Places">
            <h2 className="desktop-group-title">✦ places</h2>
            <div className="desktop-icons">
              {LOCATIONS.map((loc) => (
                <DesktopIcon
                  key={loc.path}
                  to={loc.path}
                  glyph={loc.glyph}
                  label={loc.shortLabel || loc.label}
                  isOpen={pathname === loc.path}
                  onOpenWindow={onOpenWindow}
                />
              ))}
              <DesktopIcon
                to={RADIO.path}
                glyph={RADIO.glyph}
                label={RADIO.label}
                sub={RADIO.sublabel}
                tileClass="is-radio"
                ariaLabel="Enter the Velvet Rift Radio studio"
                isOpen={pathname === RADIO.path}
                onOpenWindow={onOpenWindow}
              />
            </div>
          </section>
        </div>

        <WelcomeWidget onOpenProfile={onOpenProfile} />
        <MoonClock />
      </div>

      <p className="desktop-hint">
        welcome to the Mikaverse — a safe place. run Mikaverse.exe, walk
        the 3D night world, or pick a place, Glitch.
      </p>

      {bursts.map((b) => (
        <span
          key={b.id}
          className="sparkle-burst"
          style={{ left: b.x, top: b.y }}
          aria-hidden="true"
        >
          <i /><i /><i /><i /><i /><i /><i /><i />
        </span>
      ))}

      {chicaRun > 0 && (
        <span key={chicaRun} className="chica-patrol" aria-hidden="true">
          <ChicaSprite />
        </span>
      )}
    </div>
  );
}
