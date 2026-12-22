// ============================================================
// CafeOrder — order at Nox's counter (Dec 22, 2026).
// Mikachu: order the drinks/pastries, cute coffee sounds,
// cute image of each, try them all, menu rotates weekly.
// Flow: pick -> brewing (pour/steam/ding) -> served (art +
// Nox taste note) -> collection grid (tried N/M).
// ============================================================

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ALL_ITEMS,
  CORE_DRINKS,
  CORE_PASTRIES,
  loadTried,
  recordTry,
  weeklySpecials,
  weekKey,
} from "../../data/cafeOrders.js";
import {
  coffeePour,
  cupSetDown,
  pastryDing,
  servedSparkle,
  sipSound,
  steamWand,
} from "../../audio/cafeMusic.js";
import { uiClick } from "../../audio/sound.js";
import "./Cafe.css";
import "./CafeOrder.css";

// Cute SVG portrait of each drink/pastry, from its artSpec.
export function ItemArt({ item, size = 120 }) {
  const a = item.artSpec || {};
  const liquid = a.liquid || "#6b3f22";
  const foam = a.foam || "#f7ead2";
  const accent = a.accent || "#ffd94d";
  const glyph = a.glyph || "✦";
  const steam = (
    <g stroke="#cdbcf0" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8">
      <path d="M82 38 q6 -10 0 -20" />
      <path d="M104 36 q6 -10 0 -20" />
      <path d="M126 38 q6 -10 0 -20" />
    </g>
  );
  const glyphText = (x, y, fs = 30) => (
    <text x={x} y={y} textAnchor="middle" fontSize={fs} fill={accent} fontFamily="'VT323', monospace">
      {glyph}
    </text>
  );
  let body = null;
  switch (a.vessel) {
    case "glass":
      body = (
        <>
          {steam}
          <path d="M64 52 L76 168 Q78 178 88 178 L124 178 Q134 178 136 168 L148 52 Z" fill="#ffffff" opacity="0.16" />
          <path d="M68 74 L78 164 Q80 172 88 172 L124 172 Q132 172 134 164 L144 74 Q106 86 68 74 Z" fill={liquid} />
          <ellipse cx="106" cy="72" rx="38" ry="9" fill={foam} />
          {glyphText(106, 132, 34)}
        </>
      );
      break;
    case "soda":
      body = (
        <>
          <path d="M118 18 L132 66" stroke={accent} strokeWidth="7" strokeLinecap="round" />
          <path d="M62 58 L74 170 Q76 180 86 180 L126 180 Q136 180 138 170 L150 58 Z" fill="#ffffff" opacity="0.16" />
          <path d="M66 84 L76 166 Q78 174 86 174 L126 174 Q134 174 136 166 L146 84 Q106 96 66 84 Z" fill={liquid} />
          <circle cx="88" cy="120" r="6" fill="#ffffff" opacity="0.55" />
          <circle cx="118" cy="144" r="8" fill="#ffffff" opacity="0.45" />
          <circle cx="104" cy="104" r="5" fill="#ffffff" opacity="0.6" />
          <ellipse cx="106" cy="82" rx="40" ry="10" fill={foam} />
          {glyphText(106, 140, 30)}
        </>
      );
      break;
    case "frappe":
      body = (
        <>
          <path d="M122 14 L134 62" stroke={accent} strokeWidth="7" strokeLinecap="round" />
          <path d="M60 66 L74 170 Q76 180 86 180 L126 180 Q136 180 138 170 L152 66 Z" fill="#ffffff" opacity="0.16" />
          <path d="M64 92 L76 166 Q78 174 86 174 L126 174 Q134 174 136 166 L148 92 Q106 104 64 92 Z" fill={liquid} />
          <path d="M72 78 Q84 44 106 58 Q128 42 140 78 Q106 92 72 78 Z" fill={foam} />
          {glyphText(106, 142, 30)}
        </>
      );
      break;
    case "teacup":
      body = (
        <>
          {steam}
          <ellipse cx="104" cy="172" rx="58" ry="10" fill={accent} opacity="0.5" />
          <path d="M52 84 L60 138 Q64 162 104 162 Q144 162 148 138 L156 84 Z" fill="#452a72" stroke={accent} strokeWidth="3" />
          <path d="M156 96 Q182 100 176 122 Q172 140 150 138" fill="none" stroke={accent} strokeWidth="6" />
          <ellipse cx="104" cy="84" rx="52" ry="11" fill={liquid} />
          <ellipse cx="104" cy="83" rx="34" ry="7" fill={foam} opacity="0.85" />
          {glyphText(104, 132, 30)}
        </>
      );
      break;
    case "teapot":
      body = (
        <>
          {steam}
          <path d="M58 108 Q30 96 26 76 Q44 78 60 92 Z" fill={accent} />
          <path d="M150 96 Q182 104 174 132 Q168 150 148 146" fill="none" stroke={accent} strokeWidth="7" />
          <ellipse cx="104" cy="128" rx="54" ry="42" fill="#452a72" stroke={accent} strokeWidth="3" />
          <path d="M72 94 Q104 76 136 94 L130 104 Q104 92 78 104 Z" fill={accent} />
          <circle cx="104" cy="80" r="8" fill={accent} />
          {glyphText(104, 142, 32)}
        </>
      );
      break;
    case "espresso":
      body = (
        <>
          {steam}
          <ellipse cx="104" cy="168" rx="48" ry="9" fill={accent} opacity="0.5" />
          <path d="M66 92 L72 142 Q76 160 104 160 Q132 160 136 142 L142 92 Z" fill="#33205c" stroke={accent} strokeWidth="3" />
          <path d="M142 104 Q164 108 158 126 Q154 140 138 138" fill="none" stroke={accent} strokeWidth="6" />
          <ellipse cx="104" cy="92" rx="38" ry="9" fill={foam} />
          {glyphText(104, 134, 26)}
        </>
      );
      break;
    case "croissant":
      body = (
        <>
          <ellipse cx="104" cy="168" rx="66" ry="11" fill={accent} opacity="0.4" />
          <path d="M28 140 Q40 84 104 78 Q168 84 180 140 Q150 118 104 118 Q58 118 28 140 Z" fill={liquid} />
          <path d="M58 96 Q66 116 58 132 M104 84 L104 118 M150 96 Q142 116 150 132" stroke="#a8642e" strokeWidth="5" fill="none" strokeLinecap="round" />
          {glyphText(104, 160, 28)}
        </>
      );
      break;
    case "bun":
      body = (
        <>
          <ellipse cx="104" cy="170" rx="60" ry="10" fill={accent} opacity="0.4" />
          <circle cx="104" cy="122" r="50" fill={liquid} />
          <path d="M104 122 m-34 0 a34 34 0 1 1 34 34 a24 24 0 1 0 -24 -24 a14 14 0 1 1 14 14" stroke={foam} strokeWidth="7" fill="none" strokeLinecap="round" />
          {glyphText(104, 132, 24)}
        </>
      );
      break;
    case "donut":
      body = (
        <>
          <ellipse cx="104" cy="172" rx="60" ry="10" fill={accent} opacity="0.4" />
          <circle cx="104" cy="118" r="54" fill="#d99a4e" />
          <path d="M52 108 Q60 66 104 64 Q150 66 156 108 Q140 96 128 112 Q114 128 100 110 Q84 92 70 110 Q58 124 52 108 Z" fill={liquid} />
          <circle cx="104" cy="118" r="19" fill="#33205c" />
          <g strokeWidth="5" strokeLinecap="round">
            <path d="M76 84 l10 6" stroke="#ffd94d" /><path d="M124 80 l-8 8" stroke="#2ee6a8" />
            <path d="M140 118 l-11 3" stroke="#9be7ff" /><path d="M66 128 l11 -2" stroke="#ffffff" />
          </g>
          {glyphText(104, 162, 24)}
        </>
      );
      break;
    case "cookie":
      body = (
        <>
          <ellipse cx="104" cy="172" rx="60" ry="10" fill={accent} opacity="0.4" />
          <circle cx="104" cy="118" r="54" fill={liquid} />
          <circle cx="82" cy="98" r="7" fill="#7a4a21" /><circle cx="126" cy="92" r="6" fill="#7a4a21" />
          <circle cx="136" cy="130" r="7" fill="#7a4a21" /><circle cx="76" cy="138" r="6" fill="#7a4a21" />
          {glyphText(106, 128, 34)}
        </>
      );
      break;
    case "tart":
      body = (
        <>
          <ellipse cx="104" cy="170" rx="62" ry="10" fill={accent} opacity="0.4" />
          <path d="M44 118 L164 118 L152 162 Q104 174 56 162 Z" fill="#c98a4b" />
          <ellipse cx="104" cy="118" rx="60" ry="15" fill={liquid} />
          <circle cx="82" cy="112" r="9" fill={foam} /><circle cx="108" cy="106" r="10" fill="#ff8fb5" />
          <circle cx="130" cy="114" r="8" fill={foam} />
          {glyphText(104, 152, 26)}
        </>
      );
      break;
    case "eclair":
      body = (
        <>
          <ellipse cx="104" cy="168" rx="66" ry="11" fill={accent} opacity="0.4" />
          <rect x="34" y="98" width="140" height="46" rx="23" fill="#d99a4e" />
          <path d="M34 112 Q70 94 104 108 Q140 122 174 110 L174 118 Q140 132 104 120 Q68 108 34 120 Z" fill={liquid} />
          {glyphText(104, 138, 26)}
        </>
      );
      break;
    default: // mug
      body = (
        <>
          {steam}
          <path d="M56 60 L62 164 Q64 176 76 176 L132 176 Q144 176 146 164 L152 60 Z" fill="#40286b" stroke={accent} strokeWidth="3" />
          <path d="M152 84 Q184 90 178 120 Q173 146 148 144" fill="none" stroke={accent} strokeWidth="7" />
          <ellipse cx="104" cy="62" rx="48" ry="11" fill={liquid} />
          <ellipse cx="104" cy="61" rx="32" ry="7" fill={foam} opacity="0.9" />
          {glyphText(104, 132, 38)}
        </>
      );
  }
  return (
    <svg
      viewBox="0 0 208 196"
      width={size}
      height={Math.round(size * 0.94)}
      className="cafe-order-art"
      role="img"
      aria-label={`${item.name} illustration`}
    >
      {body}
    </svg>
  );
}

