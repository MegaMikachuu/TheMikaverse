// ============================================================
// SHIFT REPORT card (Dec 21, 2026 — Mikachu's pick).
// At every ending, the store issues a CCTV evidence still /
// timecard: who clocked out, what the night did to them,
// the weirdest moment on tape, and the unseen manager's
// one-line note. Save it as a PNG, copy it as text, or
// share it — screenshot-bait for the timeline.
// ============================================================
import { useMemo, useState } from "react";
import {
  ENDINGS,
  ENDING_ORDER,
  ITEMS,
  SHIFT_REPORT,
  sanityStage,
  levelFor,
  tierFor,
  alignLabel,
} from "../../data/checkoutGame.js";
import "./ShiftReport.css";

// Absurdity weights for picking the run's weirdest Logbook
// moment. Higher = weirder. Ties break toward the later
// entry (the night escalates).
const WEIRD_WEIGHTS = [
  [/pigeon/i, 6],
  [/grape/i, 6],
  [/coupon|audacity/i, 5],
  [/static|jar/i, 5],
  [/CAM ?0?\d|camera|footage|monitor/i, 4],
  [/1987|2003|next week/i, 4],
  [/register.*(memory|dream|total)|1 MEMORY/i, 5],
  [/mop/i, 4],
  [/aisle 0|almost/i, 4],
  [/snow globe|gumball/i, 5],
  [/humming box/i, 5],
  [/tuesday/i, 4],
  [/scuba/i, 6],
  [/candle/i, 3],
  [/twin/i, 4],
  [/soul/i, 4],
  [/void|nothing/i, 4],
  [/frost|freezer/i, 3],
  [/cart/i, 3],
  [/burrito|microwave/i, 5],
  [/name/i, 2],
  [/contract|pen\b/i, 3],
  [/voice|storage/i, 3],
  [/pudding/i, 3],
  [/shelf|products/i, 2],
  [/dawn|sunrise/i, 2],
];

function weirdScore(text) {
  let score = Math.min(3, Math.floor(text.length / 90));
  for (const [re, w] of WEIRD_WEIGHTS) if (re.test(text)) score += w;
  return score;
}

export function pickWeirdestMoment(run, endingId) {
  const fallback = SHIFT_REPORT[endingId]?.weirdFallback || "Worked a whole night in a store that prices souls.";
  if (!run?.log?.length) return fallback;
  let best = null;
  let bestScore = -1;
  run.log.forEach((entry, i) => {
    const s = weirdScore(entry.text) + i * 0.01;
    if (s > bestScore) {
      bestScore = s;
      best = entry;
    }
  });
  return best ? best.text : fallback;
}

export function possibilitiesCount(run) {
  if (!run) return 0;
  return (
    run.log.length +
    run.encSeen.length +
    (run.absurdSeen?.length || 0) +
    (run.customersSeen?.length || 0) +
    Object.keys(run.flags).filter((k) => k.startsWith("poke:")).length +
    Object.keys(run.flags).filter((k) => k.startsWith("feed:")).length
  );
}

