// ============================================================
// GLITCH SERPENT — "Cosmic Serpent: Snack Run"
// Mikachu's cosmic snake, Dec 17, 2026: "a cosmic snake
// kinda game simple but w a mika twist lol."
//
// You are a little Glitch-serpent crossing the starfield,
// eating stars and pudding cups. Moons (☾) slow time —
// Moon XVIII provides. Luna's gold badge drifts by now
// and then; grab it and she approves (audibly). The board
// edges are portals; your tail and the void rifts are not.
// Score tiers borrow The Check Out's ladder: Whisper →
// Bloodlight → Oblivion, and the rifts open as you climb.
//
// In-world home: the serpent shrine in the Cosmic Chaos
// Shop. Shareable at /apps/glitch-serpent. Best score +
// run count persist on-device; first run and tier-ups
// record discoveries in the profile save.
//
// Tuning + copy live in src/data/glitchSerpent.js.
// ============================================================
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PixelIcon from "../components/PixelIcon.jsx";
import { useSave } from "../save/SaveContext.jsx";
import {
  bark,
  discoveryChime,
  iconBlip,
  serpentEat,
  serpentMoon,
  serpentOver,
  serpentTier,
  uiClick,
} from "../audio/sound.js";
import {
  BOARD,
  LINES,
  SERPENT_DISCOVERIES,
  SERPENT_SAVE_KEY,
  SNACKS,
  SPEED,
  pickLine,
  tierForScore,
} from "../data/glitchSerpent.js";
import "./GlitchSerpent.css";

const { cols: COLS, rows: ROWS, cell: CELL } = BOARD;
const W = COLS * CELL;
const H = ROWS * CELL;

const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

function loadSerpentSave() {
  try {
    const raw = window.localStorage.getItem(SERPENT_SAVE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") {
      return { best: 0, games: 0, bestTier: "whisper", badges: 0 };
    }
    return {
      best: Number.isFinite(parsed.best) ? Math.max(0, Math.floor(parsed.best)) : 0,
      games: Number.isFinite(parsed.games) ? Math.max(0, Math.floor(parsed.games)) : 0,
      bestTier: typeof parsed.bestTier === "string" ? parsed.bestTier : "whisper",
      badges: Number.isFinite(parsed.badges) ? Math.max(0, Math.floor(parsed.badges)) : 0,
    };
  } catch {
    return { best: 0, games: 0, bestTier: "whisper", badges: 0 };
  }
}

function writeSerpentSave(next) {
  try {
    window.localStorage.setItem(SERPENT_SAVE_KEY, JSON.stringify(next));
  } catch {
    /* private mode — the serpent just won't remember */
  }
}

function freshGame() {
  const midY = Math.floor(ROWS / 2);
  return {
    snake: [
      { x: 6, y: midY },
      { x: 5, y: midY },
      { x: 4, y: midY },
    ],
    dir: DIRS.right,
    queuedDir: null,
    growBy: 0,
    score: 0,
    snacksEaten: 0,
    tierId: "whisper",
    rifts: [],
    snack: null, // the staple: star or pudding cup
    moon: null, // { x, y, expiresAt }
    badge: null, // { x, y, expiresAt }
    slowUntil: 0,
    particles: [],
    shakeUntil: 0,
    diedBy: null,
  };
}

function cellKey(c) {
  return `${c.x},${c.y}`;
}

function freeCell(game) {
  const taken = new Set(game.snake.map(cellKey));
  game.rifts.forEach((r) => taken.add(cellKey(r)));
  [game.snack, game.moon, game.badge].forEach((s) => {
    if (s) taken.add(cellKey(s));
  });
  for (let tries = 0; tries < 200; tries++) {
    const c = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
    if (!taken.has(cellKey(c))) return c;
  }
  return null;
}

function spawnSnack(game) {
  const c = freeCell(game);
  if (!c) return;
  const next = game.snacksEaten + 1;
  const kind = next % SNACKS.pudding.every === 0 ? "pudding" : "star";
  game.snack = { ...c, kind };
}

function spawnRifts(game, count) {
  const head = game.snake[0];
  while (game.rifts.length < count) {
    const c = freeCell(game);
    if (!c) break;
    // Never open a rift right in the serpent's face.
    const dist = Math.abs(c.x - head.x) + Math.abs(c.y - head.y);
    if (dist < 4) continue;
    game.rifts.push(c);
  }
}

