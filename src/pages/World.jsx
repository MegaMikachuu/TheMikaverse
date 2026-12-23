import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LOCATIONS, RADIO, WORLD, CHARACTERS, HEXCHANGE, LUNA } from "../data/locations.js";
import PixelIcon from "../components/PixelIcon.jsx";
import WindowFrame from "../components/WindowFrame.jsx";
import RadioWindow from "../components/RadioWindow.jsx";
import BootSequence from "../components/BootSequence.jsx";
import SoundToggle from "../components/SoundToggle.jsx";
import OnAirIndicator from "../components/OnAirIndicator.jsx";
import { useSave, colorById } from "../save/SaveContext.jsx";
import {
  hoverTick,
  discoveryChime,
  bark,
  iconBlip,
  uiClick,
} from "../audio/sound.js";
import { setPlaceMusicPaused } from "../audio/placeMusic.js";
import "./World.css";

// ============================================================
// THE WORLD — beyond the desktop. A scrollable, clickable
// Mikaverse you explore like a little Neopets-style world:
// landmarks open locations, secrets hide in the scenery, and
// everything you find becomes part of your story.
//
// Placeholder scenery for now (CSS/SVG pixel terrain). When
// Mikachu's real map art arrives, swap the .world-terrain
// background and adjust wx/wy in src/data/locations.js.
// ============================================================

const { sceneWidth: SW, sceneHeight: SH } = WORLD;