function clockOutLabel(elapsed) {
  const total = 22 * 60 + elapsed;
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function cctvTimestamp(elapsed, sanity) {
  const total = 22 * 3600 + elapsed * 60 + ((elapsed * 7) % 60);
  const h = Math.floor(total / 3600) % 24;
  const m = Math.floor(total / 60) % 60;
  const s = total % 60;
  const date = sanity <= 20 ? "OCT 32 1987" : "OCT 31 1987";
  return `${date} ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// Build the plain-data report snapshot from a finished run.
// Pure data — safe to persist in the game save (additive).
export function buildShiftReport(endingId, run, glitchName, shiftNo) {
  const ending = ENDINGS[endingId];
  if (!ending || !run) return null;
  const level = levelFor(run.xp);
  const stage = sanityStage(run.sanity);
  const tasksFromLog = run.log.filter((e) => e.text.startsWith("Shift task done:")).length;
  const tasksDone = Math.max(run.tasksDone?.length || 0, tasksFromLog);
  return {
    endingId,
    endingTitle: ending.title.replace(/^ENDING — /, ""),
    glyph: ending.glyph,
    employee: glitchName || "Glitch",
    shiftNo: shiftNo || null,
    tier: tierFor(level),
    level,
    xp: run.xp,
    align: run.align,
    alignLabel: alignLabel(run.align),
    sanity: run.sanity,
    sanityLabel: stage.label,
    possibilities: possibilitiesCount(run),
    tasksDone,
    items: run.items.map((id) => ITEMS[id]?.label || id),
    itemGlyphs: run.items.map((id) => ITEMS[id]?.glyph || "✦"),
    clockOut: clockOutLabel(run.clock),
    timestamp: cctvTimestamp(run.clock, run.sanity),
    mailRead: run.readEmails.length,
    weirdest: pickWeirdestMoment(run, endingId),
    managerNote: SHIFT_REPORT[endingId]?.managerNote || "The store would like to thank you for staying.",
  };
}

export function reportText(r, endingsFound) {
  const lines = [
    `📹 THE CHECK OUT — SHIFT REPORT`,
    `${r.timestamp} · CAM 01 · ENTRANCE`,
    ``,
    `Employee: ${r.employee}${r.day ? ` · Day ${r.day}` : r.shiftNo ? ` · Shift #${r.shiftNo}` : ""}${r.rank ? ` · ${r.rank}` : ""}`,
    `Ending: ${r.glyph} ${r.endingTitle}`,
    `Tier: ${r.tier} · Lv.${r.level} (${r.xp} XP)`,
    `Alignment: ${r.alignLabel} (${r.align > 0 ? "+" : ""}${r.align})`,
    `Sanity at clock-out: ${r.sanity}/100 · ${r.sanityLabel}`,
    `Possibilities discovered: ${r.possibilities}/∞`,
    `Shift tasks completed: ${r.tasksDone}`,
    `Carried out: ${r.items.length ? r.items.join(", ") : "nothing — the store kept the change"}`,
    `Clocked out: ${r.clockOut}`,
    ``,
    `Weirdest moment on tape: “${r.weirdest}”`,
    ``,
    `Manager's note: “${r.managerNote}”`,
    ``,
    ...(r.promotion ? [`✦ PROMOTED — ${r.promotion.name} ✦`, r.promotion.unlock, ``] : []),
    ...(r.paycheck
      ? [
          `PAY STUB — ${r.paycheck.rankName}`,
          `${r.paycheck.hours.toFixed(2)} hrs × $${r.paycheck.rate.toFixed(2)} = $${r.paycheck.base.toFixed(2)}`,
          `Task bonuses: $${r.paycheck.taskBonus.toFixed(2)} · Tips: $${r.paycheck.tips.toFixed(2)}`,
          ...r.paycheck.deductions.map((d) => `${d.label}: ${d.amount === 0 ? "$0.00" : `−$${Math.abs(d.amount).toFixed(2)}`}${d.note ? ` (${d.note})` : ""}`),
          `NET PAY: $${r.paycheck.net.toFixed(2)} · Wallet: $${(r.wallet || 0).toFixed(2)}`,
          ``,
        ]
      : []),
    `Endings collected: ${endingsFound}/${ENDING_ORDER.length}`,
    `Work your own shift: themikaverse.space`,
  ];
  return lines.join("\n");
}

