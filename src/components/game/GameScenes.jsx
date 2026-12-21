// Pixel-art scenes + sprites for The Check Out game.
// Blend (Mikachu, Dec 17 2026): generated V.2-rich pixel-art
// backgrounds + sprites (gameArt.js, lazy) over the hand-authored
// SVG scenes below, which remain the fallback. Mikaverse
// palette, dither, hard shadows. `distortion` (0-4) warps
// colors/flicker as sanity falls; reduced-motion calms it.
// The neon sign reads THE CHECK OUT and flickers — her call.
import React, { useEffect, useRef, useState } from "react";

// scene key -> [public/art file, gameArt key, object-position]
const SCENE_ART_MAP = {
  exterior: ["checkout-exterior.png", "exterior", "50% 50%"],
  entrance: ["checkout-exterior.png", "exterior", "62% 55%"],
  aisles: ["checkout-interior.png", "interior", "50% 50%"],
  register: ["checkout-interior.png", "interior", "72% 60%"],
  snacks: ["checkout-interior.png", "interior", "18% 55%"],
  freezer: ["checkout-freezer.png", "freezer", "50% 50%"],
  storage: ["checkout-storage.png", "storage", "50% 50%"],
  breakroom: ["checkout-breakroom.png", "breakroom", "50% 50%"],
  basement: ["checkout-basement.png", "basement", "50% 50%"],
};

// sprite key -> [public/art file, gameArt key]
const SPRITE_ART_MAP = {
  mikachu: ["sprite-mikachu.png", "mikachu"],
  don: ["sprite-don.png", "don"],
  rosa: ["sprite-rosa.png", "rosa"],
  nurse: ["sprite-nurse.png", "nurse"],
  shadow: ["sprite-shadow.png", "shadow"],
  collector: ["sprite-shadow.png", "shadow"],
  watcher: ["sprite-shadow.png", "shadow"],
  voice: ["sprite-shadow.png", "shadow"],
};

let artModulePromise = null;
function loadArtModule() {
  if (!artModulePromise) artModulePromise = import("./gameArt.js").catch(() => null);
  return artModulePromise;
}

// Resolve an art file: repo file in public/art/ first, then the
// bundled data URI, then null (caller renders the SVG fallback).
function useArtSrc(file, key, kind) {
  const [src, setSrc] = useState(file ? `/art/${file}` : null);
  const [triedData, setTriedData] = useState(false);
  useEffect(() => {
    setSrc(file ? `/art/${file}` : null);
    setTriedData(false);
  }, [file]);
  const onError = () => {
    if (triedData) {
      setSrc(null);
      return;
    }
    setTriedData(true);
    loadArtModule().then((m) => {
      const uri = m ? (kind === "sprite" ? m.SPRITE_ART[key] : m.SCENE_ART[key]) : null;
      setSrc(uri || null);
    });
  };
  return [src, onError];
}

export function GameSprite({ sprite, className = "" }) {
  const entry = sprite ? SPRITE_ART_MAP[sprite] : null;
  const [src, onError] = useArtSrc(entry?.[0], entry?.[1], "sprite");
  if (!entry || !src) return null;
  return <img className={`cog-sprite-img ${className}`} src={src} alt="" aria-hidden="true" onError={onError} draggable={false} />;
}

function SignOverlay({ reducedMotion }) {
  return (
    <div className="cog-sign-overlay" aria-hidden="true">
      <span className={`cog-sign-text${reducedMotion ? "" : " is-flickering"}`}>
        THE CHEC<span className="cog-sign-drop">K</span> OUT
      </span>
    </div>
  );
}

const P = {
  ink: "#0b0614",
  deep: "#17102b",
  purple: "#3b2160",
  violet: "#7b3fd4",
  lilac: "#c9a7ff",
  gold: "#ffd94d",
  goldDim: "#b8912f",
  emerald: "#2ee6a8",
  teal: "#39d5c0",
  red: "#ff4d6d",
  cream: "#f4ead5",
  grime: "#2c3a2e",
  grimeLight: "#4a5d43",
  frost: "#bfe9ff",
  brick: "#241743",
  wood: "#4a3220",
  woodLight: "#6b4a2f",
  skin1: "#c98d5f",
  skin2: "#a06a42",
  skin3: "#e8c39a",
};

function R({ x, y, w, h, f, o }) {
  return <rect x={x} y={y} width={w} height={h} fill={f} opacity={o} />;
}

// Deterministic pseudo-random so shelves stock the same way
// every render (no shimmering products).
function rand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const PRODUCT_COLORS = [P.red, P.gold, P.violet, P.emerald, P.teal, "#ff8fab", "#5ac8fa", "#f4a259"];

// One stocked shelf row: cans, boxes, bottles with labels.
function ProductRow({ x, y, w, seed = 1, h = 26 }) {
  const rnd = rand(seed * 977 + 13);
  const items = [];
  let cx = x;
  let i = 0;
  while (cx < x + w - 14) {
    const kind = Math.floor(rnd() * 3);
    const c = PRODUCT_COLORS[Math.floor(rnd() * PRODUCT_COLORS.length)];
    if (kind === 0) {
      // can
      const cw = 12 + Math.floor(rnd() * 4);
      items.push(
        <g key={i}>
          <R x={cx} y={y - h} w={cw} h={h} f={c} />
          <R x={cx} y={y - h} w={cw} h={3} f="#d8d2e8" />
          <R x={cx + 2} y={y - h + 9} w={cw - 4} h={6} f={P.cream} o={0.85} />
        </g>
      );
      cx += cw + 3;
    } else if (kind === 1) {
      // box
      const bw = 16 + Math.floor(rnd() * 8);
      items.push(
        <g key={i}>
          <R x={cx} y={y - h - 4} w={bw} h={h + 4} f={c} />
          <R x={cx + 3} y={y - h + 2} w={bw - 6} h={8} f={P.ink} o={0.35} />
          <R x={cx + 3} y={y - 8} w={bw - 6} h={3} f={P.cream} o={0.8} />
        </g>
      );
      cx += bw + 3;
    } else {
      // bottle
      const bw = 11;
      items.push(
        <g key={i}>
          <R x={cx + 3} y={y - h - 6} w={5} h={8} f={c} />
          <R x={cx} y={y - h + 2} w={bw} h={h - 2} f={c} />
          <R x={cx + 2} y={y - h + 10} w={bw - 4} h={7} f={P.cream} o={0.85} />
        </g>
      );
      cx += bw + 4;
    }
    i++;
  }
  return <g>{items}</g>;
}

// A shelving unit: uprights, shelf boards, price tags, stock.
function ShelfUnit({ x, y, w, rows = 3, seed = 1, rowH = 44 }) {
  const parts = [];
  parts.push(<R key="back" x={x} y={y} w={w} h={rows * rowH + 8} f="#1d1433" />);
  parts.push(<R key="l" x={x - 5} y={y - 6} w={6} h={rows * rowH + 14} f={P.goldDim} />);
  parts.push(<R key="r" x={x + w - 1} y={y - 6} w={6} h={rows * rowH + 14} f={P.goldDim} />);
  for (let r = 0; r < rows; r++) {
    const shelfY = y + (r + 1) * rowH;
    parts.push(<ProductRow key={`p${r}`} x={x + 6} y={shelfY} w={w - 12} seed={seed + r * 7} h={26} />);
    parts.push(<R key={`s${r}`} x={x - 2} y={shelfY} w={w + 4} h={6} f={P.woodLight} />);
    parts.push(<R key={`t${r}`} x={x + 10 + (r % 3) * 40} y={shelfY + 7} w={16} h={7} f={P.gold} o={0.9} />);
  }
  return <g>{parts}</g>;
}

