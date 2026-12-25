import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PixelIcon from "./PixelIcon.jsx";
import { discoveryChime, hoverTick, uiClick } from "../audio/sound.js";
import { useSave } from "../save/SaveContext.jsx";
import MikaPopUpHost from "../variants/MikaPopUpHost.jsx";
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

// ---------- hotspot chip layout ----------
// Chips used to be fixed-width, single-line, ellipsized, and
// stacked in DOM order — long labels made wide buttons that
// swallowed their neighbours' clicks (live Grudge defects,
// Dec 21, 2026). Now each chip wraps to full text and a
// small solver places it: never over another hotspot's
// center, never over the pan arrows, inside the stage when
// its dot is in view, and smaller chips stack above larger.
// Dec 24, 2026 de-crowd: pills are Baloo (storybook.css),
// not VT323 — the solver must measure what actually renders
// or chips overlap. Sizes match storybook.css exactly.
const CHIP_FONT_PX = 13.12; // 0.82rem Baloo 700 (desktop)
const CHIP_FONT_PX_MOBILE = 12; // 0.75rem Baloo 700 (phone)
const CHIP_PAD_X = 22; // 9px padding x2 + 2px border x2
const CHIP_PAD_Y = 8; // padding + border, vertical total
const DOT_LIFT = 12; // legacy dot sat ~12px above the (x,y) point

let measureCtx = null;
function measureTextWidth(text, fontPx) {
  if (typeof document === "undefined") return text.length * fontPx * 0.5;
  if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
  measureCtx.font = `700 ${fontPx}px "Baloo 2", VT323, sans-serif`;
  // 6% safety so a late-loading webfont can't clip the chip.
  return measureCtx.measureText(text).width * 1.06;
}

function lineHFor() {
  return 1.12;
}

function chipMetrics(label, maxChipW, fontPx) {
  const maxTextW = Math.max(40, maxChipW - CHIP_PAD_X);
  const words = label.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && measureTextWidth(next, fontPx) > maxTextW) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  const widest = Math.max(...lines.map((l) => measureTextWidth(l, fontPx)), 10);
  return {
    w: Math.ceil(widest) + CHIP_PAD_X,
    h: Math.ceil(lines.length * fontPx * lineHFor()) + CHIP_PAD_Y,
    lines: lines.length,
  };
}

function rectsOverlap(a, b) {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
}

