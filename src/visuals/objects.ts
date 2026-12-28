/** Solids, spinners and tree diagrams. */
import { Canvas, FILL, STROKE, textWidth } from "./canvas";
import type { Color, SolidSpec, SpinnerSpec, TreeNode, TreeSpec, XY } from "./types";

const HIDDEN = { width: 1.4, dashed: true, color: "#7c83a3" } as const;
const MEASURE = { width: 1.6, color: STROKE[2] } as const;

/** Scale so the biggest size is `max` px, but keep small sizes big enough to see and label. */
function fit(max: number, ...ns: number[]): number[] {
  if (ns.some((n) => !(n > 0))) throw new Error("sizes must be positive");
  const k = max / Math.max(...ns);
  return ns.map((n) => Math.max(n * k, 38));
}

export function drawSolid(s: SolidSpec): Canvas {
  const c = new Canvas();
  const fill = FILL[1];
  switch (s.shape) {
    case "prism": {
      const [w, h, d] = fit(150, s.w, s.h, s.d) as [number, number, number];
      const [ox, oy] = [d * 0.55, -d * 0.4];
      const back = (p: XY): XY => [p[0] + ox, p[1] + oy];
      const [a, b, e, f]: XY[] = [[0, 0], [w, 0], [w, -h], [0, -h]] as [XY, XY, XY, XY];
      c.poly([a!, b!, back(b!), back(e!), back(f!), f!], { fill, closed: true, width: 2 });
      c.poly([f!, e!, b!], { width: 2 });
      c.line(e!, back(e!), { width: 2 });
      for (const q of [a!, back(b!), back(f!)]) c.line(back(a!), q, HIDDEN);
      if (s.labels?.w) c.text([w / 2, 13], s.labels.w);
      if (s.labels?.h) c.textBeside([0, -h / 2], [-1, 0], s.labels.h);
      if (s.labels?.d) c.textBeside([w + ox / 2, oy / 2], [0.9, 0.5], s.labels.d, 5);
      break;
    }
    case "triangularPrism": {
      const [b, h, l] = fit(165, s.base, s.h, s.length) as [number, number, number];
      const [ox, oy] = [l * 0.75, -l * 0.35];
      const back = (p: XY): XY => [p[0] + ox, p[1] + oy];
      const [p, q, top]: [XY, XY, XY] = [[0, 0], [b, 0], [b / 2, -h]];
      c.poly([p, q, back(q), back(top), top], { fill, closed: true, width: 2 });
      c.poly([top, q], { width: 2 });
      for (const [u, v] of [[p, back(p)], [back(p), back(q)], [back(p), back(top)]] as const) c.line(u, v, HIDDEN);
      if (s.labels?.h) {
        c.line(top, [b / 2, 0], { ...MEASURE, dashed: true });
        c.poly([[b / 2 + 8, 0], [b / 2 + 8, -8], [b / 2, -8]], MEASURE);
        c.textBeside([b / 2, -h * 0.4], [1, 0], s.labels.h, 4);
      }
      if (s.labels?.base) c.text([b / 2, 13], s.labels.base);
      if (s.labels?.length) c.textBeside([b + ox / 2, oy / 2], [0.6, 0.8], s.labels.length, 5);
      if (s.labels?.slant) c.textBeside([b / 4, -h / 2], [-1, -0.4], s.labels.slant, 4);
      break;
    }
    case "pyramid": {
      const [w, h, d] = fit(150, s.w, s.h, s.d) as [number, number, number];
      const [ox, oy] = [d * 0.55, -d * 0.35];
      const base: XY[] = [[0, 0], [w, 0], [w + ox, oy], [ox, oy]];
      const foot: XY = [(w + ox) / 2, oy / 2];
      const top: XY = [foot[0], foot[1] - h];
      c.poly([base[0]!, base[1]!, base[2]!, top], { fill, closed: true, width: 2 });
      c.line(base[1]!, top, { width: 2 });
      for (const q of [base[0]!, base[2]!, top]) c.line(base[3]!, q, HIDDEN);
      if (s.labels?.h) {
        c.line(top, foot, { ...MEASURE, dashed: true });
        c.poly([[foot[0] + 8, foot[1]], [foot[0] + 8, foot[1] - 8], [foot[0], foot[1] - 8]], MEASURE);
        c.textBeside([foot[0], foot[1] - h * 0.35], [-1, 0], s.labels.h, 4);
      }
      if (s.labels?.slant) {
        const m: XY = [w / 2, 0];
        c.line(top, m, MEASURE);
        c.textBeside([top[0] + (m[0] - top[0]) * 0.7, top[1] + (m[1] - top[1]) * 0.7], [-1, 0], s.labels.slant, 4);
      }
      if (s.labels?.w) c.text([w / 2, 13], s.labels.w);
      if (s.labels?.d) c.textBeside([w + ox / 2, oy / 2], [0.9, 0.5], s.labels.d, 5);
      break;
    }
    case "cylinder":
    case "cone": {
      const [dia, h] = fit(150, 2 * s.r, s.h) as [number, number];
      const r = dia / 2;
      const ry = r * 0.28;
      const cone = s.shape === "cone";
      if (cone) {
        c.poly([[-r, 0], [0, -h], [r, 0]], { fill, width: 0, color: fill });
        c.arc([0, 0], r, ry, Math.PI, 2 * Math.PI, { fill, width: 2 });
        c.poly([[-r, 0], [0, -h], [r, 0]], { width: 2 });
      } else {
        c.poly([[-r, 0], [-r, -h], [r, -h], [r, 0]], { fill, width: 0, color: fill });
        c.arc([0, 0], r, ry, Math.PI, 2 * Math.PI, { fill, width: 2 });
        c.line([-r, 0], [-r, -h], { width: 2 });
        c.line([r, 0], [r, -h], { width: 2 });
        c.ellipse([0, -h], r, ry, { fill: "#fff", width: 2 });
      }
      c.arc([0, 0], r, ry, 0, Math.PI, HIDDEN);
      const at = cone ? 0 : -h;
      if (s.labels?.r && s.labels.diameter) throw new Error("label the radius or the diameter, not both");
      const across = s.labels?.r ?? s.labels?.diameter;
      if (across) {
        c.line([s.labels?.r ? 0 : -r, at], [r, at], MEASURE);
        c.dot([0, at], MEASURE.color, false, 2.5);
        const x = s.labels?.r ? r / 2 : 0;
        // Over the top of a cylinder; under a cone, where the height line isn't.
        c.text([x, cone ? ry + 12 : -h - ry - 11], across);
      }
      if (s.labels?.h) {
        if (cone) {
          c.line([0, -h], [0, 0], { ...MEASURE, dashed: true });
          if (textWidth(s.labels.h) < r * 0.62) c.textBeside([0, -h * 0.3], [-1, 0], s.labels.h, 4);
          else {
            // Too narrow inside: measure it on the left.
            c.line([-r - 12, 0], [-r - 12, -h], MEASURE);
            c.textBeside([-r - 12, -h / 2], [-1, 0], s.labels.h, 5);
          }
        } else c.textBeside([r, -h / 2], [1, 0], s.labels.h);
      }
      if (s.shape === "cone" && s.labels?.slant) c.textBeside([r / 2, -h / 2], [1, -0.4], s.labels.slant, 5);
      break;
    }
    case "sphere": {
      const r = 68;
      c.ellipse([0, 0], r, r, { fill, width: 2 });
      c.arc([0, 0], r, r * 0.28, Math.PI, 2 * Math.PI, { width: 1.6 });
      c.arc([0, 0], r, r * 0.28, 0, Math.PI, HIDDEN);
      if (s.labels?.r && s.labels.diameter) throw new Error("label the radius or the diameter, not both");
      const across = s.labels?.r ?? s.labels?.diameter;
      if (across) {
        c.line([s.labels?.r ? 0 : -r, 0], [r, 0], MEASURE);
        c.dot([0, 0], MEASURE.color, false, 2.5);
        c.text([s.labels?.r ? r / 2 : 0, -11], across);
      }
      break;
    }
  }
  if (s.title) c.above(s.title);
  return c;
}

