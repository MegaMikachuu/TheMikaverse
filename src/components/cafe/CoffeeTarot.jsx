// ============================================================
// CoffeeTarot — order a drink, the foam does the prophecy,
// Nox (owner, emo vampire) does the dramatic reading voice (Dec 22,
// 2026). Daily pull is seeded (same Glitch + day = same
// card) and saved; bonus pulls after that collect into
// your foam-grimoire. Cute, absurd, cozy.
// ============================================================

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CAFE_MENU,
  COFFEE_TAROT,
  dailyTarotCard,
  loadCafeSave,
  tarotCardById,
  todayKey,
  writeCafeSave,
} from "../../data/riftCafe.js";
import { coffeePour, tarotReveal } from "../../audio/cafeMusic.js";
import { uiClick } from "../../audio/sound.js";
import "./Cafe.css";

function LatteArt({ card }) {
  return (
    <svg viewBox="0 0 220 220" className="cafe-tarot-cup" role="img" aria-label={`Latte art: ${card.foam}`}>
      <circle cx="110" cy="110" r="102" fill="#f3e5cf" />
      <circle cx="110" cy="110" r="102" fill="none" stroke="#2ee6a8" strokeWidth="4" />
      <circle cx="110" cy="110" r="84" fill="#6b3f22" />
      <circle cx="110" cy="110" r="84" fill="none" stroke="#4a2c17" strokeWidth="3" />
      {/* foam swirls */}
      <path d="M40 130 Q80 100 110 128 T182 122" stroke="#e8d3ae" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.75" />
      <path d="M48 88 Q90 112 128 84 T176 92" stroke="#e8d3ae" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.6" />
      <circle cx="110" cy="108" r="46" fill="#f7ead2" opacity="0.92" />
      <text
        x="110"
        y="128"
        textAnchor="middle"
        fontSize="58"
        fill="#7b2ff7"
        fontFamily="'VT323', monospace"
      >
        {card.glyph}
      </text>
    </svg>
  );
}

export default function CoffeeTarot({ open, glitchName, onClose, onPull }) {
  const [phase, setPhase] = useState("pick"); // pick | pouring | reveal
  const [drink, setDrink] = useState(null);
  const [card, setCard] = useState(null);
  const [isDaily, setIsDaily] = useState(false);
  const [save, setSave] = useState(() => loadCafeSave());
  const timers = useRef([]);

  const today = todayKey();
  const dailyDone = save.daily?.date === today;
  const collected = useMemo(
    () => COFFEE_TAROT.filter((c) => save.collection[c.id] > 0),
    [save.collection]
  );

  useEffect(() => {
    if (open) {
      setSave(loadCafeSave());
      setPhase("pick");
      setDrink(null);
      setCard(null);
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

  const pull = useCallback(
    (pickedDrink) => {
      uiClick();
      setDrink(pickedDrink);
      setPhase("pouring");
      coffeePour();
      const current = loadCafeSave();
      const daily = current.daily?.date !== today;
      const pulled = daily
        ? dailyTarotCard(today, glitchName)
        : COFFEE_TAROT[Math.floor(Math.random() * COFFEE_TAROT.length)];
      timers.current.push(
        setTimeout(() => {
          const next = {
            ...current,
            daily: daily
              ? { date: today, cardId: pulled.id, drinkId: pickedDrink.id }
              : current.daily,
            collection: {
              ...current.collection,
              [pulled.id]: (current.collection[pulled.id] || 0) + 1,
            },
            pulls: current.pulls + 1,
          };
          writeCafeSave(next);
          setSave(next);
          setCard(pulled);
          setIsDaily(daily);
          setPhase("reveal");
          tarotReveal();
          onPull?.(pulled, daily);
        }, 1400)
      );
    },
    [today, glitchName, onPull]
  );

  if (!open) return null;

  return (
    <div className="cafe-tarot" role="dialog" aria-modal="true" aria-label="Coffee tarot">
      <div className="cafe-vn-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="cafe-tarot-frame">
        <button type="button" className="cafe-vn-close" onClick={onClose} aria-label="Close coffee tarot">
          ✕
        </button>
        <h2 className="cafe-tarot-title">☕ coffee tarot ☾</h2>
        <p className="cafe-tarot-sub">
          {dailyDone
            ? `today's foam already spoke (${tarotCardById(save.daily.cardId).name}). bonus pulls still collect, Nox allows it.`
            : "order a drink. the foam reads whatever you carried in — grief, hope, that text you shouldn't send. Nox does the voice. she may sing it."}
        </p>

        {phase === "pick" && (
          <div className="cafe-tarot-menu" role="group" aria-label="Choose your drink">
            {CAFE_MENU.map((d) => (
              <button key={d.id} type="button" className="cafe-tarot-drink" onClick={() => pull(d)}>
                <span className="cafe-tarot-drink-name">{d.name}</span>
                <span className="cafe-tarot-drink-price">{d.price}</span>
                <span className="cafe-tarot-drink-blurb">{d.blurb}</span>
              </button>
            ))}
          </div>
        )}

        {phase === "pouring" && (
          <div className="cafe-tarot-pouring" aria-live="polite">
            <div className="cafe-tarot-steam" aria-hidden="true">
              <span>~</span><span>~</span><span>~</span>
            </div>
            <p>pouring your {drink?.name}… the foam is arranging itself into fate…</p>
          </div>
        )}

        {phase === "reveal" && card && (
          <div className="cafe-tarot-reveal">
            <div className="cafe-tarot-card">
              <LatteArt card={card} />
              <p className="cafe-tarot-numeral">
                {card.numeral}
                {card.favored ? " ✦ a favored card ✦" : ""}
                {isDaily ? " · today's pull" : " · bonus pull"}
              </p>
              <h3 className="cafe-tarot-name">{card.name}</h3>
              <p className="cafe-tarot-foam">in the foam: {card.foam}</p>
              <p className="cafe-tarot-reading">“{card.reading}”</p>
              <p className="cafe-tarot-lucky">{card.lucky} — Nox, behind the counter 🦇</p>
            </div>
            <div className="cafe-tarot-actions">
              <button type="button" className="cafe-btn is-gold" onClick={() => setPhase("pick")}>
                pull again (bonus)
              </button>
              <button type="button" className="cafe-btn" onClick={onClose}>
                pocket the prophecy
              </button>
            </div>
          </div>
        )}

        <div className="cafe-tarot-collection">
          <h3>
            foam-grimoire ✦ {collected.length}/{COFFEE_TAROT.length} cards · {save.pulls} pulls
          </h3>
          <div className="cafe-tarot-grid">
            {COFFEE_TAROT.map((c) => {
              const n = save.collection[c.id] || 0;
              return (
                <div
                  key={c.id}
                  className={`cafe-tarot-slot${n ? " is-found" : ""}`}
                  title={n ? `${c.name} ×${n}` : "not yet poured"}
                >
                  <span className="cafe-tarot-slot-glyph">{n ? c.glyph : "?"}</span>
                  <span className="cafe-tarot-slot-name">{n ? c.name.replace("The ", "") : "·····"}</span>
                  {n > 1 && <span className="cafe-tarot-slot-count">×{n}</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