// Checkered floor with a little perspective: rows shrink
// toward the horizon line.
function CheckerFloor({ y = 290, h = 70 }) {
  const rows = [8, 11, 15, 20, 16];
  const cells = [];
  let cy = y;
  rows.forEach((rh, r) => {
    const cols = 16 - r;
    const cw = 640 / cols;
    for (let c = 0; c < cols; c++) {
      cells.push(
        <R key={`${r}-${c}`} x={c * cw} y={cy} w={cw + 1} h={rh} f={(c + r) % 2 ? "#241743" : "#120826"} />
      );
    }
    cy += rh;
  });
  return (
    <g>
      {cells}
      <R x={0} y={y} w={640} h={3} f={P.goldDim} o={0.5} />
    </g>
  );
}

// Ceiling strip lights with glow cones.
function CeilingLights({ xs = [90, 270, 450], flicker = false }) {
  return (
    <g>
      <R x={0} y={0} w={640} h={34} f={P.ink} />
      {xs.map((x, i) => (
        <g key={x} className={flicker && i === 1 ? "cog-light-flicker" : undefined}>
          <R x={x} y={8} w={100} h={8} f="#3a2a5a" />
          <R x={x + 4} y={17} w={92} h={5} f={P.cream} o={0.95} />
          <polygon points={`${x + 6},22 ${x + 94},22 ${x + 120},120 ${x - 20},120`} fill={P.cream} opacity={0.05} />
        </g>
      ))}
    </g>
  );
}

function PixelStars({ seed = 3, count = 26 }) {
  const rnd = rand(seed * 331 + 7);
  const stars = [];
  for (let i = 0; i < count; i++) {
    const x = Math.floor(rnd() * 630);
    const y = Math.floor(rnd() * 110);
    const s = rnd() > 0.8 ? 4 : 2;
    stars.push(<R key={i} x={x} y={y} w={s} h={s} f={P.cream} o={0.4 + rnd() * 0.5} />);
  }
  return <g>{stars}</g>;
}

function CrescentMoon({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 10 -16 a 18 18 0 1 0 10 30 a 14 14 0 1 1 -10 -30" fill={P.gold} />
      <R x={16} y={-20} w={4} h={4} f={P.cream} />
    </g>
  );
}

// THE CHECK OUT — the flickering creepy neon sign.
// Letters are tspans; the K drops out on a buzz cycle.
function NeonSign({ calm = false }) {
  return (
    <g>
      {/* backing board + mounts */}
      <R x={150} y={52} w={340} h={64} f="#0a0518" />
      <rect x={150} y={52} width={340} height={64} fill="none" stroke="#2a1f45" strokeWidth="3" />
      <R x={196} y={40} w={8} h={12} f="#2a1f45" />
      <R x={436} y={40} w={8} h={12} f="#2a1f45" />
      {/* glow pass */}
      <text
        x={320}
        y={92}
        textAnchor="middle"
        fontFamily="'Press Start 2P', monospace"
        fontSize="25"
        fill={P.teal}
        opacity={0.35}
        className={calm ? undefined : "cog-neon-glow"}
      >
        THE CHECK OUT
      </text>
      {/* main tubes */}
      <text
        x={320}
        y={92}
        textAnchor="middle"
        fontFamily="'Press Start 2P', monospace"
        fontSize="25"
        fill="#9ff5e8"
        className={calm ? undefined : "cog-neon-main"}
      >
        THE CHEC<tspan className={calm ? undefined : "cog-neon-drop"}>K</tspan> OUT
      </text>
      {/* open (probably) script */}
      <text
        x={320}
        y={110}
        textAnchor="middle"
        fontFamily="'VT323', monospace"
        fontSize="17"
        fill={P.red}
        className={calm ? undefined : "cog-neon-sub"}
      >
        open (probably)
      </text>
      {/* light spill on the facade */}
      <polygon points="170,116 470,116 520,190 120,190" fill={P.teal} opacity={0.06} />
    </g>
  );
}

