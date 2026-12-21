// ============================================================
// MikaPopUpHost — decides when a place's citizens pop up.
//
// Wiring (parent, after the in-flight LocationScene fix):
//   import MikaPopUpHost from "../variants/MikaPopUpHost.jsx";
//   …inside LocationScene's scene stage (position:relative):
//   <MikaPopUpHost placeId={scene.id} />
// Scene ids match citizen home.placeId values (grudgeLibrary,
// riftCafe, radioStudio, chaosShop, witchHex, spawnPoint,
// hexchange). World/desktop/Codex stages use placeId
// "world" / "desktop" / "codex". One host per stage.
//
// Meet conditions live in meetConditions.js (shared with
// the Codex portal call). When a citizen's condition opens,
// she pops up after her delayMs. One pop-up at a time;
// dismissed citizens rest, then may wander back.
// ============================================================

import { useEffect, useMemo, useRef, useState } from "react";
import MikaPopUp from "./MikaPopUp.jsx";
import { popupsForPlace } from "../data/codexCitizens.js";
import { isMeetConditionOpen } from "./meetConditions.js";
import { useSave } from "../save/SaveContext.jsx";
import "./MikaPopUpHost.css";

const GAP_MS = 20000;
const REST_MS = GAP_MS * 6;

export default function MikaPopUpHost({ placeId, suppressIds = [] }) {
  const { save } = useSave();
  const suppressed = useMemo(() => new Set(suppressIds || []), [suppressIds]);
  const candidates = useMemo(
    () => popupsForPlace(placeId).filter((c) => !suppressed.has(c.id)),
    [placeId, suppressed]
  );
  const [activeId, setActiveId] = useState(null);
  const [resting, setResting] = useState(() => new Set());
  const [ready, setReady] = useState(() => new Set());
  const timersRef = useRef([]);

  // Arm each candidate whose meet condition is open.
  // Re-evaluates whenever the save changes (discoveries,
  // radio, visits, meetings…) and once a minute for
  // clock-based conditions (night/dawn).
  useEffect(() => {
    const timers = [];
    const markReady = (id) =>
      setReady((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));

    const arm = () => {
      candidates.forEach((citizen) => {
        if (isMeetConditionOpen(citizen, save)) {
          timers.push(
            setTimeout(() => markReady(citizen.id), citizen.behavior.delayMs ?? 6000)
          );
        }
      });
    };
    arm();
    const tick = setInterval(arm, 60000);
    timersRef.current = timers;
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(tick);
    };
  }, [candidates, save]);

  // A suppressed citizen (e.g. Ink while her VN encounter is
  // open) steps aside immediately and rests before returning.
  useEffect(() => {
    if (activeId && suppressed.has(activeId)) {
      setActiveId(null);
      setResting((prev) => new Set(prev).add(activeId));
    }
  }, [activeId, suppressed]);

  // Show the first ready, non-resting candidate.
  useEffect(() => {
    if (activeId) return;
    const next = candidates.find((c) => ready.has(c.id) && !resting.has(c.id));
    if (next) setActiveId(next.id);
  }, [candidates, ready, resting, activeId]);

  if (!candidates.length) return null;

  const active = candidates.find((c) => c.id === activeId) || null;

  function handleClose() {
    if (!active) return;
    const closedId = active.id;
    setActiveId(null);
    setResting((prev) => new Set(prev).add(closedId));
    const t = setTimeout(() => {
      setResting((prev) => {
        const next = new Set(prev);
        next.delete(closedId);
        return next;
      });
    }, REST_MS);
    timersRef.current.push(t);
  }

  return (
    <div className="mika-popup-host" aria-live="off">
      {active && <MikaPopUp variant={active} onClose={handleClose} />}
    </div>
  );
}