// ---------- pixel drawing ----------

function makeStarfield() {
  const stars = [];
  for (let i = 0; i < 90; i++) {
    stars.push({
      x: Math.random() * W,
      y: Math.random() * H,
      s: Math.random() < 0.2 ? 3 : 2,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.25,
    });
  }
  return stars;
}

function drawStarSnack(ctx, x, y, t) {
  const cx = x * CELL + CELL / 2;
  const cy = y * CELL + CELL / 2;
  const r = 7 + Math.sin(t / 180) * 1.2;
  ctx.fillStyle = "#ffd94d";
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r * 0.32, cy - r * 0.32);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx + r * 0.32, cy + r * 0.32);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r * 0.32, cy + r * 0.32);
  ctx.lineTo(cx - r, cy);
  ctx.lineTo(cx - r * 0.32, cy - r * 0.32);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff3c4";
  ctx.fillRect(cx - 1.5, cy - 1.5, 3, 3);
}

function drawPudding(ctx, x, y) {
  const px = x * CELL;
  const py = y * CELL;
  // cup
  ctx.fillStyle = "#f5e6c8";
  ctx.fillRect(px + 4, py + 8, 12, 9);
  ctx.fillStyle = "#d9c49a";
  ctx.fillRect(px + 4, py + 14, 12, 3);
  // pudding top + cherry
  ctx.fillStyle = "#7a4a21";
  ctx.fillRect(px + 5, py + 6, 10, 3);
  ctx.fillStyle = "#ff4f6d";
  ctx.fillRect(px + 8, py + 3, 4, 4);
  ctx.fillStyle = "#2ee6a8";
  ctx.fillRect(px + 11, py + 2, 3, 2);
}