// Chunky pixel-art landmarks, one per location type.
function LandmarkArt({ type }) {
  const common = {
    viewBox: "0 0 64 64",
    "aria-hidden": true,
    focusable: false,
    className: "landmark-art",
  };
  switch (type) {
    case "portal":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="16" ry="3" fill="#000" opacity="0.35" />
          <circle cx="32" cy="30" r="17" fill="none" stroke="#ffd94d" strokeWidth="4" />
          <circle cx="32" cy="30" r="11" fill="#7b2ff7" opacity="0.75" />
          <path d="M32 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff7d6" />
          <rect x="12" y="52" width="6" height="6" fill="#3b1470" />
          <rect x="46" y="52" width="6" height="6" fill="#3b1470" />
        </svg>
      );
    case "shop":
      // Mikachu's Cosmic Chaos Shop of Wonders: storm cloud,
      // crescent moon + lightning bolt (from her logo art).
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="18" ry="3" fill="#000" opacity="0.35" />
          <path d="M50 6a13 13 0 10-6 19 15 15 0 006-19z" fill="#7b2ff7" />
          <path d="M54 8l-7 12h5l-4 10 11-14h-5l4-8z" fill="#ffd94d" stroke="#ff7a1a" strokeWidth="1.4" />
          <g fill="#ff7a1a">
            <circle cx="22" cy="34" r="9" />
            <circle cx="33" cy="28" r="11" />
            <circle cx="44" cy="35" r="8" />
            <rect x="16" y="32" width="34" height="10" rx="5" />
          </g>
          <circle cx="27" cy="38" r="5" fill="#8a2be2" opacity="0.6" />
          <rect x="20" y="44" width="24" height="12" fill="#2a0a4a" stroke="#ff7ac3" strokeWidth="2" />
          <rect x="28" y="47" width="8" height="9" fill="#ffd94d" />
          <path d="M14 12l1.4 3.4L19 17l-3.6 1.6L14 22l-1.4-3.4L9 17l3.6-1.6z" fill="#ffd94d" />
        </svg>
      );
    case "library":
      // The Grudge Library: castle, portal door, giant open book.
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="19" ry="3" fill="#000" opacity="0.35" />
          <rect x="20" y="24" width="24" height="28" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="2" />
          <rect x="13" y="18" width="9" height="34" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="2" />
          <rect x="42" y="18" width="9" height="34" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="2" />
          <path d="M11 18l6.5-7 6.5 7zM40 18l6.5-7 6.5 7z" fill="#7b2ff7" />
          <path d="M18 24l14-8 14 8z" fill="#7b2ff7" />
          <rect x="16" y="26" width="3.5" height="5" fill="#ffd94d" />
          <rect x="45" y="26" width="3.5" height="5" fill="#ffd94d" />
          <rect x="29.5" y="28" width="5" height="6" fill="#ff4fd8" />
          <path d="M27 52v-9a5 5 0 0110 0v9z" fill="#2ee6a8" />
          <path d="M18 56c5-2.4 10-2.4 14 .4 4-2.8 9-2.8 14-.4v3.4c-5-2.2-10-2.2-14 .4-4-2.6-9-2.6-14-.4z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="1.4" />
        </svg>
      );
    case "tower":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="15" ry="3" fill="#000" opacity="0.35" />
          <rect x="22" y="16" width="20" height="40" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="2" />
          <path d="M18 16l14-10 14 10z" fill="#7b2ff7" />
          <rect x="28" y="24" width="8" height="9" fill="#ffd94d" />
          <rect x="28" y="38" width="8" height="9" fill="#ff4fd8" />
          <rect x="29" y="48" width="6" height="8" fill="#12081f" />
          <path d="M32 2l1.6 3.4L37 7l-3.4 1.6L32 12l-1.6-3.4L27 7l3.4-1.6z" fill="#ffd94d" />
        </svg>
      );
    case "stage":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="19" ry="3" fill="#000" opacity="0.35" />
          <rect x="10" y="48" width="44" height="8" fill="#3b1470" stroke="#cdbcf0" strokeWidth="2" />
          <rect x="14" y="24" width="5" height="24" fill="#cdbcf0" />
          <rect x="45" y="24" width="5" height="24" fill="#cdbcf0" />
          <path d="M10 24h44l-4-10H14z" fill="#ff4fd8" />
          <rect x="24" y="34" width="16" height="14" fill="#ffd94d" opacity="0.9" />
          <path d="M32 30l1.4 3 3 .4-2.2 2 .6 3-2.8-1.6-2.8 1.6.6-3-2.2-2 3-.4z" fill="#7b2ff7" />
        </svg>
      );
    case "arch":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="17" ry="3" fill="#000" opacity="0.35" />
          <path d="M14 56V30a18 14 0 0136 0v26h-9V31a9 8 0 00-18 0v25z" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="2" />
          <path d="M40 12a9 9 0 11-8 13 11 11 0 008-13z" fill="#ffd94d" />
          <rect x="29" y="44" width="6" height="12" fill="#2ee6a8" opacity="0.8" />
        </svg>
      );
    case "cottage":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="17" ry="3" fill="#000" opacity="0.35" />
          <rect x="16" y="34" width="32" height="22" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="2" />
          <path d="M12 34l20-14 20 14z" fill="#0e5c46" />
          <rect x="27" y="42" width="10" height="14" fill="#ffd94d" />
          <rect x="38" y="24" width="6" height="9" fill="#6b5b95" />
          <circle cx="20" cy="40" r="2.4" fill="#ff4fd8" />
          <circle cx="44" cy="40" r="2.4" fill="#ff4fd8" />
        </svg>
      );
    case "telescope":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="16" ry="3" fill="#000" opacity="0.35" />
          <path d="M22 30l22-16 5 7-22 16z" fill="#cdbcf0" stroke="#2a0a4a" strokeWidth="2" />
          <rect x="44" y="11" width="8" height="8" fill="#ffd94d" transform="rotate(35 48 15)" />
          <path d="M30 38l-8 18M34 38l8 18M32 40v16" stroke="#6b5b95" strokeWidth="3" />
          <path d="M12 10l1.2 2.8L16 14l-2.8 1.2L12 18l-1.2-2.8L8 14l2.8-1.2z" fill="#ffe9a8" />
        </svg>
      );
    case "lighthouse":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="14" ry="3" fill="#000" opacity="0.35" />
          <path d="M26 56l3-30h6l3 30z" fill="#efe7ff" stroke="#2a0a4a" strokeWidth="2" />
          <path d="M27.5 40h9l.7 7h-10.4z" fill="#ff4fd8" />
          <rect x="27" y="18" width="10" height="8" fill="#ffd94d" />
          <path d="M24 18h16l-3-7H27z" fill="#7b2ff7" />
          <path d="M37 22l16-5v9zM27 22L11 17v9z" fill="#ffd94d" opacity="0.35" />
        </svg>
      );
    case "house":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="17" ry="3" fill="#000" opacity="0.35" />
          <rect x="15" y="32" width="34" height="24" fill="#2a0a4a" stroke="#cdbcf0" strokeWidth="2" />
          <path d="M11 32l21-15 21 15z" fill="#7b2ff7" />
          <rect x="27" y="42" width="10" height="14" fill="#ff4fd8" />
          <rect x="18" y="37" width="7" height="7" fill="#ffd94d" />
          <rect x="39" y="37" width="7" height="7" fill="#ffd94d" />
          <circle cx="32" cy="27" r="3" fill="#2ee6a8" />
        </svg>
      );
    case "mailbox":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="13" ry="3" fill="#000" opacity="0.35" />
          <rect x="29" y="36" width="6" height="20" fill="#6b5b95" />
          <path d="M18 36v-6a14 9 0 0128 0v6z" fill="#7b2ff7" stroke="#cdbcf0" strokeWidth="2" />
          <rect x="18" y="34" width="28" height="5" fill="#2a0a4a" />
          <rect x="44" y="22" width="4" height="12" fill="#ffd94d" />
          <rect x="44" y="18" width="9" height="6" fill="#ff4fd8" />
          <rect x="25" y="27" width="14" height="3" fill="#ffd94d" />
        </svg>
      );
    case "radiotower":
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="15" ry="3" fill="#000" opacity="0.35" />
          <path d="M32 14L20 56M32 14l12 42M24 40h16M27 28h10" stroke="#cdbcf0" strokeWidth="2.6" fill="none" />
          <circle cx="32" cy="11" r="4" fill="#ff4fd8" className="tower-blink" />
          <path d="M22 6a14 14 0 0120 0M26 10a8 8 0 0112 0" stroke="#2ee6a8" strokeWidth="2.2" fill="none" />
          <rect x="25" y="48" width="14" height="8" fill="#2a0a4a" stroke="#2ee6a8" strokeWidth="2" />
        </svg>
      );
    case "district":
      // Hexchange District: cobblestone archway + hanging sign.
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="20" ry="3" fill="#000" opacity="0.35" />
          <path d="M12 56V26a20 16 0 0140 0v30h-9V27a11 9 0 00-22 0v29z" fill="#3b1470" stroke="#ffd94d" strokeWidth="2" />
          <g fill="#cdbcf0" opacity="0.7">
            <circle cx="17" cy="34" r="2.2" />
            <circle cx="47" cy="34" r="2.2" />
            <circle cx="17" cy="46" r="2.2" />
            <circle cx="47" cy="46" r="2.2" />
            <circle cx="32" cy="14" r="2.2" />
          </g>
          <rect x="22" y="20" width="20" height="8" fill="#12081f" stroke="#2ee6a8" strokeWidth="1.8" />
          <path d="M32 22l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#ffd94d" transform="translate(0,-2)" />
          <path d="M28 56v-10a4 4 0 018 0v10z" fill="#ff4fd8" opacity="0.85" />
        </svg>
      );
    case "store":
      // The Check Out: haunted liminal corner store, flickering sign.
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="20" ry="3" fill="#000" opacity="0.35" />
          <rect x="12" y="26" width="40" height="30" fill="#1b2b2b" stroke="#9ff5dd" strokeWidth="2" />
          <rect x="9" y="16" width="46" height="10" fill="#12081f" stroke="#2ee6a8" strokeWidth="2" />
          <g className="store-sign-flicker">
            <rect x="14" y="19.5" width="5" height="3" fill="#2ee6a8" />
            <rect x="21" y="19.5" width="5" height="3" fill="#2ee6a8" />
            <rect x="28" y="19.5" width="5" height="3" fill="#2ee6a8" />
            <rect x="38" y="19.5" width="5" height="3" fill="#ffd94d" />
            <rect x="45" y="19.5" width="5" height="3" fill="#ffd94d" />
          </g>
          <rect x="16" y="32" width="14" height="12" fill="#9ff5dd" opacity="0.75" />
          <rect x="34" y="32" width="14" height="12" fill="#9ff5dd" opacity="0.5" />
          <rect x="27" y="44" width="10" height="12" fill="#ffd94d" />
          <circle cx="34.5" cy="50" r="1.2" fill="#2a0a4a" />
        </svg>
      );
    case "garden":
      // Memorium Grounds: moonlit arch, stones, candle glow.
      return (
        <svg {...common}>
          <ellipse cx="32" cy="58" rx="20" ry="3" fill="#000" opacity="0.35" />
          <path d="M14 56V30a18 14 0 0136 0v26h-6V31a12 9 0 00-24 0v25z" fill="#241243" stroke="#c9a7ff" strokeWidth="2" />
          <path d="M24 56v-9a4 4 0 018 0v9z" fill="#3a2a5e" stroke="#ffd94d" strokeWidth="1.6" />
          <path d="M38 56v-7a3.4 3.4 0 016.8 0v7z" fill="#3a2a5e" stroke="#c9a7ff" strokeWidth="1.4" />
          <circle cx="28" cy="42" r="2.4" fill="#ffd94d" opacity="0.9" />
          <circle cx="41.4" cy="44" r="1.8" fill="#ffd94d" opacity="0.8" />
          <path d="M50 10a7 7 0 11-6 10 8.4 8.4 0 006-10z" fill="#ffd94d" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M32 6l6 16 17 2-12 12 3 17-14-8-14 8 3-17L9 24l17-2z" fill="#ffd94d" />
        </svg>
      );
  }
}

