// ============================================================
// InkEncounter — the dating-sim VN frame for talking to Ink.
// Ink stands large in frame (InkSprite, expression variants),
// dialogue box below with her name plate, typewriter text,
// choices that nudge affinity. Glyph encounters (the
// untranslatable-book beings) run through the same frame.
// Reduced motion: no slide, no typewriter, no bounce.
// ============================================================

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import InkSprite from "./InkSprite.jsx";
import {
  GLYPH_ENCOUNTERS,
  INK_AFFINITY_MAX,
  INK_NODES,
  INK_TOPICS,
} from "../../data/inkDialogue.js";
import { uiClick, voiceBlip } from "../../audio/sound.js";
import "./InkEncounter.css";

const MENU_NODE = {
  expr: "neutral",
  lines: ["what else, Glitch? the library is listening, but I'm listening better."],
};

function fillName(text, name) {
  return text.replaceAll("{name}", name || "Glitch");
}

export default function InkEncounter({
  open,
  startAt,
  ink,
  glitchName,
  onClose,
  onAffinity,
  onTopicSeen,
  onUnlockPenthouse,
  onGift,
  onIssueCard,
  onViewCard,
  onGlyphSolved,
  onGotoVibeCheck,
}) {
  const [nodeId, setNodeId] = useState("hello-1");
  const [lineIdx, setLineIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const [glyphPhase, setGlyphPhase] = useState(null); // null | "options" | "wrong" | "solved" | "logbook"
  const [affinityFlash, setAffinityFlash] = useState(false);
  const [cardPicks, setCardPicks] = useState({});
  const reducedRef = useRef(false);
  const typeTimerRef = useRef(null);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const glyph = startAt && GLYPH_ENCOUNTERS[startAt] ? GLYPH_ENCOUNTERS[startAt] : null;

  const start = useCallback(() => {
    setLineIdx(0);
    setTyped(0);
    setGlyphPhase(null);
    setCardPicks({});
    if (glyph) setNodeId("glyph-intro");
    else setNodeId(startAt || "hello-1");
  }, [glyph, startAt]);

  useEffect(() => {
    if (open) start();
  }, [open, start]);

  const node = useMemo(() => {
    if (glyph) {
      if (nodeId === "glyph-intro") return { expr: "excited", lines: glyph.intro.map((l) => l.text), speakers: glyph.intro };
      if (nodeId === "glyph-solved") return { expr: "excited", lines: glyph.solved.map((l) => l.text), speakers: glyph.solved };
      return { expr: "thinking", lines: [glyph.wrong] };
    }
    if (nodeId === "menu") return MENU_NODE;
    return INK_NODES[nodeId] || MENU_NODE;
  }, [glyph, nodeId]);

  const lines = node.lines || [];
  const line = lines[Math.min(lineIdx, lines.length - 1)] || "";
  const fullLine = fillName(line, glitchName);
  const speaker = glyph && node.speakers ? node.speakers[Math.min(lineIdx, node.speakers.length - 1)] : null;
  const expr = speaker?.expr || node.expr || "neutral";
  const isNarration = speaker?.who === "narration";
  const lineDone = typed >= fullLine.length;
  const lastLine = lineIdx >= lines.length - 1;

  // Typewriter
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
      // Animal Crossing blips: soft per-character voice while
      // text reveals; stops the moment text completes, and
      // skipping (advance) clears via effect cleanup/re-run.
      voiceBlip(isNarration ? "narration" : "ink", fullLine[shown - 1] || "");
      if (shown >= fullLine.length) clearInterval(iv);
    }, 16);
    typeTimerRef.current = iv;
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, nodeId, lineIdx, fullLine]);

  const gainAffinity = useCallback(
    (n) => {
      if (!n) return;
      onAffinity?.(n);
      setAffinityFlash(true);
      setTimeout(() => setAffinityFlash(false), 1200);
    },
    [onAffinity]
  );

  const applyNodeAction = useCallback(
    (n, picks) => {
      if (!n?.action) return;
      if (n.action === "unlock-penthouse") onUnlockPenthouse?.();
      if (n.action === "give-gift") onGift?.();
      if (n.action === "goto-vibe-check") onGotoVibeCheck?.();
      if (n.action === "issue-card") onIssueCard?.(picks || cardPicks);
      if (n.action === "view-card") onViewCard?.();
    },
    [onUnlockPenthouse, onGift, onGotoVibeCheck, onIssueCard, onViewCard, cardPicks]
  );

  const goTo = useCallback(
    (id) => {
      setNodeId(id);
      setLineIdx(0);
      setGlyphPhase(null);
      const target = INK_NODES[id];
      if (target) applyNodeAction(target);
    },
    [applyNodeAction]
  );

  const choices = useMemo(() => {
    if (glyph) return null;
    if (nodeId === "menu") {
      return INK_TOPICS.filter((t) => {
        if (t.requires && !t.requires(ink)) return false;
        if (t.once && ink.topicsSeen?.includes(t.id)) return false;
        return true;
      }).map((t) => ({ ...t, topicId: t.id }));
    }
    return node.choices || null;
  }, [glyph, nodeId, node, ink]);

  const advance = useCallback(() => {
    if (!lineDone) {
      // Skip: text completes instantly, blips stop instantly.
      if (typeTimerRef.current) clearInterval(typeTimerRef.current);
      setTyped(fullLine.length);
      return;
    }
    uiClick();
    if (!lastLine) {
      setLineIdx((i) => i + 1);
      return;
    }
    // End of this node's lines.
    if (glyph) {
      if (nodeId === "glyph-intro") setGlyphPhase("options");
      else if (nodeId === "glyph-solved") setGlyphPhase("logbook");
      else if (glyphPhase === "wrong") setGlyphPhase("options");
      return;
    }
    if (choices) return; // wait for a choice
    if (node.end) {
      onClose?.();
      return;
    }
    if (node.next) goTo(node.next);
  }, [lineDone, fullLine.length, lastLine, glyph, nodeId, glyphPhase, choices, node, goTo, onClose]);

  const pickChoice = useCallback(
    (choice) => {
      uiClick();
      if (choice.affinity) gainAffinity(choice.affinity);
      if (choice.topicId) onTopicSeen?.(choice.topicId);
      if (choice.cardPick) {
        const picks = { ...cardPicks, [choice.cardPick.field]: choice.cardPick.value };
        setCardPicks(picks);
        // Stamp node issues the card with the full pick set.
        setNodeId(choice.goto);
        setLineIdx(0);
        setGlyphPhase(null);
        const target = INK_NODES[choice.goto];
        if (target) applyNodeAction(target, picks);
        return;
      }
      goTo(choice.goto);
    },
    [gainAffinity, onTopicSeen, goTo, cardPicks, applyNodeAction]
  );

  const pickGlyph = useCallback(
    (opt) => {
      uiClick();
      if (opt.correct) {
        const firstTime = !ink.glyphSolved?.includes(startAt);
        if (firstTime) {
          gainAffinity(1);
          onGlyphSolved?.(startAt);
        }
        setGlyphPhase(null);
        setNodeId("glyph-solved");
        setLineIdx(0);
      } else {
        setGlyphPhase("wrong");
        setNodeId("glyph-wrong");
        setLineIdx(0);
      }
    },
    [gainAffinity, ink.glyphSolved, onGlyphSolved, startAt]
  );

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") {
        // Capture phase + stop: Esc closes the VN only, never
        // the OS window behind it.
        e.stopPropagation();
        e.preventDefault();
        onClose?.();
      }
      if ((e.key === "Enter" || e.key === " ") && !choices && glyphPhase !== "options") {
        e.preventDefault();
        advance();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, advance, choices, glyphPhase, onClose]);

  if (!open) return null;

  const hearts = Math.round((ink.affinity / INK_AFFINITY_MAX) * 5);
  const showChoices = lineDone && lastLine && choices && !glyph;
  const showGlyphOptions = glyph && glyphPhase === "options";
  const showLogbook = glyph && glyphPhase === "logbook";

  return (
    <div className={`ink-vn${showChoices || showGlyphOptions || showLogbook ? " has-choices" : ""}`} role="dialog" aria-modal="true" aria-label="Talking to Ink">
      <div className="ink-vn-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="ink-vn-frame">
        <div className="ink-vn-affinity" aria-label={`Ink affinity ${ink.affinity} of ${INK_AFFINITY_MAX}`}>
          <span className="ink-vn-hearts" aria-hidden="true">
            {"♥".repeat(hearts)}
            <span className="ink-vn-hearts-dim">{"♥".repeat(5 - hearts)}</span>
          </span>
          <span className="ink-vn-affinity-num">affinity ✦ {ink.affinity}/{INK_AFFINITY_MAX}</span>
          {affinityFlash && <span className="ink-vn-affinity-up" aria-hidden="true">+1 ✦</span>}
        </div>
        <button type="button" className="ink-vn-close" onClick={onClose} aria-label="Close conversation">
          ✕
        </button>

        <div className={`ink-vn-sprite${!lineDone && !isNarration ? " is-talking" : ""}`}>
          <InkSprite expr={expr} flustered={affinityFlash} />
          {affinityFlash && (
            <div className="ink-vn-hearts-burst" aria-hidden="true">
              <span>♥</span><span>♥</span><span>♥</span><span>♥</span><span>♥</span>
            </div>
          )}
        </div>

        <div className="ink-vn-box" onClick={advance}>
          <span className="ink-vn-name">{isNarration ? "✦" : "Ink"}</span>
          <p className={`ink-vn-text${isNarration ? " is-narration" : ""}`} aria-live="polite">
            {fullLine.slice(0, typed)}
            {!lineDone && <span className="ink-vn-caret" aria-hidden="true">▌</span>}
          </p>

          {showLogbook && (
            <div className="ink-vn-logbook">
              <p>{glyph.logbook}</p>
              <button type="button" className="ink-vn-choice" onClick={onClose}>
                pocket the logbook note ✦
              </button>
            </div>
          )}

          {showGlyphOptions && (
            <div className="ink-vn-choices" role="group" aria-label="Choose the glyph sequence">
              <p className="ink-vn-glyph-hint">match the cover glyphs:</p>
              {glyph.options.map((opt) => (
                <button
                  key={opt.glyphs}
                  type="button"
                  className="ink-vn-choice ink-vn-glyph"
                  onClick={(e) => {
                    e.stopPropagation();
                    pickGlyph(opt);
                  }}
                >
                  {opt.glyphs}
                </button>
              ))}
            </div>
          )}

          {showChoices && (
            <div className="ink-vn-choices" role="group" aria-label="Conversation choices">
              {choices.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  className="ink-vn-choice"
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

          {lineDone && !showChoices && !showGlyphOptions && !showLogbook && (
            <span className="ink-vn-next" aria-hidden="true">▼</span>
          )}
        </div>
      </div>
    </div>
  );
}