function layoutChips(hotspots, geom) {
  const { stageW, stageH, canvasW, canvasOffX, pannable } = geom;
  // Match the CSS media queries (viewport-based), not stage width.
  const mobile = typeof window !== "undefined" && window.innerWidth <= 640;
  const btnHalf = mobile ? 28 : 22; // dot box half-size (44/56px)
  const fontPx = mobile ? CHIP_FONT_PX_MOBILE : CHIP_FONT_PX;
  const maxChipW = stageW < 480 ? 104 : 148;
  const arrows = pannable
    ? [
        { x: 2, y: stageH / 2 - (mobile ? 42 : 31), w: mobile ? 60 : 46, h: mobile ? 84 : 62 },
        { x: stageW - (mobile ? 62 : 48), y: stageH / 2 - (mobile ? 42 : 31), w: mobile ? 60 : 46, h: mobile ? 84 : 62 },
      ]
    : [];

  const items = hotspots.map((hotspot) => {
    const dotCX = canvasOffX + (hotspot.x / 100) * canvasW;
    const dotCY = (hotspot.y / 100) * stageH - DOT_LIFT;
    // Two wraps: normal, and a narrower/taller fallback for
    // dense clusters where the wide chip cannot fit cleanly.
    const variants = [
      chipMetrics(hotspot.label, maxChipW, fontPx),
      chipMetrics(hotspot.label, Math.max(84, Math.round(maxChipW * 0.68)), fontPx),
      chipMetrics(hotspot.label, Math.max(72, Math.round(maxChipW * 0.5)), fontPx),
    ];
    return { hotspot, dotCX, dotCY, variants, area: variants[0].w * variants[0].h, rect: null };
  });

  const inView = (it) =>
    it.dotCX > -btnHalf && it.dotCX < stageW + btnHalf && it.dotCY > -btnHalf && it.dotCY < stageH + btnHalf;
  // Packing effort focuses on dots in (or near) the stage;
  // far-off chips ride with their dots at default placement.
  const nearView = (it) =>
    it.dotCX > -90 && it.dotCX < stageW + 90 && it.dotCY > -90 && it.dotCY < stageH + 90;

  function candidates(it) {
    const { dotCX, dotCY } = it;
    const out = [];
    const seen = new Set();
    const arrowClear = mobile ? 64 : 50;
    for (const [vi, chip] of it.variants.entries()) {
      const spots = [];
      const ys = [
        { y: dotCY + btnHalf + 3, flip: false },
        { y: dotCY - btnHalf - 3 - chip.h, flip: true },
        { y: dotCY + btnHalf + 3 + chip.h * 0.55, flip: false },
        { y: dotCY - btnHalf - 3 - chip.h * 1.55, flip: true },
        { y: dotCY + btnHalf + 3 + chip.h + 4, flip: false },
        { y: dotCY - btnHalf - 3 - chip.h * 2 - 4, flip: true },
      ];
      const xs = [
        dotCX - chip.w / 2,
        dotCX - chip.w / 2 - 16,
        dotCX - chip.w / 2 + 16,
        dotCX - chip.w / 2 - 32,
        dotCX - chip.w / 2 + 32,
        dotCX - chip.w / 2 - 56,
        dotCX - chip.w / 2 + 56,
        dotCX - btnHalf,
        dotCX + btnHalf - chip.w,
        2,
        stageW - 2 - chip.w,
        arrowClear,
        stageW - arrowClear - chip.w,
      ];
      for (const { y, flip } of ys)
        for (const x of xs) spots.push({ x, y, flip });
      // Fine grid around the dot for tight packing.
      for (const dy of [btnHalf + 3, btnHalf + 3 + chip.h * 0.35, btnHalf + 3 + chip.h * 0.7, btnHalf + 3 + chip.h + 4, btnHalf + 3 + chip.h * 1.5, btnHalf + 3 + chip.h * 2.1]) {
        for (let gx = -160; gx <= 160; gx += 12) {
          spots.push({ x: dotCX - chip.w / 2 + gx, y: dotCY + dy, flip: false });
          spots.push({ x: dotCX - chip.w / 2 + gx, y: dotCY - dy - chip.h, flip: true });
        }
      }
      // Stage slots: guaranteed escape routes when the local
      // neighborhood is fully packed (dense phone scenes).
      if (inView(it) && vi < 2) {
        for (let sy = 6; sy + chip.h <= stageH - 4; sy += 18) {
          for (let sx = 6; sx + chip.w <= stageW - 4; sx += 18) {
            spots.push({ x: sx, y: sy, flip: sy + chip.h / 2 < dotCY });
          }
        }
      }
      // Beside the dot, vertically centered — escapes dense rows.
      spots.push({ x: dotCX + btnHalf + 4, y: dotCY - chip.h / 2, flip: false });
      spots.push({ x: dotCX - btnHalf - 4 - chip.w, y: dotCY - chip.h / 2, flip: false });
      spots.push({ x: dotCX + btnHalf + 4, y: dotCY - chip.h - 2, flip: true });
      spots.push({ x: dotCX - btnHalf - 4 - chip.w, y: dotCY + 2, flip: false });
      for (const spot of spots) {
        let { x, y } = spot;
        // In-view chips clamp into the stage. Chips for dots
        // just offstage keep their full candidate spread (the
        // score's out-of-stage penalty + the render hiding
        // offstage labels handle the half-clipped look;
        // clamping them here collapsed candidate diversity
        // and reintroduced a chip overlap — Dec 21, 2026).
        if (inView(it)) {
          x = Math.min(Math.max(x, 4), Math.max(4, stageW - 4 - chip.w));
          y = Math.min(Math.max(y, 4), Math.max(4, stageH - 4 - chip.h));
        }
        const key = `${Math.round(x)}:${Math.round(y)}:${chip.w}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ x, y, w: chip.w, h: chip.h, flip: spot.flip, variant: vi });
      }
    }
    return out;
  }

  function score(it, rect, placed) {
    let s = rect.flip ? 40 : 0;
    if (rect.variant > 0) s += 30; // prefer the normal wrap
    // Anchor: chips belong near their dots. Distance is
    // cheap for small nudges, steep beyond ~70px so a chip
    // only flees when overlap leaves no choice.
    const dist = Math.hypot(rect.x + rect.w / 2 - it.dotCX, rect.y + rect.h / 2 - it.dotCY);
    s += dist * 0.8 + Math.max(0, dist - 90) * 2;
    const ownBox = { x: it.dotCX - btnHalf, y: it.dotCY - btnHalf, w: btnHalf * 2, h: btnHalf * 2 };
    s += rectsOverlap(rect, ownBox) * 5;
    for (const other of items) {
      if (other === it || !nearView(other)) continue;
      // A chip must never cover another hotspot's center.
      const grown = { x: rect.x - 2, y: rect.y - 2, w: rect.w + 4, h: rect.h + 4 };
      if (
        other.dotCX >= grown.x && other.dotCX <= grown.x + grown.w &&
        other.dotCY >= grown.y && other.dotCY <= grown.y + grown.h
      ) {
        s += 200000;
      }
      const dotBox = { x: other.dotCX - btnHalf, y: other.dotCY - btnHalf, w: btnHalf * 2, h: btnHalf * 2 };
      s += rectsOverlap(rect, dotBox) * 3;
    }
    const grownRect = { x: rect.x - 3, y: rect.y - 3, w: rect.w + 6, h: rect.h + 6 };
    for (const p of placed) {
      if (p === it || !p.rect || !nearView(p)) continue;
      s += rectsOverlap(grownRect, p.rect) * 30;
    }
    for (const arrow of arrows) {
      const ov = rectsOverlap(grownRect, arrow);
      if (ov > 0) s += 1000000 + ov * 50;
    }
    const rectIntersectsStage =
      rect.x < stageW && rect.x + rect.w > 0 && rect.y < stageH && rect.y + rect.h > 0;
    if (inView(it) || rectIntersectsStage) {
      const over =
        Math.max(0, 2 - rect.x) + Math.max(0, rect.x + rect.w - (stageW - 2)) +
        Math.max(0, 2 - rect.y) + Math.max(0, rect.y + rect.h - (stageH - 2));
      s += over * 100 + (over > 0 ? 30000 : 0);
    }
    return s;
  }

  // Biggest chips first (hardest to place), then repair passes
  // worst-penalty-first until stable. Two seed orders are
  // tried and the better total kept; a pairwise joint pass
  // then re-places overlapping pairs together, which escapes
  // the local minima greedy placement falls into.
  const candCache = new Map(items.map((it) => [it.hotspot.id, candidates(it)]));
  const totalScore = () => items.reduce((sum, it) => sum + score(it, it.rect, items), 0);
  // Delta of totalScore when moving one chip: its own score
  // change plus every neighbor's overlap term against it.
  // O(n) instead of O(n^2) — keeps the annealers fast.
  const moveDelta = (it, old, newRect) => {
    let d = score(it, newRect, items) - score(it, old, items);
    for (const p of items) {
      if (p === it || !p.rect || !nearView(p)) continue;
      const grownP = { x: p.rect.x - 3, y: p.rect.y - 3, w: p.rect.w + 6, h: p.rect.h + 6 };
      d += (rectsOverlap(grownP, newRect) - rectsOverlap(grownP, old)) * 30;
    }
    return d;
  };

  function greedy(order) {
    for (const it of items) it.rect = null;
    for (const it of order) {
      let best = null;
      let bestScore = Infinity;
      for (const rect of candCache.get(it.hotspot.id)) {
        const s = score(it, rect, items);
        if (s < bestScore) { bestScore = s; best = rect; }
      }
      it.rect = best;
    }
    for (let pass = 0; pass < 5; pass++) {
      const worstFirst = [...items].sort(
        (a, b) => score(b, b.rect, items) - score(a, a.rect, items)
      );
      let changed = false;
      for (const it of worstFirst) {
        let best = it.rect;
        let bestScore = score(it, it.rect, items);
        for (const rect of candCache.get(it.hotspot.id)) {
          const s = score(it, rect, items);
          if (s < bestScore - 0.001) { bestScore = s; best = rect; }
        }
        if (best !== it.rect) changed = true;
        it.rect = best;
      }
      if (!changed) break;
    }
  }

  const orders = [
    [...items].sort((a, b) => b.area - a.area),
    [...items].sort((a, b) => a.dotCX - b.dotCX || a.dotCY - b.dotCY),
    [...items].sort((a, b) => a.dotCY - b.dotCY || a.dotCX - b.dotCX),
  ];
  let bestTotal = Infinity;
  let bestRects = null;
  for (const order of orders) {
    greedy(order);
    const t = totalScore();
    if (t < bestTotal) {
      bestTotal = t;
      bestRects = new Map(items.map((it) => [it.hotspot.id, it.rect]));
    }
  }
  for (const it of items) it.rect = bestRects.get(it.hotspot.id);

  // Pairwise joint re-placement for pairs still colliding.
  const coversDot = (r, it) =>
    it.dotCX >= r.x - 2 && it.dotCX <= r.x + r.w + 2 &&
    it.dotCY >= r.y - 2 && it.dotCY <= r.y + r.h + 2;
  const pairBad = (a, b) => {
    if (!nearView(a) || !nearView(b)) return false;
    if (rectsOverlap(a.rect, b.rect) > 0) return true;
    const covers = (r, it) =>
      it.dotCX >= r.x - 2 && it.dotCX <= r.x + r.w + 2 &&
      it.dotCY >= r.y - 2 && it.dotCY <= r.y + r.h + 2;
    return covers(a.rect, b) || covers(b.rect, a);
  };
  for (let round = 0; round < 3; round++) {
    let improved = false;
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        if (!pairBad(a, b)) continue;
        const staticTop = (it, partner) => {
          const saved = partner.rect;
          partner.rect = null;
          const scored = candCache
            .get(it.hotspot.id)
            .map((rect) => ({ rect, s: score(it, rect, items) }))
            .sort((x, y) => x.s - y.s)
            .slice(0, 300);
          partner.rect = saved;
          return scored;
        };
        const aCands = staticTop(a, b);
        const bCands = staticTop(b, a);
        const baseA = a.rect;
        const baseB = b.rect;
        let bestPair = score(a, baseA, items) + score(b, baseB, items);
        let bestA = baseA;
        let bestB = baseB;
        const growR = (r) => ({ x: r.x - 3, y: r.y - 3, w: r.w + 6, h: r.h + 6 });
        for (const ca of aCands) {
          for (const cb of bCands) {
            const s =
              ca.s + cb.s +
              rectsOverlap(growR(ca.rect), cb.rect) * 60 +
              (coversDot(ca.rect, b) ? 200000 : 0) +
              (coversDot(cb.rect, a) ? 200000 : 0);
            if (s < bestPair - 0.001) { bestPair = s; bestA = ca.rect; bestB = cb.rect; }
          }
        }
        a.rect = bestA;
        b.rect = bestB;
        if (bestA !== baseA || bestB !== baseB) improved = true;
      }
    }
    if (!improved) break;
  }


  // Annealing-lite: seeded random single-chip moves, accepted
  // only on total improvement — squeezes out the last overlaps
  // in dense phone scenes.
  {
    let seed = 1129;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    let current = totalScore();
    const overlapOf = (it) =>
      items.reduce(
        (sum, p) => (p === it || !p.rect ? sum : sum + rectsOverlap(it.rect, p.rect)),
        0
      );
    // Simulated annealing: worse moves are accepted early
    // (temperature decays), which walks out of the local
    // minima greedy placement gets stuck in. The best state
    // ever seen is restored at the end.
    let bestScore = current;
    let bestState = new Map(items.map((it) => [it.hotspot.id, it.rect]));
    const ITERS = 30000;
    for (let seedRun = 0; seedRun < 2; seedRun++) {
      if (seedRun > 0) {
        // Restart from a shuffled layout for the second seed.
        for (const it of items) {
          const cands = candCache.get(it.hotspot.id);
          it.rect = cands[Math.floor(rand() * cands.length)];
        }
        current = totalScore();
      }
    for (let iter = 0; iter < ITERS; iter++) {
      const bad = items.filter((it) => it.rect && overlapOf(it) > 0);
      if (!bad.length && iter > 400) break;
      const pool = bad.length && rand() < 0.8 ? bad : items;
      const it = pool[Math.floor(rand() * pool.length)];
      const cands = candCache.get(it.hotspot.id);
      const rect = cands[Math.floor(rand() * cands.length)];
      const prev = it.rect;
      it.rect = rect;
      let other = null;
      let otherPrev = null;
      if (rand() < 0.3) {
        other = items[Math.floor(rand() * items.length)];
        if (other !== it) {
          otherPrev = other.rect;
          const oc = candCache.get(other.hotspot.id);
          other.rect = oc[Math.floor(rand() * oc.length)];
        } else other = null;
      }
      const t = current + moveDelta(it, prev, it.rect) + (other ? moveDelta(other, otherPrev, other.rect) : 0);
      const temp = 22000 * Math.pow(0.0004, iter / ITERS) + 5;
      if (t <= current || rand() < Math.exp(-(t - current) / temp)) {
        current = t;
        if (t < bestScore) {
          // Delta sums can drift on pair moves; verify the
          // true total before recording a new best.
          const verified = totalScore();
          current = verified;
          if (verified < bestScore) {
            bestScore = verified;
            bestState = new Map(items.map((x) => [x.hotspot.id, x.rect]));
          }
        }
      } else {
        it.rect = prev;
        if (other) other.rect = otherPrev;
      }
    }
    }
    for (const it of items) it.rect = bestState.get(it.hotspot.id);
  }

  // Continuous nudge pass: candidate positions are quantized,
  // so a chip that needs a 10px shift to clear a neighbor may
  // have no candidate there. Try small offsets of the current
  // rect (clamped in-stage) and keep total-score improvements.
  // Runs before the pairwise pass AND after the repair pass:
  // nudge rects aren't in the candidate cache, so later
  // candidate-only passes would otherwise undo them.
  function nudgePass() {
    for (let round = 0; round < 6; round++) {
      let improved = false;
      for (const it of items) {
        if (!it.rect || !nearView(it)) continue;
        const base = it.rect;
        const baseScore = totalScore();
        let best = base;
        let bestScore = baseScore;
        // Try offsets of the current rect AND of the other
        // wrap variants (a narrower chip can fit a band the
        // tall one cannot).
        const shapes = it.variants.map((v, vi) => ({ w: v.w, h: v.h, variant: vi }));
        for (const shape of shapes) {
        for (const dx of [-24, -16, -10, -6, -3, 0, 3, 6, 10, 16, 24]) {
          for (const dy of [-24, -16, -10, -6, -3, 0, 3, 6, 10, 16, 24]) {
            if (dx === 0 && dy === 0 && shape.w === base.w && shape.h === base.h) continue;
            let x = base.x + dx;
            let y = base.y + dy;
            if (inView(it)) {
              x = Math.min(Math.max(x, 4), Math.max(4, stageW - 4 - shape.w));
              y = Math.min(Math.max(y, 4), Math.max(4, stageH - 4 - shape.h));
            }
            const rect = { ...base, x, y, w: shape.w, h: shape.h, variant: shape.variant };
            const sc = baseScore + moveDelta(it, base, rect);
            if (sc < bestScore - 0.001) { bestScore = sc; best = rect; }
          }
        }
        }
        if (best !== base) { it.rect = best; improved = true; }
      }
      if (!improved) break;
    }
  }
  nudgePass();

  // Final pairwise pass after annealing for any pair still
  // touching (annealing's total-score lens can leave a pair
  // traded off against distance).
  for (let round = 0; round < 2; round++) {
    let improved = false;
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        if (!pairBad(a, b)) continue;
        const staticTop = (it, partner) => {
          const saved = partner.rect;
          partner.rect = null;
          const scored = candCache
            .get(it.hotspot.id)
            .map((rect) => ({ rect, s: score(it, rect, items) }))
            .sort((x, y) => x.s - y.s)
            .slice(0, 300);
          partner.rect = saved;
          return scored;
        };
        const aCands = staticTop(a, b);
        const bCands = staticTop(b, a);
        const baseA = a.rect;
        const baseB = b.rect;
        let bestPair = score(a, baseA, items) + score(b, baseB, items);
        let bestA = baseA;
        let bestB = baseB;
        const growR = (r) => ({ x: r.x - 3, y: r.y - 3, w: r.w + 6, h: r.h + 6 });
        for (const ca of aCands) {
          for (const cb of bCands) {
            const s =
              ca.s + cb.s +
              rectsOverlap(growR(ca.rect), cb.rect) * 60 +
              (coversDot(ca.rect, b) ? 200000 : 0) +
              (coversDot(cb.rect, a) ? 200000 : 0);
            if (s < bestPair - 0.001) { bestPair = s; bestA = ca.rect; bestB = cb.rect; }
          }
        }
        a.rect = bestA;
        b.rect = bestB;
        if (bestA !== baseA || bestB !== baseB) improved = true;
      }
    }
    if (!improved) break;
  }

  // Last resort for stubborn pairs: joint search over a
  // wide candidate pool of both chips (top-N pools can
  // exclude the one clean spot). Each candidate's score
  // against everyone except the partner is precomputed
  // once, so the combo loop is just the pair term.
  for (let round = 0; round < 3; round++) {
    let anyBad = false;
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        if (!pairBad(a, b)) continue;
        anyBad = true;
        // Full pool: top-by-static cutoffs can exclude the
        // one clean spot (it may score poorly against a
        // third chip while fixing this pair).
        const staticPool = (it, partner) => {
          const saved = partner.rect;
          partner.rect = null;
          const scored = candCache
            .get(it.hotspot.id)
            .map((rect) => ({ rect, s: score(it, rect, items) }));
          partner.rect = saved;
          return scored;
        };
        const aPool = staticPool(a, b);
        const bPool = staticPool(b, a);
        const baseA = a.rect;
        const baseB = b.rect;
        let bestPair = score(a, baseA, items) + score(b, baseB, items);
        let bestA = baseA;
        let bestB = baseB;
        for (const ca of aPool) {
          for (const cb of bPool) {
            const pairTerm =
              rectsOverlap(
                { x: ca.rect.x - 3, y: ca.rect.y - 3, w: ca.rect.w + 6, h: ca.rect.h + 6 },
                cb.rect
              ) *
                30 *
                2 +
              (coversDot(ca.rect, b) ? 200000 : 0) +
              (coversDot(cb.rect, a) ? 200000 : 0);
            const sc = ca.s + cb.s + pairTerm;
            if (sc < bestPair - 0.001) { bestPair = sc; bestA = ca.rect; bestB = cb.rect; }
          }
        }
        a.rect = bestA;
        b.rect = bestB;
      }
    }
    if (!anyBad) break;
  }
  nudgePass();

  // Cluster repair: some fixes need three chips to move at
  // once (a pair plus the neighbor blocking the escape).
  // Joint-search the pair with its nearest neighboring chip.
  for (let round = 0; round < 3; round++) {
    let anyBad = false;
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        if (!pairBad(a, b)) continue;
        anyBad = true;
        // The blocking neighbor is the chip nearest the
        // pair's rects (it may not overlap them yet — it
        // blocks the escape route).
        const rectGap = (r1, r2) => {
          const dx = Math.max(0, Math.max(r1.x - (r2.x + r2.w), r2.x - (r1.x + r1.w)));
          const dy = Math.max(0, Math.max(r1.y - (r2.y + r2.h), r2.y - (r1.y + r1.h)));
          return Math.hypot(dx, dy);
        };
        let c = null;
        let cGap = Infinity;
        for (const it of items) {
          if (it === a || it === b || !it.rect) continue;
          const gap = Math.min(rectGap(it.rect, a.rect), rectGap(it.rect, b.rect));
          if (gap < cGap) { cGap = gap; c = it; }
        }
        if (!c) continue;
        const trio = [a, b, c];
        const saved = trio.map((it) => it.rect);
        const pools = trio.map((it) => {
          for (const other of trio) if (other !== it) other.rect = null;
          const scored = candCache
            .get(it.hotspot.id)
            .map((rect) => ({ rect, s: score(it, rect, items) }))
            .sort((x, y) => x.s - y.s);
          trio.forEach((other, k) => { other.rect = saved[k]; });
          // Top overall plus top per wrap variant — the
          // escape often needs a different chip shape.
          const picked = new Map(scored.slice(0, 160).map((x) => [x.rect, x]));
          for (const v of [0, 1, 2]) {
            for (const x of scored.filter((y) => y.rect.variant === v).slice(0, 90)) {
              picked.set(x.rect, x);
            }
          }
          return [...picked.values()];
        });
        const grow = (r) => ({ x: r.x - 3, y: r.y - 3, w: r.w + 6, h: r.h + 6 });
        const pairTerm = (ra, rb, ia, ib) =>
          rectsOverlap(grow(ra), rb) * 30 * 2 +
          (coversDot(ra, ib) ? 200000 : 0) +
          (coversDot(rb, ia) ? 200000 : 0);
        let bestTrio = trio.reduce((sum, it) => sum + score(it, it.rect, items), 0);
        let bestRects = saved;
        for (const ca of pools[0]) {
          for (const cb of pools[1]) {
            const ab = ca.s + cb.s + pairTerm(ca.rect, cb.rect, a, b);
            if (ab >= bestTrio) continue;
            for (const cc of pools[2]) {
              const sc =
                ab + cc.s +
                pairTerm(ca.rect, cc.rect, a, c) +
                pairTerm(cb.rect, cc.rect, b, c);
              if (sc < bestTrio - 0.001) {
                bestTrio = sc;
                bestRects = [ca.rect, cb.rect, cc.rect];
              }
            }
          }
        }
        trio.forEach((it, k) => { it.rect = bestRects[k]; });
      }
    }
    if (!anyBad) break;
  }
  nudgePass();

  // Feasibility phase: if modeled overlaps remain, run a
  // focused anneal whose objective is ONLY hard violations
  // (chip-chip overlap, arrow coverage, dot coverage,
  // out-of-bounds) — distance preferences are dropped so
  // the solver will disturb bystanders to reach zero.
  const hardScore = () => {
    let total = 0;
    for (const it of items) {
      if (!it.rect || !nearView(it)) continue;
      const grown = { x: it.rect.x - 3, y: it.rect.y - 3, w: it.rect.w + 6, h: it.rect.h + 6 };
      for (const other of items) {
        if (other === it || !other.rect || !nearView(other)) continue;
        total += rectsOverlap(grown, other.rect) * 100;
        if (coversDot(it.rect, other)) total += 100000;
      }
      for (const arrow of arrows) total += rectsOverlap(grown, arrow) * 100 + (rectsOverlap(grown, arrow) > 0 ? 100000 : 0);
      if (inView(it)) {
        const over =
          Math.max(0, 2 - it.rect.x) + Math.max(0, it.rect.x + it.rect.w - (stageW - 2)) +
          Math.max(0, 2 - it.rect.y) + Math.max(0, it.rect.y + it.rect.h - (stageH - 2));
        total += over * 1000;
      }
    }
    return total;
  };
  const hardDelta = (it, old, newRect) => {
    const hardOf = (rect) => {
      let total = 0;
      const grown = { x: rect.x - 3, y: rect.y - 3, w: rect.w + 6, h: rect.h + 6 };
      for (const other of items) {
        if (other === it || !other.rect || !nearView(other)) continue;
        total += rectsOverlap(grown, other.rect) * 100;
        if (coversDot(rect, other)) total += 100000;
        const grownOther = { x: other.rect.x - 3, y: other.rect.y - 3, w: other.rect.w + 6, h: other.rect.h + 6 };
        total += rectsOverlap(grownOther, rect) * 100;
      }
      for (const arrow of arrows) {
        const ov = rectsOverlap(grown, arrow);
        total += ov * 100 + (ov > 0 ? 100000 : 0);
      }
      if (inView(it)) {
        const over =
          Math.max(0, 2 - rect.x) + Math.max(0, rect.x + rect.w - (stageW - 2)) +
          Math.max(0, 2 - rect.y) + Math.max(0, rect.y + rect.h - (stageH - 2));
        total += over * 1000;
      }
      return total;
    };
    return hardOf(newRect) - hardOf(old);
  };
  if (hardScore() > 0) {
    let seed = 2971;
    const rand2 = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    let current = hardScore();
    let bestHard = current;
    let bestHardState = new Map(items.map((it) => [it.hotspot.id, it.rect]));
    const FITERS = 240000;
    for (let iter = 0; iter < FITERS; iter++) {
      if (bestHard === 0) break;
      const bad = items.filter(
        (it) =>
          it.rect &&
          items.some(
            (p) => p !== it && p.rect && rectsOverlap(it.rect, p.rect) > 0
          )
      );
      const pool = bad.length && rand2() < 0.7 ? bad : items;
      const it = pool[Math.floor(rand2() * pool.length)];
      if (!it.rect) continue;
      const cands = candCache.get(it.hotspot.id);
      const prev = it.rect;
      it.rect = cands[Math.floor(rand2() * cands.length)];
      let other = null;
      let otherPrev = null;
      if (rand2() < 0.35) {
        other = items[Math.floor(rand2() * items.length)];
        if (other !== it && other.rect) {
          otherPrev = other.rect;
          const oc = candCache.get(other.hotspot.id);
          other.rect = oc[Math.floor(rand2() * oc.length)];
        } else other = null;
      }
      let third = null;
      let thirdPrev = null;
      if (rand2() < 0.18) {
        third = items[Math.floor(rand2() * items.length)];
        if (third !== it && third !== other && third.rect) {
          thirdPrev = third.rect;
          const tc = candCache.get(third.hotspot.id);
          third.rect = tc[Math.floor(rand2() * tc.length)];
        } else third = null;
      }
      const t =
        current +
        hardDelta(it, prev, it.rect) +
        (other ? hardDelta(other, otherPrev, other.rect) : 0) +
        (third ? hardDelta(third, thirdPrev, third.rect) : 0);
      const temp = 30000 * Math.pow(0.0003, iter / FITERS) + 10;
      if (t <= current || rand2() < Math.exp(-(t - current) / temp)) {
        current = t;
        if (t < bestHard) {
          const verified = hardScore();
          current = verified;
          if (verified < bestHard) {
            bestHard = verified;
            bestHardState = new Map(items.map((x) => [x.hotspot.id, x.rect]));
          }
        }
      } else {
        it.rect = prev;
        if (other) other.rect = otherPrev;
        if (third) third.rect = thirdPrev;
      }
    }
    for (const it of items) it.rect = bestHardState.get(it.hotspot.id);
    nudgePass();
  }

  // Smaller chips stack above larger ones.
  const chosenArea = (it) => it.rect.w * it.rect.h;
  const byAreaAsc = [...items].sort((a, b) => chosenArea(a) - chosenArea(b));
  const zById = new Map(byAreaAsc.map((it, i) => [it.hotspot.id, 10 + (byAreaAsc.length - i)]));
  return new Map(
    items.map((it) => [
      it.hotspot.id,
      {
        chipX: it.rect.x - (it.dotCX - btnHalf),
        chipY: it.rect.y - (it.dotCY - btnHalf),
        chipW: it.rect.w,
        z: zById.get(it.hotspot.id),
        // Render hides the label while its dot is offstage:
        // the dot peeking at the edge is the pan hint, a
        // half-cut label is just noise.
        dotInView: inView(it),
      },
    ])
  );
}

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
  onRoomChange,
  popupSuppressIds,
  dialogueHidden = false,
}) {
  const { save, recordWorldDiscovery } = useSave();
  const found = new Set([
    ...(save?.progress?.worldDiscoveries || []),
    ...(save?.progress?.sceneDiscoveries || []),
  ]);
  const [active, setActive] = useState(null); // hotspot being read
  const [focusedId, setFocusedId] = useState(null); // keyboard/hover target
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

  // A full-screen encounter (the Ink VN) replaces the article
  // card: opening it closes the card so the two layers never
  // fight (Dec 21, 2026 phone playtest).
  useEffect(() => {
    if (dialogueHidden) {
      setActive(null);
      setActionResult(null);
    }
  }, [dialogueHidden]);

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

  useEffect(() => {
    if (roomId) onRoomChange?.(roomId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId]);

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

  // ---------- chip layout (measured stage + solver) ----------
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const update = () =>
      setStageSize({ w: stage.clientWidth, h: stage.clientHeight });
    update();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(stage);
    window.addEventListener("resize", update);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    let live = true;
    document.fonts?.ready?.then(() => {
      if (live) setFontsReady(true);
    });
    return () => {
      live = false;
    };
  }, []);
  const layoutOffX = pannable
    ? Math.round((-pan * maxShiftFrac * stageSize.w * (canvasPct / 100)) / 4) * 4
    : 0;
  const chipLayout = useMemo(
    () =>
      stageSize.w > 50
        ? layoutChips(hotspots, {
            stageW: stageSize.w,
            stageH: stageSize.h,
            canvasW: stageSize.w * (canvasPct / 100),
            canvasOffX: layoutOffX,
            pannable,
            fontsReady, // re-measure once VT323 lands
          })
        : null,
    [hotspots, stageSize.w, stageSize.h, canvasPct, layoutOffX, pannable, fontsReady]
  );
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
            // Dense scenes (Hexchange street, 15 hotspots):
            // doors/rooms/actions keep their pill; flavor
            // spots show theirs on hover/focus/active only,
            // so the street reads as a street, not a label pile.
            const isPriority = Boolean(hotspot.to || hotspot.room || hotspot.action);
            const isMinor = hotspots.length > 8 && !isPriority;
            const layout = chipLayout?.get(hotspot.id);
            return (
              <button
                key={hotspot.id}
                type="button"
                className={`scene-hotspot${isFound ? " is-found" : ""}${
                  isActive ? " is-active" : ""
                }${isMinor ? " is-minor" : ""}${isPriority ? " is-priority" : ""}`}
                style={{
                  left: `${hotspot.x}%`,
                  top: `${hotspot.y}%`,
                  zIndex: layout
                    ? layout.z + (isActive ? 100 : focusedId === hotspot.id ? 60 : 0)
                    : undefined,
                }}
                onClick={() => poke(hotspot)}
                onMouseEnter={() => {
                  hoverTick();
                  setFocusedId(hotspot.id);
                }}
                onMouseLeave={() => setFocusedId(null)}
                onFocus={() => {
                  hoverTick();
                  setFocusedId(hotspot.id);
                  ensureVisible(hotspot.x);
                }}
                onBlur={() => setFocusedId(null)}
                aria-label={`${hotspot.label}${isFound ? "" : " — undiscovered"}`}
                aria-pressed={isActive}
              >
                <span className="scene-hotspot-dot" aria-hidden="true">
                  <PixelIcon glyph={hotspot.glyph || "sparkle"} size={18} />
                </span>
                <span
                  className="scene-hotspot-label"
                  style={
                    layout
                      ? {
                          left: `${layout.chipX}px`,
                          top: `${layout.chipY}px`,
                          width: `${layout.chipW}px`,
                          visibility: layout.dotInView ? undefined : "hidden",
                        }
                      : undefined
                  }
                >
                  {hotspot.label}
                </span>
                {!isFound && (
                  <span className="scene-hotspot-new" aria-hidden="true">
                    ✦
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <MikaPopUpHost placeId={scene.id} suppressIds={popupSuppressIds} />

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

      <div className={`scene-dialogue${dialogueHidden ? " is-hidden" : ""}`} ref={cardRef} aria-live="polite">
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