function drawMoon(ctx, x, y, t) {
  const cx = x * CELL + CELL / 2;
  const cy = y * CELL + CELL / 2;
  const glow = 0.5 + Math.sin(t / 240) * 0.2;
  ctx.fillStyle = `rgba(201, 167, 255, ${glow * 0.35})`;
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8dcff";
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#160a2e";
  ctx.beginPath();
  ctx.arc(cx + 3.5, cy - 2, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawBadge(ctx, x, y, t) {
  const cx = x * CELL + CELL / 2;
  const cy = y * CELL + CELL / 2;
  const pulse = 1 + Math.sin(t / 150) * 0.08;
  ctx.fillStyle = "rgba(255, 217, 77, 0.25)";
  ctx.beginPath();
  ctx.arc(cx, cy, 11 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffd94d";
  ctx.beginPath();
  ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#8a6a00";
  ctx.beginPath();
  ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
  ctx.fill();
  // paw print, because Luna
  ctx.fillStyle = "#ffd94d";
  ctx.fillRect(cx - 2, cy - 1, 4, 3);
  ctx.fillRect(cx - 4, cy - 3, 2, 2);
  ctx.fillRect(cx - 1, cy - 4, 2, 2);
  ctx.fillRect(cx + 2, cy - 3, 2, 2);
}

function drawRift(ctx, x, y, t) {
  const px = x * CELL;
  const py = y * CELL;
  const jitter = Math.floor(t / 90) % 2 === 0 ? 1 : -1;
  ctx.fillStyle = "#0a0518";
  ctx.fillRect(px + 1, py + 1, CELL - 2, CELL - 2);
  ctx.fillStyle = "rgba(255, 79, 216, 0.8)";
  ctx.fillRect(px + 2 + jitter, py + 4, 8, 3);
  ctx.fillRect(px + 8 - jitter, py + 11, 9, 3);
  ctx.fillStyle = "rgba(46, 230, 168, 0.8)";
  ctx.fillRect(px + 5 - jitter, py + 7, 7, 2);
  ctx.fillRect(px + 3 + jitter, py + 15, 6, 2);
  ctx.strokeStyle = "#9b4dff";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(px + 1.5, py + 1.5, CELL - 3, CELL - 3);
}

export default function GlitchSerpent() {
  const { profile, recordWorldDiscovery } = useSave();
  const canvasRef = useRef(null);
  const gameRef = useRef(freshGame());
  const starsRef = useRef(makeStarfield());
  const rafRef = useRef(0);
  const lastTickRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const [phase, setPhase] = useState("ready"); // ready | playing | paused | over
  const phaseRef = useRef("ready");
  phaseRef.current = phase;

  const [hud, setHud] = useState({ score: 0, tier: "Whisper", tierColor: "#c9a7ff", length: 3 });
  const [message, setMessage] = useState(LINES.intro);
  const [save, setSave] = useState(loadSerpentSave);
  const [isNewBest, setIsNewBest] = useState(false);
  const [slowActive, setSlowActive] = useState(false);

  const syncHud = useCallback(() => {
    const g = gameRef.current;
    const tier = tierForScore(g.score);
    setHud({
      score: g.score,
      tier: tier.label,
      tierColor: tier.color,
      length: g.snake.length,
    });
    setSlowActive(performance.now() < g.slowUntil);
  }, []);

  const endGame = useCallback(
    (diedBy) => {
      const g = gameRef.current;
      g.diedBy = diedBy;
      if (!reducedMotionRef.current) g.shakeUntil = performance.now() + 180;
      serpentOver();
      setPhase("over");
      setMessage(diedBy === "rift" ? LINES.gameOverRift : LINES.gameOver);
      setSave((prev) => {
        const tier = tierForScore(g.score);
        const tierRank = { whisper: 0, bloodlight: 1, oblivion: 2 };
        const next = {
          best: Math.max(prev.best, g.score),
          games: prev.games + 1,
          bestTier:
            tierRank[tier.id] > tierRank[prev.bestTier] ? tier.id : prev.bestTier,
          badges: prev.badges + (g.badgesThisRun || 0),
        };
        setIsNewBest(g.score > prev.best && prev.games > 0);
        writeSerpentSave(next);
        return next;
      });
    },
    []
  );

  const step = useCallback(() => {
    const g = gameRef.current;
    const now = performance.now();

    if (g.queuedDir) {
      g.dir = g.queuedDir;
      g.queuedDir = null;
    }

    const head = g.snake[0];
    const nextHead = {
      x: (head.x + g.dir.x + COLS) % COLS,
      y: (head.y + g.dir.y + ROWS) % ROWS,
    };

    // Rift check — the void does not negotiate.
    if (g.rifts.some((r) => r.x === nextHead.x && r.y === nextHead.y)) {
      endGame("rift");
      return;
    }

    // Tail check: the last cell vacates unless we're growing.
    const bodyToCheck = g.growBy > 0 ? g.snake : g.snake.slice(0, -1);
    if (bodyToCheck.some((s) => s.x === nextHead.x && s.y === nextHead.y)) {
      endGame("tail");
      return;
    }

    g.snake.unshift(nextHead);
    if (g.growBy > 0) {
      g.growBy -= 1;
    } else {
      g.snake.pop();
    }

    // Sparkle trail off the tail (skipped under reduced motion).
    if (!reducedMotionRef.current && Math.random() < 0.5) {
      const tail = g.snake[g.snake.length - 1];
      g.particles.push({
        x: tail.x * CELL + CELL / 2,
        y: tail.y * CELL + CELL / 2,
        life: 1,
        gold: Math.random() < 0.4,
      });
    }

    const eatBurst = (cell) => {
      if (reducedMotionRef.current) return;
      for (let i = 0; i < 8; i++) {
        g.particles.push({
          x: cell.x * CELL + CELL / 2 + (Math.random() - 0.5) * 14,
          y: cell.y * CELL + CELL / 2 + (Math.random() - 0.5) * 14,
          life: 1,
          gold: Math.random() < 0.6,
        });
      }
    };

    const applyScore = (points) => {
      g.score += points;
      const tier = tierForScore(g.score);
      if (tier.id !== g.tierId) {
        g.tierId = tier.id;
        spawnRifts(g, tier.rifts);
        serpentTier();
        setMessage(LINES.tierUp(tier));
        const discoveryId =
          tier.id === "bloodlight"
            ? SERPENT_DISCOVERIES.bloodlight
            : tier.id === "oblivion"
              ? SERPENT_DISCOVERIES.oblivion
              : null;
        if (discoveryId && recordWorldDiscovery(discoveryId)) {
          discoveryChime();
        }
      }
    };

    // Staple snack (star / pudding cup).
    if (g.snack && nextHead.x === g.snack.x && nextHead.y === g.snack.y) {
      const def = SNACKS[g.snack.kind];
      g.snacksEaten += 1;
      g.growBy += def.grow;
      eatBurst(g.snack);
      serpentEat(g.snack.kind === "pudding");
      setMessage(
        g.snack.kind === "pudding" ? pickLine(LINES.eatPudding) : pickLine(LINES.eatStar)
      );
      applyScore(def.points);
      spawnSnack(g);
      // Timed treats drift in on their cadence.
      if (!g.moon && g.snacksEaten % SNACKS.moon.every === 0) {
        const c = freeCell(g);
        if (c) g.moon = { ...c, expiresAt: now + SNACKS.moon.lastsMs };
      }
      if (!g.badge && g.snacksEaten % SNACKS.badge.every === 0) {
        const c = freeCell(g);
        if (c) g.badge = { ...c, expiresAt: now + SNACKS.badge.lastsMs };
      }
    }

    // Moon XVIII — slow-mo blessing.
    if (g.moon && nextHead.x === g.moon.x && nextHead.y === g.moon.y) {
      eatBurst(g.moon);
      g.growBy += SNACKS.moon.grow;
      g.slowUntil = now + SPEED.moonSlowMs;
      serpentMoon();
      setMessage(LINES.eatMoon);
      applyScore(SNACKS.moon.points);
      g.moon = null;
    }

    // Luna's badge — rare, judged, approved.
    if (g.badge && nextHead.x === g.badge.x && nextHead.y === g.badge.y) {
      eatBurst(g.badge);
      g.badgesThisRun = (g.badgesThisRun || 0) + 1;
      bark();
      setMessage(LINES.eatBadge);
      applyScore(SNACKS.badge.points);
      g.badge = null;
    }

    // Timed treats drift off.
    if (g.moon && now > g.moon.expiresAt) g.moon = null;
    if (g.badge && now > g.badge.expiresAt) g.badge = null;

    syncHud();
  }, [endGame, recordWorldDiscovery, syncHud]);

  const draw = useCallback((t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const g = gameRef.current;

    ctx.save();
    if (t < g.shakeUntil) {
      ctx.translate((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5);
    }

    // Starfield void.
    ctx.fillStyle = "#160a2e";
    ctx.fillRect(0, 0, W, H);
    starsRef.current.forEach((s) => {
      const tw = 0.45 + Math.sin(t / 600 + s.phase) * 0.35;
      ctx.fillStyle = s.gold
        ? `rgba(255, 217, 77, ${tw})`
        : `rgba(232, 220, 255, ${tw})`;
      ctx.fillRect(s.x, s.y, s.s, s.s);
    });

    // Faint dithered grid.
    ctx.fillStyle = "rgba(155, 77, 255, 0.07)";
    for (let x = 0; x < COLS; x++) {
      for (let y = 0; y < ROWS; y++) {
        if ((x + y) % 2 === 0) ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    }

    // Moon-slow wash.
    if (t < g.slowUntil) {
      ctx.fillStyle = "rgba(201, 167, 255, 0.10)";
      ctx.fillRect(0, 0, W, H);
    }

    g.rifts.forEach((r) => drawRift(ctx, r.x, r.y, t));
    if (g.snack) {
      if (g.snack.kind === "pudding") drawPudding(ctx, g.snack.x, g.snack.y);
      else drawStarSnack(ctx, g.snack.x, g.snack.y, t);
    }
    if (g.moon) drawMoon(ctx, g.moon.x, g.moon.y, t);
    if (g.badge) drawBadge(ctx, g.badge.x, g.badge.y, t);

    // The serpent: purple body, gold-flecked, sigil head.
    g.snake.forEach((seg, i) => {
      const px = seg.x * CELL;
      const py = seg.y * CELL;
      if (i === 0) {
        ctx.fillStyle = "#9b4dff";
        ctx.fillRect(px + 1, py + 1, CELL - 2, CELL - 2);
        ctx.fillStyle = "#c9a7ff";
        ctx.fillRect(px + 1, py + 1, CELL - 2, 5);
        // eyes look where it's going
        const ex = g.dir.x * 3;
        const ey = g.dir.y * 3;
        ctx.fillStyle = "#160a2e";
        ctx.fillRect(px + 5 + ex, py + 6 + ey, 3, 3);
        ctx.fillRect(px + 12 + ex, py + 6 + ey, 3, 3);
        // tiny gold sigil on the brow
        ctx.fillStyle = "#ffd94d";
        ctx.fillRect(px + 9, py + 2, 2, 2);
      } else {
        ctx.fillStyle = i % 2 === 0 ? "#7b2ff7" : "#8f45ff";
        const inset = Math.min(2 + i * 0.15, 4);
        ctx.fillRect(px + inset, py + inset, CELL - inset * 2, CELL - inset * 2);
        if (i % 3 === 0) {
          ctx.fillStyle = "rgba(255, 217, 77, 0.85)";
          ctx.fillRect(px + 9, py + 9, 2, 2);
        }
      }
    });

    // Sparkle particles.
    g.particles = g.particles.filter((p) => p.life > 0);
    g.particles.forEach((p) => {
      p.life -= 0.04;
      p.y -= 0.4;
      ctx.fillStyle = p.gold
        ? `rgba(255, 217, 77, ${Math.max(p.life, 0)})`
        : `rgba(201, 167, 255, ${Math.max(p.life, 0)})`;
      ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
    });

    ctx.restore();
  }, []);

  // Main loop: rAF renders, logic ticks on its own clock.
  useEffect(() => {
    reducedMotionRef.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loop = (t) => {
      if (phaseRef.current === "playing") {
        const g = gameRef.current;
        const base = Math.max(
          SPEED.minMs,
          SPEED.startMs - g.snacksEaten * SPEED.stepMs
        );
        const interval = t < g.slowUntil ? base * SPEED.moonSlowFactor : base;
        if (t - lastTickRef.current >= interval) {
          lastTickRef.current = t;
          step();
        }
      }
      draw(t);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw, step]);

  const startGame = useCallback(() => {
    const g = freshGame();
    gameRef.current = g;
    spawnSnack(g);
    setIsNewBest(false);
    setMessage(LINES.intro);
    setPhase("playing");
    lastTickRef.current = performance.now();
    syncHud();
    if (recordWorldDiscovery(SERPENT_DISCOVERIES.firstRun)) {
      discoveryChime();
    }
  }, [recordWorldDiscovery, syncHud]);

  const togglePause = useCallback(() => {
    if (phaseRef.current === "playing") {
      setPhase("paused");
      setMessage(LINES.paused);
    } else if (phaseRef.current === "paused") {
      setPhase("playing");
      lastTickRef.current = performance.now();
    }
  }, []);

  const setDirection = useCallback((name) => {
    const g = gameRef.current;
    const next = DIRS[name];
    if (!next) return;
    const current = g.queuedDir || g.dir;
    // No 180° turns into your own neck.
    if (next.x === -current.x && next.y === -current.y) return;
    if (next.x === current.x && next.y === current.y) return;
    g.queuedDir = next;
  }, []);

  // Keyboard controls.
  useEffect(() => {
    const onKey = (e) => {
      const key = e.key.toLowerCase();
      const map = {
        arrowup: "up",
        w: "up",
        arrowdown: "down",
        s: "down",
        arrowleft: "left",
        a: "left",
        arrowright: "right",
        d: "right",
      };
      if (map[key]) {
        if (phaseRef.current === "playing" || phaseRef.current === "paused") {
          e.preventDefault();
        }
        if (phaseRef.current === "playing") setDirection(map[key]);
        return;
      }
      if (key === " " || key === "enter") {
        const p = phaseRef.current;
        if (p === "ready" || p === "over") {
          e.preventDefault();
          startGame();
        } else if (p === "playing" || p === "paused") {
          e.preventDefault();
          togglePause();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDirection, startGame, togglePause]);

  // Touch: swipe to steer, tap to pause/resume.
  const touchRef = useRef(null);
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY, at: performance.now() };
  };
  const onTouchEnd = (e) => {
    const start = touchRef.current;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) {
      setDirection(
        Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up"
      );
    } else if (performance.now() - start.at < 300) {
      if (phaseRef.current === "playing" || phaseRef.current === "paused") {
        togglePause();
      }
    }
    touchRef.current = null;
  };

  const g = gameRef.current;
  const finalScore = phase === "over" ? g.score : 0;

  return (
    <div className="gs-page">
      <header className="gs-hero">
        <p className="gs-kicker">the cosmic chaos shop presents</p>
        <h1 className="gs-title">{LINES.title}</h1>
        <p className="gs-subtitle">{LINES.subtitle}</p>
        {profile && (
          <p className="gs-for">
            snack run for {profile.sigil} {profile.name}
          </p>
        )}
      </header>

      <div className="gs-hud" role="status" aria-label="Serpent status">
        <span className="gs-hud-item">
          score <strong>{hud.score}</strong>
        </span>
        <span className="gs-hud-item">
          best <strong>{Math.max(save.best, hud.score)}</strong>
        </span>
        <span
          className="gs-hud-item gs-tier"
          style={{ "--tier-color": hud.tierColor }}
        >
          ✦ {hud.tier}
        </span>
        <span className="gs-hud-item">
          length <strong>{hud.length}</strong>
        </span>
        {slowActive && phase === "playing" && (
          <span className="gs-hud-item gs-slow">☾ moon-slow</span>
        )}
      </div>

      <div className="gs-stage">
        <canvas
          ref={canvasRef}
          className="gs-canvas"
          width={W}
          height={H}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-label="Glitch Serpent game board"
        />

        {phase === "ready" && (
          <div className="gs-overlay">
            <PixelIcon glyph="serpent" size={44} />
            <p className="gs-overlay-text">{LINES.intro}</p>
            <button
              type="button"
              className="gs-btn is-gold"
              onClick={() => {
                iconBlip();
                startGame();
              }}
            >
              {LINES.start}
            </button>
            {save.games > 0 && (
              <p className="gs-overlay-note">
                best {save.best} · {save.games} run{save.games === 1 ? "" : "s"} ·
                badges earned {save.badges}
              </p>
            )}
          </div>
        )}

        {phase === "paused" && (
          <div className="gs-overlay">
            <p className="gs-overlay-title">paused</p>
            <p className="gs-overlay-text">{LINES.paused}</p>
            <button
              type="button"
              className="gs-btn is-gold"
              onClick={() => {
                uiClick();
                togglePause();
              }}
            >
              {LINES.resume}
            </button>
          </div>
        )}

        {phase === "over" && (
          <div className="gs-overlay">
            <p className="gs-overlay-title">snack run over</p>
            <p className="gs-overlay-score">
              {finalScore} <span>points</span>
            </p>
            {isNewBest && <p className="gs-newbest">{LINES.newBest}</p>}
            <p className="gs-overlay-text">
              {g.diedBy === "rift" ? LINES.gameOverRift : LINES.gameOver}
            </p>
            <button
              type="button"
              className="gs-btn is-gold"
              onClick={() => {
                iconBlip();
                startGame();
              }}
            >
              {LINES.restart}
            </button>
          </div>
        )}
      </div>

      <p className="gs-message" role="status">
        {message}
      </p>

      <div className="gs-controls">
        {phase === "playing" || phase === "paused" ? (
          <button
            type="button"
            className="gs-btn"
            onClick={() => {
              uiClick();
              togglePause();
            }}
          >
            {phase === "paused" ? "▶ resume" : "⏸ pause"}
          </button>
        ) : (
          <button
            type="button"
            className="gs-btn"
            onClick={() => {
              iconBlip();
              startGame();
            }}
          >
            {phase === "over" ? LINES.restart : LINES.start}
          </button>
        )}

        <div className="gs-dpad" aria-label="Direction pad">
          <span />
          <button
            type="button"
            className="gs-dpad-btn"
            aria-label="Slither up"
            onClick={() => setDirection("up")}
          >
            ▲
          </button>
          <span />
          <button
            type="button"
            className="gs-dpad-btn"
            aria-label="Slither left"
            onClick={() => setDirection("left")}
          >
            ◀
          </button>
          <button
            type="button"
            className="gs-dpad-btn"
            aria-label="Slither down"
            onClick={() => setDirection("down")}
          >
            ▼
          </button>
          <button
            type="button"
            className="gs-dpad-btn"
            aria-label="Slither right"
            onClick={() => setDirection("right")}
          >
            ▶
          </button>
        </div>
      </div>

      <footer className="gs-foot">
        <p className="gs-how">{LINES.controls}</p>
        <p className="gs-legend">
          <span>✦ star +1</span>
          <span>🍮 pudding +2</span>
          <span>☾ moon +3, slows time</span>
          <span>🐾 Luna's badge +5</span>
          <span>▦ void rift = death</span>
        </p>
        <p className="gs-back">
          the serpent shrine lives in the{" "}
          <Link to="/shop" onClick={uiClick}>
            Cosmic Chaos Shop
          </Link>{" "}
          — Kat feeds it. probably.
        </p>
      </footer>
    </div>
  );
}