export function drawSpinner(s: SpinnerSpec): Canvas {
  const c = new Canvas();
  const r = 78;
  const total = s.sectors.reduce((n, x) => n + (x.size ?? 1), 0);
  if (s.sectors.length < 2 || s.sectors.some((x) => !((x.size ?? 1) > 0))) throw new Error("a spinner needs at least 2 sections, all bigger than 0");
  let t = Math.PI / 2;
  s.sectors.forEach((x, i) => {
    const sweep = (2 * Math.PI * (x.size ?? 1)) / total;
    // Neighbors differ, including the last next to the first.
    const auto = (i === s.sectors.length - 1 && i % 3 === 0 ? 2 : (i % 3) + 1) as Color;
    c.arc([0, 0], r, r, t, t - sweep, { wedge: true, fill: FILL[x.color ?? auto], width: 1.8 });
    const m = t - sweep / 2;
    c.text([r * 0.66 * Math.cos(m), -r * 0.66 * Math.sin(m)], x.label);
    t -= sweep;
  });
  // The arrow stops at a boundary-free angle inside the first section.
  const a = Math.PI / 2 - (Math.PI * (s.sectors[0]!.size ?? 1)) / total / 3;
  const tip: XY = [r * 0.42 * Math.cos(a), -r * 0.42 * Math.sin(a)];
  c.line([-tip[0] * 0.3, -tip[1] * 0.3], tip, { width: 2.5 });
  c.arrow([0, 0], tip, undefined, 9);
  c.dot([0, 0], undefined, false, 3.5);
  if (s.title) c.above(s.title);
  return c;
}