// Tiny pegasus unicorn silhouette — Chica, on patrol.
function ChicaArt() {
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" focusable="false" className="chica-art">
      <path
        d="M14 30c-3-1-5-4-4-7 2 1 4 1 5 0-1-4 1-7 4-8l-1-5 4 3c3-2 8-2 11 1l10-6-2 8c4 1 7 4 8 8l6 2-5 4c1 4-1 8-4 9l1 7h-5l-2-6H24l-2 6h-5l1-7c-3-1-4-3-4-6z"
        fill="#fff3f9"
        stroke="#ff4fd8"
        strokeWidth="2"
      />
      <path d="M30 14l-8-9 3 11zM38 13l10-8-4 11z" fill="#ffd94d" opacity="0.9" />
      <path d="M20 9l-2-6 5 3z" fill="#2ee6a8" />
      <circle cx="24" cy="16" r="1.8" fill="#2a0a4a" />
    </svg>
  );
}

// Luna — Sho's dachshund mix, wearing her detective badge.
// Canon: she DEFINITELY has her own badge. She is judging you.
function LunaArt() {
  return (
    <svg viewBox="0 0 72 40" aria-hidden="true" focusable="false" className="luna-art">
      {/* tail, fan-shaped, Rottweiler energy on a hot dog frame */}
      <path d="M62 16c4-3 7-3 9-1-1 3-4 6-8 6z" fill="#8a5a2b" />
      {/* long body */}
      <rect x="16" y="14" width="46" height="13" rx="6" fill="#f3e9dc" stroke="#8a5a2b" strokeWidth="2" />
      <ellipse cx="34" cy="20" rx="7" ry="4.5" fill="#b5763a" opacity="0.8" />
      <ellipse cx="50" cy="18" rx="5" ry="3.4" fill="#b5763a" opacity="0.7" />
      {/* head */}
      <circle cx="15" cy="15" r="8" fill="#f3e9dc" stroke="#8a5a2b" strokeWidth="2" />
      <path d="M9 9c-3 1-4 5-2 8 2-1 3-4 2-8z" fill="#8a5a2b" />
      <circle cx="12.5" cy="14" r="1.6" fill="#2a0a4a" />
      <ellipse cx="8.5" cy="18" rx="2.6" ry="1.8" fill="#2a0a4a" />
      {/* judgy brow */}
      <path d="M9.5 10.5l5 1.6" stroke="#2a0a4a" strokeWidth="1.6" />
      {/* THE BADGE — gold, star, earned */}
      <g className="luna-badge">
        <path d="M20 24l1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5z" fill="#ffd94d" stroke="#8a6d00" strokeWidth="1" />
      </g>
      {/* tiny legs */}
      <rect x="22" y="26" width="4" height="7" fill="#8a5a2b" />
      <rect x="52" y="26" width="4" height="7" fill="#8a5a2b" />
    </svg>
  );
}

