import { useEffect, useRef, useState } from "react";
import PixelIcon from "./PixelIcon.jsx";
import { windowClose, chunkyPress, mouseClick, taskPress } from "../audio/sound.js";

// A retro window frame: gradient title bar, beveled borders, working
// minimize / maximize / close buttons, and title-bar dragging on desktop.
export default function WindowFrame({
  title,
  glyph,
  children,
  onClose,
  onMinimize,
  maximized,
  onToggleMax,
  resetKey,
  small = false,
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef(null);

  useEffect(() => {
    setPos({ x: 0, y: 0 });
  }, [resetKey]);

  function onPointerDown(e) {
    if (maximized || window.innerWidth < 640) return;
    if (e.target.closest("button")) return;
    mouseClick(); // grabbing the title bar
    drag.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.startX;
    const dy = e.clientY - drag.current.startY;
    setPos({
      x: drag.current.origX + dx,
      y: Math.max(-30, drag.current.origY + dy),
    });
  }

  function endDrag() {
    if (drag.current) taskPress(); // setting the window down
    drag.current = null;
  }

  return (
    <section
      className={`window${maximized ? " is-maximized" : ""}${small ? " is-small" : ""}`}
      style={
        maximized
          ? undefined
          : { transform: `translate(${pos.x}px, ${pos.y}px)` }
      }
      aria-label={title}
    >
      <div
        className="window-titlebar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => {
          if (!onToggleMax) return;
          chunkyPress();
          onToggleMax();
        }}
      >
        <span className="window-title">
          <PixelIcon glyph={glyph} size={16} />
          <span className="window-title-text">{title}</span>
        </span>
        <span className="window-controls">
          {onMinimize && (
            <button
              type="button"
              className="window-btn"
              onClick={() => {
                windowClose();
                onMinimize();
              }}
              aria-label="Minimize window"
            >
              _
            </button>
          )}
          {onToggleMax && (
            <button
              type="button"
              className="window-btn"
              onClick={() => {
                chunkyPress();
                onToggleMax();
              }}
              aria-label={maximized ? "Restore window size" : "Maximize window"}
            >
              {maximized ? "❐" : "▢"}
            </button>
          )}
          <button
            type="button"
            className="window-btn is-close"
            onClick={() => {
              windowClose();
              onClose();
            }}
            aria-label="Close window"
          >
            ×
          </button>
        </span>
      </div>
      <div className="window-body">{children}</div>
    </section>
  );
}
