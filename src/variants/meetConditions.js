// ============================================================
// Meet-condition evaluation — shared by MikaPopUpHost
// (scene pop-ups) and the Codex (portal-call availability).
// A condition is "open" when the Glitch's save/clock
// currently satisfies it; hosts add the variant's delay.
// ============================================================

import { metIdsFromSave } from "./useMetVariants.js";

export function sceneDiscoveryCount(save, sceneId) {
  if (!sceneId) return 0;
  const prefix = `scene:${sceneId}:`;
  return (save?.progress?.worldDiscoveries || []).filter(
    (id) => typeof id === "string" && id.startsWith(prefix)
  ).length;
}

export function worldDiscoveryCount(save) {
  return (save?.progress?.worldDiscoveries || []).filter(
    (id) =>
      typeof id === "string" &&
      !id.startsWith("scene:") &&
      !id.startsWith("variant:met:")
  ).length;
}

export function isMeetConditionOpen(citizen, save, now = new Date()) {
  const b = citizen.behavior;
  const progress = save?.progress || {};
  switch (b.trigger) {
    case "onEnter":
    case "timer":
    case "worldOnly":
    case "desktopRare":
    case "cctv":
    case "in-game":
      return true;
    case "afterDiscoveries":
      return sceneDiscoveryCount(save, citizen.home.sceneId) >= (b.count || 0);
    case "afterWorldDiscoveries":
      return worldDiscoveryCount(save) >= (b.count || 0);
    case "afterVisits":
      return (progress.visitedLocations || []).length >= (b.count || 0);
    case "afterMixtape":
      return (progress.mixtapeDrafts || []).length >= (b.count || 1);
    case "radioOnAir":
      return Boolean(progress.radio?.onAir);
    case "radioOff":
      return !progress.radio?.onAir;
    case "nightOnly": {
      const h = now.getHours();
      return h >= 20 || h < 6;
    }
    case "dawnOnly": {
      const h = now.getHours();
      return h >= 5 && h < 7;
    }
    case "afterMetCount":
      return metIdsFromSave(save).size >= (b.count || 0);
    default:
      return false;
  }
}

// Portal calls in the Codex count as meeting her — but only
// when her meet condition is currently open (or presence-
// based). Gated citizens don't answer until their condition
// is satisfied out in the Verse.
export function portalCallOpen(citizen, save) {
  if (!citizen.lines?.length) return false;
  return isMeetConditionOpen(citizen, save);
}
