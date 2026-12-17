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
}) {
  const sectionRef = useRef(null);
  const drag = useRef(null);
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
      // Near-fullscreen on phones; maximize takes the last few px.
      return { x: 6, y: 6, w: stage.w - 12, h: stage.h - 12 };
    }
    const w = Math.min(880, stage.w - 24);
    const y = Math.min(Math.max(stage.h * 0.2, 16), 180);
    return {
      x: Math.round((stage.w - w) / 2),
      y: Math.round(y),
      w,
      h: Math.round(stage.h - y - 14),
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
    if (e.target.closest("button")) return;
    onFocus?.();
    if (maximized) return;
    const el = sectionRef.current;
    if (!el) return;
    e.preventDefault();
    mouseClick(); // grabbing the title bar
    if (isStatic) {
      const rect = el.getBoundingClientRect();
      drag.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        orig: offset,
        current: offset,
        rect: { left: rect.left - offset.x, top: rect.top - offset.y, w: rect.width, h: rect.height },
        isStatic: true,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      document.body.style.cursor = "grabbing";
      return;
    }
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
    drag.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      orig: startGeom,
      current: startGeom,
      stage,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    document.body.style.cursor = "grabbing";
  }

  function onTitlePointerMove(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.pointerId) return;
    const el = sectionRef.current;
    if (!el) return;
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
      className={`window${maximized ? " is-maximized" : ""}${small ? " is-small" : ""}${isStatic ? " is-static" : ""}`}
      style={style}
      aria-label={title}
      onPointerDownCapture={() => onFocus?.()}
    >
      <div
        className="window-titlebar"
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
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
