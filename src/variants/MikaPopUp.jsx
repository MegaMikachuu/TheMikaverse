// ============================================================
// MikaPopUp — a variant pops into the scene, says her piece,
// takes one reply, and pops back out. Self-contained: render
// it inside any position:relative stage (a scene, the world,
// the desktop, the Citadel's portal stage) and it anchors
// bottom-right without covering scene hotspots once dismissed.
//
// Meeting her records a `variant:met:<id>` discovery through
// useMetVariants (additive on mikaverse-save-v1).
// ============================================================

import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import MikaSprite from "./MikaSprite.jsx";
import { useMetVariants } from "./useMetVariants.js";
import { sparkle, discoveryChime, uiClick } from "../audio/sound.js";
import "./MikaPopUp.css";

export default function MikaPopUp({ variant, onClose, viaPortal = false }) {
  const { isMet, meetVariant } = useMetVariants();
  const [phase, setPhase] = useState("line"); // line -> reaction
  const [reaction, setReaction] = useState("");
  const [justMet, setJustMet] = useState(false);
  const cardRef = useRef(null);
  const metBeforeRef = useRef(isMet(variant.id));

  // First meeting opens with her intro line; later pop-ups
  // rotate through the rest of her lines.
  const line = useMemo(() => {
    if (!metBeforeRef.current || variant.lines.length <= 1) {
      return variant.lines[0] || "";
    }
    const rest = variant.lines.slice(1);
    return rest[Math.floor(Math.random() * rest.length)];
  }, [variant]);

  useEffect(() => {
    sparkle();
    if (meetVariant(variant.id)) {
      setJustMet(true);
      discoveryChime();
    }
    cardRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant.id]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function pickReply(reply) {
    uiClick();
    setReaction(reply.reaction);
    setPhase("reaction");
  }

  return (
    <div
      className="mika-popup"
      role="dialog"
      aria-label={`${variant.name} popped up`}
      ref={cardRef}
      tabIndex={-1}
      style={{ "--mika-accent": variant.look.accent }}
    >
      <div className="mika-popup-sparkles" aria-hidden="true">
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
      </div>
      <button
        type="button"
        className="mika-popup-close"
        onClick={onClose}
        aria-label={`dismiss ${variant.name}`}
      >
        ×
      </button>
      <div className="mika-popup-body">
        <div className="mika-popup-sprite">
          <MikaSprite look={variant.look} size={72} label={`${variant.name} sprite`} />
          <span className="mika-popup-name">
            {variant.look.sigil} {variant.name}
          </span>
          {justMet && <span className="mika-popup-met">citizen met ✦</span>}
          {viaPortal && !justMet && (
            <span className="mika-popup-met is-portal">portal call</span>
          )}
        </div>
        <div className="mika-popup-talk">
          <p className="mika-popup-line" aria-live="polite">
            {phase === "line" ? line : reaction}
          </p>
          {phase === "line" ? (
            <div className="mika-popup-replies">
              {variant.replies.map((reply) => (
                <button
                  key={reply.id}
                  type="button"
                  className="mika-popup-reply"
                  onClick={() => pickReply(reply)}
                >
                  {reply.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="mika-popup-replies">
              <Link to="/codex" className="mika-popup-reply is-file" onClick={uiClick}>
                citizen file →
              </Link>
              <button type="button" className="mika-popup-reply" onClick={onClose}>
                later, Glitch ✦
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
