// Pixel-art-feel SVG scenes + sprites for The Check Out game.
// Hand-authored rects in Mikachu's palette: deep purple,
// black, antique gold, emerald, candlelight. No images,
// no deps. `distortion` (0-4) warps colors/flicker as sanity
// falls; reduced-motion calms the flicker.
import React from "react";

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
};

function R({ x, y, w, h, f, o }) {
  return <rect x={x} y={y} width={w} height={h} fill={f} opacity={o} />;
}

function Shelf({ x, y, w, colors }) {
  return (
    <g>
      <R x={x} y={y} w={w} h={10} f={P.goldDim} />
      {colors.map((c, i) => (
        <R key={i} x={x + 8 + i * ((w - 16) / colors.length)} y={y - 26} w={(w - 16) / colors.length - 6} h={26} f={c} />
      ))}
    </g>
  );
}

function Checker({ y }) {
  const cells = [];
  for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 3; j++) {
      cells.push(
        <R key={`${i}-${j}`} x={i * 40} y={y + j * 18} w={40} h={18} f={(i + j) % 2 ? P.deep : "#241743"} />
      );
    }
  }
  return <g>{cells}</g>;
}

const SCENES = {
  exterior: (
    <>
      <R x={0} y={0} w={640} h={360} f="#120826" />
      {[[60, 40], [150, 70], [520, 30], [580, 90], [300, 50], [420, 60]].map(([x, y], i) => (
        <R key={i} x={x} y={y} w={4} h={4} f={P.cream} o={0.8} />
      ))}
      <R x={520} y={24} w={44} h={44} f={P.gold} />
      <R x={536} y={18} w={36} h={50} f="#120826" />
      <R x={90} y={110} w={460} h={190} f={P.deep} />
      <R x={90} y={110} w={460} h={16} f={P.purple} />
      <R x={140} y={84} w={360} h={34} f={P.ink} />
      <text x={320} y={109} textAnchor="middle" fontFamily="monospace" fontSize="24" fill={P.teal} letterSpacing="3">
        CORNER PROVISIONS
      </text>
      <R x={120} y={150} w={110} h={110} f="#241743" />
      <R x={410} y={150} w={110} h={110} f="#241743" />
      <R x={132} y={190} w={86} h={8} f={P.goldDim} />
      <R x={422} y={190} w={86} h={8} f={P.goldDim} />
      <R x={270} y={160} w={100} h={140} f={P.purple} />
      <R x={282} y={172} w={76} h={90} f={P.lilac} o={0.35} />
      <R x={352} y={222} w={8} h={8} f={P.gold} />
      <R x={296} y={128} w={48} h={18} f={P.ink} />
      <text x={320} y={142} textAnchor="middle" fontFamily="monospace" fontSize="12" fill={P.red}>
        OPEN?
      </text>
      <R x={0} y={300} w={640} h={60} f="#0a0518" />
      <R x={40} y={318} w={560} h={4} f={P.purple} o={0.6} />
    </>
  ),
  aisles: (
    <>
      <R x={0} y={0} w={640} h={360} f={P.deep} />
      <R x={0} y={0} w={640} h={40} f={P.ink} />
      {[80, 260, 440].map((x) => (
        <R key={x} x={x} y={14} w={120} h={10} f={P.cream} o={0.85} />
      ))}
      <Shelf x={20} y={150} w={180} colors={[P.violet, P.red, P.gold, P.emerald, P.teal]} />
      <Shelf x={20} y={220} w={180} colors={[P.teal, P.gold, P.violet, P.red, P.emerald]} />
      <Shelf x={440} y={150} w={180} colors={[P.gold, P.emerald, P.red, P.teal, P.violet]} />
      <Shelf x={440} y={220} w={180} colors={[P.red, P.violet, P.teal, P.gold, P.emerald]} />
      <R x={210} y={90} w={220} h={14} f={P.goldDim} />
      <text x={320} y={102} textAnchor="middle" fontFamily="monospace" fontSize="12" fill={P.ink}>
        AISLE 2 → (EXTENDED)
      </text>
      <Checker y={306} />
    </>
  ),
  freezer: (
    <>
      <R x={0} y={0} w={640} h={360} f="#0d1626" />
      {[30, 230, 430].map((x) => (
        <g key={x}>
          <R x={x} y={70} w={180} h={220} f="#16263f" />
          <R x={x + 12} y={84} w={156} h={160} f={P.frost} o={0.28} />
          <R x={x + 12} y={84} w={156} h={10} f={P.frost} o={0.6} />
          <R x={x + 30} y={120} w={40} h={40} f="none" />
          <path d={`M ${x + 50} ${110} l 14 20 l -14 20 l -14 -20 z`} fill="none" stroke={P.frost} strokeWidth="3" opacity="0.8" />
          <R x={x + 12} y={252} w={156} h={8} f={P.teal} o={0.7} />
        </g>
      ))}
      <text x={320} y={50} textAnchor="middle" fontFamily="monospace" fontSize="16" fill={P.frost} letterSpacing="4">
        FREEZER — COLDER INSIDE
      </text>
      <Checker y={306} />
    </>
  ),
  snacks: (
    <>
      <R x={0} y={0} w={640} h={360} f={P.deep} />
      <R x={0} y={0} w={640} h={40} f={P.ink} />
      {[80, 260, 440].map((x) => (
        <R key={x} x={x} y={14} w={120} h={10} f={P.cream} o={0.85} />
      ))}
      <Shelf x={40} y={130} w={560} colors={[P.red, P.gold, P.violet, P.emerald, P.teal, P.red, P.gold, P.violet]} />
      <Shelf x={40} y={205} w={560} colors={[P.violet, P.teal, P.gold, P.red, P.emerald, P.violet, P.teal, P.gold]} />
      <Shelf x={40} y={280} w={560} colors={[P.emerald, P.red, P.teal, P.violet, P.gold, P.emerald, P.red, P.teal]} />
      <text x={320} y={70} textAnchor="middle" fontFamily="monospace" fontSize="13" fill={P.lilac}>
        …two-for-one… buy-one-get-one-soul…
      </text>
      <Checker y={322} />
    </>
  ),
  storage: (
    <>
      <R x={0} y={0} w={640} h={360} f="#141021" />
      {[[30, 180, 110, 110], [150, 220, 90, 70], [60, 100, 80, 70], [470, 170, 130, 120], [500, 90, 90, 70], [410, 240, 80, 50]].map(([x, y, w, h], i) => (
        <g key={i}>
          <R x={x} y={y} w={w} h={h} f={i % 2 ? "#2a1f45" : "#33265a"} />
          <R x={x} y={y + h / 2 - 3} w={w} h={6} f={P.goldDim} o={0.7} />
        </g>
      ))}
      <R x={265} y={230} w={110} h={60} f="#241743" />
      <R x={285} y={214} w={70} h={18} f={P.cream} />
      <R x={292} y={219} w={56} h={3} f={P.ink} />
      <R x={292} y={225} w={40} h={3} f={P.ink} />
      <R x={540} y={60} w={10} h={26} f={P.gold} />
      <R x={536} y={52} w={18} h={10} f={P.goldDim} />
      <R x={0} y={300} w={640} h={60} f="#0a0518" />
      <text x={320} y={46} textAnchor="middle" fontFamily="monospace" fontSize="13" fill={P.lilac} opacity="0.8">
        storage. don't answer.
      </text>
    </>
  ),
  entrance: (
    <>
      <R x={0} y={0} w={640} h={360} f={P.deep} />
      <R x={220} y={60} w={200} h={240} f={P.purple} />
      <R x={234} y={74} w={172} h={150} f="#120826" />
      <R x={250} y={90} w={60} h={60} f={P.gold} o={0.85} />
      <R x={264} y={84} w={52} h={68} f="#120826" />
      <R x={392} y={180} w={10} h={10} f={P.gold} />
      <R x={270} y={40} w={100} h={16} f={P.ink} />
      <text x={320} y={53} textAnchor="middle" fontFamily="monospace" fontSize="12" fill={P.teal}>
        EXIT (PROBABLY)
      </text>
      <g>
        <R x={480} y={170} w={70} h={90} f={P.red} />
        <R x={490} y={120} w={50} h={50} f={P.frost} o={0.5} />
        <R x={498} y={132} w={12} h={12} f={P.gold} />
        <R x={516} y={140} w={12} h={12} f={P.violet} />
        <R x={506} y={148} w={12} h={12} f={P.emerald} />
        <R x={505} y={196} w={20} h={14} f={P.goldDim} />
      </g>
      <R x={90} y={120} w={70} h={180} f="#241743" />
      <R x={100} y={140} w={50} h={8} f={P.goldDim} />
      <R x={100} y={170} w={50} h={8} f={P.goldDim} />
      <Checker y={306} />
    </>
  ),
  register: (
    <>
      <R x={0} y={0} w={640} h={360} f={P.deep} />
      <R x={0} y={0} w={640} h={40} f={P.ink} />
      {[80, 260, 440].map((x) => (
        <R key={x} x={x} y={14} w={120} h={10} f={P.cream} o={0.85} />
      ))}
      <R x={120} y={230} w={400} h={70} f={P.purple} />
      <R x={120} y={230} w={400} h={12} f={P.goldDim} />
      <R x={250} y={150} w={140} h={84} f="#1d1433" />
      <R x={262} y={162} w={116} h={30} f={P.ink} />
      <text x={320} y={183} textAnchor="middle" fontFamily="monospace" fontSize="15" fill={P.emerald}>
        TOTAL: $∞.44
      </text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <R key={`${r}-${c}`} x={268 + c * 28} y={200 + r * 10} w={20} h={7} f={c === 3 ? P.red : P.lilac} o={0.8} />
        ))
      )}
      <R x={470} y={90} w={90} h={24} f={P.ink} />
      <text x={515} y={107} textAnchor="middle" fontFamily="monospace" fontSize="14" fill={P.red}>
        EXIT →
      </text>
      <Checker y={306} />
    </>
  ),
  breakroom: (
    <>
      <R x={0} y={0} w={640} h={360} f={P.grime} />
      <R x={0} y={0} w={640} h={34} f={P.ink} />
      <R x={240} y={10} w={160} h={12} f={P.cream} o={0.7} />
      <R x={300} y={22} w={10} h={16} f={P.cream} o={0.5} />
      <R x={60} y={80} w={170} h={120} f={P.ink} />
      <R x={72} y={92} w={146} h={96} f="#3a4a3a" />
      {Array.from({ length: 8 }).map((_, i) => (
        <R key={i} x={72} y={96 + i * 12} w={146} h={4} f={P.cream} o={0.18} />
      ))}
      <R x={300} y={70} w={150} h={110} f={P.cream} />
      <R x={310} y={82} w={130} h={6} f={P.ink} />
      <R x={310} y={96} w={90} h={5} f={P.ink} o={0.7} />
      <R x={310} y={108} w={110} h={5} f={P.red} />
      <R x={310} y={120} w={70} h={5} f={P.ink} o={0.7} />
      <R x={310} y={132} w={100} h={5} f={P.ink} o={0.5} />
      <text x={375} y={170} textAnchor="middle" fontFamily="monospace" fontSize="11" fill={P.ink}>
        SCHEDULE
      </text>
      <R x={490} y={150} w={110} h={80} f="#1d1433" />
      <R x={500} y={160} w={90} h={50} f={P.teal} o={0.35} />
      <text x={545} y={190} textAnchor="middle" fontFamily="monospace" fontSize="12" fill={P.cream}>
        MAIL ✉
      </text>
      <R x={180} y={250} w={280} h={14} f="#241743" />
      <R x={290} y={222} w={26} h={28} f={P.cream} />
      <R x={0} y={300} w={640} h={60} f="#1c261d" />
    </>
  ),
  basement: (
    <>
      <R x={0} y={0} w={640} h={360} f="#070310" />
      <path d="M0 300 L640 120" stroke={P.violet} strokeWidth="3" opacity="0.5" />
      <path d="M0 120 L640 300" stroke={P.teal} strokeWidth="3" opacity="0.4" />
      <path d="M320 0 L320 360" stroke={P.gold} strokeWidth="2" opacity="0.35" />
      <R x={270} y={150} w={100} h={100} f={P.ink} />
      <path d="M320 160 l30 40 l-30 40 l-30 -40 z" fill="none" stroke={P.red} strokeWidth="3" opacity="0.8" />
      <R x={314} y={192} w={12} h={12} f={P.red} />
      {[[120, 80], [520, 90], [90, 250], [550, 260], [200, 40], [440, 320]].map(([x, y], i) => (
        <R key={i} x={x} y={y} w={5} h={5} f={P.lilac} o={0.7} />
      ))}
      <text x={320} y={330} textAnchor="middle" fontFamily="monospace" fontSize="13" fill={P.lilac} opacity="0.85">
        …we keep what the store cannot digest…
      </text>
    </>
  ),
};

