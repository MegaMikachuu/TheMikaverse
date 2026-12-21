import { useEffect, useRef } from "react";

// Digital rain in Mikachu's colors — purple, gold, emerald, pink.
// Falling glyphs from her mind: katakana-ish pixels, stars, digits.
// Canvas-based; static fallback under prefers-reduced-motion.
const GLYPHS = "ﾐｶﾊﾞｰｽｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789✦★☾";
const COLORS = ["#b98cff", "#7b2ff7", "#ffd94d", "#2ee6a8", "#ff4fd8"];

export default function DigitalRain({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let drops = [];
    // Glyph size doubles as the performance cap: bigger
    // glyphs on phones (fewer columns to paint) and on
    // very wide screens (column count stays bounded).
    let FONT = 18;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      FONT = canvas.width < 600 ? 24 : canvas.width > 2600 ? 22 : 18;
      const cols = Math.max(1, Math.floor(canvas.width / FONT));
      drops = Array.from({ length: cols }, () =>
        Math.floor(Math.random() * (canvas.height / FONT))
      );
    }

    function drawStatic() {
      ctx.fillStyle = "#05020d";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${FONT}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        ctx.fillStyle = COLORS[i % COLORS.length];
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        ctx.fillText(ch, i * FONT, drops[i] * FONT);
      }
    }

    function draw() {
      ctx.fillStyle = "rgba(5, 2, 13, 0.16)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${FONT}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * FONT;
        const y = drops[i] * FONT;
        // bright head glyph, colored trail behind it
        ctx.fillStyle = "#fff7d6";
        ctx.fillText(ch, x, y);
        ctx.fillStyle = COLORS[i % COLORS.length];
        const trail = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        ctx.fillText(trail, x, y - FONT);
        if (y > canvas.height && Math.random() > 0.976) drops[i] = 0;
        drops[i] += 1;
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    if (reduced) {
      drawStatic();
    } else {
      ctx.fillStyle = "#05020d";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`digital-rain ${className}`}
      aria-hidden="true"
    />
  );
}