// ----------------------------------------------------------
// Canvas PNG — hand-drawn CCTV evidence card, 1080×1350.
// No deps; reliable everywhere canvas works.
// ----------------------------------------------------------
function wrapText(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawReportCanvas(r, endings) {
  const W = 1080;
  const H = 1620;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const GOLD = "#f5c542";
  const PURPLE = "#b388ff";
  const INK = "#f3e9ff";
  const MUTED = "#b9a8d9";
  const BG = "#0d0618";
  const PANEL = "#170b2b";

  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, W, H);
  // vignette
  const grad = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  // panel + double gold frame
  ctx.fillStyle = PANEL;
  ctx.fillRect(48, 48, W - 96, H - 96);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 5;
  ctx.strokeRect(48, 48, W - 96, H - 96);
  ctx.strokeStyle = "rgba(245,197,66,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(66, 66, W - 132, H - 132);
  // scanlines
  ctx.fillStyle = "rgba(255,255,255,0.035)";
  for (let y = 70; y < H - 70; y += 5) ctx.fillRect(70, y, W - 140, 2);

  const L = 110;
  const R = W - 110;
  let y = 150;

  ctx.textAlign = "center";
  ctx.fillStyle = GOLD;
  ctx.font = "bold 58px 'Courier New', monospace";
  ctx.fillText("THE CHECK OUT", W / 2, y);
  y += 52;
  ctx.fillStyle = INK;
  ctx.font = "bold 40px 'Courier New', monospace";
  ctx.fillText("— SHIFT REPORT —", W / 2, y);
  y += 46;
  ctx.fillStyle = MUTED;
  ctx.font = "26px 'Courier New', monospace";
  ctx.fillText("EVIDENCE STILL · DO NOT REMOVE FROM STORE", W / 2, y);
  y += 34;
  // HUD row
  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = "bold 28px 'Courier New', monospace";
  ctx.fillText("CAM 01 — ENTRANCE", L, y);
  ctx.textAlign = "right";
  ctx.fillStyle = "#ff5252";
  ctx.beginPath();
  ctx.arc(R - 92, y - 9, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillText("REC", R, y);
  y += 38;
  ctx.textAlign = "left";
  ctx.fillStyle = MUTED;
  ctx.font = "26px 'Courier New', monospace";
  ctx.fillText(r.timestamp, L, y);
  ctx.textAlign = "right";
  ctx.fillText("▶ PLAY", R, y);
  y += 30;
  ctx.strokeStyle = "rgba(179,136,255,0.5)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(L, y);
  ctx.lineTo(R, y);
  ctx.stroke();
  y += 56;

  // ending banner
  ctx.textAlign = "center";
  ctx.fillStyle = PURPLE;
  ctx.font = "30px 'Courier New', monospace";
  ctx.fillText("ENDING REACHED", W / 2, y);
  y += 58;
  ctx.fillStyle = GOLD;
  ctx.font = "bold 46px 'Courier New', monospace";
  const titleLines = wrapText(ctx, `${r.glyph} ${r.endingTitle}`, R - L);
  for (const tl of titleLines) {
    ctx.fillText(tl, W / 2, y);
    y += 52;
  }
  y += 14;

  // fields
  const fields = [
    ["EMPLOYEE", `${r.employee}${r.shiftNo ? ` · Shift #${r.shiftNo}` : ""}`],
    ["TIER", `${r.tier} · Lv.${r.level} · ${r.xp} XP`],
    ["ALIGNMENT", `${r.alignLabel} (${r.align > 0 ? "+" : ""}${r.align})`],
    ["SANITY AT CLOCK-OUT", `${r.sanity}/100 · ${r.sanityLabel}`],
    ["POSSIBILITIES", `${r.possibilities}/∞ discovered`],
    ["SHIFT TASKS", `${r.tasksDone} completed`],
    ["CARRIED OUT", r.items.length ? r.items.join(", ") : "nothing — the store kept the change"],
    ["CLOCKED OUT", r.clockOut],
  ];
  ctx.font = "30px 'Courier New', monospace";
  for (const [label, value] of fields) {
    ctx.textAlign = "left";
    ctx.fillStyle = MUTED;
    ctx.fillText(label, L, y);
    ctx.textAlign = "right";
    ctx.fillStyle = INK;
    const vLines = wrapText(ctx, value, 520);
    vLines.forEach((vl, i) => ctx.fillText(vl, R, y + i * 34));
    y += Math.max(44, vLines.length * 34 + 10);
  }
  y += 6;
  ctx.strokeStyle = "rgba(179,136,255,0.5)";
  ctx.beginPath();
  ctx.moveTo(L, y);
  ctx.lineTo(R, y);
  ctx.stroke();
  y += 48;

  // weirdest moment
  ctx.textAlign = "left";
  ctx.fillStyle = GOLD;
  ctx.font = "bold 28px 'Courier New', monospace";
  ctx.fillText("WEIRDEST MOMENT ON TAPE", L, y);
  y += 40;
  ctx.fillStyle = INK;
  ctx.font = "29px 'Courier New', monospace";
  for (const wl of wrapText(ctx, `“${r.weirdest}”`, R - L).slice(0, 4)) {
    ctx.fillText(wl, L, y);
    y += 38;
  }
  y += 18;
  ctx.fillStyle = GOLD;
  ctx.font = "bold 28px 'Courier New', monospace";
  ctx.fillText("MANAGER'S NOTE", L, y);
  y += 40;
  ctx.fillStyle = MUTED;
  ctx.font = "italic 29px 'Courier New', monospace";
  for (const ml of wrapText(ctx, `“${r.managerNote}”`, R - L).slice(0, 3)) {
    ctx.fillText(ml, L, y);
    y += 38;
  }

  // promotion + pay stub (Phase 2)
  if (r.promotion) {
    y += 16;
    ctx.fillStyle = GOLD;
    ctx.font = "bold 32px 'Courier New', monospace";
    ctx.fillText(`✦ PROMOTED — ${r.promotion.name.toUpperCase()} ✦`, L, y);
    y += 40;
  }
  if (r.paycheck) {
    y += 14;
    ctx.fillStyle = GOLD;
    ctx.font = "bold 28px 'Courier New', monospace";
    ctx.fillText(`PAY STUB — ${r.paycheck.rankName.toUpperCase()}`, L, y);
    y += 40;
    ctx.font = "27px 'Courier New', monospace";
    const payRows = [
      [`${r.paycheck.hours.toFixed(2)} HRS × $${r.paycheck.rate.toFixed(2)}`, `$${r.paycheck.base.toFixed(2)}`],
      [`TASK BONUSES (${r.paycheck.tasks})`, `$${r.paycheck.taskBonus.toFixed(2)}`],
      [`CUSTOMER TIPS (${r.paycheck.customers})`, `$${r.paycheck.tips.toFixed(2)}`],
      ...r.paycheck.deductions.map((d) => [
        `${d.label.toUpperCase()}${d.note ? ` (${d.note.toUpperCase()})` : ""}`,
        d.amount === 0 ? "$0.00" : `-$${Math.abs(d.amount).toFixed(2)}`,
      ]),
      ["NET PAY", `$${r.paycheck.net.toFixed(2)}`],
      ["WALLET BALANCE", `$${(r.wallet || 0).toFixed(2)}`],
    ];
    for (const [label, value] of payRows) {
      ctx.textAlign = "left";
      ctx.fillStyle = label === "NET PAY" ? GOLD : INK;
      ctx.fillText(label, L, y);
      ctx.textAlign = "right";
      ctx.fillText(value, R, y);
      y += 36;
    }
    ctx.textAlign = "left";
  }

  // endings strip + footer pinned to bottom
  const stripY = H - 190;
  ctx.strokeStyle = "rgba(179,136,255,0.5)";
  ctx.beginPath();
  ctx.moveTo(L, stripY - 44);
  ctx.lineTo(R, stripY - 44);
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = MUTED;
  ctx.font = "26px 'Courier New', monospace";
  ctx.fillText(`ENDINGS COLLECTED ${endings.length}/${ENDING_ORDER.length}`, W / 2, stripY);
  ctx.font = "34px 'Courier New', monospace";
  const strip = ENDING_ORDER.map((id) => (endings.includes(id) ? ENDINGS[id].glyph : "?")).join("  ");
  ctx.fillStyle = INK;
  ctx.fillText(strip, W / 2, stripY + 46);
  ctx.fillStyle = GOLD;
  ctx.font = "bold 28px 'Courier New', monospace";
  ctx.fillText("themikaverse.space · THE CHECK OUT", W / 2, stripY + 96);

  return canvas;
}

function downloadCanvas(canvas, filename) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) return resolve(false);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      resolve(true);
    }, "image/png");
  });
}

