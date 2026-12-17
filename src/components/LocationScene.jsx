import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PixelIcon from "./PixelIcon.jsx";
import { discoveryChime, hoverTick, uiClick } from "../audio/sound.js";
import { useSave } from "../save/SaveContext.jsx";
import "./LocationScene.css";

// ============================================================
// LocationScene — the reusable visual-location framework
// (Phase 5). A place you SEE: SVG backdrop art (children),
// tappable hotspots, character dialogue cards, and discovery
// tracking through the Phase 4 save (SaveContext), so scene
// discoveries live in the same worldDiscoveries list as the
// World's secrets and persist with the Glitch's profile.
// Scene discovery ids are `scene:<sceneId>:<hotspotId>`.
// ============================================================

export default function LocationScene({
  scene,
  children,
  onAction,
  actionState,
  extraNav,
}) {
  const { save, recordWorldDiscovery } = useSave();
  const found = new Set(save?.progress?.worldDiscoveries || []);
  const [active, setActive] = useState(null); // hotspot being read
  const [lineIndex, setLineIndex] = useState({}); // per-hotspot rotation
  const [actionResult, setActionResult] = useState(null);
  const cardRef = useRef(null);

  const discoverable = scene.hotspots.filter((h) => h.discovery !== false);
  const foundHere = discoverable.filter((h) =>
    found.has(`scene:${scene.id}:${h.id}`)
  ).length;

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
        const id = `scene:${scene.id}:${hotspot.id}`;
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
    [scene.id, recordWorldDiscovery]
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

  return (
    <section className="scene" aria-label={`${scene.name} — visual location`}>
      <header className="scene-head">
        <div className="scene-head-main">
          <h2 className="scene-name">
            <PixelIcon glyph={scene.glyph} size={22} /> {scene.name}
          </h2>
          <p className="scene-intro">{scene.intro}</p>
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

      <div className="scene-stage">
        <div className="scene-art" aria-hidden="true">
          {children}
        </div>

        {scene.hotspots.map((hotspot) => {
          const isFound =
            hotspot.discovery === false ||
            found.has(`scene:${scene.id}:${hotspot.id}`);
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
              onFocus={hoverTick}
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
          </p>
        )}
      </div>
    </section>
  );
}