export function drawTree(s: TreeSpec): Canvas {
  const c = new Canvas();
  const widths: number[] = [];
  const measure = (nodes: TreeNode[], depth: number) => {
    for (const n of nodes) {
      widths[depth] = Math.max(widths[depth] ?? 0, textWidth(n.label), s.heads?.[depth] ? textWidth(s.heads[depth], 12) : 0);
      if (n.children) measure(n.children, depth + 1);
    }
  };
  measure(s.children, 0);
  const branches = JSON.stringify(s.children).includes('"branch"');
  const run = branches ? 62 : 40;
  const xs = widths.map((_, d) => run * (d + 1) + widths.slice(0, d).reduce((a, w) => a + w + 10, 0));
  let row = 0;
  /** Draws the nodes and returns where each one is attached. */
  const draw = (nodes: TreeNode[], depth: number): number[] =>
    nodes.map((n) => {
      const kids = n.children?.length ? draw(n.children, depth + 1) : null;
      const y = kids ? (kids[0]! + kids.at(-1)!) / 2 : row++ * (branches ? 30 : 22);
      const x = xs[depth]!;
      kids?.forEach((k, i) => join([x + textWidth(n.label) + 5, y], [xs[depth + 1]! - 5, k], n.children![i]!.branch));
      c.text([x, y], n.label, { anchor: "start" });
      return y;
    });
  const join = (a: XY, b: XY, label?: string) => {
    c.line(a, b, { width: 1.5 });
    if (label) c.text([a[0] + (b[0] - a[0]) * 0.6, a[1] + (b[1] - a[1]) * 0.6], label, { size: 11.5, bold: true, color: STROKE[1] });
  };
  const ys = draw(s.children, 0);
  const root: XY = [0, (ys[0]! + ys.at(-1)!) / 2];
  ys.forEach((y, i) => join(root, [xs[0]! - 5, y], s.children[i]!.branch));
  c.dot(root, undefined, false, 3.5);
  s.heads?.forEach((h, d) => c.text([xs[d]!, -24], h, { anchor: "start", bold: true, size: 12 }));
  if (s.title) c.above(s.title);
  return c;
}
