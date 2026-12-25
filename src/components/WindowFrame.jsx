import { useEffect, useLayoutEffect, useRef, useState } from "react";
import PixelIcon from "./PixelIcon.jsx";
import { windowClose, chunkyPress, mouseClick, taskPress } from "../audio/sound.js";

// A retro window frame with real window-manager behavior:
// absolutely positioned inside the stage, draggable by its title bar
// anywhere (including the very top of the page), maximize fills the
// whole stage, restore returns to the previous spot, and clicking a
// window brings it to front. Geometry is plain left/top/width/height
// in stage pixels — no transforms fighting the layout.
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
  // static: in-flow card (world/checkout discovery cards inside
  // their fixed docks). Drags via transform, clamped to viewport.
  static: isStatic = false,
  hidden = false,
  zIndex = 10,
  onFocus,
  // focused: purely cosmetic — the topmost window gets the
  // bright titlebar + gold glow; others dim like a classic
  // inactive window. Defaults true so in-flow cards (world /
  // checkout discovery cards) always wear the bright chrome.
  focused = true,
}) {
  const sectionRef = useRef(null);
  const titlebarRef = useRef(null);
  const drag = useRef(null);
  const lastTitlePress = useRef(null);
  const prevGeom = useRef(null);
  // geom: { x, y, w, h } in stage pixels. h is null for small
  // (auto-height) windows. null geom = CSS-docked (small windows
  // start docked bottom-right until first dragged).
  const [geom, setGeom] = useState(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 }); // static cards

  // A new card starts back in its dock.
  useEffect(() => {
    if (isStatic) setOffset({ x: 0, y: 0 });
  }, [isStatic, title]);

  function stageSize() {
    const parent = sectionRef.current?.offsetParent;
    if (!parent) return null;
    return { w: parent.clientWidth, h: parent.clientHeight };
  }

  function clampGeom(g, stage) {
    const w = g.w;
    const h = g.h ?? sectionRef.current?.offsetHeight ?? 200;
    return {
      ...g,
      // Keep at least 140px of the title bar reachable sideways,
      // and the whole title bar reachable vertically (y can hit 0:
      // the window really can go to the top of the page).
      x: Math.min(Math.max(g.x, -(w - 140)), stage.w - 140),
      y: Math.min(Math.max(g.y, 0), Math.max(0, stage.h - 42)),
      w,
      h: g.h,
    };
  }

  function defaultGeom(stage) {
    if (small) return null; // docked by CSS until dragged
    if (stage.w < 640) {
      // Phones: the window IS the screen. Full-stage, no drag —
      // mobile.css styles the chrome for thumbs.
      return { x: 0, y: 0, w: stage.w, h: stage.h };
    }
    if (stage.w >= 641 && stage.w <= 1180) {
      // Tablets (iPad): the desktop compacts to a slim strip
      // while a window is open (mobile.css), so the window
      // starts right under it and gets the height.
      const y = 76;
      return {
        x: 10,
        y,
        w: stage.w - 20,
        h: Math.round(stage.h - y - 10),
      };
    }
    // Places open near-maximized (Dec 24, 2026: at laptop
    // sizes the old 880px window floating mid-stage read as
    // "not full screen" and starved scenes of width). A slim
    // desktop rim stays visible; maximize/restore unchanged.
    return {
      x: 8,
      y: 8,
      w: stage.w - 16,
      h: stage.h - 16,
    };
  }

  // Fresh geometry per location, measured before paint.
  useLayoutEffect(() => {
    const stage = stageSize();
    if (!stage) return;
    prevGeom.current = null;
    setGeom(defaultGeom(stage));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  // Maximize fills the stage; restore returns to the previous spot.
  useLayoutEffect(() => {
    const stage = stageSize();
    if (!stage) return;
    if (maximized) {
      setGeom((g) => {
        if (g) prevGeom.current = g;
        return { x: 0, y: 0, w: stage.w, h: stage.h };
      });
    } else if (prevGeom.current) {
      const prev = prevGeom.current;
      prevGeom.current = null;
      setGeom(clampGeom(prev, stage));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maximized]);

  // Keep the window reachable when the stage resizes.
  useEffect(() => {
    const refit = () => {
      const stage = stageSize();
      if (!stage) return;
      setGeom((g) => {
        if (!g) return g;
        if (maximized) return { x: 0, y: 0, w: stage.w, h: stage.h };
        // Phones stay full-stage through resizes/rotations.
        if (!small && !isStatic && stage.w < 640) {
          return { x: 0, y: 0, w: stage.w, h: stage.h };
        }
        const w = Math.min(g.w, stage.w);
        const h = g.h == null ? null : Math.min(g.h, stage.h);
        return clampGeom({ ...g, w, h }, stage);
      });
    };
    window.addEventListener("resize", refit);
    const parent = sectionRef.current?.offsetParent;
    let ro = null;
    if (parent && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(refit);
      ro.observe(parent);
    }
    return () => {
      window.removeEventListener("resize", refit);
      ro?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maximized]);

  function onTitlePointerDown(e) {
    // Presses on the window controls are clicks, never drags.
    if (e.target.closest("button")) return;
    onFocus?.();
    const el = sectionRef.current;
    if (!el) return;
    // Phones: windows are full-stage sheets — no dragging, and
    // no double-press maximize dance. Focus only; the big
    // titlebar buttons (mobile.css) do the rest.
    if (!isStatic) {
      const stage = stageSize();
      if (stage && stage.w < 640) return;
    }
    // Record a drag CANDIDATE only. Capturing the pointer (or
    // preventDefault-ing) here retargets pointerup/click to the
    // title bar and suppresses compat mouse events — that ate
    // clicks on/near the control buttons and killed dblclick.
    // Capture is deferred until the pointer actually moves.
    const now = performance.now();
    const last = lastTitlePress.current;
    const isDouble =
      last &&
      now - last.time < 450 &&
      Math.hypot(e.clientX - last.x, e.clientY - last.y) < 8;
    lastTitlePress.current = { time: now, x: e.clientX, y: e.clientY };
    if (isDouble) {
      lastTitlePress.current = null;
      if (onToggleMax) {
        chunkyPress();
        onToggleMax();
      }
      return;
    }
    if (maximized) return;
    let candidate;
    if (isStatic) {
      const rect = el.getBoundingClientRect();
      candidate = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        orig: offset,
        current: offset,
        rect: { left: rect.left - offset.x, top: rect.top - offset.y, w: rect.width, h: rect.height },
        isStatic: true,
        started: false,
      };
    } else {
      const stage = stageSize();
      if (!stage) return;
      // Convert a CSS-docked small window to explicit geometry.
      const startGeom =
        geom ?? {
          x: el.offsetLeft,
          y: el.offsetTop,
          w: el.offsetWidth,
          h: null,
        };
      candidate = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        orig: startGeom,
        current: startGeom,
        stage,
        started: false,
      };
    }
    drag.current = candidate;
    // Track move/up on the window: the title bar is thin, so a
    // fast vertical drag would leave it before the threshold.
    const move = (ev) => onDragMove(ev);
    const up = (ev) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      endDrag(ev);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  function onDragMove(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointerId) return;
    const el = sectionRef.current;
    if (!el) return;
    if (!d.started) {
      if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 4) return;
      d.started = true;
      lastTitlePress.current = null; // a drag is not half a dblclick
      e.preventDefault();
      mouseClick(); // grabbing the title bar
      try {
        titlebarRef.current?.setPointerCapture(e.pointerId);
      } catch {
        /* capture is an optimization; window listeners carry it */
      }
      document.body.style.cursor = "grabbing";
    }
    if (d.isStatic) {
      const dx = d.orig.x + (e.clientX - d.startX);
      const dy = d.orig.y + (e.clientY - d.startY);
      // Keep the title bar reachable: card may slide sideways but
      // never fully off-screen, and never above the viewport top.
      const next = {
        x: Math.min(Math.max(dx, -(d.rect.left + d.rect.w - 140)), window.innerWidth - 140 - d.rect.left),
        y: Math.min(Math.max(dy, -d.rect.top), window.innerHeight - 42 - d.rect.top),
      };
      d.current = next;
      el.style.transform = `translate(${next.x}px, ${next.y}px)`;
      return;
    }
    const next = clampGeom(
      {
        ...d.orig,
        x: d.orig.x + (e.clientX - d.startX),
        y: d.orig.y + (e.clientY - d.startY),
      },
      d.stage
    );
    d.current = next;
    // Move the DOM node directly during the drag (no re-render
    // churn on heavy page content); state commits on release.
    el.style.left = `${next.x}px`;
    el.style.top = `${next.y}px`;
    el.style.right = "auto";
    el.style.bottom = "auto";
    el.style.marginInline = "0";
    if (next.h != null) el.style.height = `${next.h}px`;
    el.style.width = `${next.w}px`;
  }

  function endDrag(e) {
    const d = drag.current;
    if (!d || (e && e.pointerId !== d.pointerId)) return;
    drag.current = null;
    document.body.style.cursor = "";
    if (!d.started) return; // a plain title-bar click, not a drag
    if (d.isStatic) setOffset(d.current);
    else setGeom(d.current);
    taskPress(); // setting the window down
  }

  const style = isStatic
    ? {
        zIndex,
        ...(hidden ? { display: "none" } : null),
        transform: `translate(${offset.x}px, ${offset.y}px)`,
      }
    : {
        zIndex,
        ...(hidden ? { display: "none" } : null),
        ...(geom
          ? {
              left: `${geom.x}px`,
              top: `${geom.y}px`,
              right: "auto",
              bottom: "auto",
              marginInline: "0",
              width: `${geom.w}px`,
              ...(geom.h != null ? { height: `${geom.h}px` } : null),
            }
          : null),
      };

  return (
    <section
      ref={sectionRef}
      className={`window${maximized ? " is-maximized" : ""}${small ? " is-small" : ""}${isStatic ? " is-static" : ""}${focused ? " is-focused" : ""}`}
      style={style}
      aria-label={title}
      onPointerDownCapture={() => onFocus?.()}
    >
      <div
        ref={titlebarRef}
        className="window-titlebar"
        onPointerDown={onTitlePointerDown}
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
                try { windowClose(); } finally { onMinimize(); }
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
                try { chunkyPress(); } finally { onToggleMax(); }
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
              try { windowClose(); } finally { onClose(); }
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
