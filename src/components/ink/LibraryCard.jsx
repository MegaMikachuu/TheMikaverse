// ============================================================
// LibraryCard — the Grudge Library card Ink issues you.
// Cute, sparkly, absurd: sleepy moon with eyelashes, a
// little portal door with a doormat, endless stacks with
// one humming book. Stamped three times (library, shelves,
// Ink). Saved on the profile (progress.ink.libraryCard).
// ============================================================

import { rapportTier } from "../../data/rapport.js";
import "./LibraryCard.css";

const CARD_COLORS = {
  purple: { bg: "linear-gradient(135deg,#3b1470,#1b0640 60%,#2a0a52)", accent: "#c9a7ff", ink: "#f3ecff" },
  gold: { bg: "linear-gradient(135deg,#6b4e00,#2a1e00 60%,#4a3500)", accent: "#ffd94d", ink: "#fff6d8" },
  emerald: { bg: "linear-gradient(135deg,#0e5c46,#04241a 60%,#083a2c)", accent: "#2ee6a8", ink: "#e2fff4" },
  black: { bg: "linear-gradient(135deg,#241b3a,#0a0518 60%,#171221)", accent: "#e8dcff", ink: "#f3ecff" },
};

function CardArt({ design, accent }) {
  if (design === "portal") {
    return (
      <svg viewBox="0 0 120 90" className="libcard-art" aria-hidden="true">
        <rect x="38" y="8" width="44" height="66" rx="20" fill="#7b2ff7" stroke={accent} strokeWidth="3" />
        <rect x="46" y="16" width="28" height="58" rx="14" fill="#c9a7ff" opacity="0.85" />
        <circle cx="68" cy="46" r="3.5" fill="#ffd94d" />
        <rect x="30" y="76" width="60" height="9" rx="3" fill="#1b0640" stroke={accent} strokeWidth="1.5" />
        <text x="60" y="83.5" textAnchor="middle" fontSize="6.5" fill={accent} fontFamily="monospace">mind how you enter</text>
        <path d="M18 22 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill="#ffd94d" />
        <path d="M100 14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill={accent} />
        <circle cx="24" cy="62" r="2" fill="#ffd94d" />
        <circle cx="98" cy="58" r="2.4" fill="#ffd94d" />
      </svg>
    );
  }
  if (design === "stacks") {
    return (
      <svg viewBox="0 0 120 90" className="libcard-art" aria-hidden="true">
        {[8, 34, 60, 86].map((x, i) => (
          <g key={x}>
            <rect x={x} y={10 + (i % 2) * 6} width="24" height="66" fill="#1b0640" stroke={accent} strokeWidth="2" />
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <rect x={x + 3} y={30 + (i % 2) * 6 + r * 16} width="18" height="3" fill={accent} opacity="0.7" />
                {[0, 1, 2].map((c) => (
                  <rect key={c} x={x + 4 + c * 6} y={20 + (i % 2) * 6 + r * 16} width="4.5" height="10"
                    fill={["#7b2ff7", "#2ee6a8", "#ffd94d", "#ff7ac8"][(i + r + c) % 4]} />
                ))}
              </g>
            ))}
          </g>
        ))}
        <path d="M60 4 q3 4 0 8 M52 2 q3 5 0 10 M68 2 q3 5 0 10" stroke="#ffd94d" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M14 82 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffd94d" transform="translate(0,-8)" />
      </svg>
    );
  }
  // moon (default): sleepy crescent, eyelashes, sparkles
  return (
    <svg viewBox="0 0 120 90" className="libcard-art" aria-hidden="true">
      <path d="M78 12 a34 34 0 1 0 18 52 a27 27 0 1 1 -18 -52z" fill="#ffd94d" stroke={accent} strokeWidth="2.5" />
      <path d="M52 44 q6 5 12 0" stroke="#1b0640" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M50 42 l-5 -3 M54 46 l-6 0 M58 47 l-4 4" stroke="#1b0640" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="66" cy="56" r="5" fill="#ff7ac8" opacity="0.75" />
      <path d="M96 18 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill={accent} />
      <path d="M22 16 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffd94d" />
      <circle cx="102" cy="66" r="2.4" fill="#ffd94d" />
      <circle cx="16" cy="70" r="2" fill={accent} />
      <text x="88" y="84" fontSize="9" fill={accent} fontFamily="monospace">XVIII</text>
    </svg>
  );
}

export default function LibraryCard({ card, affinity = 0, onClose }) {
  if (!card) return null;
  const colors = CARD_COLORS[card.color] || CARD_COLORS.purple;
  const since = new Date(card.issuedAt);
  const sinceLabel = Number.isNaN(since.getTime())
    ? "est. never"
    : since.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  const tier = rapportTier(affinity).label;
  return (
    <div className="libcard-overlay" role="dialog" aria-modal="true" aria-label="Your Grudge Library card">
      <div className="libcard-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="libcard-wrap">
        <div
          className="libcard"
          style={{ background: colors.bg, color: colors.ink, borderColor: colors.accent }}
        >
          <div className="libcard-sparkles" aria-hidden="true">✦ ✧ ✦ ✧ ✦</div>
          <div className="libcard-head">
            <div>
              <div className="libcard-title" style={{ color: colors.accent }}>
                THE GRUDGE LIBRARY
              </div>
              <div className="libcard-sub">official reader · place kept · grudges shelved</div>
            </div>
            <CardArt design={card.design} accent={colors.accent} />
          </div>
          <div className="libcard-name">{card.name}</div>
          <dl className="libcard-fields">
            <div><dt>card no.</dt><dd>{card.number}</dd></div>
            <div><dt>member since</dt><dd>{sinceLabel}</dd></div>
            <div><dt>book vibe</dt><dd>{card.vibe}</dd></div>
            <div><dt>dog-earing</dt><dd>{card.dogEar.replace(/^dog-earing: /, "").replace(/^bookmark: /, "")}</dd></div>
            <div><dt>reading position</dt><dd>{card.position.replace(/^reading position: /, "")}</dd></div>
            <div><dt>grudge on file</dt><dd>{card.grudge}</dd></div>
            <div><dt>rapport</dt><dd>{tier} ✦ affinity {affinity}/10</dd></div>
          </dl>
          <div className="libcard-stamp" aria-hidden="true">
            GRUDGE LIBRARY
            <span>✦ MEMBER ✦</span>
          </div>
          <div className="libcard-foot">due back when the grudge is put down · fine: carrying it</div>
        </div>
        <button type="button" className="libcard-close" onClick={onClose}>
          pocket it ✦
        </button>
      </div>
    </div>
  );
}
