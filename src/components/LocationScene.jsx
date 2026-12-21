import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PixelIcon from "./PixelIcon.jsx";
import { discoveryChime, hoverTick, uiClick } from "../audio/sound.js";
import { useSave } from "../save/SaveContext.jsx";
import "./LocationScene.css";

// ============================================================
// LocationScene — the reusable visual-location framework
// (Phase 5; Phase 8 adds room to breathe).
//
// A place you SEE: SVG backdrop art (children), tappable
// hotspots, character dialogue cards, and discovery tracking
// through the Phase 4 save.
//
// Phase 8 — spacious scenes: a scene may declare `width`
// (canvas units, art is 550 tall). Wider than 800 = the stage
// becomes a window you pan across: drag, scroll sideways,
// edge arrows, or arrow keys. A sparkle layer drifts at a
// different rate for parallax depth (locked 1:1 under
// reduced-motion). Small places pan a little; big places
// pan a lot — Mikachu's call.
//
// Phase 8 — rooms: a scene may declare `rooms` (the Grudge
// Library). Each room has its own hotspots + art (children
// as a function of room id). Doorway hotspots carry `room`
// and switch rooms. Discovery ids stay
// `scene:<scene>:<hotspot>` in the default room so old saves
// keep their finds; other rooms use
// `scene:<scene>:<room>:<hotspot>`.
// ============================================================

const STAGE_ASPECT = 16 / 11;
const ART_H = 550;

function discoveryId(sceneId, roomId, hotspotId, isDefaultRoom) {
  return isDefaultRoom
    ? `scene:${sceneId}:${hotspotId}`
    : `scene:${sceneId}:${roomId}:${hotspotId}`;
}