// ----------------------------------------------------------
// The card component shown on the ending screen.
// ----------------------------------------------------------
export default function ShiftReportCard({ report, endings }) {
  const [status, setStatus] = useState("");
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  const text = useMemo(() => (report ? reportText(report, endings.length) : ""), [report, endings]);

  if (!report) return null;
  const r = report;

  const savePng = async () => {
    try {
      const canvas = drawReportCanvas(r, endings);
      const ok = await downloadCanvas(canvas, `check-out-shift-report-${r.endingId}.png`);
      setStatus(ok ? "✓ card saved — check your downloads" : "couldn't save the card here — try Copy report");
    } catch {
      setStatus("couldn't save the card here — try Copy report");
    }
  };

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("✓ report copied — paste it anywhere");
    } catch {
      setStatus("copy blocked here — the Save card button still works");
    }
  };

  const shareReport = async () => {
    try {
      const canvas = drawReportCanvas(r, endings);
      const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
      const file = blob ? new File([blob], `check-out-shift-report-${r.endingId}.png`, { type: "image/png" }) : null;
      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "THE CHECK OUT — Shift Report", text });
      } else {
        await navigator.share({ title: "THE CHECK OUT — Shift Report", text });
      }
      setStatus("✓ shared");
    } catch {
      /* user closed the share sheet — not an error */
    }
  };

  const fields = [
    ["Employee", `${r.employee}${r.day ? ` · Day ${r.day}` : r.shiftNo ? ` · Shift #${r.shiftNo}` : ""}`],
    ["Ending", `${r.glyph} ${r.endingTitle}`],
    ...(r.rank ? [["Rank", r.rank]] : []),
    ["Tier", `${r.tier} · Lv.${r.level} · ${r.xp} XP`],
    ["Alignment", `${r.alignLabel} (${r.align > 0 ? "+" : ""}${r.align})`],
    ["Sanity at clock-out", `${r.sanity}/100 · ${r.sanityLabel}`],
    ["Possibilities discovered", `${r.possibilities}/∞`],
    ["Shift tasks completed", `${r.tasksDone}`],
    ["Clocked out", r.clockOut],
    ["Mail read", `${r.mailRead} · the inbox keeps secrets`],
  ];

  return (
    <section className="cog-report" aria-label="Shift report card">
      <div className="cog-report-frame">
        <div className="cog-report-scan" aria-hidden="true" />
        <header className="cog-report-head">
          <p className="cog-report-title">THE CHECK OUT — SHIFT REPORT</p>
          <p className="cog-report-sub">evidence still · do not remove from store</p>
          <div className="cog-report-hud" aria-hidden="true">
            <span>CAM 01 — ENTRANCE</span>
            <span className="cog-report-rec"><span className="cog-report-dot" />REC</span>
          </div>
          <div className="cog-report-hud is-dim" aria-hidden="true">
            <span>{r.timestamp}</span>
            <span>▶ PLAY</span>
          </div>
        </header>

        <dl className="cog-report-fields">
          {fields.map(([label, value]) => (
            <div key={label} className="cog-report-field">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div className="cog-report-field is-wide">
            <dt>Carried out</dt>
            <dd>
              {r.items.length
                ? r.items.map((label, i) => (
                    <span key={label} className="cog-report-item">
                      <span aria-hidden="true">{r.itemGlyphs[i]}</span> {label}
                    </span>
                  ))
                : "nothing — the store kept the change"}
            </dd>
          </div>
        </dl>

        <div className="cog-report-block">
          <p className="cog-report-block-label">Weirdest moment on tape</p>
          <p className="cog-report-weird">“{r.weirdest}”</p>
        </div>
        <div className="cog-report-block">
          <p className="cog-report-block-label">Manager's note</p>
          <p className="cog-report-note">“{r.managerNote}”</p>
        </div>

        {r.promotion && (
          <div className="cog-report-promo" role="status">
            <p className="cog-report-promo-head">✦ PROMOTED — {r.promotion.name} ✦</p>
            <p className="cog-report-promo-line">{r.promotion.unlock}</p>
            <p className="cog-report-promo-pa">PA: “CONGRATULATIONS TO OUR NEW {r.promotion.name.toUpperCase()}. THE STORE IS PROUD. THE STORE IS ALSO WATCHING.”</p>
          </div>
        )}

        {r.paycheck && (
          <div className="cog-report-pay">
            <p className="cog-report-block-label">Pay stub — Day {r.day || 1} · {r.paycheck.rankName}</p>
            <dl className="cog-pay-rows">
              <div><dt>{r.paycheck.hours.toFixed(2)} hrs × ${r.paycheck.rate.toFixed(2)}</dt><dd>${r.paycheck.base.toFixed(2)}</dd></div>
              <div><dt>Task bonuses ({r.paycheck.tasks} × $4.00)</dt><dd>${r.paycheck.taskBonus.toFixed(2)}</dd></div>
              <div><dt>Customer tips ({r.paycheck.customers} customers)</dt><dd>${r.paycheck.tips.toFixed(2)}</dd></div>
              {r.paycheck.deductions.map((d) => (
                <div key={d.label}><dt>{d.label}{d.note ? ` (${d.note})` : ""}</dt><dd>{d.amount === 0 ? "$0.00" : `−$${Math.abs(d.amount).toFixed(2)}`}</dd></div>
              ))}
              <div className="is-net"><dt>NET PAY</dt><dd>${r.paycheck.net.toFixed(2)}</dd></div>
              <div><dt>Wallet balance</dt><dd>${(r.wallet || 0).toFixed(2)}</dd></div>
            </dl>
          </div>
        )}

        <div className="cog-report-strip" aria-label={`Endings collected: ${endings.length} of ${ENDING_ORDER.length}`}>
          <p className="cog-report-strip-label">Endings collected {endings.length}/{ENDING_ORDER.length}</p>
          <div className="cog-report-strip-row">
            {ENDING_ORDER.map((id) => {
              const found = endings.includes(id);
              return (
                <span key={id} className={`cog-report-chip${found ? " is-found" : ""}`} title={found ? ENDINGS[id].title : "not yet found"}>
                  <span aria-hidden="true">{found ? ENDINGS[id].glyph : "?"}</span>
                  <span className="cog-report-chip-name">{found ? ENDINGS[id].title.replace(/^ENDING — /, "") : "?????"}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="cog-report-actions">
        <button type="button" className="cog-btn is-gold cog-report-btn" onClick={savePng}>
          ⬇ Save card
        </button>
        <button type="button" className="cog-btn cog-report-btn" onClick={copyReport}>
          ⧉ Copy report
        </button>
        {canShare && (
          <button type="button" className="cog-btn cog-report-btn" onClick={shareReport}>
            ↗ Share
          </button>
        )}
      </div>
      {status && (
        <p className="cog-report-status" role="status" aria-live="polite">
          {status}
        </p>
      )}
    </section>
  );
}
