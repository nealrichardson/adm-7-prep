import { Canvas, DIRS, FILL, FONT, GRID, GRID_DARK, INK, STROKE, fmt, isMultiple, labelStep, textWidth, ticks } from "./canvas";
import type { PlaneSpec, XY } from "./types";

/** The part of the line through a and b that is inside the box (from a on, for a ray), or null. */
export function clipLine(a: XY, b: XY, [x0, x1]: readonly [number, number], [y0, y1]: readonly [number, number], ray = false): [XY, XY] | null {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  if (dx === 0 && dy === 0) throw new Error("a line needs two different points");
  let [lo, hi] = [ray ? 0 : -Infinity, Infinity];
  for (const [p, d, min, max] of [[a[0], dx, x0, x1], [a[1], dy, y0, y1]] as const) {
    if (d === 0) {
      if (p < min || p > max) return null;
      continue;
    }
    const [s, t] = [(min - p) / d, (max - p) / d];
    lo = Math.max(lo, Math.min(s, t));
    hi = Math.min(hi, Math.max(s, t));
  }
  return lo < hi ? [[a[0] + lo * dx, a[1] + lo * dy], [a[0] + hi * dx, a[1] + hi * dy]] : null;
}

export function drawPlane(s: PlaneSpec): Canvas {
  const c = new Canvas();
  const [[x0, x1], [y0, y1]] = [s.x, s.y];
  const [sx, sy] = typeof s.step === "object" ? s.step : [s.step ?? 1, s.step ?? 1];
  for (const [min, brk, name] of [[x0, s.breakX, "x"], [y0, s.breakY, "y"]] as const) {
    if (min > 0 && !brk) throw new Error(`the ${name}-axis starts at ${min}, so it needs break${name.toUpperCase()}`);
    if (min <= 0 && brk) throw new Error(`the ${name}-axis includes 0, so it can't have a break`);
  }
  const plain = !s.xLabel && !s.yLabel;
  const W = s.small ? 190 : 270;
  const ux = W / (x1 - x0);
  const uy = plain || s.noAxes ? ux : (W * 0.8) / (y1 - y0);
  const H = uy * (y1 - y0);
  if (H > 400) throw new Error("the grid is too tall; use a wider x range");
  const X = (x: number) => (x - x0) * ux;
  const Y = (y: number) => H - (y - y0) * uy;
  const P = ([x, y]: XY): XY => [X(x), Y(y)];
  const inside = ([x, y]: XY) => {
    if (x < x0 - 1e-9 || x > x1 + 1e-9 || y < y0 - 1e-9 || y > y1 + 1e-9) throw new Error(`(${x}, ${y}) is off the grid`);
    return P([x, y]);
  };
  const [tx, ty] = [ticks(x0, x1, sx), ticks(y0, y1, sy)];
  if (sx * ux < 5 || sy * uy < 5) throw new Error("the grid lines are too close; use a bigger step");

  const grid = { color: s.noAxes ? GRID_DARK : GRID, width: 1 };
  for (const x of tx) c.line([X(x), 0], [X(x), H], grid);
  for (const y of ty) c.line([0, Y(y)], [W, Y(y)], grid);

  // Shapes go under the axes' numbers; points and lines go on top.
  for (const p of s.polygons ?? []) {
    const color = p.color ?? 1;
    c.poly(p.points.map(inside), { color: STROKE[color], fill: FILL[color], width: 2, dashed: p.dashed, closed: true });
  }

  // Axes cross at 0 when they can, otherwise at the bottom left. A break adds room for the zigzag.
  const [ax, ay] = [X(Math.min(Math.max(0, x0), x1)), Y(Math.min(Math.max(0, y0), y1))];
  const [gapX, gapY] = [s.breakX ? 18 : 0, s.breakY ? 18 : 0];
  const zig = (vertical: boolean) => {
    const pts = [[0, 0], [0, 3], [-4, 6], [4, 11], [0, 14], [0, 18]].map(([a, b]): XY => (vertical ? [ax - gapX + a!, H + b!] : [-b!, H + gapY + a!]));
    c.poly(pts, { width: 1.5 });
  };
  const [axisY, axisX] = [ay + gapY, ax - gapX];
  const over = 11;
  if (!s.noAxes) {
    c.line([x0 < 0 ? -over : 0, axisY], [W + over, axisY], { width: 1.5 });
    c.arrow([0, axisY], [W + over + 2, axisY]);
    if (x0 < 0) c.arrow([W, axisY], [-over - 2, axisY]);
    c.line([axisX, y0 < 0 ? H + over : H], [axisX, -over], { width: 1.5 });
    c.arrow([axisX, H], [axisX, -over - 2]);
    if (y0 < 0) c.arrow([axisX, 0], [axisX, H + over + 2]);
  }
  if (s.breakY) zig(true);
  if (s.breakX) zig(false);

  let leftEdge = axisX;
  if (!s.noNumbers && !s.noAxes) {
    const size = s.small ? 10.5 : 11.5;
    const widest = Math.max(textWidth(fmt(x0), size), textWidth(fmt(x1), size));
    // With both axes through the middle, the 0 would sit on the crossing, and the first numbers need room beside it.
    const crossing = x0 < 0 && y0 < 0;
    const [lx, ly] = s.labelEvery ?? [labelStep(sx, ux, widest + 6), labelStep(sy, uy, crossing ? 22 : size + 4)];
    for (const x of tx) {
      if (!isMultiple(x - (s.breakX ? x0 : 0), lx) || (x === 0 && (crossing || x0 < 0))) continue;
      c.text([X(x), axisY + size * 0.5 + 5], fmt(x), { size });
    }
    for (const y of ty) {
      if (!isMultiple(y - (s.breakY ? y0 : 0), ly) || (y === 0 && (crossing || y0 < 0))) continue;
      if (y === 0 && x0 === 0) continue; // the x-axis's 0 is already in this corner
      c.text([axisX - 5, Y(y)], fmt(y), { anchor: "end", size });
      leftEdge = Math.min(leftEdge, axisX - 5 - textWidth(fmt(y), size));
    }
  }
  if (plain && !s.noAxes) {
    c.text([W + over + 9, axisY], "x");
    c.text([axisX, -over - 11], "y");
  }
  const below = Math.max(H, axisY) + (s.noNumbers || s.noAxes ? 14 : 28) + (y0 < 0 ? 6 : 0);
  if (s.xLabel) c.text([W / 2, below], s.xLabel, { bold: true, size: 12 });
  if (s.yLabel) c.text([Math.min(leftEdge, 0) - 12, H / 2], s.yLabel, { bold: true, size: 12, turn: true });
  if (s.title) c.text([W / 2, -over - (plain ? 27 : 13)], s.title, { bold: true });

  for (const e of s.ellipses ?? []) {
    inside([e.center[0] - e.rx, e.center[1] - e.ry]);
    inside([e.center[0] + e.rx, e.center[1] + e.ry]);
    c.ellipse(P(e.center), e.rx * ux, e.ry * uy, { color: STROKE[e.color ?? 1], width: 2.2 });
  }
  for (const l of s.lines ?? []) {
    const cut = clipLine(l.through[0], l.through[1], s.x, s.y, l.ray);
    if (!cut) throw new Error("a line misses the grid");
    const [a, b] = cut.map(P) as [XY, XY];
    const color = STROKE[l.color ?? 1];
    c.line(a, b, { color, width: 2.2, dashed: l.dashed });
    c.arrow(a, b, color, 8);
    if (!l.ray) c.arrow(b, a, color, 8);
    if (l.label) {
      // Near the right-hand end, on the side with more room.
      const [p, q] = a[0] <= b[0] ? [a, b] : [b, a];
      const t = 0.84;
      const at: XY = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      const [nx, ny] = [q[1] - p[1], p[0] - q[0]];
      const flip = at[0] + Math.sign(nx || 1) * 40 > W ? -1 : 1;
      c.textBeside(at, [nx * flip, ny * flip], l.label, 5, { color, bold: true });
    }
  }
  for (const p of s.paths ?? []) {
    if (p.points.length < 2) throw new Error("a path needs at least two points");
    const pts = p.points.map(inside);
    const color = STROKE[p.color ?? 1];
    if (p.smooth) c.curve(pts, { color, width: 2.2, dashed: p.dashed });
    else c.poly(pts, { color, width: 2.2, dashed: p.dashed });
    if (p.arrows === "end" || p.arrows === "both") c.arrow(pts.at(-2)!, pts.at(-1)!, color, 8);
    if (p.arrows === "start" || p.arrows === "both") c.arrow(pts[1]!, pts[0]!, color, 8);
  }
  for (const p of s.polygons ?? []) {
    if (!p.labels) continue;
    if (p.labels.length !== p.points.length) throw new Error("a polygon needs one label per corner");
    const pts = p.points.map(P);
    const mid: XY = [avg(pts.map((q) => q[0])), avg(pts.map((q) => q[1]))];
    pts.forEach((q, i) => c.textBeside(q, [q[0] - mid[0], q[1] - mid[1]], p.labels![i]!, 5, { bold: true, color: STROKE[p.color ?? 1] }));
  }
  for (const p of s.points ?? []) {
    const at = inside(p.at);
    c.dot(at, p.color ? STROKE[p.color] : INK, p.open, s.small ? 3 : 4);
    if (p.label) c.textBeside(at, DIRS[p.dir ?? "ne"], p.label, 6, { bold: true, size: FONT });
  }
  return c;
}

const avg = (ns: number[]) => ns.reduce((a, b) => a + b, 0) / ns.length;
