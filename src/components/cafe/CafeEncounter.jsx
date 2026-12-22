// ============================================================
// CafeEncounter — DORMANT (Regular Mika not in café yet,
// Mikachu Dec 22: "just nox"). VN frame for talking to her in
// her booth. Same lessons as Ink's frame (Dec 22 laptop
// playtest): dialogue + choices ALWAYS fully visible above
// the taskbar/dock at phone/tablet/laptop heights; sprite
// shrinks, text scrolls in-box, choices stay pinned.
// Typewriter + Animal Crossing blips (her warm mid pitch).
// Reduced motion: no slide, no typewriter, no blips.
// ============================================================

import { useCallback, useEffect, useRef, useState } from "react";
import RegularMikaSprite from "./RegularMikaSprite.jsx";
import { REGULAR_NODES, REGULAR_MIKA_MAX } from "../../data/riftCafe.js";
import { regularMikaBlip } from "../../audio/cafeMusic.js";
import { uiClick } from "../../audio/sound.js";
import "./Cafe.css";

function fillName(text, name) {
  return text.replaceAll("{name}", name || "Glitch");
}

export default function CafeEncounter({
  open,
  startAt,
  level,
  glitchName,
  onClose,
  onAffinity,
  onOpenTarot,
}) {
  const [nodeId, setNodeId] = useState("hello-new");
  const [lineIdx, setLineIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const [flash, setFlash] = useState(false);
  const reducedRef = useRef(false);
  const typeTimerRef = useRef(null);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (open) {
      setNodeId(startAt || "hello-new");
      setLineIdx(0);
      setTyped(0);
    }
  }, [open, startAt]);

  const node = REGULAR_NODES[nodeId] || REGULAR_NODES.menu;
  const lines = node.lines || [];
  const line = lines[Math.min(lineIdx, lines.length - 1)] || "";
  const fullLine = fillName(line, glitchName);
  const lineDone = typed >= fullLine.length;
  const lastLine = lineIdx >= lines.length - 1;
  const choices = node.choices || null;
  const showChoices = lineDone && lastLine && choices;

  useEffect(() => {
    if (!open) return;
    if (reducedRef.current) {
      setTyped(fullLine.length);
      return;
    }
    setTyped(0);
    let shown = 0;
    const iv = setInterval(() => {
      if (shown >= fullLine.length) {
        clearInterval(iv);
        return;
      }
      shown = Math.min(fullLine.length, shown + 2);
      setTyped(shown);
      regularMikaBlip(fullLine[shown - 1] || "");
      if (shown >= fullLine.length) clearInterval(iv);
    }, 16);
    typeTimerRef.current = iv;
    return () => clearInterval(iv);
  }, [open, nodeId, lineIdx, fullLine]);

  const goTo = useCallback(
    (id) => {
      setNodeId(id);
      setLineIdx(0);
      const target = REGULAR_NODES[id];
      if (target?.action === "open-tarot") {
        // Let her finish the tease lines first; the tarot
        // opens when the node ends (advance handles it).
      }
    },
    []
  );

  const advance = useCallback(() => {
    if (!lineDone) {
      if (typeTimerRef.current) clearInterval(typeTimerRef.current);
      setTyped(fullLine.length);
      return;
    }
    uiClick();
    if (!lastLine) {
      setLineIdx((i) => i + 1);
      return;
    }
    if (choices) return;
    if (node.action === "open-tarot") {
      onClose?.();
      onOpenTarot?.();
      return;
    }
    if (node.end) {
      onClose?.();
      return;
    }
    if (node.next) goTo(node.next);
  }, [lineDone, fullLine.length, lastLine, choices, node, goTo, onClose, onOpenTarot]);

  const pickChoice = useCallback(
    (choice) => {
      uiClick();
      if (choice.affinity) {
        onAffinity?.(choice.affinity);
        setFlash(true);
        setTimeout(() => setFlash(false), 1200);
      }
      goTo(choice.goto);
    },
    [onAffinity, goTo]
  );

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        onClose?.();
      }
      if ((e.key === "Enter" || e.key === " ") && !choices) {
        e.preventDefault();
        advance();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, advance, choices, onClose]);

  if (!open) return null;

  const hearts = Math.round(((level || 0) / REGULAR_MIKA_MAX) * 5);

  return (
    <div
      className={`cafe-vn${showChoices ? " has-choices" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Talking to Regular Mika"
    >
      <div className="cafe-vn-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="cafe-vn-frame">
        <div
          className="cafe-vn-rapport"
          aria-label={`Regular Mika rapport ${level || 0} of ${REGULAR_MIKA_MAX}`}
        >
          <span className="cafe-vn-hearts" aria-hidden="true">
            {"♥".repeat(hearts)}
            <span className="cafe-vn-hearts-dim">{"♥".repeat(5 - hearts)}</span>
          </span>
          <span>booth rapport ✦ {level || 0}/{REGULAR_MIKA_MAX}</span>
          {flash && <span className="cafe-vn-up" aria-hidden="true">+1 ✦</span>}
        </div>
        <button
          type="button"
          className="cafe-vn-close"
          onClick={onClose}
          aria-label="Close conversation"
        >
          ✕
        </button>

        <div className={`cafe-vn-sprite${!lineDone ? " is-talking" : ""}`}>
          <RegularMikaSprite expr={node.expr || "neutral"} flustered={flash} />
          {flash && (
            <div className="cafe-vn-hearts-burst" aria-hidden="true">
              <span>♥</span><span>♥</span><span>♥</span><span>♥</span><span>♥</span>
            </div>
          )}
        </div>

        <div className="cafe-vn-box" onClick={advance}>
          <span className="cafe-vn-name">Regular Mika ★</span>
          <p className="cafe-vn-text" aria-live="polite">
            {fullLine.slice(0, typed)}
            {!lineDone && <span className="cafe-vn-caret" aria-hidden="true">▌</span>}
          </p>
          {showChoices && (
            <div className="cafe-vn-choices" role="group" aria-label="Conversation choices">
              {choices.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  className="cafe-vn-choice"
                  onClick={(e) => {
                    e.stopPropagation();
                    pickChoice(c);
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
          <div className="cafe-vn-foot">
            <button
              type="button"
              className="cafe-vn-leave"
              onClick={(e) => {
                e.stopPropagation();
                uiClick();
                onClose?.();
              }}
            >
              ← leave the booth
            </button>
            {lineDone && !showChoices && (
              <span className="cafe-vn-next" aria-hidden="true">▼</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
