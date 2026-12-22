// ============================================================
// NoxEncounter — VN frame for talking to Nox at the Rift
// Café counter (she runs the place; Dec 22, 2026 canon).
// Same frame lessons as Ink/Regular Mika: dialogue +
// choices ALWAYS fully visible above the dock at phone /
// tablet / laptop heights. Typewriter + Animal Crossing
// blips at her low smooth pitch. Open mic lives in the
// dialogue tree; performing records + rapport gain.
//
// EXIT IS OBVIOUS (Mikachu playtest Dec 22: no booth
// hostages): labeled "leave the counter" button in the
// dialogue box, ✕ top-right, backdrop click, and Esc.
// ============================================================

import { useCallback, useEffect, useRef, useState } from "react";
import NoxSprite from "./NoxSprite.jsx";
import { NOX_NODES, NOX_MAX, NOX_TOPICS } from "../../data/noxCafe.js";
import { doorwayMenu } from "../../data/rapport.js";
import { noxBlip, openMicHarmony } from "../../audio/cafeMusic.js";
import { uiClick } from "../../audio/sound.js";
import "./Cafe.css";

function fillName(text, name) {
  return text.replaceAll("{name}", name || "Glitch");
}

export default function NoxEncounter({
  open,
  startAt,
  level,
  used,
  glitchName,
  onClose,
  onAffinity,
  onTopicSeen,
  onOpenTarot,
  onPerformed,
}) {
  const [nodeId, setNodeId] = useState("first-0");
  const [lineIdx, setLineIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const [flash, setFlash] = useState(false);
  const [localUsed, setLocalUsed] = useState([]);
  const reducedRef = useRef(false);
  const typeTimerRef = useRef(null);
  const performedRef = useRef(new Set());

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (open) {
      setNodeId(startAt || "first-0");
      setLineIdx(0);
      setTyped(0);
      setLocalUsed([]);
      performedRef.current = new Set();
    }
  }, [open, startAt]);

  const node = NOX_NODES[nodeId] || NOX_NODES.menu;
  const lines = node.lines || [];
  const line = lines[Math.min(lineIdx, lines.length - 1)] || "";
  const fullLine = fillName(line, glitchName);
  const lineDone = typed >= fullLine.length;
  const lastLine = lineIdx >= lines.length - 1;
  // Doorways: menu topics are consumed when picked and their
  // follow-up opens in the slot (persisted via rapport.used).
  const choices =
    nodeId === "menu"
      ? doorwayMenu(NOX_TOPICS, [...(used || []), ...localUsed], { level: level || 0 })
      : node.choices || null;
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
      noxBlip(fullLine[shown - 1] || "");
      if (shown >= fullLine.length) clearInterval(iv);
    }, 16);
    typeTimerRef.current = iv;
    return () => clearInterval(iv);
  }, [open, nodeId, lineIdx, fullLine]);

  const gain = useCallback(
    (n) => {
      if (!n) return;
      onAffinity?.(n);
      setFlash(true);
      setTimeout(() => setFlash(false), 1200);
    },
    [onAffinity]
  );

  const goTo = useCallback(
    (id) => {
      const target = NOX_NODES[id];
      setNodeId(id);
      setLineIdx(0);
      if (target?.affinityOnArrive) gain(target.affinityOnArrive);
      if (target?.action === "open-mic-performed" && !performedRef.current.has(id)) {
        performedRef.current.add(id);
        openMicHarmony();
        onPerformed?.(target.vibe || "open mic");
      }
    },
    [gain, onPerformed]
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
      if (choice.affinity) gain(choice.affinity);
      if (choice.topicId) {
        setLocalUsed((u) => (u.includes(choice.topicId) ? u : [...u, choice.topicId]));
        onTopicSeen?.(choice.topicId);
      }
      goTo(choice.goto);
    },
    [gain, goTo, onTopicSeen]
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

  const hearts = Math.round(((level || 0) / NOX_MAX) * 5);

  return (
    <div
      className={`cafe-vn is-nox${showChoices ? " has-choices" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Talking to Nox at the Rift Café counter"
    >
      <div className="cafe-vn-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="cafe-vn-frame">
        <div
          className="cafe-vn-rapport"
          aria-label={`Nox rapport ${level || 0} of ${NOX_MAX}`}
        >
          <span className="cafe-vn-hearts" aria-hidden="true">
            {"♥".repeat(hearts)}
            <span className="cafe-vn-hearts-dim">{"♥".repeat(5 - hearts)}</span>
          </span>
          <span>counter rapport 🦇 {level || 0}/{NOX_MAX}</span>
          {flash && <span className="cafe-vn-up" aria-hidden="true">+1 ♪</span>}
        </div>
        <button
          type="button"
          className="cafe-vn-close"
          onClick={onClose}
          aria-label="Leave the counter (close conversation)"
          title="leave the counter"
        >
          ✕
        </button>

        <div className={`cafe-vn-sprite${!lineDone ? " is-talking" : ""}`}>
          <NoxSprite expr={node.expr || "neutral"} flustered={flash} />
          {flash && (
            <div className="cafe-vn-hearts-burst" aria-hidden="true">
              <span>♪</span><span>♥</span><span>♪</span><span>♥</span><span>♪</span>
            </div>
          )}
        </div>

        <div className="cafe-vn-box" onClick={advance}>
          <span className="cafe-vn-name">Nox 🦇</span>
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
              ← leave the counter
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