const BREW_LINES = {
  drink: ["Nox sings your order back…", "pouring… steaming… alchemizing…", "tiny helpers, tiny cups, huge drama…"],
  pastry: ["the pastry case opens with a ding…", "warming it up, warming you up…", "tiny helpers, tiny tongs, huge ceremony…"],
};

export default function CafeOrder({ open, onClose, onTriedNew }) {
  const [phase, setPhase] = useState("menu"); // menu | brewing | served
  const [item, setItem] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [tried, setTried] = useState(() => loadTried());
  const [brewStep, setBrewStep] = useState(0);
  const timers = useRef([]);

  const specials = useMemo(() => weeklySpecials(), []);
  const specialIds = useMemo(() => new Set(specials.map((s) => s.id)), [specials]);
  const triedCount = Object.keys(tried).length;

  useEffect(() => {
    if (open) {
      setTried(loadTried());
      setPhase("menu");
      setItem(null);
    }
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        onClose?.();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, onClose]);

  const order = useCallback(
    (picked) => {
      uiClick();
      setItem(picked);
      setPhase("brewing");
      setBrewStep(0);
      if (picked.kind === "drink") {
        coffeePour();
        timers.current.push(setTimeout(steamWand, 650));
      } else {
        pastryDing();
        timers.current.push(setTimeout(steamWand, 700));
      }
      timers.current.push(setTimeout(() => setBrewStep(1), 700));
      timers.current.push(setTimeout(() => setBrewStep(2), 1300));
      timers.current.push(
        setTimeout(() => {
          const result = recordTry(picked.id);
          setTried(result.tried);
          setIsNew(result.isNew);
          setPhase("served");
          cupSetDown();
          servedSparkle();
          timers.current.push(setTimeout(sipSound, 550));
          if (result.isNew) onTriedNew?.(picked);
        }, 1900)
      );
    },
    [onTriedNew]
  );

  if (!open) return null;

  const renderItem = (it, badge) => (
    <button
      key={it.id}
      type="button"
      className={`cafe-order-item${tried[it.id] ? " is-tried" : ""}`}
      onClick={() => order(it)}
      aria-label={`Order ${it.name}`}
    >
      <ItemArt item={it} size={84} />
      <span className="cafe-order-item-name">
        {it.name} {badge && <em className="cafe-order-badge">{badge}</em>}
        {tried[it.id] ? <em className="cafe-order-tried">tried ×{tried[it.id]}</em> : null}
      </span>
      <span className="cafe-order-item-price">{it.price}</span>
      <span className="cafe-order-item-blurb">{it.blurb}</span>
    </button>
  );

  return (
    <div className="cafe-order" role="dialog" aria-modal="true" aria-label="Order at Nox's counter">
      <div className="cafe-vn-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="cafe-order-frame">
        <button type="button" className="cafe-vn-close" onClick={onClose} aria-label="Leave the counter">
          ✕
        </button>
        <h2 className="cafe-order-title">🦇 Nox's counter ✦ order up</h2>
        <p className="cafe-order-sub">
          drinks made with memories, grief alchemized, drama drunk by the owner.
          try them all — collection <strong>{triedCount}/{ALL_ITEMS.length}</strong>.
          specials rotate every week ({weekKey()}), so come back hungry.
        </p>

        {phase === "menu" && (
          <>
            <h3 className="cafe-order-head">✦ this week's specials ✦</h3>
            <div className="cafe-order-grid">{specials.map((it) => renderItem(it, "this week"))}</div>
            <h3 className="cafe-order-head">☕ drinks, always on</h3>
            <div className="cafe-order-grid">{CORE_DRINKS.map((it) => renderItem(it))}</div>
            <h3 className="cafe-order-head">🧁 pastries, always on</h3>
            <div className="cafe-order-grid">{CORE_PASTRIES.map((it) => renderItem(it))}</div>

            <div className="cafe-order-collection">
              <h3>counter collection ✦ tried {triedCount}/{ALL_ITEMS.length}</h3>
              <div className="cafe-order-coll-grid">
                {ALL_ITEMS.map((it) => {
                  const n = tried[it.id] || 0;
                  const away = it.special && !specialIds.has(it.id);
                  return (
                    <div
                      key={it.id}
                      className={`cafe-order-slot${n ? " is-found" : ""}`}
                      title={n ? `${it.name} ×${n}` : away ? `${it.name} — returns some week ✦` : `${it.name} — not yet tried`}
                    >
                      {n ? (
                        <ItemArt item={it} size={52} />
                      ) : (
                        <span className="cafe-order-slot-q" aria-hidden="true">?</span>
                      )}
                      <span className="cafe-order-slot-name">
                        {n ? it.name : away ? "returns some week ✦" : "·····"}
                      </span>
                      {n > 1 && <span className="cafe-order-slot-count">×{n}</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {phase === "brewing" && item && (
          <div className="cafe-order-brewing" aria-live="polite">
            <div className="cafe-order-brew-art">
              <ItemArt item={item} size={170} />
            </div>
            <p className="cafe-order-brew-line">{BREW_LINES[item.kind][brewStep]}</p>
            <div className="cafe-tarot-steam" aria-hidden="true">
              <span>~</span><span>~</span><span>~</span>
            </div>
          </div>
        )}

        {phase === "served" && item && (
          <div className="cafe-order-served" aria-live="polite">
            <div className="cafe-order-served-art">
              <ItemArt item={item} size={210} />
            </div>
            {isNew && <p className="cafe-order-new">✦ NEW — added to your collection ✦</p>}
            <h3 className="cafe-order-served-name">{item.name}</h3>
            <p className="cafe-order-taste">“{item.taste}”</p>
            <p className="cafe-order-count">
              collection {triedCount}/{ALL_ITEMS.length}
              {triedCount >= ALL_ITEMS.length
                ? " — EVERYTHING. Nox is emotional. the helpers are crying. ♪"
                : " — Nox, behind the counter 🦇"}
            </p>
            <div className="cafe-tarot-actions">
              <button type="button" className="cafe-btn is-gold" onClick={() => { uiClick(); sipSound(); }}>
                {item.kind === "drink" ? "sip again ♪" : "another bite ♪"}
              </button>
              <button type="button" className="cafe-btn" onClick={() => { uiClick(); setPhase("menu"); }}>
                order something else
              </button>
              <button type="button" className="cafe-btn" onClick={onClose}>
                ← leave the counter
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