export default function World({ onOpenProfile }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { save, profile, recordWorldDiscovery, recordVisit } = useSave();
  const found = new Set(save.progress.worldDiscoveries);
  const [booting, setBooting] = useState(() => Boolean(location.state?.boot));
  const [card, setCard] = useState(null);
  const [readout, setReadout] = useState(null);
  const [radioOpen, setRadioOpen] = useState(false);
  // Zoom system: `fitScale` fits the whole 2400×1500 world in
  // the viewport; `userScale` is the explore zoom (null = the
  // screen's default: readable 0.5 on phones, 1:1 on desktop).
  // Pinch, zoom buttons, double-tap, and ctrl+wheel all drive
  // userScale with the view anchored under the fingers/cursor.
  const [fit, setFit] = useState(false);
  const [fitScale, setFitScale] = useState(0.2);
  const [vpW, setVpW] = useState(
    () => (typeof window !== "undefined" ? window.innerWidth : 0)
  );
  const [userScale, setUserScale] = useState(null);
  const defaultScale = vpW && vpW < 700 ? 0.5 : 1;
  const effScale = fit ? fitScale : userScale ?? defaultScale;
  const minScale = fitScale * 0.95;
  const maxScale = 2.4;
  // Landmarks counter-scale so they stay tappable/readable when
  // the world is zoomed out (fit view on a phone is ~0.16×).
  const counterScale = Math.min(3.2, Math.max(1, 0.55 / effScale));
  // Phone label declutter: when zoomed far out the counter-
  // scaled Hexchange labels collide, so names hide until a
  // spot is tapped (first tap selects + reads out, second
  // tap enters). Desktop hover/focus behavior is untouched.
  const isPhone = vpW > 0 && vpW < 700;
  const zoomedOut = counterScale >= 2;
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [transmission, setTransmission] = useState(0);
  const viewportRef = useRef(null);
  const sceneRef = useRef(null);
  const parallaxRef = useRef(null);
  const pointersRef = useRef(new Map());
  const gestureRef = useRef(null);
  const anchorRef = useRef(null);
  const suppressClickRef = useRef(false);
  const centeredRef = useRef(false);
  const rafRef = useRef(0);

  // Clear the boot flag so refreshes land straight in the world.
  useEffect(() => {
    if (location.state?.boot) {
      navigate(location.pathname, { replace: true, state: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The world counts as a visited place in the save file.
  useEffect(() => {
    recordVisit("/world");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fit-to-screen scale + viewport width (drives the default
  // explore zoom: phones start closer so landmarks are big
  // enough to tap, desktop starts 1:1).
  useEffect(() => {
    function measure() {
      const vp = viewportRef.current;
      if (!vp) return;
      setFitScale(Math.min(vp.clientWidth / SW, vp.clientHeight / SH));
      setVpW(vp.clientWidth);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Start centered on the Spawn Point (once, after boot).
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp || centeredRef.current || booting) return;
    centeredRef.current = true;
    const spawn = LOCATIONS[0];
    vp.scrollLeft = (spawn.wx / 100) * SW * effScale - vp.clientWidth / 2;
    vp.scrollTop = (spawn.wy / 100) * SH * effScale - vp.clientHeight / 2;
  }, [booting, effScale]);

  // Zoom keeping the scene point under the anchor (fingers,
  // cursor, or viewport center) pinned in place. The sizer is
  // margin-centered when smaller than the viewport, so the
  // math accounts for that offset on both sides.
  const zoomTo = useCallback(
    (next, clientX, clientY) => {
      const vp = viewportRef.current;
      const clamped = Math.min(maxScale, Math.max(minScale, next));
      if (vp) {
        const rect = vp.getBoundingClientRect();
        const ax = clientX != null ? clientX - rect.left : vp.clientWidth / 2;
        const ay = clientY != null ? clientY - rect.top : vp.clientHeight / 2;
        const mx = Math.max(0, (vp.clientWidth - SW * effScale) / 2);
        const my = Math.max(0, (vp.clientHeight - SH * effScale) / 2);
        anchorRef.current = {
          sx: (vp.scrollLeft + ax - mx) / effScale,
          sy: (vp.scrollTop + ay - my) / effScale,
          ax,
          ay,
        };
      }
      setFit(false);
      setUserScale(clamped);
    },
    [effScale, minScale, maxScale]
  );

  // Apply the zoom anchor after the new scale renders.
  useEffect(() => {
    const a = anchorRef.current;
    const vp = viewportRef.current;
    if (!a || !vp) return;
    anchorRef.current = null;
    const mx = Math.max(0, (vp.clientWidth - SW * effScale) / 2);
    const my = Math.max(0, (vp.clientHeight - SH * effScale) / 2);
    vp.scrollLeft = a.sx * effScale + mx - a.ax;
    vp.scrollTop = a.sy * effScale + my - a.ay;
  }, [effScale]);

  // Trackpad pinch arrives as ctrl+wheel.
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    function onWheel(e) {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      zoomTo(effScale * Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY);
    }
    vp.addEventListener("wheel", onWheel, { passive: false });
    return () => vp.removeEventListener("wheel", onWheel);
  }, [zoomTo, effScale]);

  // Rotate orb transmissions.
  useEffect(() => {
    const id = setInterval(
      () => setTransmission((t) => (t + 1) % WORLD.transmissions.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  // Esc heads back to the desktop.
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && !booting) {
        if (card) setCard(null);
        else navigate("/");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [booting, card, navigate]);

  const TOTAL_DISCOVERIES =
    WORLD.easterEggs.length + CHARACTERS.length + 1; // + Luna

  const discover = useCallback(
    (egg) => {
      const isNew = recordWorldDiscovery(egg.id);
      if (isNew) {
        discoveryChime();
        if (found.size + 1 === TOTAL_DISCOVERIES) {
          setTimeout(() => {
            setCard({
              title: "C:\\Mikaverse\\Secrets.txt",
              heading: "you found every secret… for now ✦",
              body: `every hidden corner, poked. every character, met. Mikachu's hiding more as the world grows. nice exploring${profile ? `, ${profile.name}` : ", Glitch"}.`,
            });
          }, 400);
        }
      }
      setCard(egg);
      if (egg.opensRadio) setRadioOpen(true);
    },
    [TOTAL_DISCOVERIES, recordWorldDiscovery, found.size, profile]
  );

  const meetCharacter = useCallback(
    (character) => {
      discover({
        id: character.id,
        title: `C:\\Mikaverse\\Characters\\${character.name.split(" ").pop()}.txt`,
        heading: `you found ${character.name}! ✦`,
        character,
      });
    },
    [discover]
  );

  const [verdictIndex, setVerdictIndex] = useState(0);
  // Place music (Dec 22, 2026): the World's starfield theme
  // is conducted in App.jsx and plays on entry like every
  // other place; this toggle pauses/resumes it in place
  // instead of stacking a second hum on top.
  const [ambienceOn, setAmbienceOn] = useState(true);

  const toggleAmbience = useCallback(() => {
    setAmbienceOn((on) => {
      setPlaceMusicPaused(on);
      return !on;
    });
  }, []);

  useEffect(() => () => setPlaceMusicPaused(false), []);

  // Luna judges the Glitch — by name, when she knows it.
  // She can sense lies; the badge is real.
  const faceLuna = useCallback(() => {
    bark();
    const verdict = LUNA.verdicts[verdictIndex % LUNA.verdicts.length];
    setVerdictIndex((v) => v + 1);
    discover({
      id: LUNA.id,
      title: "C:\\Mikaverse\\Characters\\Luna.txt",
      heading: profile
        ? `Luna has reviewed you, ${profile.name} ✦`
        : "Luna has reviewed you ✦",
      body: `${verdict} (${LUNA.note})`,
    });
  }, [discover, verdictIndex, profile]);

  // Pan + pinch (pointer events; touch-action: none in CSS so
  // one finger pans and two fingers zoom — the browser never
  // steals the gesture). Presses on landmarks stay taps: a pan
  // only starts off-control, and any real movement suppresses
  // the click that follows.
  function onPointerDown(e) {
    const vp = viewportRef.current;
    if (!vp) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointersRef.current.size === 2) {
      const [p1, p2] = [...pointersRef.current.values()];
      gestureRef.current = {
        type: "pinch",
        dist: Math.hypot(p1.x - p2.x, p1.y - p2.y),
        eff: effScale,
      };
      suppressClickRef.current = true;
      return;
    }
    if (e.target.closest("a, button")) return;
    gestureRef.current = {
      type: "pan",
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      left: vp.scrollLeft,
      top: vp.scrollTop,
      moved: 0,
    };
  }
  function onPointerMove(e) {
    const pts = pointersRef.current;
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gestureRef.current;
    const vp = viewportRef.current;
    if (!g || !vp) return;
    if (g.type === "pinch" && pts.size === 2) {
      const [p1, p2] = [...pts.values()];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      if (g.dist > 0) {
        zoomTo(g.eff * (dist / g.dist), (p1.x + p2.x) / 2, (p1.y + p2.y) / 2);
      }
      return;
    }
    if (g.type === "pan" && e.pointerId === g.id) {
      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      g.moved = Math.max(g.moved, Math.hypot(dx, dy));
      if (g.moved > 6) suppressClickRef.current = true;
      vp.scrollLeft = g.left - dx;
      vp.scrollTop = g.top - dy;
    }
  }
  function endPointer(e) {
    pointersRef.current.delete(e.pointerId);
    const g = gestureRef.current;
    if (!g) return;
    if (g.type === "pinch" && pointersRef.current.size < 2) {
      gestureRef.current = null;
    } else if (g.type === "pan" && e.pointerId === g.id) {
      gestureRef.current = null;
    }
  }
  function onClickCapture(e) {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  }
  // Double-tap / double-click: dive in, or back out to fit.
  function onDoubleClick(e) {
    if (e.target.closest("a, button")) return;
    if (fit || effScale < defaultScale * 1.4) {
      zoomTo(Math.max(defaultScale * 1.8, effScale * 1.8), e.clientX, e.clientY);
    } else {
      setFit(true);
    }
  }

  // Gentle parallax on the sky layer while scrolling.
  function onScroll() {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const vp = viewportRef.current;
      const layer = parallaxRef.current;
      if (!vp || !layer) return;
      layer.style.transform = `translate(${vp.scrollLeft * 0.12}px, ${vp.scrollTop * 0.12}px)`;
    });
  }

  const eggByKind = (kind) => WORLD.easterEggs.find((e) => e.kind === kind);

  // Landmark navigation: navigate explicitly on plain clicks so
  // entering a place never depends on default anchor behavior
  // surviving the pan/scroll layer. Modified clicks (new tab
  // etc.) keep native Link behavior.
  const goToPlace = useCallback(
    (e, path) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      iconBlip();
      navigate(path);
    },
    [navigate]
  );
  const starEggs = WORLD.easterEggs.filter((e) => e.kind === "star");

  return (
    <div className="world">
      {booting && <BootSequence onDone={() => setBooting(false)} />}

      {/* ---------- HUD ---------- */}
      <header className="world-hud">
        <div className="world-hud-left">
          <span className="world-hud-title">MIKAVERSE.EXE</span>
          <button
            type="button"
            className="world-glitch-chip"
            onClick={() => onOpenProfile?.()}
            title={profile ? `${profile.name}'s Glitch profile` : "Log in as a Glitch to save progress"}
          >
            <span className="world-glitch-dot" aria-hidden="true" />
            {profile ? (
              <>
                <span
                  className="world-glitch-sigil"
                  style={{ color: colorById(profile.color).accent }}
                  aria-hidden="true"
                >
                  {profile.sigil}
                </span>
                Glitch: {profile.name}
              </>
            ) : (
              "Glitch: guest — log in"
            )}
          </button>
        </div>

        <p className="world-readout" role="status" aria-live="polite">
          {readout ? (
            <>
              <strong>{readout.label}</strong>
              <span>{readout.blurb}</span>
            </>
          ) : (
            <span>explore the Mikaverse — every place has a story</span>
          )}
        </p>

        <div className="world-hud-right">
          <span className="world-discoveries" title="Secrets discovered">
            ✦ {found.size}/{TOTAL_DISCOVERIES}
          </span>
          <button
            type="button"
            className="world-hud-btn"
            onClick={() => (fit ? zoomTo(defaultScale) : setFit(true))}
            aria-pressed={fit}
          >
            {fit ? "explore" : "fit world"}
          </button>
          <button
            type="button"
            className="world-hud-btn is-optional"
            onClick={() => { uiClick(); setBooting(true); }}
          >
            ↻ reboot
          </button>
          <button
            type="button"
            className="world-hud-btn is-optional"
            onClick={toggleAmbience}
            aria-pressed={ambienceOn}
            title="Toggle the World's starfield music"
          >
            {ambienceOn ? "♪ hum: on" : "♪ hum: off"}
          </button>
          <OnAirIndicator variant="hud" />
          <SoundToggle className="is-hud" />
          <Link to="/" className="world-hud-btn is-exit">
            ← desktop
          </Link>
        </div>
      </header>

      {/* ---------- Explorable scene ---------- */}
      <div
        className="world-viewport"
        ref={viewportRef}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onClickCapture={onClickCapture}
        onDoubleClick={onDoubleClick}
        onScroll={onScroll}
        aria-label="Explorable map of the Mikaverse. Drag, scroll, or pinch to explore; activate a landmark to open that location."
      >
        <div
          className="world-sizer"
          style={{ width: SW * effScale, height: SH * effScale }}
        >
          <div
            className={`world-scene${zoomedOut ? " is-zoomed-out" : ""}`}
            ref={sceneRef}
            style={{
              width: SW,
              height: SH,
              transform: `scale(${effScale})`,
              transformOrigin: "top left",
              "--wcounter": counterScale,
            }}
          >
            {/* Terrain (placeholder art — Mikachu's map swaps in here) */}
            <svg
              className="world-terrain"
              viewBox={`0 0 ${SW} ${SH}`}
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="worldSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1b0640" />
                  <stop offset="45%" stopColor="#2a0a4a" />
                  <stop offset="75%" stopColor="#123a4a" />
                  <stop offset="100%" stopColor="#0b2b3a" />
                </linearGradient>
                <linearGradient id="worldGround" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#241047" />
                  <stop offset="100%" stopColor="#12081f" />
                </linearGradient>
              </defs>

              <rect width={SW} height={SH} fill="url(#worldSky)" />

              {/* distant pixel mountains */}
              <g fill="#3b1470" opacity="0.8">
                <path d="M0 620 L180 470 L300 560 L470 430 L640 580 L820 450 L1010 600 L1200 460 L1400 590 L1590 440 L1780 580 L1980 460 L2160 570 L2400 480 L2400 1500 L0 1500 Z" />
              </g>
              <g fill="#2a0a4a" opacity="0.9">
                <path d="M0 760 L240 640 L430 730 L660 620 L900 740 L1150 630 L1420 750 L1660 640 L1920 740 L2140 650 L2400 730 L2400 1500 L0 1500 Z" />
              </g>

              {/* ground */}
              <path
                d="M0 900 C 400 840, 800 920, 1200 880 C 1600 840, 2000 920, 2400 880 L2400 1500 L0 1500 Z"
                fill="url(#worldGround)"
              />

              {/* Hexchange District — shifting cobblestone quarter */}
              <g aria-hidden="true">
                <ellipse cx="912" cy="480" rx="430" ry="300" fill="#2e1a52" opacity="0.85" />
                <ellipse cx="912" cy="480" rx="430" ry="300" fill="none" stroke="#ffd94d" strokeWidth="4" strokeDasharray="18 14" opacity="0.5" />
                <g fill="#4a2d85" opacity="0.8">
                  {[
                    [620, 300], [720, 260], [840, 300], [960, 250], [1080, 300], [1180, 340],
                    [580, 420], [700, 400], [820, 440], [940, 400], [1060, 440], [1170, 470],
                    [640, 560], [760, 540], [880, 570], [1000, 540], [1120, 570],
                    [720, 660], [860, 680], [1000, 660], [1120, 690],
                  ].map(([cx, cy], i) => (
                    <ellipse key={i} cx={cx} cy={cy} rx="42" ry="16" />
                  ))}
                </g>
                <g fill="#ff4fd8" opacity="0.55">
                  <circle cx="700" cy="330" r="5" />
                  <circle cx="1010" cy="330" r="5" />
                  <circle cx="860" cy="500" r="5" />
                  <circle cx="1120" cy="520" r="5" />
                </g>
              </g>
              {/* pixel terrain blocks */}
              <g fill="#3b1470" opacity="0.5">
                <rect x="120" y="980" width="150" height="60" />
                <rect x="980" y="1120" width="170" height="66" />
                <rect x="1980" y="1020" width="140" height="58" />
                <rect x="520" y="1300" width="160" height="60" />
                <rect x="1560" y="1320" width="150" height="56" />
              </g>
              <g fill="#0e5c46" opacity="0.45">
                <rect x="420" y="1060" width="110" height="48" />
                <rect x="1320" y="1000" width="120" height="50" />
                <rect x="2120" y="1240" width="120" height="50" />
                <rect x="240" y="1240" width="110" height="46" />
              </g>

              {/* the Velvet Rift river */}
              <path
                d="M1730 0 C 1660 260, 1820 430, 1710 680 C 1610 910, 1780 1140, 1680 1500"
                fill="none"
                stroke="#2ee6a8"
                strokeWidth="26"
                opacity="0.5"
              />
              <path
                className="river-flow"
                d="M1730 0 C 1660 260, 1820 430, 1710 680 C 1610 910, 1780 1140, 1680 1500"
                fill="none"
                stroke="#ff4fd8"
                strokeWidth="6"
                strokeDasharray="26 30"
                opacity="0.7"
              />

              {/* dashed story paths from Spawn Point */}
              <g
                stroke="#ffd94d"
                strokeWidth="5"
                strokeDasharray="16 14"
                opacity="0.55"
                fill="none"
              >
                <path d="M1152 900 L792 780 L432 480" />
                <path d="M792 780 L960 450 L1344 300" />
                <path d="M1152 900 L1344 300 L1728 360" />
                <path d="M1152 900 L1920 750" />
                <path d="M1152 900 L312 1110 L696 1320" />
                <path d="M1152 900 L1512 1290 L2160 1380" />
                <path d="M1920 750 L2112 1110" />
                <path d="M1152 900 L912 510 L720 600" />
                <path d="M912 510 L960 450 L816 330" />
              </g>

              {/* pixel trees */}
              <g fill="#0e5c46">
                {[
                  [220, 900], [560, 860], [900, 960], [1480, 920],
                  [2060, 900], [340, 1180], [1060, 1240], [1860, 1200],
                  [2260, 1080], [720, 1400], [1700, 1400],
                ].map(([tx, ty], i) => (
                  <g key={i}>
                    <rect x={tx + 10} y={ty + 26} width="8" height="16" fill="#3b1470" />
                    <path d={`M${tx} ${ty + 28} L${tx + 14} ${ty} L${tx + 28} ${ty + 28} Z`} />
                    <path d={`M${tx + 3} ${ty + 18} L${tx + 14} ${ty - 6} L${tx + 25} ${ty + 18} Z`} opacity="0.85" />
                  </g>
                ))}
              </g>
            </svg>

            {/* Parallax sky layer: moon + far stars */}
            <div className="world-parallax" ref={parallaxRef} aria-hidden="true">
              <svg
                className="world-sky-svg"
                viewBox={`0 0 ${SW} ${SH}`}
                preserveAspectRatio="none"
                focusable="false"
              >
                <g fill="#ffe9a8">
                  {[
                    [140, 120], [420, 80], [700, 180], [980, 90], [1260, 150],
                    [1540, 70], [1880, 160], [2200, 90], [300, 320], [860, 300],
                    [1400, 280], [2020, 320], [2280, 260], [120, 480], [620, 430],
                    [1180, 470], [1760, 450], [2320, 500], [480, 600], [1600, 600],
                  ].map(([sx, sy], i) => (
                    <circle
                      key={i}
                      cx={sx}
                      cy={sy}
                      r={i % 3 === 0 ? 5 : 3.4}
                      className={i % 2 === 0 ? "twinkle" : "twinkle-slow"}
                    />
                  ))}
                </g>
                {/* the Moon, XVIII */}
                <g className="world-moon-art">
                  <circle cx="2112" cy="150" r="64" fill="#ffd94d" opacity="0.16" />
                  <path
                    d="M2152 96a62 62 0 11-44 96 72 72 0 0044-96z"
                    fill="#ffd94d"
                  />
                </g>
              </svg>
            </div>

            {/* Floating transmission orb near Spawn Point */}
            <button
              type="button"
              className="world-orb"
              style={{ left: "42%", top: "50%" }}
              onClick={() =>
                setCard({
                  title: "C:\\Mikaverse\\Transmission.txt",
                  heading: "incoming transmission ✦",
                  body: WORLD.transmissions[transmission],
                })
              }
              aria-label="Catch a floating transmission"
            >
              <span className="world-orb-core" aria-hidden="true" />
              <span className="world-orb-ring" aria-hidden="true" />
            </button>

            {/* ---------- Easter eggs ---------- */}
            {starEggs.map((egg) => (
              <button
                key={egg.id}
                type="button"
                className={`world-egg is-star${found.has(egg.id) ? " is-found" : ""}`}
                style={{ left: `${egg.wx}%`, top: `${egg.wy}%` }}
                onClick={() => discover(egg)}
                aria-label={
                  found.has(egg.id)
                    ? "A star you already found"
                    : "A suspiciously sparkly star"
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M12 2l2.4 6.2L21 9l-5 4.4 1.5 6.6L12 16.4 6.5 20 8 13.4 3 9l6.6-.8z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            ))}

            <button
              type="button"
              className={`world-egg is-moon${found.has("moon") ? " is-found" : ""}`}
              style={{ left: "88%", top: "10%" }}
              onClick={() => discover(eggByKind("moon"))}
              aria-label="The Moon, XVIII"
            />

            <button
              type="button"
              className={`world-egg is-dial${found.has("dial") ? " is-found" : ""}`}
              style={{ left: "76.5%", top: "31%" }}
              onClick={() => discover(eggByKind("dial"))}
              aria-label="A tiny hidden radio dial"
            >
              <PixelIcon glyph="signal" size={26} />
            </button>

            <button
              type="button"
              className={`world-egg is-glitchpatch${found.has("glitchpatch") ? " is-found" : ""}`}
              style={{ left: "58%", top: "68%" }}
              onClick={() => discover(eggByKind("glitchpatch"))}
              aria-label="A flickering glitch patch"
            >
              <span aria-hidden="true" />
            </button>

            <button
              type="button"
              className={`world-chica${found.has("chica") ? " is-found" : ""}`}
              onClick={() => discover(eggByKind("chica"))}
              aria-label="A tiny pegasus unicorn drifting by"
            >
              <ChicaArt />
            </button>

            {/* ---------- Landmarks ---------- */}
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.path}
                to={loc.path}
                className="landmark"
                style={{ left: `${loc.wx}%`, top: `${loc.wy}%` }}
                aria-label={`Open ${loc.label}`}
                onClick={(e) => goToPlace(e, loc.path)}
                onMouseEnter={() => { hoverTick(); setReadout(loc); }}
                onMouseLeave={() => setReadout(null)}
                onFocus={() => setReadout(loc)}
                onBlur={() => setReadout(null)}
              >
                <span className="landmark-glow" aria-hidden="true" />
                <LandmarkArt type={loc.landmark} />
                <span className="landmark-label">
                  <PixelIcon glyph={loc.glyph} size={15} />
                  {loc.shortLabel || loc.label}
                </span>
              </Link>
            ))}

            {/* Phase 5: the radio landmark steps into the studio scene */}
            <Link
              to={RADIO.path}
              className="landmark is-radio"
              style={{ left: `${RADIO.wx}%`, top: `${RADIO.wy}%` }}
              aria-label={`Enter ${RADIO.label} ${RADIO.sublabel} studio`}
              onClick={(e) => goToPlace(e, RADIO.path)}
              onMouseEnter={() => {
                hoverTick();
                setReadout({ label: `${RADIO.label} ${RADIO.sublabel}`, blurb: RADIO.blurb });
              }}
              onMouseLeave={() => setReadout(null)}
              onFocus={() =>
                setReadout({ label: `${RADIO.label} ${RADIO.sublabel}`, blurb: RADIO.blurb })
              }
              onBlur={() => setReadout(null)}
            >
              <span className="landmark-glow" aria-hidden="true" />
              <LandmarkArt type={RADIO.landmark} />
              <span className="landmark-label">
                <PixelIcon glyph={RADIO.glyph} size={15} />
                {RADIO.label} {RADIO.sublabel}
              </span>
            </Link>

            {/* ---------- Canon characters ---------- */}
            {CHARACTERS.map((character) => (
              <button
                key={character.id}
                type="button"
                className={`world-character${found.has(character.id) ? " is-found" : ""}`}
                style={{ left: `${character.wx}%`, top: `${character.wy}%` }}
                onClick={() => meetCharacter(character)}
                onMouseEnter={() => {
                  hoverTick();
                  setReadout({
                    label: character.name,
                    blurb: character.aka,
                  });
                }}
                onMouseLeave={() => setReadout(null)}
                onFocus={() =>
                  setReadout({
                    label: character.name,
                    blurb: character.aka,
                  })
                }
                onBlur={() => setReadout(null)}
                aria-label={`Meet ${character.name}`}
              >
                <span className="world-character-badge" aria-hidden="true">
                  <PixelIcon glyph={character.glyph} size={30} />
                </span>
                <span className="world-character-name">
                  {character.id === "kat"
                    ? "Kat ✦"
                    : character.id === "sho"
                      ? "Sho ✦"
                      : "Miko ✦"}
                </span>
              </button>
            ))}

            {/* Luna — badge on, judging. Beside Sho. */}
            <button
              type="button"
              className={`world-luna${found.has(LUNA.id) ? " is-found" : ""}`}
              style={{ left: `${LUNA.wx}%`, top: `${LUNA.wy}%` }}
              onClick={faceLuna}
              onMouseEnter={() => {
                hoverTick();
                setReadout({
                  label: "Luna",
                  blurb: profile ? `Detective Sho's dachshund mix. She has a badge. She is judging you, ${profile.name}.` : "Detective Sho's dachshund mix. She has a badge. She is judging you.",
                });
              }}
              onMouseLeave={() => setReadout(null)}
              onFocus={() =>
                setReadout({
                  label: "Luna",
                  blurb: profile ? `Detective Sho's dachshund mix. She has a badge. She is judging you, ${profile.name}.` : "Detective Sho's dachshund mix. She has a badge. She is judging you.",
                })
              }
              onBlur={() => setReadout(null)}
              aria-label="Luna, detective dog. Face her judgment."
            >
              <LunaArt />
              <span className="world-luna-name">Luna ★</span>
            </button>

            {/* ---------- Hexchange District spots ----------
                Spots with a Phase 5 interior scene step inside;
                the rest open their story card. */}
            {[...HEXCHANGE.spots, ...HEXCHANGE.storefronts].map((spot) =>
              spot.path ? (
                <Link
                  key={spot.id}
                  to={spot.path}
                  className={`district-spot${selectedSpot === spot.id ? " is-selected" : ""}`}
                  style={{ left: `${spot.wx}%`, top: `${spot.wy}%` }}
                  onClick={(e) => {
                    if (isPhone && selectedSpot !== spot.id) {
                      e.preventDefault();
                      uiClick();
                      setSelectedSpot(spot.id);
                      setReadout({ label: spot.name, blurb: spot.blurb });
                      return;
                    }
                    goToPlace(e, spot.path);
                  }}
                  onMouseEnter={() => {
                    hoverTick();
                    setReadout({ label: spot.name, blurb: spot.blurb });
                  }}
                  onMouseLeave={() => setReadout(null)}
                  onFocus={() =>
                    setReadout({ label: spot.name, blurb: spot.blurb })
                  }
                  onBlur={() => setReadout(null)}
                  aria-label={`${spot.name}, Hexchange District — step inside`}
                >
                  <span className="district-spot-badge" aria-hidden="true">
                    <PixelIcon glyph={spot.glyph} size={24} />
                  </span>
                  <span className="district-spot-name">
                    {spot.shortName || spot.name}
                  </span>
                </Link>
              ) : (
                <button
                  key={spot.id}
                  type="button"
                  className={`district-spot${selectedSpot === spot.id ? " is-selected" : ""}`}
                  style={{ left: `${spot.wx}%`, top: `${spot.wy}%` }}
                  onClick={() => {
                    if (isPhone && selectedSpot !== spot.id) {
                      uiClick();
                      setSelectedSpot(spot.id);
                      setReadout({ label: spot.name, blurb: spot.blurb });
                      return;
                    }
                    uiClick();
                    setCard({
                      title: `C:\\Mikaverse\\Hexchange\\${spot.id}.txt`,
                      heading: `${spot.name} ✦`,
                      body: `${spot.blurb} (Hexchange District · ${spot.status})`,
                      spot,
                    });
                  }}
                  onMouseEnter={() => {
                    hoverTick();
                    setReadout({ label: spot.name, blurb: spot.blurb });
                  }}
                  onMouseLeave={() => setReadout(null)}
                  onFocus={() =>
                    setReadout({ label: spot.name, blurb: spot.blurb })
                  }
                  onBlur={() => setReadout(null)}
                  aria-label={`${spot.name}, Hexchange District`}
                >
                  <span className="district-spot-badge" aria-hidden="true">
                    <PixelIcon glyph={spot.glyph} size={24} />
                  </span>
                  <span className="district-spot-name">
                    {spot.shortName || spot.name}
                  </span>
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* ---------- Zoom controls ---------- */}
      <div className="world-zoom" role="group" aria-label="Map zoom">
        <button
          type="button"
          onClick={() => zoomTo(effScale / 1.35)}
          aria-label="Zoom out"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => setFit(true)}
          aria-label="Fit the whole world"
          aria-pressed={fit}
        >
          ⛶
        </button>
        <button
          type="button"
          onClick={() => zoomTo(effScale * 1.35)}
          aria-label="Zoom in"
        >
          +
        </button>
      </div>

      {/* ---------- Bottom hint ---------- */}
      <footer className="world-hintbar">
        <span>drag, scroll, or pinch to explore · tap a landmark to enter · secrets hide in the scenery ✦</span>
      </footer>

      {/* ---------- Transmission / discovery card ---------- */}
      {card && (
        <div className="world-card-dock">
          <WindowFrame
            title={card.title}
            glyph="signal"
            onClose={() => setCard(null)}
            small
            static
          >
            <div className="world-card">
              <p className="world-card-heading">{card.heading}</p>
              {card.character ? (
                <>
                  <p className="world-card-aka">{card.character.aka}</p>
                  <blockquote className="world-card-quote">
                    “{card.character.quote}”
                  </blockquote>
                  {card.character.lines.slice(0, 3).map((line) => (
                    <p key={line} className="world-card-line">
                      {line}
                    </p>
                  ))}
                  {card.character.familiars.map((fam) => (
                    <p key={fam.name} className="world-card-line">
                      <strong>{fam.name}</strong> — {fam.blurb}
                    </p>
                  ))}
                  <p className="world-card-note">{card.character.storyNote}</p>
                  <Link
                    to={card.character.home}
                    className="retro-btn is-gold"
                    style={{ marginRight: 8 }}
                    onClick={(e) => goToPlace(e, card.character.home)}
                  >
                    visit {card.character.homeLabel}
                  </Link>
                </>
              ) : card.spot ? (
                <>
                  <p className="world-card-body">{card.body}</p>
                  {card.spot.staff && (
                    <div className="world-card-staff">
                      <p className="world-card-subhead">on staff</p>
                      {card.spot.staff.map((member) => (
                        <p key={member.name} className="world-card-line">
                          <strong>{member.name}</strong> — {member.role}
                        </p>
                      ))}
                    </div>
                  )}
                  {card.spot.products && (
                    <div className="world-card-staff">
                      <p className="world-card-subhead">on the shelves</p>
                      {card.spot.products.map((product) => (
                        <p key={product} className="world-card-line">
                          ✦ {product}
                        </p>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <p className="world-card-body">{card.body}</p>
              )}
              <button
                type="button"
                className="retro-btn is-gold"
                onClick={() => setCard(null)}
                autoFocus
              >
                keep exploring
              </button>
            </div>
          </WindowFrame>
        </div>
      )}

      {radioOpen && <RadioWindow onClose={() => setRadioOpen(false)} />}
    </div>
  );
}