const SPRITES = {
  mikachu: (
    <g>
      <R x={-16} y={-52} w={32} h={30} f="#5a3a8a" />
      <R x={-10} y={-44} w={6} h={6} f={P.cream} />
      <R x={4} y={-44} w={6} h={6} f={P.cream} />
      <path d="M -6 -32 q 6 5 12 0" stroke={P.gold} strokeWidth="3" fill="none" />
      <R x={-20} y={-58} w={10} h={12} f="#5a3a8a" />
      <R x={10} y={-58} w={10} h={12} f="#5a3a8a" />
      <R x={-22} y={-24} w={44} h={34} f={P.violet} />
      <path d="M 8 -66 a 9 9 0 1 0 6 16 a 7 7 0 1 1 -6 -16" fill={P.gold} />
      <R x={-30} y={-18} w={8} h={18} f={P.lilac} o={0.8} />
      <R x={22} y={-18} w={8} h={18} f={P.lilac} o={0.8} />
      <R x={-12} y={12} w={24} h={6} f={P.gold} o={0.5} />
    </g>
  ),
  don: (
    <g>
      <R x={-14} y={-56} w={28} h={28} f="#c98d5f" />
      <R x={-14} y={-60} w={28} h={8} f="#8a8a8a" />
      <R x={-11} y={-44} w={8} h={6} f="none" />
      <rect x={-12} y={-46} width={10} height={8} fill="none" stroke={P.ink} strokeWidth="2" />
      <rect x={2} y={-46} width={10} height={8} fill="none" stroke={P.ink} strokeWidth="2" />
      <R x={-20} y={-28} w={40} h={52} f="#3a5a8a" />
      <R x={-14} y={-24} w={28} h={44} f={P.cream} />
      <R x={-14} y={-24} w={28} h={6} f={P.goldDim} />
      <R x={-16} y={24} w={12} h={26} f="#2a2a3a" />
      <R x={4} y={24} w={12} h={26} f="#2a2a3a" />
    </g>
  ),
  rosa: (
    <g>
      <R x={-14} y={-56} w={28} h={28} f="#a06a42" />
      <R x={-16} y={-62} w={32} h={14} f="#241743" />
      <R x={-9} y={-44} w={5} h={5} f={P.ink} />
      <R x={4} y={-44} w={5} h={5} f={P.ink} />
      <R x={-20} y={-28} w={40} h={52} f="#e8e0d0" />
      <R x={-15} y={-24} w={30} h={46} f={P.red} />
      <R x={-15} y={-24} w={30} h={6} f="#c22e4d" />
      <R x={-16} y={24} w={12} h={26} f="#2a2a3a" />
      <R x={4} y={24} w={12} h={26} f="#2a2a3a" />
    </g>
  ),
  nurse: (
    <g>
      <R x={-14} y={-56} w={28} h={28} f="#e8c39a" />
      <R x={-16} y={-64} w={32} h={10} f="#f4f4f4" />
      <R x={-3} y={-62} w={6} h={6} f={P.red} />
      <R x={-9} y={-44} w={5} h={5} f={P.ink} />
      <R x={4} y={-44} w={5} h={5} f={P.ink} />
      <R x={-20} y={-28} w={40} h={52} f="#f4f4f4" />
      <R x={-4} y={-20} w={8} h={8} f={P.red} />
      <R x={-16} y={24} w={12} h={26} f="#d8d8d8" />
      <R x={4} y={24} w={12} h={26} f="#d8d8d8" />
    </g>
  ),
  products: (
    <g>
      {[-34, 0, 34].map((dx, i) => (
        <g key={i} transform={`translate(${dx} 0)`}>
          <R x={-13} y={-34} w={26} h={38} f={[P.red, P.gold, P.violet][i]} />
          <R x={-8} y={-26} w={5} h={5} f={P.cream} />
          <R x={3} y={-26} w={5} h={5} f={P.cream} />
          <path d="M -6 -12 q 6 4 12 0" stroke={P.ink} strokeWidth="2.5" fill="none" />
        </g>
      ))}
    </g>
  ),
  collector: (
    <g>
      <R x={-13} y={-66} w={26} h={30} f="#d8d2e8" />
      <R x={-18} y={-36} w={36} h={86} f={P.ink} />
      <R x={-18} y={-36} w={36} h={8} f={P.purple} />
      <R x={-30} y={-10} w={16} h={24} f="#3a2a5a" />
      <R x={-27} y={-6} w={10} h={3} f={P.gold} />
      <R x={-27} y={0} w={10} h={3} f={P.gold} o={0.7} />
    </g>
  ),
  shadow: (
    <g>
      <path d="M -30 50 q -6 -80 30 -96 q 36 16 30 96 q -15 -10 -30 0 q -15 -10 -30 0" fill="#05030c" />
      <R x={-14} y={-40} w={7} h={7} f={P.red} />
      <R x={7} y={-40} w={7} h={7} f={P.red} />
      <path d="M -10 -18 q 10 6 20 0" stroke={P.red} strokeWidth="2.5" fill="none" />
    </g>
  ),
  watcher: (
    <g>
      {[[-30, -30], [0, -46], [30, -28], [-16, -8], [18, -10]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={11} ry={7} fill={P.cream} />
          <R x={x - 3} y={y - 3} w={6} h={6} f={P.ink} />
        </g>
      ))}
    </g>
  ),
  voice: (
    <g>
      <R x={-26} y={-30} w={52} h={34} f="#1d1433" />
      <R x={-18} y={-22} w={36} h={6} f={P.lilac} o={0.8} />
      <R x={-18} y={-12} w={36} h={6} f={P.lilac} o={0.5} />
      <path d="M -8 12 q 8 10 16 0" stroke={P.lilac} strokeWidth="3" fill="none" opacity="0.8" />
      <path d="M -16 20 q 16 14 32 0" stroke={P.lilac} strokeWidth="3" fill="none" opacity="0.5" />
    </g>
  ),
};

export default function GameScene({ scene, sprite, distortion = 0, reducedMotion = false }) {
  const art = SCENES[scene] || SCENES.aisles;
  const spriteArt = sprite ? SPRITES[sprite] : null;
  const warp =
    distortion >= 3
      ? "saturate(1.3) hue-rotate(-12deg) contrast(1.08)"
      : distortion === 2
        ? "saturate(1.15) hue-rotate(-6deg)"
        : distortion === 1
          ? "saturate(1.05)"
          : "none";
  return (
    <svg
      className={`cog-scene-svg${distortion >= 2 && !reducedMotion ? " is-flickering" : ""}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={`Scene: ${scene}`}
      style={{ filter: warp }}
      preserveAspectRatio="xMidYMid slice"
    >
      {art}
      {spriteArt && <g transform="translate(320 250)">{spriteArt}</g>}
      {distortion >= 3 && (
        <>
          <rect x={0} y={118} width={640} height={10} fill={P.red} opacity={0.12} />
          <rect x={0} y={238} width={640} height={7} fill={P.teal} opacity={0.1} />
        </>
      )}
    </svg>
  );
}