function buildScenes(calm) {
  return {
    exterior: (
      <>
        {/* dusk-purple sky, dithered bands */}
        <R x={0} y={0} w={640} h={150} f="#120826" />
        <R x={0} y={86} w={640} h={64} f="url(#cog-dither-sky)" />
        <PixelStars seed={5} />
        <CrescentMoon x={556} y={44} />
        {/* distant rooftops */}
        <path d="M0 150 L0 118 L70 118 L84 104 L150 104 L150 150 Z" fill="#0a0518" />
        <path d="M490 150 L490 108 L560 108 L574 94 L640 94 L640 150 Z" fill="#0a0518" />
        <R x={30} y={128} w={8} h={10} f={P.gold} o={0.8} />
        <R x={540} y={120} w={8} h={10} f={P.gold} o={0.7} />
        {/* store facade */}
        <R x={70} y={120} w={500} h={196} f={P.brick} />
        <R x={70} y={120} w={500} h={196} f="url(#cog-dither-brick)" o={0.5} />
        <R x={70} y={120} w={500} h={10} f={P.purple} />
        <R x={60} y={316} w={520} h={8} f="#0a0518" />
        {/* faded painted-over old name */}
        <text x={104} y={306} fontFamily="'VT323', monospace" fontSize="15" fill={P.lilac} opacity={0.28} letterSpacing="3">
          CORNER PROVISIONS
        </text>
        <NeonSign calm={calm} />
        {/* windows with interior glow + product silhouettes */}
        {[96, 416].map((x, wi) => (
          <g key={x}>
            <R x={x} y={170} w={128} h={118} f="#0a0518" />
            <R x={x + 6} y={176} w={116} h={106} f="#f7c873" o={0.28} />
            <R x={x + 6} y={176} w={116} h={106} f="url(#cog-dither-warm)" o={0.6} />
            <ProductRow x={x + 12} y={228} w={104} seed={wi * 11 + 4} h={22} />
            <R x={x + 6} y={228} w={116} h={5} f={P.wood} />
            <ProductRow x={x + 12} y={272} w={104} seed={wi * 13 + 9} h={22} />
            <R x={x + 6} y={272} w={116} h={5} f={P.wood} />
            <R x={x + 60} y={170} w={6} h={118} f="#0a0518" />
            <polygon points={`${x + 14},176 ${x + 44},176 ${x + 24},282 ${x + 8},282`} fill="#ffffff" opacity={0.08} />
          </g>
        ))}
        {/* door with light spill */}
        <R x={272} y={168} w={96} h={148} f="#0a0518" />
        <R x={280} y={176} w={80} h={104} f="#f7c873" o={0.4} />
        <R x={280} y={176} w={80} h={104} f="url(#cog-dither-warm)" o={0.7} />
        <R x={280} y={284} w={80} h={24} f={P.purple} />
        <R x={348} y={232} w={8} h={8} f={P.gold} />
        <polygon points="280,316 360,316 396,356 244,356" fill="#f7c873" opacity={0.14} />
        {/* street */}
        <R x={0} y={316} w={640} h={44} f="#0a0518" />
        <R x={0} y={316} w={640} h={4} f="#241743" />
        {[60, 200, 440, 560].map((x) => (
          <R key={x} x={x} y={336} w={44} h={4} f={P.cream} o={0.25} />
        ))}
        <R x={120} y={330} w={70} h={5} f={P.teal} o={0.18} />
        <R x={452} y={342} w={56} h={5} f={P.red} o={0.15} />
        {/* trash can */}
        <R x={592} y={284} w={26} h={32} f="#2a2a3a" />
        <R x={590} y={280} w={30} h={5} f="#3a3a4a" />
      </>
    ),
    aisles: (
      <>
        <R x={0} y={0} w={640} h={360} f={P.deep} />
        <CeilingLights xs={[60, 270, 480]} flicker={!calm} />
        {/* back wall + vanishing aisle */}
        <R x={210} y={60} w={220} h={230} f="#120826" />
        <R x={280} y={110} w={80} h={130} f="#0a0518" />
        <R x={292} y={122} w={56} h={60} f={P.violet} o={0.25} />
        <text x={320} y={96} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill={P.lilac} opacity={0.8}>
          …further than it should be…
        </text>
        {/* side shelves receding */}
        <polygon points="0,70 210,60 210,290 0,330" fill="#1d1433" />
        <polygon points="640,70 430,60 430,290 640,330" fill="#1d1433" />
        <ShelfUnit x={14} y={96} w={180} rows={3} seed={21} rowH={46} />
        <ShelfUnit x={446} y={96} w={180} rows={3} seed={33} rowH={46} />
        {/* hanging aisle sign */}
        <R x={312} y={40} w={4} h={18} f="#3a2a5a" />
        <R x={240} y={56} w={160} h={24} f={P.goldDim} />
        <text x={320} y={73} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill={P.ink}>
          AISLE 2 → (EXTENDED)
        </text>
        {/* endcap */}
        <R x={288} y={238} w={64} h={52} f="#241743" />
        <ProductRow x={292} y={262} w={56} seed={47} h={18} />
        <R x={288} y={262} w={64} h={5} f={P.woodLight} />
        <CheckerFloor y={290} />
      </>
    ),
    freezer: (
      <>
        <R x={0} y={0} w={640} h={360} f="#0d1626" />
        <CeilingLights xs={[90, 270, 450]} />
        <text x={320} y={56} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill={P.frost} letterSpacing="4">
          FREEZER — COLDER INSIDE
        </text>
        {[26, 228, 430].map((x, di) => (
          <g key={x}>
            {/* frame + glass */}
            <R x={x} y={70} w={184} h={222} f="#16263f" />
            <R x={x + 10} y={82} w={164} h={176} f="#0e1c30" />
            {/* frozen stock inside */}
            <ProductRow x={x + 18} y={140} w={148} seed={di * 17 + 3} h={20} />
            <R x={x + 14} y={140} w={156} h={4} f="#3a5a7a" />
            <ProductRow x={x + 18} y={196} w={148} seed={di * 19 + 8} h={20} />
            <R x={x + 14} y={196} w={156} h={4} f="#3a5a7a" />
            <ProductRow x={x + 18} y={250} w={148} seed={di * 23 + 5} h={20} />
            {/* frost */}
            <R x={x + 10} y={82} w={164} h={176} f="url(#cog-dither-frost)" o={0.75} />
            <R x={x + 10} y={82} w={164} h={14} f={P.frost} o={0.5} />
            <R x={x + 10} y={238} w={164} h={20} f={P.frost} o={0.35} />
            {/* frost symbol drawn from inside */}
            <path d={`M ${x + 92} ${150} l 16 22 l -16 22 l -16 -22 z`} fill="none" stroke={P.frost} strokeWidth="3" opacity="0.85" />
            <R x={x + 88} y={168} w={8} h={8} f={P.frost} o={0.9} />
            {/* handle + temp display */}
            <R x={x + 166} y={150} w={6} h={44} f="#8fb8d8" />
            <R x={x + 14} y={264} w={64} h={16} f={P.ink} />
            <text x={x + 46} y={277} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="14" fill={P.teal}>
              −∞°
            </text>
            <R x={x + 88} y={264} w={82} h={16} f={P.teal} o={0.25} />
          </g>
        ))}
        {/* cold mist */}
        <R x={0} y={288} w={640} h={14} f={P.frost} o={0.12} />
        <R x={40} y={300} w={220} h={8} f={P.frost} o={0.1} />
        <R x={380} y={302} w={200} h={8} f={P.frost} o={0.1} />
        <CheckerFloor y={306} />
      </>
    ),
    snacks: (
      <>
        <R x={0} y={0} w={640} h={360} f={P.deep} />
        <CeilingLights xs={[90, 270, 450]} />
        {/* promo banner */}
        <R x={196} y={44} w={248} h={26} f={P.red} />
        <text x={320} y={62} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="18" fill={P.cream}>
          2-FOR-1 SOULS ★ TODAY ONLY ★
        </text>
        <ShelfUnit x={36} y={84} w={568} rows={4} seed={55} rowH={52} />
        {/* whispering price tags */}
        <text x={120} y={160} fontFamily="'VT323', monospace" fontSize="14" fill={P.lilac} opacity={0.75}>
          …two-for-one…
        </text>
        <text x={430} y={214} fontFamily="'VT323', monospace" fontSize="14" fill={P.lilac} opacity={0.65}>
          …buy-one-get-one-soul…
        </text>
        <text x={210} y={268} fontFamily="'VT323', monospace" fontSize="14" fill={P.lilac} opacity={0.55}>
          …we're so fresh… we're so lonely…
        </text>
        <CheckerFloor y={306} />
      </>
    ),
    storage: (
      <>
        <R x={0} y={0} w={640} h={360} f="#141021" />
        <R x={0} y={0} w={640} h={360} f="url(#cog-dither-brick)" o={0.35} />
        {/* hanging bulb */}
        <R x={316} y={0} w={4} h={44} f="#3a2a5a" />
        <R x={308} y={44} w={20} h={10} f={P.goldDim} />
        <R x={310} y={54} w={16} h={14} f={P.gold} className={calm ? undefined : "cog-light-flicker"} />
        <polygon points="296,68 340,68 420,290 216,290" fill={P.gold} opacity={0.06} />
        {/* box stacks with labels */}
        {[
          [26, 196, 118, 104, "DO NOT OPEN"],
          [152, 240, 96, 60, "1987"],
          [54, 120, 86, 66, "FRAGILE?"],
          [468, 186, 136, 114, "RETURNS"],
          [496, 106, 96, 70, "MISC SOULS"],
          [404, 252, 84, 48, "2003"],
        ].map(([x, y, w, h, label], i) => (
          <g key={i}>
            <R x={x} y={y} w={w} h={h} f={i % 2 ? "#2a1f45" : "#33265a"} />
            <R x={x} y={y} w={w} h={6} f="#241743" />
            <R x={x + w / 2 - 3} y={y} w={6} h={h} f={P.goldDim} o={0.55} />
            <R x={x + 8} y={y + 12} w={Math.min(w - 16, 74)} h={16} f={P.cream} o={0.9} />
            <text x={x + 12} y={y + 24} fontFamily="'VT323', monospace" fontSize="12" fill={P.ink}>
              {label}
            </text>
          </g>
        ))}
        {/* the journal on a crate */}
        <R x={262} y={248} w={116} h={52} f="#241743" />
        <R x={262} y={248} w={116} h={8} f={P.woodLight} />
        <R x={284} y={228} w={72} h={20} f={P.cream} />
        <R x={284} y={228} w={72} h={5} f={P.red} o={0.7} />
        <R x={292} y={237} w={56} h={3} f={P.ink} o={0.8} />
        <R x={292} y={242} w={40} h={3} f={P.ink} o={0.6} />
        <R x={278} y={222} w={84} h={30} f={P.gold} o={0.08} />
        {/* door with light underneath */}
        <R x={356} y={120} w={64} h={180} f="#1d1433" />
        <R x={356} y={292} w={64} h={5} f={P.gold} o={0.8} />
        <R x={408} y={204} w={7} h={7} f={P.goldDim} />
        {/* cobweb */}
        <path d="M0 0 L70 0 L0 60 Z" fill="none" stroke={P.lilac} strokeWidth="2" opacity="0.35" />
        <path d="M0 26 L44 6 M14 44 L60 0" stroke={P.lilac} strokeWidth="1.5" opacity="0.3" />
        <R x={0} y={300} w={640} h={60} f="#0a0518" />
        <text x={320} y={40} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill={P.lilac} opacity="0.8">
          storage. don't answer.
        </text>
      </>
    ),
    entrance: (
      <>
        <R x={0} y={0} w={640} h={360} f={P.deep} />
        <CeilingLights xs={[90, 270, 450]} />
        {/* glass door to the night */}
        <R x={216} y={56} w={208} h={248} f="#0a0518" />
        <R x={228} y={68} w={184} h={160} f="#120826" />
        <PixelStars seed={9} count={14} />
        <CrescentMoon x={272} y={108} s={0.8} />
        <R x={228} y={196} w={184} h={32} f="#0a0518" />
        <R x={240} y={204} w={40} h={4} f={P.teal} o={0.3} />
        <R x={228} y={232} w={184} h={60} f={P.purple} />
        <R x={392} y={186} w={10} h={10} f={P.gold} />
        {/* bell above the door */}
        <R x={306} y={48} w={28} h={6} f={P.goldDim} />
        <path d="M312 54 h16 l4 10 h-24 z" fill={P.gold} />
        {/* exit sign */}
        <R x={262} y={24} w={116} h={20} f={P.ink} />
        <text x={320} y={39} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill={P.teal}>
          EXIT (PROBABLY)
        </text>
        {/* bulletin board */}
        <R x={66} y={100} w={110} h={150} f={P.wood} />
        <R x={74} y={108} w={94} h={134} f="#3a2a1a" />
        {[
          [80, 114, P.cream],
          [118, 122, P.gold],
          [86, 150, "#ff8fab"],
          [122, 158, P.cream],
          [92, 188, P.teal],
          [126, 196, P.cream],
        ].map(([x, y, c], i) => (
          <g key={i}>
            <R x={x} y={y} w={34} h={26} f={c} o={0.9} />
            <R x={x + 4} y={y + 6} w={26} h={3} f={P.ink} o={0.5} />
            <R x={x + 4} y={y + 12} w={18} h={3} f={P.ink} o={0.4} />
          </g>
        ))}
        <text x={121} y={266} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill={P.lilac}>
          lost &amp; found: souls
        </text>
        {/* gum machine */}
        <g>
          <R x={478} y={196} w={84} h={108} f={P.red} />
          <R x={478} y={196} w={84} h={10} f="#c22e4d" />
          <R x={490} y={120} w={60} h={76} f={P.frost} o={0.35} />
          <rect x={490} y={120} width={60} height={76} fill="none" stroke="#8fb8d8" strokeWidth="3" />
          {[
            [500, 138, P.gold],
            [518, 132, P.violet],
            [534, 140, P.emerald],
            [506, 156, P.red],
            [524, 152, "#5ac8fa"],
            [538, 162, P.gold],
            [512, 172, P.teal],
            [530, 176, "#ff8fab"],
          ].map(([x, y, c], i) => (
            <R key={i} x={x} y={y} w={11} h={11} f={c} />
          ))}
          <R x={506} y={216} w={28} h={22} f={P.goldDim} />
          <R x={514} y={222} w={12} h={10} f={P.ink} />
          <R x={502} y={256} w={36} h={22} f="#8a1f38" />
          <text x={520} y={116} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill={P.gold}>
            GUM 50/50
          </text>
        </g>
        {/* welcome mat */}
        <R x={236} y={304} w={168} h={16} f="#241743" />
        <text x={320} y={317} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill={P.lilac} opacity={0.8}>
          WELCOME (STAY)
        </text>
        <CheckerFloor y={306} />
      </>
    ),
    register: (
      <>
        <R x={0} y={0} w={640} h={360} f={P.deep} />
        <CeilingLights xs={[90, 270, 450]} />
        {/* night window behind */}
        <R x={430} y={60} w={170} h={110} f="#120826" />
        <PixelStars seed={14} count={10} />
        <CrescentMoon x={556} y={88} s={0.7} />
        <R x={430} y={60} w={170} h={110} f="url(#cog-dither-warm)" o={0.35} />
        {/* exit sign */}
        <R x={452} y={178} w={96} h={24} f={P.ink} />
        <text x={500} y={195} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="17" fill={P.red}>
          EXIT →
        </text>
        {/* candy rack */}
        <ShelfUnit x={36} y={84} w={150} rows={3} seed={61} rowH={48} />
        {/* counter */}
        <R x={110} y={238} w={420} h={66} f={P.purple} />
        <R x={110} y={238} w={420} h={12} f={P.woodLight} />
        {[150, 240, 330, 420].map((x) => (
          <R key={x} x={x} y={258} w={60} h={34} f="#2a1f45" />
        ))}
        {/* the register */}
        <R x={248} y={150} w={144} h={90} f="#1d1433" />
        <R x={248} y={150} w={144} h={8} f={P.goldDim} />
        <R x={260} y={164} w={120} h={32} f={P.ink} />
        <text x={320} y={186} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="19" fill={P.emerald}>
          TOTAL: $∞.44
        </text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <R key={`${r}-${c}`} x={266 + c * 28} y={204 + r * 11} w={21} h={8} f={c === 3 ? P.red : P.lilac} o={0.85} />
          ))
        )}
        {/* receipt curling out */}
        <path d="M352 150 q14 -26 4 -44 l14 2 q8 24 -4 44 z" fill={P.cream} opacity="0.95" />
        <R x={360} y={116} w={10} h={3} f={P.ink} o={0.6} />
        <R x={360} y={122} w={8} h={3} f={P.ink} o={0.5} />
        {/* card reader + bell */}
        <R x={404} y={196} w={30} h={42} f="#241743" />
        <R x={409} y={202} w={20} h={14} f={P.teal} o={0.6} />
        <path d="M452 238 a14 10 0 0 1 28 0 z" fill={P.gold} />
        <R x={462} y={224} w={8} h={5} f={P.goldDim} />
        {/* clock */}
        <R x={84} y={52} w={64} h={64} f={P.cream} />
        <R x={114} y={64} w={4} h={22} f={P.ink} />
        <R x={116} y={82} w={16} h={4} f={P.ink} />
        <R x={112} y={80} w={8} h={8} f={P.red} />
        <CheckerFloor y={306} />
      </>
    ),
    breakroom: (
      <>
        <R x={0} y={0} w={640} h={360} f={P.grime} />
        <R x={0} y={0} w={640} h={360} f="url(#cog-dither-grime)" o={0.5} />
        {/* melting fluorescent */}
        <R x={0} y={0} w={640} h={30} f={P.ink} />
        <R x={236} y={8} w={168} h={10} f="#3a4a3a" />
        <R x={244} y={18} w={152} h={6} f={P.cream} o={0.75} className={calm ? undefined : "cog-light-flicker"} />
        <path d="M300 24 q4 16 -2 26 q-6 -10 -2 -26" fill={P.cream} opacity="0.5" />
        <polygon points="250,26 390,26 440,140 200,140" fill={P.cream} opacity={0.05} />
        {/* TV showing your reflection, slightly ahead of you */}
        <R x={48} y={76} w={186} h={132} f={P.ink} />
        <R x={60} y={88} w={162} h={98} f="#3a4a3a" />
        {Array.from({ length: 8 }).map((_, i) => (
          <R key={i} x={60} y={92 + i * 12} w={162} h={4} f={P.cream} o={0.15} />
        ))}
        {/* reflection silhouette */}
        <R x={128} y={108} w={26} h={26} f="#16220f" o={0.85} />
        <R x={120} y={134} w={42} h={52} f="#16220f" o={0.85} />
        <R x={136} y={118} w={4} h={4} f={P.teal} o={0.9} />
        <R x={146} y={118} w={4} h={4} f={P.teal} o={0.9} />
        <R x={110} y={192} w={60} h={8} f="#2a2a3a" />
        <text x={141} y={226} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill={P.cream} opacity={0.7}>
          channel: you (later)
        </text>
        {/* schedule board */}
        <R x={268} y={64} w={168} h={126} f={P.cream} />
        <R x={268} y={64} w={168} h={20} f={P.red} o={0.85} />
        <text x={352} y={79} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill={P.cream}>
          SCHEDULE
        </text>
        {[96, 112, 128, 144, 160].map((y, i) => (
          <g key={y}>
            <R x={278} y={y} w={52} h={5} f={P.ink} o={0.7} />
            <R x={340} y={y} w={34} h={5} f={i === 2 ? P.red : P.ink} o={i === 2 ? 0.95 : 0.5} />
            <R x={384} y={y} w={42} h={5} f={P.ink} o={0.4} />
          </g>
        ))}
        <ellipse cx={357} cy={130} rx={26} ry={10} fill="none" stroke={P.red} strokeWidth="2.5" />
        <text x={352} y={206} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill={P.cream} opacity={0.75}>
          1987 · 2003 · next week
        </text>
        {/* mail terminal desk */}
        <R x={472} y={196} w={140} h={10} f={P.woodLight} />
        <R x={482} y={206} w={10} h={60} f={P.wood} />
        <R x={592} y={206} w={10} h={60} f={P.wood} />
        <R x={496} y={128} w={96} h={68} f="#1d1433" />
        <R x={504} y={136} w={80} h={44} f={P.teal} o={0.3} />
        <text x={544} y={156} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="15" fill={P.cream}>
          MAIL ✉
        </text>
        <R x={512} y={164} w={64} h={4} f={P.cream} o={0.6} />
        <R x={512} y={171} w={48} h={4} f={P.cream} o={0.4} />
        <R x={512} y={186} w={64} h={8} f="#241743" />
        {/* table + chairs + coffee */}
        <R x={168} y={262} w={280} h={14} f="#241743" />
        <R x={188} y={276} w={12} h={30} f="#1d1433" />
        <R x={416} y={276} w={12} h={30} f="#1d1433" />
        <R x={120} y={240} w={36} h={10} f="#1d1433" />
        <R x={124} y={250} w={8} h={40} f="#1d1433" />
        <R x={460} y={240} w={36} h={10} f="#1d1433" />
        <R x={484} y={250} w={8} h={40} f="#1d1433" />
        <R x={296} y={238} w={24} h={24} f={P.cream} />
        <path d="M304 232 q3 -8 0 -14 M314 232 q3 -8 0 -14" stroke={P.cream} strokeWidth="2" fill="none" opacity="0.6" />
        {/* lockers */}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <R x={20 + i * 44} y={238} w={38} h={68} f="#3a4a3a" />
            <R x={26 + i * 44} y={248} w={26} h={4} f={P.ink} o={0.4} />
            <R x={26 + i * 44} y={256} w={26} h={4} f={P.ink} o={0.4} />
            <R x={48 + i * 44} y={272} w={5} h={10} f={P.goldDim} />
          </g>
        ))}
        <R x={0} y={306} w={640} h={54} f="#1c261d" />
        <R x={0} y={306} w={640} h={3} f={P.grimeLight} o={0.6} />
      </>
    ),
    basement: (
      <>
        <R x={0} y={0} w={640} h={360} f="#070310" />
        {/* pipes */}
        <R x={0} y={26} w={640} h={10} f="#1d1433" />
        <R x={0} y={44} w={640} h={6} f="#241743" />
        {[120, 320, 520].map((x) => (
          <R key={x} x={x} y={22} w={10} h={34} f="#2a1f45" />
        ))}
        {/* stairs descending to the right */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <R x={430 + i * 30} y={120 + i * 26} w={34} h={10} f="#241743" />
            <R x={430 + i * 30} y={120 + i * 26} w={34} h={3} f={P.violet} o={0.4} />
          </g>
        ))}
        <path d="M430 110 L640 270" stroke={P.goldDim} strokeWidth="4" opacity="0.5" />
        {/* door at the bottom, light in the seam */}
        <R x={556} y={196} w={72} h={110} f="#120826" />
        <rect x={556} y={196} width={72} height={110} fill="none" stroke={P.red} strokeWidth="2" opacity={0.6} />
        <R x={556} y={302} w={72} h={4} f={P.red} o={0.7} />
        <R x={616} y={248} w={7} h={7} f={P.goldDim} />
        {/* ritual circle */}
        <ellipse cx={220} cy={286} rx={110} ry={26} fill="none" stroke={P.red} strokeWidth="3" opacity={0.55} />
        <ellipse cx={220} cy={286} rx={76} ry={17} fill="none" stroke={P.violet} strokeWidth="2" opacity={0.5} />
        <path d="M220 268 l14 26 l-28 0 z" fill="none" stroke={P.red} strokeWidth="2" opacity={0.5} />
        {[120, 170, 270, 320].map((x) => (
          <g key={x}>
            <R x={x} y={272} w={6} h={12} f={P.cream} />
            <R x={x + 1} y={266} w={4} h={6} f={P.gold} className={calm ? undefined : "cog-light-flicker"} />
          </g>
        ))}
        {/* boxes + jars */}
        <R x={40} y={240} w={80} h={66} f="#1d1433" />
        <R x={40} y={240} w={80} h={6} f="#241743" />
        <R x={60} y={206} w={52} h={34} f="#241743" />
        {[140, 160, 180].map((x, i) => (
          <g key={x}>
            <R x={x} y={222} w={14} h={22} f={P.frost} o={0.3} />
            <R x={x + 3} y={230} w={8} h={8} f={[P.red, P.gold, P.violet][i]} o={0.8} />
          </g>
        ))}
        {/* eyes in the dark */}
        {[
          [96, 120],
          [520, 90],
          [380, 160],
        ].map(([x, y], i) => (
          <g key={i} opacity={0.8}>
            <R x={x} y={y} w={6} h={6} f={P.red} />
            <R x={x + 14} y={y} w={6} h={6} f={P.red} />
          </g>
        ))}
        <R x={0} y={310} w={640} h={50} f="#05030c" />
        <text x={320} y={342} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="16" fill={P.lilac} opacity="0.85">
          …we keep what the store cannot digest…
        </text>
      </>
    ),
  };
}

