import { Canvas, DIRS, FILL, FONT, INK, STROKE, textWidth } from "./canvas";
import type { GeometrySpec, XY } from "./types";

const sub = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]];
const along = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Degrees between the rays at→from and at→to, 0–180. */
export function angleBetween(at: XY, from: XY, to: XY): number {
  const [u, v] = [sub(from, at), sub(to, at)];
  return (Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])) * 180) / Math.PI;
}

export function drawGeometry(s: GeometrySpec): Canvas {
  const c = new Canvas();
  const pt = (name: string): XY => {
    const p = s.points[name];
    if (!p) throw new Error(`there is no point "${name}"`);
    return p;
  };
  // Fit the points and circles into the size limit.
  const round = [...(s.circles ?? []), ...(s.sectors ?? [])].flatMap(({ center, r }): XY[] => {
    const [x, y] = pt(center);
    return [[x - r, y - r], [x + r, y + r]];
  });
  const all = [...Object.values(s.points), ...round];
  const [xs, ys] = [all.map((p) => p[0]), all.map((p) => p[1])];
  const size = s.size ?? 250;
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  if (!(span > 0)) throw new Error("the points are all in one place");
  const k = size / span;
  const P = ([x, y]: XY): XY => [x * k, -y * k];
  const px = (name: string) => P(pt(name));
  const corners = Object.values(s.points);
  const mid = P([avg(corners.map((p) => p[0])), avg(corners.map((p) => p[1]))]);

  for (const p of s.polygons ?? [])
    c.poly(p.points.map(px), { closed: true, width: 2, fill: p.fill === false ? "none" : FILL[p.color ?? 1], color: p.color ? STROKE[p.color] : INK });
  for (const a of s.sectors ?? []) {
    const dir = (n: string) => Math.atan2(pt(n)[1] - pt(a.center)[1], pt(n)[0] - pt(a.center)[0]);
    const from = dir(a.from);
    let to = dir(a.to);
    while (to <= from + 1e-9) to += 2 * Math.PI;
    c.arc(px(a.center), a.r * k, a.r * k, from, to, { wedge: true, fill: FILL[1], width: 1.5 });
  }
  for (const o of s.circles ?? []) c.ellipse(px(o.center), o.r * k, o.r * k, { width: 2, fill: o.fill ? FILL[1] : "none" });

  for (const a of s.angles ?? []) {
    const [v, p, q] = [px(a.at), px(a.from), px(a.to)];
    const deg = angleBetween(pt(a.at), pt(a.from), pt(a.to));
    if (deg < 1 || deg > 179) throw new Error(`the angle at ${a.at} is flat`);
    if (a.right && Math.abs(deg - 90) > 0.5) throw new Error(`the angle at ${a.at} is marked right but is ${Math.round(deg)}°`);
    const said = /^(\d+(?:\.\d+)?)°$/.exec(a.label ?? "");
    if (said && !s.notToScale && Math.abs(Number(said[1]) - deg) > 3) throw new Error(`the angle at ${a.at} is labeled ${a.label} but drawn as ${Math.round(deg)}°`);
    const [ta, tb] = [Math.atan2(v[1] - p[1], p[0] - v[0]), Math.atan2(v[1] - q[1], q[0] - v[0])];
    let sweep = tb - ta;
    while (sweep > Math.PI) sweep -= 2 * Math.PI;
    while (sweep < -Math.PI) sweep += 2 * Math.PI;
    const r = a.radius ?? (a.right ? 13 : 22);
    if (a.right) {
      const u = (t: number): XY => [v[0] + r * Math.cos(t), v[1] - r * Math.sin(t)];
      const corner: XY = [v[0] + r * (Math.cos(ta) + Math.cos(ta + sweep)), v[1] - r * (Math.sin(ta) + Math.sin(ta + sweep))];
      c.poly([u(ta), corner, u(ta + sweep)], { width: 1.5 });
    } else for (let i = 0; i < (a.arcs ?? 1); i++) c.arc(v, r + i * 4, r + i * 4, ta, ta + sweep, { width: 1.5 });
    if (a.label) {
      // Out along the middle of the angle until the text fits between the sides.
      const m = ta + sweep / 2;
      const half = Math.abs(sweep) / 2;
      const need = (textWidth(a.label) / 2) * Math.abs(Math.sin(m)) + FONT * 0.55 * Math.abs(Math.cos(m));
      const reach = (textWidth(a.label) / 2) * Math.abs(Math.cos(m)) + FONT * 0.55 * Math.abs(Math.sin(m));
      const d = Math.max(r + 5 + ((a.arcs ?? 1) - 1) * 4 + reach, half < 1.5 ? need / Math.tan(half) + reach * 0.6 : 0);
      c.text([v[0] + d * Math.cos(m), v[1] - d * Math.sin(m)], a.label);
    }
  }

  for (const g of s.segments ?? []) {
    const [a, b] = [px(g.from), px(g.to)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 1) throw new Error(`segment ${g.from}${g.to} has no length`);
    const color = g.color ? STROKE[g.color] : INK;
    const [ux, uy] = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    c.line(a, b, { width: 2, dashed: g.dashed, color });
    if (g.arrows) c.arrow(a, b, color, 9);
    if (g.arrows === "both") c.arrow(b, a, color, 9);
    for (let i = 0; i < (g.ticks ?? 0); i++) {
      const m = along(a, b, 0.5 + (i - (g.ticks! - 1) / 2) * (5 / len));
      c.line([m[0] - uy * 6, m[1] + ux * 6], [m[0] + uy * 6, m[1] - ux * 6], { width: 1.8, color });
    }
    for (let i = 0; i < (g.parallel ?? 0); i++) {
      const tip = along(a, b, 0.62 + (i * 8) / len);
      const wing = (t: number): XY => [tip[0] - 9 * (ux * Math.cos(t) - uy * Math.sin(t)), tip[1] - 9 * (uy * Math.cos(t) + ux * Math.sin(t))];
      c.poly([wing(0.5), tip, wing(-0.5)], { width: 2, color });
    }
    if (g.label) {
      const m = along(a, b, 0.5);
      // Left of a→b as drawn on screen (y down).
      let n: XY = [uy, -ux];
      const outward = (m[0] - mid[0]) * n[0] + (m[1] - mid[1]) * n[1];
      if (g.side ? g.side === "right" : outward < 0) n = [-n[0], -n[1]];
      const half = textWidth(g.label) / 2;
      const d = 5 + half * Math.abs(n[0]) + FONT * 0.5 * Math.abs(n[1]);
      c.text([m[0] + n[0] * d, m[1] + n[1] * d], g.label);
    }
  }

  for (const n of s.dots ?? []) c.dot(px(n), INK, false, 3.5);
  for (const [n, d] of Object.entries(s.names ?? {})) {
    const p = px(n);
    const out: XY = d === "auto" ? sub(p, mid) : DIRS[d];
    c.textBeside(p, Math.hypot(...out) < 1 ? DIRS.ne : out, n, 6, { bold: true });
  }
  for (const l of s.labels ?? []) c.text(P(l.at), l.text);
  if (s.notToScale) c.below("Not drawn to scale");
  if (s.title) c.above(s.title);
  return c;
}

const avg = (ns: number[]) => ns.reduce((a, b) => a + b, 0) / ns.length;
