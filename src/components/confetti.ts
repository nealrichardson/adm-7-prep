const PIECES = 90;
const SECONDS = 2.8;
const COLORS = ["#4f46e5", "#15803d", "#f59e0b", "#ec4899", "#0ea5e9"];

/** One burst of confetti falling over the page, on a canvas that ignores clicks and removes itself. */
export function confetti(): void {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  const scale = window.devicePixelRatio || 1;
  canvas.className = "confetti";
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.scale(scale, scale);

  const pieces = Array.from({ length: PIECES }, (_, i) => ({
    x: Math.random() * width,
    // Start above the screen, at different heights, and all be past the bottom by the end.
    y: -20 - Math.random() * height * 0.5,
    fall: (height * 1.6) / SECONDS,
    sway: 10 + Math.random() * 25,
    phase: Math.random() * Math.PI * 2,
    size: 6 + Math.random() * 6,
    color: COLORS[i % COLORS.length]!,
  }));

  document.body.append(canvas);
  const start = performance.now();
  const draw = (now: number) => {
    const t = Math.max(0, now - start) / 1000;
    if (t >= SECONDS) {
      canvas.remove();
      return;
    }
    ctx.clearRect(0, 0, width, height);
    for (const p of pieces) {
      const turn = p.phase + t * 4;
      ctx.save();
      ctx.translate(p.x + Math.sin(turn) * p.sway, p.y + p.fall * t);
      ctx.rotate(turn);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}