export default function LocationScene({
  scene,
  children,
  onAction,
  actionState,
  extraNav,
}) {
  const { save, recordWorldDiscovery } = useSave();
  const found = new Set([
    ...(save?.progress?.worldDiscoveries || []),
    ...(save?.progress?.sceneDiscoveries || []),
  ]);
  const [active, setActive] = useState(null); // hotspot being read
  const [lineIndex, setLineIndex] = useState({}); // per-hotspot rotation
  const [actionResult, setActionResult] = useState(null);
  const cardRef = useRef(null);

  const rooms = scene.rooms || null;
  const defaultRoomId = rooms ? scene.defaultRoom || rooms[0].id : null;
  const [roomId, setRoomId] = useState(scene.startRoom || defaultRoomId);
  const room = rooms ? rooms.find((r) => r.id === roomId) || rooms[0] : null;
  const isDefaultRoom = !rooms || room.id === defaultRoomId;
  const hotspots = room ? room.hotspots : scene.hotspots;
  const sceneWidth = (room && room.width) || scene.width || 800;

  const allHotspots = rooms
    ? rooms.flatMap((r) =>
        r.hotspots.map((h) => ({
          h,
          id: discoveryId(scene.id, r.id, h.id, r.id === defaultRoomId),
        }))
      )
    : scene.hotspots.map((h) => ({
        h,
        id: discoveryId(scene.id, null, h.id, true),
      }));
  const discoverable = allHotspots.filter(({ h }) => h.discovery !== false);
  const foundHere = discoverable.filter(({ id }) => found.has(id)).length;

  // ---------- pan ----------
  const canvasPct = ((sceneWidth / ART_H) / STAGE_ASPECT) * 100; // % of stage width
  const maxShiftFrac = canvasPct > 100 ? 1 - 100 / canvasPct : 0; // of canvas width
  const pannable = maxShiftFrac > 0.001;
  const [pan, setPan] = useState(0.5); // 0 = left edge, 1 = right edge
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const clampPan = useCallback((v) => Math.min(1, Math.max(0, v)), []);

  // Reset the view when the place (or room) changes.
  useEffect(() => {
    setPan(0.5);
    setActive(null);
    setActionResult(null);
  }, [scene.id, roomId]);

  const panBy = useCallback(
    (delta) => setPan((p) => clampPan(p + delta)),
    [clampPan]
  );

  // Keep a focused hotspot in view (keyboard navigation).
  const ensureVisible = useCallback(
    (xPct) => {
      if (!pannable) return;
      const fx = xPct / 100;
      const viewFrac = 100 / canvasPct; // visible fraction of canvas
      const start = pan * maxShiftFrac;
      const end = start + viewFrac;
      if (fx < start + 0.05 || fx > end - 0.05) {
        setPan(clampPan((fx - viewFrac / 2) / maxShiftFrac));
      }
    },
    [pannable, canvasPct, maxShiftFrac, pan, clampPan]
  );

  const onPointerDown = useCallback(
    (e) => {
      if (!pannable || e.button > 0) return;
      // A press that lands on a control (pan arrows, hotspots,
      // links) belongs to that control, not to the drag. If the
      // stage captures the pointer here, pointerup/click get
      // retargeted to the stage and the button never sees its
      // click — mouse clicks on the arrows did nothing while
      // keyboard Enter (no pointer events) worked.
      if (
        e.target.closest?.(
          "button, a, input, select, textarea, [role='button']"
        )
      ) {
        return;
      }
      // A stale suppress flag (e.g. a drag ended in
      // pointercancel, so no click consumed it) must not eat
      // the next genuine click.
      suppressClickRef.current = false;
      dragRef.current = {
        startX: e.clientX,
        startPan: pan,
        moved: 0,
        pointerId: e.pointerId,
        captured: false,
      };
      // Pointer capture is deferred until the drag actually
      // moves (see onPointerMove) so a plain click is never
      // retargeted away from its target.
    },
    [pannable, pan]
  );

  const onPointerMove = useCallback(
    (e) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;
      const stageW = stageRef.current?.clientWidth || 1;
      const maxPanPx = stageW * (canvasPct / 100 - 1);
      if (maxPanPx <= 0) return;
      const dx = e.clientX - drag.startX;
      drag.moved = Math.max(drag.moved, Math.abs(dx));
      if (drag.moved > 4) {
        if (!drag.captured) {
          drag.captured = true;
          try {
            stageRef.current?.setPointerCapture?.(e.pointerId);
          } catch {
            // Pointer already gone; the drag simply ends.
          }
        }
        setDragging(true);
      }
      setPan(clampPan(drag.startPan - dx / maxPanPx));
    },
    [canvasPct, clampPan]
  );

  const endDrag = useCallback((e) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.pointerId) return;
    // A real drag (or a captured pointer, whose click lands on
    // the stage) must not fall through as a click.
    if (drag.moved > 6 || drag.captured) suppressClickRef.current = true;
    dragRef.current = null;
    setDragging(false);
  }, []);

  const onClickCapture = useCallback((e) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  // Sideways scroll: horizontal wheel, or shift+wheel. Plain
  // vertical wheel still scrolls the window like normal.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !pannable) return;
    function onWheel(e) {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!horizontal && !e.shiftKey) return;
      e.preventDefault();
      const stageW = stage.clientWidth || 1;
      const maxPanPx = stageW * (canvasPct / 100 - 1);
      if (maxPanPx <= 0) return;
      const delta = horizontal ? e.deltaX : e.deltaY;
      setPan((p) => clampPan(p + delta / maxPanPx));
    }
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [pannable, canvasPct, clampPan]);

  const onStageKeyDown = useCallback(
    (e) => {
      if (!pannable) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        panBy(-0.18);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        panBy(0.18);
      } else if (e.key === "Home") {
        e.preventDefault();
        setPan(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setPan(1);
      }
    },
    [pannable, panBy]
  );

  // Esc closes the dialogue card.
  useEffect(() => {
    if (!active) return;
    function onKey(e) {
      if (e.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const poke = useCallback(
    (hotspot) => {
      setActive(hotspot);
      setActionResult(null);
      if (hotspot.discovery !== false) {
        const id = discoveryId(scene.id, roomId, hotspot.id, isDefaultRoom);
        if (recordWorldDiscovery?.(id)) discoveryChime();
      }
      // Let the card paint, then bring it into view on small screens.
      requestAnimationFrame(() => {
        cardRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    },
    [scene.id, roomId, isDefaultRoom, recordWorldDiscovery]
  );

  const goToRoom = useCallback(
    (nextRoomId) => {
      uiClick();
      setRoomId(nextRoomId);
    },
    []
  );

  const nextLine = useCallback((hotspot) => {
    setLineIndex((prev) => ({
      ...prev,
      [hotspot.id]: ((prev[hotspot.id] || 0) + 1) % hotspot.lines.length,
    }));
  }, []);

  const runAction = useCallback(
    (hotspot) => {
      if (!onAction) return;
      const result = onAction(hotspot.action, hotspot);
      if (result) setActionResult(result);
    },
    [onAction]
  );

  const lineFor = (hotspot) =>
    hotspot.lines
      ? hotspot.lines[(lineIndex[hotspot.id] || 0) % hotspot.lines.length]
      : hotspot.body;

  const roomFound = (r) =>
    r.hotspots.filter(
      (h) =>
        h.discovery !== false &&
        found.has(discoveryId(scene.id, r.id, h.id, r.id === defaultRoomId))
    ).length;
  const roomTotal = (r) => r.hotspots.filter((h) => h.discovery !== false).length;

  const canvasTransform = pannable
    ? `translateX(${(-pan * maxShiftFrac * 100).toFixed(3)}%)`
    : undefined;
  // Parallax sparkle layer: drifts faster than the canvas
  // (foreground depth), locked 1:1 under reduced-motion.
  const parallaxFactor = reducedMotionRef.current ? 1 : 1.35;
  const parallaxX = pannable
    ? `${(-pan * maxShiftFrac * canvasPct * parallaxFactor).toFixed(2)}%`
    : "0%";

  return (
    <section className="scene" aria-label={`${scene.name} — visual location`}>
      <header className="scene-head">
        <div className="scene-head-main">
          <h2 className="scene-name">
            <PixelIcon glyph={scene.glyph} size={22} /> {scene.name}
          </h2>
          <p className="scene-intro">{room?.intro || scene.intro}</p>
        </div>
        <div className="scene-head-side">
          <span
            className="scene-discovery-chip"
            title="Discoveries found in this place"
          >
            ✦ {foundHere}/{discoverable.length} here
          </span>
          {scene.backTo && (
            <Link to={scene.backTo.to} className="scene-backlink" onClick={uiClick}>
              {scene.backTo.label}
            </Link>
          )}
          {extraNav}
        </div>
      </header>

      {rooms && (
        <nav className="scene-rooms" aria-label={`${scene.name} rooms`}>
          {rooms.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`scene-room-tab${r.id === room.id ? " is-active" : ""}`}
              onClick={() => goToRoom(r.id)}
              onMouseEnter={hoverTick}
              onFocus={hoverTick}
              aria-pressed={r.id === room.id}
            >
              <PixelIcon glyph={r.glyph || "door"} size={16} /> {r.name}
              <span className="scene-room-count">
                ✦ {roomFound(r)}/{roomTotal(r)}
              </span>
            </button>
          ))}
        </nav>
      )}

      <div
        className={`scene-stage${pannable ? " is-pannable" : ""}${
          dragging ? " is-dragging" : ""
        }`}
        ref={stageRef}
        tabIndex={pannable ? 0 : undefined}
        role={pannable ? "group" : undefined}
        aria-label={
          pannable
            ? `${room ? room.name : scene.name} — drag or use arrow keys to look around`
            : undefined
        }
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onKeyDown={onStageKeyDown}
      >
        <div
          className="scene-canvas"
          style={{
            width: pannable ? `${canvasPct}%` : "100%",
            transform: canvasTransform,
          }}
        >
          <div className="scene-art" aria-hidden="true">
            {typeof children === "function" ? children(room?.id) : children}
          </div>

          {hotspots.map((hotspot) => {
            const id = discoveryId(scene.id, roomId, hotspot.id, isDefaultRoom);
            const isFound = hotspot.discovery === false || found.has(id);
            const isActive = active?.id === hotspot.id;
            return (
              <button
                key={hotspot.id}
                type="button"
                className={`scene-hotspot${isFound ? " is-found" : ""}${
                  isActive ? " is-active" : ""
                }`}
                style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                onClick={() => poke(hotspot)}
                onMouseEnter={hoverTick}
                onFocus={() => {
                  hoverTick();
                  ensureVisible(hotspot.x);
                }}
                aria-label={`${hotspot.label}${isFound ? "" : " — undiscovered"}`}
                aria-pressed={isActive}
              >
                <span className="scene-hotspot-dot" aria-hidden="true">
                  <PixelIcon glyph={hotspot.glyph || "sparkle"} size={18} />
                </span>
                <span className="scene-hotspot-label">{hotspot.label}</span>
                {!isFound && (
                  <span className="scene-hotspot-new" aria-hidden="true">
                    ✦
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {pannable && (
          <>
            <div
              className="scene-parallax"
              aria-hidden="true"
              style={{ backgroundPositionX: parallaxX }}
            />
            <button
              type="button"
              className="scene-pan-arrow is-left"
              onClick={() => panBy(-0.32)}
              disabled={pan <= 0.001}
              aria-label="Look left"
            >
              ◀
            </button>
            <button
              type="button"
              className="scene-pan-arrow is-right"
              onClick={() => panBy(0.32)}
              disabled={pan >= 0.999}
              aria-label="Look right"
            >
              ▶
            </button>
            <div className="scene-pan-track" aria-hidden="true">
              <span
                className="scene-pan-thumb"
                style={{
                  width: `${100 / (canvasPct / 100)}%`,
                  left: `${pan * (100 - 100 / (canvasPct / 100))}%`,
                }}
              />
            </div>
          </>
        )}
      </div>

      <div className="scene-dialogue" ref={cardRef} aria-live="polite">
        {active ? (
          <article className="scene-card">
            <div className="scene-card-top">
              <h3 className="scene-card-heading">{active.heading}</h3>
              <button
                type="button"
                className="scene-card-close"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <p className="scene-card-body">{lineFor(active)}</p>

            {actionResult && actionResult.hotspotId === active.id && (
              <div className="scene-card-action-result">
                {actionResult.title && (
                  <p className="scene-card-action-title">{actionResult.title}</p>
                )}
                <p className="scene-card-body">{actionResult.body}</p>
              </div>
            )}

            {active.note && <p className="scene-card-note">{active.note}</p>}

            <div className="scene-card-actions">
              {active.lines && active.lines.length > 1 && (
                <button
                  type="button"
                  className="retro-btn"
                  onClick={() => nextLine(active)}
                >
                  keep talking
                </button>
              )}
              {active.action && onAction && (
                <button
                  type="button"
                  className="retro-btn is-gold"
                  onClick={() => runAction(active)}
                  aria-pressed={
                    actionState ? Boolean(actionState[active.action]) : undefined
                  }
                >
                  {active.actionLabel || "do it"}
                </button>
              )}
              {active.room && rooms && (
                <button
                  type="button"
                  className="retro-btn is-gold"
                  onClick={() => goToRoom(active.room)}
                >
                  {active.roomLabel || "go through"} →
                </button>
              )}
              {active.to && (
                <Link to={active.to} className="retro-btn is-gold" onClick={uiClick}>
                  {active.toLabel || "enter"} →
                </Link>
              )}
              {active.href && (
                <a
                  className="retro-btn is-gold"
                  href={active.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {active.hrefLabel || "open"} ↗
                </a>
              )}
            </div>
          </article>
        ) : (
          <p className="scene-dialogue-hint">
            poke the glowing spots, Glitch — every place here has a story ✦
            {pannable && " · drag sideways to look around"}
          </p>
        )}
      </div>
    </section>
  );
}
