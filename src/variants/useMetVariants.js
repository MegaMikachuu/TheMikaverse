// ============================================================
// Met-variants persistence — additive on the existing save.
//
// Integration point (read me): SaveContext's loadSave()
// rebuilds `progress` from known fields only, so a brand-new
// `progress.metVariants` key written from outside would be
// dropped on the next load. The additive route that survives
// today is the existing discovery system: meeting a variant
// records a world discovery `variant:met:<id>` through
// recordWorldDiscovery(). It persists in mikaverse-save-v1,
// old saves load fine, and meetings count toward the
// Glitch's discovery total like every other find.
//
// If a dedicated key is preferred later, the SaveContext
// change is three lines: add `metVariants: []` to
// defaultSave().progress, `metVariants:
// asStringArray(progress.metVariants)` in loadSave(), and a
// recordMetVariant action mirroring recordWorldDiscovery.
// This hook is the only consumer to update.
// ============================================================

import { useCallback, useMemo } from "react";
import { useSave } from "../save/SaveContext.jsx";

export const MET_PREFIX = "variant:met:";

export function metDiscoveryId(variantId) {
  return `${MET_PREFIX}${variantId}`;
}

export function metIdsFromSave(save) {
  const found = save?.progress?.worldDiscoveries || [];
  return new Set(
    found
      .filter((id) => typeof id === "string" && id.startsWith(MET_PREFIX))
      .map((id) => id.slice(MET_PREFIX.length))
  );
}

export function useMetVariants() {
  const { save, recordWorldDiscovery } = useSave();

  const metIds = useMemo(() => metIdsFromSave(save), [save]);

  const isMet = useCallback((variantId) => metIds.has(variantId), [metIds]);

  // Returns true when this meeting is new (first time).
  const meetVariant = useCallback(
    (variantId) => {
      if (!variantId) return false;
      return recordWorldDiscovery(metDiscoveryId(variantId));
    },
    [recordWorldDiscovery]
  );

  return { metIds, isMet, meetVariant, metCount: metIds.size };
}