// Sprites — characters, not blobs. Drawn around origin,
// feet near y=+50, heads up top. Soft shadow under each.
function Shadow() {
  return <ellipse cx={0} cy={52} rx={26} ry={6} fill="#000000" opacity={0.35} />;
}

const SPRITES = {
  mikachu: (
    <g>
      <ellipse cx={0} cy={34} rx={24} ry={6} fill="#000000" opacity={0.3} />
      {/* braids */}
      <R x={-24} y={-58} w={9} h={44} f="#1a1026" />
      <R x={15} y={-58} w={9} h={44} f="#1a1026" />
      <R x={-24} y={-30} w={9} h={6} f={P.gold} />
      <R x={15} y={-30} w={9} h={6} f={P.gold} />
      {/* head */}
      <R x={-16} y={-62} w={32} h={30} f={P.skin2} />
      <R x={-16} y={-62} w={32} h={8} f="#1a1026" />
      {/* winged liner eyes + grin */}
      <R x={-11} y={-46} w={6} h={5} f={P.ink} />
      <R x={5} y={-46} w={6} h={5} f={P.ink} />
      <R x={-13} y={-49} w={4} h={2} f={P.ink} />
      <R x={9} y={-49} w={4} h={2} f={P.ink} />
      <path d="M -7 -36 q 7 6 14 0" stroke={P.ink} strokeWidth="3" fill="none" />
      {/* crescent cheek mark */}
      <path d="M 10 -40 a 4 4 0 1 0 2 7 a 3 3 0 1 1 -2 -7" fill={P.gold} />
      {/* floating body: hoodie + sparkle */}
      <R x={-20} y={-32} w={40} h={40} f={P.violet} />
      <R x={-20} y={-32} w={40} h={7} f="#5a2ea6" />
      <R x={-8} y={-18} w={16} h={12} f={P.purple} />
      <path d="M 0 -26 l 3 6 l -3 6 l -3 -6 z" fill={P.gold} />
      <R x={-30} y={-24} w={9} h={22} f={P.violet} />
      <R x={21} y={-24} w={9} h={22} f={P.violet} />
      <R x={-31} y={-4} w={10} h={8} f={P.skin2} />
      <R x={21} y={-4} w={10} h={8} f={P.skin2} />
      {/* hover glow + sparkles */}
      <R x={-14} y={12} w={28} h={5} f={P.gold} o={0.45} />
      <R x={-34} y={-44} w={4} h={4} f={P.gold} />
      <R x={30} y={-52} w={4} h={4} f={P.lilac} />
      <R x={26} y={2} w={3} h={3} f={P.gold} />
    </g>
  ),
  don: (
    <g>
      <Shadow />
      {/* legs + shoes */}
      <R x={-15} y={22} w={12} h={26} f="#2a2a3a" />
      <R x={3} y={22} w={12} h={26} f="#2a2a3a" />
      <R x={-17} y={46} w={15} h={5} f={P.ink} />
      <R x={2} y={46} w={15} h={5} f={P.ink} />
      {/* shirt + apron */}
      <R x={-21} y={-28} w={42} h={52} f="#3a5a8a" />
      <R x={-14} y={-22} w={28} h={46} f={P.cream} />
      <R x={-14} y={-22} w={28} h={6} f={P.goldDim} />
      <R x={-10} y={6} w={20} h={12} f="#e8dcc0" />
      {/* arms, keys on belt */}
      <R x={-29} y={-24} w={9} h={30} f="#3a5a8a" />
      <R x={20} y={-24} w={9} h={30} f="#3a5a8a" />
      <R x={-30} y={4} w={10} h={9} f={P.skin1} />
      <R x={20} y={4} w={10} h={9} f={P.skin1} />
      <R x={16} y={14} w={4} h={8} f={P.gold} />
      <R x={22} y={16} w={4} h={7} f={P.goldDim} />
      {/* head: gray hair, glasses, mustache */}
      <R x={-14} y={-58} w={28} h={30} f={P.skin1} />
      <R x={-14} y={-62} w={28} h={9} f="#8a8a8a" />
      <rect x={-12} y={-47} width={10} height={8} fill="none" stroke={P.ink} strokeWidth="2" />
      <rect x={2} y={-47} width={10} height={8} fill="none" stroke={P.ink} strokeWidth="2" />
      <R x={-2} y={-44} w={4} h={2} f={P.ink} />
      <R x={-9} y={-44} w={4} h={3} f={P.ink} />
      <R x={5} y={-44} w={4} h={3} f={P.ink} />
      <R x={-8} y={-36} w={16} h={4} f="#8a8a8a" />
    </g>
  ),
  rosa: (
    <g>
      <Shadow />
      <R x={-15} y={22} w={12} h={26} f="#2a2a3a" />
      <R x={3} y={22} w={12} h={26} f="#2a2a3a" />
      <R x={-17} y={46} w={15} h={5} f={P.ink} />
      <R x={2} y={46} w={15} h={5} f={P.ink} />
      {/* shirt + red apron */}
      <R x={-21} y={-28} w={42} h={52} f="#e8e0d0" />
      <R x={-15} y={-22} w={30} h={46} f={P.red} />
      <R x={-15} y={-22} w={30} h={6} f="#c22e4d" />
      <R x={-9} y={8} w={18} h={12} f="#c22e4d" />
      {/* arms crossed-ish */}
      <R x={-29} y={-24} w={9} h={28} f="#e8e0d0" />
      <R x={20} y={-24} w={9} h={28} f="#e8e0d0" />
      <R x={-30} y={2} w={10} h={9} f={P.skin2} />
      <R x={20} y={2} w={10} h={9} f={P.skin2} />
      {/* head: bun, worried brows */}
      <R x={-7} y={-70} w={14} h={10} f="#241743" />
      <R x={-14} y={-60} w={28} h={32} f={P.skin2} />
      <R x={-14} y={-62} w={28} h={10} f="#241743" />
      <R x={-16} y={-56} w={5} h={18} f="#241743" />
      <R x={11} y={-56} w={5} h={18} f="#241743" />
      <path d="M -11 -48 l 6 2 M 11 -48 l -6 2" stroke={P.ink} strokeWidth="2" />
      <R x={-9} y={-44} w={4} h={4} f={P.ink} />
      <R x={5} y={-44} w={4} h={4} f={P.ink} />
      <path d="M -5 -34 q 5 -3 10 0" stroke={P.ink} strokeWidth="2.5" fill="none" />
      {/* name tag */}
      <R x={6} y={-18} w={12} h={6} f={P.cream} />
    </g>
  ),
  nurse: (
    <g>
      <Shadow />
      <R x={-15} y={22} w={12} h={26} f="#d8d8d8" />
      <R x={3} y={22} w={12} h={26} f="#d8d8d8" />
      <R x={-17} y={46} w={15} h={5} f={P.ink} />
      <R x={2} y={46} w={15} h={5} f={P.ink} />
      {/* uniform */}
      <R x={-21} y={-28} w={42} h={52} f="#f4f4f4" />
      <R x={-21} y={-28} w={42} h={6} f="#d8d8d8" />
      <R x={-4} y={-16} w={8} h={8} f={P.red} />
      <R x={-2} y={-18} w={4} h={12} f={P.red} />
      {/* arms holding a snack bag */}
      <R x={-29} y={-24} w={9} h={26} f="#f4f4f4" />
      <R x={20} y={-24} w={9} h={26} f="#f4f4f4" />
      <R x={-14} y={-2} w={28} h={24} f={P.gold} />
      <R x={-14} y={-2} w={28} h={5} f={P.goldDim} />
      <R x={-8} y={8} w={16} h={6} f={P.ink} o={0.3} />
      {/* head: cap with cross, faraway eyes */}
      <R x={-14} y={-58} w={28} h={30} f={P.skin3} />
      <R x={-16} y={-66} w={32} h={11} f="#f4f4f4" />
      <R x={-2} y={-64} w={4} h={7} f={P.red} />
      <R x={-4} y={-62} w={8} h={3} f={P.red} />
      <R x={-14} y={-58} w={28} h={6} f="#6b4a2f" />
      <R x={-9} y={-44} w={4} h={4} f={P.ink} o={0.75} />
      <R x={5} y={-44} w={4} h={4} f={P.ink} o={0.75} />
      <R x={-5} y={-35} w={10} h={2} f={P.ink} o={0.6} />
    </g>
  ),
  products: (
    <g>
      <ellipse cx={0} cy={16} rx={52} ry={7} fill="#000000" opacity={0.3} />
      {[-38, 0, 38].map((dx, i) => (
        <g key={i} transform={`translate(${dx} ${i === 1 ? -6 : 2})`}>
          {/* package body */}
          <R x={-15} y={-38} w={30} h={44} f={[P.red, P.gold, P.violet][i]} />
          <R x={-15} y={-38} w={30} h={6} f={P.ink} o={0.25} />
          {/* crimped top */}
          <path d={`M -15 -38 l 5 -6 l 5 6 l 5 -6 l 5 6 l 5 -6 l 5 6`} fill={[P.red, P.gold, P.violet][i]} />
          {/* label */}
          <R x={-10} y={-24} w={20} h={12} f={P.cream} o={0.9} />
          <R x={-7} y={-21} w={14} h={3} f={P.ink} o={0.5} />
          {/* eyes + whisper mouth */}
          <R x={-8} y={-32} w={5} h={5} f={P.cream} />
          <R x={3} y={-32} w={5} h={5} f={P.cream} />
          <path d="M -6 -6 q 6 5 12 0" stroke={P.ink} strokeWidth="2.5" fill="none" />
          {/* little arms */}
          <R x={-21} y={-16} w={6} h={14} f={[P.red, P.gold, P.violet][i]} />
          <R x={15} y={-16} w={6} h={14} f={[P.red, P.gold, P.violet][i]} />
        </g>
      ))}
      <text x={0} y={-58} textAnchor="middle" fontFamily="'VT323', monospace" fontSize="13" fill={P.lilac} opacity={0.85}>
        …deals… deals…
      </text>
    </g>
  ),
  collector: (
    <g>
      <Shadow />
      {/* long coat */}
      <path d="M -18 -34 L 18 -34 L 22 50 L -22 50 Z" fill={P.ink} />
      <R x={-18} y={-34} w={36} h={8} f={P.purple} />
      <R x={-3} y={-26} w={6} h={60} f="#241743" />
      {/* faceless head */}
      <R x={-13} y={-68} w={26} h={32} f="#d8d2e8" />
      <R x={-13} y={-68} w={26} h={6} f="#b8b0d0" />
      {/* ledger in hand */}
      <R x={-36} y={-12} w={18} h={26} f="#3a2a5a" />
      <R x={-33} y={-7} w={12} h={3} f={P.gold} />
      <R x={-33} y={-1} w={12} h={3} f={P.gold} o={0.7} />
      <R x={-33} y={5} w={9} h={3} f={P.gold} o={0.5} />
      <R x={-28} y={-20} w={9} h={12} f={P.ink} />
      <R x={19} y={-20} w={9} h={26} f={P.ink} />
      <R x={20} y={4} w={8} h={9} f="#d8d2e8" />
    </g>
  ),
  shadow: (
    <g>
      <path d="M -32 50 q -8 -84 32 -100 q 40 16 32 100 q -16 -11 -32 0 q -16 -11 -32 0" fill="#05030c" />
      <path d="M -32 50 q -8 -84 32 -100 q 40 16 32 100" fill="none" stroke={P.violet} strokeWidth="2" opacity={0.4} />
      <R x={-15} y={-42} w={8} h={8} f={P.red} />
      <R x={7} y={-42} w={8} h={8} f={P.red} />
      <path d="M -11 -18 q 11 7 22 0" stroke={P.red} strokeWidth="2.5" fill="none" />
      {/* reaching wisps */}
      <path d="M -30 6 q -14 8 -12 24 M 30 6 q 14 8 12 24" stroke="#05030c" strokeWidth="7" fill="none" />
    </g>
  ),
  watcher: (
    <g>
      {[[-34, -34], [0, -52], [34, -30], [-18, -6], [20, -10], [0, 8]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={12} ry={8} fill={P.cream} />
          <R x={x - 3} y={y - 3} w={6} h={6} f={P.ink} />
          <R x={x - 1} y={y - 1} w={2} h={2} f={P.red} />
        </g>
      ))}
    </g>
  ),
  voice: (
    <g>
      <R x={-28} y={-32} w={56} h={36} f="#1d1433" />
      <rect x={-28} y={-32} width={56} height={36} fill="none" stroke={P.violet} strokeWidth="2" opacity={0.6} />
      <R x={-19} y={-24} w={38} h={6} f={P.lilac} o={0.85} />
      <R x={-19} y={-14} w={38} h={6} f={P.lilac} o={0.55} />
      <R x={-19} y={-4} w={24} h={6} f={P.lilac} o={0.35} />
      <path d="M -9 14 q 9 11 18 0" stroke={P.lilac} strokeWidth="3" fill="none" opacity="0.8" />
      <path d="M -18 22 q 18 15 36 0" stroke={P.lilac} strokeWidth="3" fill="none" opacity="0.5" />
      <path d="M -27 30 q 27 19 54 0" stroke={P.lilac} strokeWidth="3" fill="none" opacity="0.3" />
    </g>
  ),
};

function SvgScene({ scene, sprite, distortion = 0, reducedMotion = false }) {
  const scenes = buildScenes(reducedMotion);
  const art = scenes[scene] || scenes.aisles;
  const spriteArt = sprite ? SPRITES[sprite] : null;
  const warp =
    distortion >= 3
      ? "saturate(1.1) hue-rotate(-12deg) contrast(1.1) brightness(1.02)"
      : distortion === 2
        ? "saturate(1.0) hue-rotate(-6deg) contrast(1.09) brightness(1.02)"
        : distortion === 1
          ? "saturate(0.9) contrast(1.07) brightness(1.03)"
          : "saturate(0.85) contrast(1.07) brightness(1.03)";
  return (
    <svg
      className={`cog-scene-svg${distortion >= 2 && !reducedMotion ? " is-flickering" : ""}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={`Scene: ${scene}`}
      style={{ filter: warp }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="cog-dither-sky" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#1d0f3d" />
          <rect width="4" height="4" fill="#120826" />
          <rect x="4" y="4" width="4" height="4" fill="#120826" />
        </pattern>
        <pattern id="cog-dither-brick" width="16" height="10" patternUnits="userSpaceOnUse">
          <rect width="16" height="10" fill="none" />
          <rect y="8" width="16" height="2" fill="#17102b" />
          <rect x="7" width="2" height="8" fill="#17102b" />
        </pattern>
        <pattern id="cog-dither-warm" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#f7c873" opacity="0.18" />
          <rect width="3" height="3" fill="#f7c873" opacity="0.22" />
        </pattern>
        <pattern id="cog-dither-frost" width="7" height="7" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill="#bfe9ff" opacity="0.16" />
          <rect width="3" height="3" fill="#bfe9ff" opacity="0.3" />
          <rect x="4" y="4" width="2" height="2" fill="#ffffff" opacity="0.35" />
        </pattern>
        <pattern id="cog-dither-grime" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="none" />
          <rect width="4" height="4" fill="#22301f" opacity="0.6" />
          <rect x="5" y="5" width="3" height="3" fill="#3a4a3a" opacity="0.5" />
        </pattern>
      </defs>
      {art}
      {spriteArt && <g transform="translate(320 252) scale(1.12)">{spriteArt}</g>}
      {distortion >= 3 && (
        <>
          <rect x={0} y={118} width={640} height={10} fill={P.red} opacity={0.12} />
          <rect x={0} y={238} width={640} height={7} fill={P.teal} opacity={0.1} />
        </>
      )}
    </svg>
  );
}

// ----------------------------------------------------------
// CCTV treatment (Dec 21, 2026 — Mikachu: "I want the images
// to look like security camera footage"). Grade + scanlines +
// grain + vignette always; HUD (CAM label, REC, timestamp)
// when the cctv prop is present. Footage degrades with
// sanity: tracking lines, static bursts, signal loss.
// Reduced motion calms every animated layer.
// ----------------------------------------------------------
const CCTV_GRADE = [
  "saturate(0.85) contrast(1.07) brightness(1.03)",
  "saturate(0.9) contrast(1.07) brightness(1.03)",
  "saturate(1.0) hue-rotate(-6deg) contrast(1.09) brightness(1.02)",
  "saturate(1.1) hue-rotate(-12deg) contrast(1.1) brightness(1.02)",
  "saturate(1.15) hue-rotate(-16deg) contrast(1.12) brightness(1.02)",
];

function CctvTimestamp({ elapsedMin, stageIdx, glitchClocks, peakLock }) {
  const [sec, setSec] = useState(() => elapsedMin * 60);
  const tickRef = useRef(0);
  useEffect(() => {
    setSec(elapsedMin * 60);
  }, [elapsedMin]);
  useEffect(() => {
    const t = setInterval(() => {
      tickRef.current += 1;
      setSec((s) => s + 20); // 1 game-minute = 3 real seconds
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const total = 22 * 3600 + sec;
  const h = Math.floor(total / 3600) % 24;
  const m = Math.floor(total / 60) % 60;
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, "0");
  let date = "OCT 31 1987";
  let time = `${pad(h)}:${pad(m)}:${pad(s)}`;
  // Low sanity: the footage clock lies, briefly.
  if (stageIdx >= 3 && glitchClocks?.length && tickRef.current % 9 === 0) {
    time = `${glitchClocks[tickRef.current % glitchClocks.length]}:${pad(s)}`;
  }
  if (stageIdx >= 4 && tickRef.current % 13 === 0) {
    date = "OCT 32 1987";
  }
  // 3:33 AM (Phase 2): the timestamp locks. The second
  // happens twice; the footage admits it.
  if (peakLock) {
    time = "03:33:33";
  }
  return (
    <span className="cog-cctv-time">
      {date} {time}
    </span>
  );
}

function CctvOverlay({ cctv, distortion, reducedMotion, mini }) {
  const [signalLost, setSignalLost] = useState(false);
  const tickRef = useRef(0);
  useEffect(() => {
    if (distortion < 4 || reducedMotion || mini) return undefined;
    const t = setInterval(() => {
      tickRef.current += 1;
      if (tickRef.current % 11 === 0) {
        setSignalLost(true);
        setTimeout(() => setSignalLost(false), 700);
      }
    }, 1000);
    return () => clearInterval(t);
  }, [distortion, reducedMotion, mini]);
  const showFigure = signalLost && tickRef.current % 3 === 0;
  return (
    <div className={`cog-cctv stage-${distortion}${reducedMotion ? " is-reduced" : ""}`} aria-hidden="true">
      <span className="cog-cctv-scanlines" />
      <span className="cog-cctv-grain" />
      <span className="cog-cctv-vignette" />
      {distortion >= 2 && <span className="cog-cctv-tracking" />}
      {distortion >= 3 && <span className="cog-cctv-burst" />}
      {cctv && !mini && (
        <div className="cog-cctv-hud">
          <span className="cog-cctv-cam">
            {cctv.cam} — {cctv.label}
          </span>
          <span className="cog-cctv-rec">
            <i /> REC
          </span>
          <CctvTimestamp elapsedMin={cctv.elapsedMin} stageIdx={distortion} glitchClocks={cctv.glitchClocks} peakLock={cctv.peakLock} />
          <span className="cog-cctv-play">{distortion >= 3 ? "⚠ SIGNAL WEAK" : "▶ PLAY"}</span>
        </div>
      )}
      {signalLost && (
        <div className="cog-cctv-lost">
          {showFigure && <GameSprite sprite="shadow" className="cog-cctv-figure" />}
          <span>▓ SIGNAL LOST — REACQUIRING… ▓</span>
        </div>
      )}
    </div>
  );
}

const PEOPLE_SPRITES = ["mikachu", "don", "rosa", "nurse"];

export default function GameScene({ scene, sprite, distortion = 0, reducedMotion = false, cctv = null, mini = false }) {
  const entry = SCENE_ART_MAP[scene] || SCENE_ART_MAP.aisles;
  const [src, onError] = useArtSrc(entry[0], entry[1], "scene");
  const isEntity = ["shadow", "collector", "watcher", "voice"].includes(sprite);
  const isPerson = PEOPLE_SPRITES.includes(sprite);
  const frameClass = `cog-scene-frame${distortion >= 2 && !reducedMotion ? " is-flickering" : ""}${mini ? " is-mini" : ""}`;
  if (!src) {
    return (
      <div className={frameClass} role="img" aria-label={`Scene: ${scene}`}>
        <SvgScene scene={scene} sprite={sprite} distortion={distortion} reducedMotion={reducedMotion} />
        <CctvOverlay cctv={cctv} distortion={distortion} reducedMotion={reducedMotion} mini={mini} />
      </div>
    );
  }
  return (
    <div className={frameClass} role="img" aria-label={`Scene: ${scene}`}>
      <img
        className="cog-scene-img"
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        onError={onError}
        style={{ filter: CCTV_GRADE[distortion] || CCTV_GRADE[0], objectPosition: entry[2] }}
      />
      {(scene === "exterior" || scene === "entrance") && <SignOverlay reducedMotion={reducedMotion} />}
      {isEntity && !mini && <GameSprite sprite={sprite} className="cog-scene-entity" />}
      {isPerson && !mini && (
        <GameSprite key={`${scene}-${sprite}`} sprite={sprite} className="cog-scene-person" />
      )}
      {distortion >= 3 && (
        <>
          <span className="cog-distort-band is-red" aria-hidden="true" />
          <span className="cog-distort-band is-teal" aria-hidden="true" />
        </>
      )}
      <CctvOverlay cctv={cctv} distortion={distortion} reducedMotion={reducedMotion} mini={mini} />
    </div>
  );
}
