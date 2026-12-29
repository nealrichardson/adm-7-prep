import type { Color, Dir, XY } from "./types";

export const INK = "#1d2140";
export const GRID = "#d5d9e8";
/** For grid paper, where the squares are all there is to read. */
export const GRID_DARK = "#8086a3";
export const STROKE: Record<Color, string> = { 1: "#2563eb", 2: "#c2410c", 3: "#15803d" };
export const FILL: Record<Color, string> = { 1: "#dbe6fe", 2: "#fde4d3", 3: "#d5f0de" };
export const FONT = 13;
/** Widest figure that fits a lesson card on a 390 px phone. */
export const MAX_WIDTH = 326;

export const DIRS: Record<Dir, XY> = { n: [0, -1], ne: [0.75, -0.75], e: [1, 0], se: [0.75, 0.75], s: [0, 1], sw: [-0.75, 0.75], w: [-1, 0], nw: [-0.75, -0.75] };

type Box = { x0: number; y0: number; x1: number; y1: number };
type Stroke = { color?: string; width?: number; dashed?: boolean; fill?: string };

const r2 = (n: number) => String(Math.round(n * 100) / 100);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Made once: `toLocaleString` builds a new formatter on every call, which is slow. */
const NUMBER = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3 });

/** 1234.5 → "1,234.5"; negatives get the test's raised minus. */
export function fmt(n: number): string {
  const v = Math.round(n * 1000) / 1000;
  return (v < 0 ? "⁻" : "") + NUMBER.format(Math.abs(v));
}

/** Variables are italic: a lone lowercase letter, but not a unit after a space, as in "5 m", or the s in "Ana's". */
function italics(s: string): string {
  return esc(s).replace(/(?<![A-Za-z&;′'’]|\d )([a-z])(?![A-Za-z;])/g, '<tspan font-style="italic">$1</tspan>');
}

export const textWidth = (s: string, size = FONT) =>
  [...s].reduce((w, c) => w + (/[.,:;'′|!il°⁻ ()]/.test(c) ? 0.33 : /[mwMW—%]/.test(c) ? 0.85 : /[A-Z]/.test(c) ? 0.68 : 0.56), 0) * size;

/** Collects SVG pieces in pixels, and remembers where they are so the picture fits and labels don't collide. */
export class Canvas {
  private parts: string[] = [];
  private box: Box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  private texts: (Box & { s: string })[] = [];

  private grow(x0: number, y0: number, x1: number, y1: number) {
    if (![x0, y0, x1, y1].every(Number.isFinite)) throw new Error("a coordinate is not a number");
    const b = this.box;
    this.box = { x0: Math.min(b.x0, x0), y0: Math.min(b.y0, y0), x1: Math.max(b.x1, x1), y1: Math.max(b.y1, y1) };
  }

  private style({ color = INK, width = 1.8, dashed, fill = "none" }: Stroke) {
    return `fill="${fill}" stroke="${color}" stroke-width="${width}"${dashed ? ' stroke-dasharray="6 4"' : ""} stroke-linejoin="round" stroke-linecap="round"`;
  }

  line(a: XY, b: XY, s: Stroke = {}) {
    this.poly([a, b], s);
  }

  poly(pts: readonly XY[], s: Stroke & { closed?: boolean } = {}) {
    for (const [x, y] of pts) this.grow(x, y, x, y);
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${r2(x)} ${r2(y)}`).join("") + (s.closed ? "Z" : "");
    this.parts.push(`<path d="${d}" ${this.style(s)}/>`);
  }

  /** Curve through the points (Catmull-Rom, kept monotone enough for graphs). */
  curve(pts: readonly XY[], s: Stroke = {}) {
    for (const [x, y] of pts) this.grow(x, y, x, y);
    let d = `M${r2(pts[0]![0])} ${r2(pts[0]![1])}`;
    for (let i = 0; i + 1 < pts.length; i++) {
      const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i]!, pts[i]!, pts[i + 1]!, pts[i + 2] ?? pts[i + 1]!];
      d += `C${[p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]].map(r2).join(" ")}`;
    }
    this.parts.push(`<path d="${d}" ${this.style(s)}/>`);
  }

  ellipse([x, y]: XY, rx: number, ry: number, s: Stroke = {}) {
    this.grow(x - rx, y - ry, x + rx, y + ry);
    this.parts.push(`<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${r2(rx)}" ry="${r2(ry)}" ${this.style(s)}/>`);
  }

  dot(at: XY, color = INK, open = false, r = 4) {
    this.ellipse(at, r, r, { color, width: open ? 2 : 1, fill: open ? "#fff" : color });
  }

  /** Arc from angle a to b (radians, counterclockwise as seen, y up). `wedge` closes it at the center. */
  arc([x, y]: XY, rx: number, ry: number, a: number, b: number, s: Stroke & { wedge?: boolean } = {}) {
    const at = (t: number): XY => [x + rx * Math.cos(t), y - ry * Math.sin(t)];
    const [p, q] = [at(a), at(b)];
    for (let i = 0; i <= 16; i++) {
      const [u, v] = at(a + ((b - a) * i) / 16);
      this.grow(u, v, u, v);
    }
    const d = `${s.wedge ? `M${r2(x)} ${r2(y)}L` : "M"}${r2(p[0])} ${r2(p[1])}A${r2(rx)} ${r2(ry)} 0 ${Math.abs(b - a) > Math.PI ? 1 : 0} ${b > a ? 0 : 1} ${r2(q[0])} ${r2(q[1])}${s.wedge ? "Z" : ""}`;
    this.parts.push(`<path d="${d}" ${this.style(s)}/>`);
  }

  /** Solid arrowhead with its tip at `tip`, pointing away from `from`. */
  arrow(from: XY, tip: XY, color = INK, size = 7) {
    const a = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
    const wing = (t: number): XY => [tip[0] - size * Math.cos(a + t), tip[1] - size * Math.sin(a + t)];
    this.poly([tip, wing(0.45), wing(-0.45)], { color, fill: color, width: 1, closed: true });
  }

  /** Text centered on a point (or starting/ending there). `turn` writes it bottom to top. */
  text([x, y]: XY, s: string, o: { anchor?: "start" | "middle" | "end"; size?: number; bold?: boolean; color?: string; turn?: boolean } = {}) {
    const { anchor = "middle", size = FONT, bold, color = INK, turn } = o;
    const w = textWidth(s, size) * (bold ? 1.06 : 1);
    const x0 = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
    const b = turn ? { x0: x - size / 2, x1: x + size / 2, y0: y - w / 2, y1: y + w / 2 } : { x0, x1: x0 + w, y0: y - size * 0.5, y1: y + size * 0.5 };
    this.grow(b.x0, b.y0, b.x1, b.y1);
    this.texts.push({ ...b, s });
    this.parts.push(
      `<text x="${r2(x)}" y="${r2(y)}" dy="0.35em" text-anchor="${anchor}" font-size="${size}"${bold ? ' font-weight="700"' : ""} fill="${color}" stroke="#fff" stroke-width="3" paint-order="stroke"${turn ? ` transform="rotate(-90 ${r2(x)} ${r2(y)})"` : ""}>${italics(s)}</text>`,
    );
  }

  /** Text beside a point, far enough away to clear it whatever its length. */
  textBeside([x, y]: XY, [dx, dy]: XY, s: string, gap = 6, o: { size?: number; bold?: boolean; color?: string } = {}) {
    const size = o.size ?? FONT;
    const len = Math.hypot(dx, dy) || 1;
    const [ux, uy] = [dx / len, dy / len];
    // On a diagonal the whole box moves clear of the point, not just its corner.
    const clear = (u: number, half: number) => u * gap + Math.sign(u) * half * Math.min(1, Math.abs(u) * 1.45);
    this.text([x + clear(ux, textWidth(s, size) / 2), y + clear(uy, size * 0.5)], s, o);
  }

  /** A line of text centered under or over everything drawn so far. */
  below(s: string) {
    this.text([(this.box.x0 + this.box.x1) / 2, this.box.y1 + 14], s, { size: 11.5 });
  }
  above(s: string) {
    this.text([(this.box.x0 + this.box.x1) / 2, this.box.y0 - 14], s, { bold: true });
  }

  /** Reasons the drawing would be hard to read. */
  problems(): string[] {
    const out: string[] = [];
    const width = this.box.x1 - this.box.x0;
    if (width > MAX_WIDTH) out.push(`is ${Math.round(width)} px wide (at most ${MAX_WIDTH})`);
    this.texts.forEach((a, i) => {
      for (const b of this.texts.slice(i + 1))
        if (Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > 1 && Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) > 1)
          out.push(`labels "${a.s}" and "${b.s}" overlap`);
    });
    return out;
  }

  svg(alt: string): string {
    const { x0, y0, x1, y1 } = this.box;
    const [w, h] = [x1 - x0 + 6, y1 - y0 + 6];
    return `<svg class="figure" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg" width="${r2(w)}" height="${r2(h)}" viewBox="${r2(x0 - 3)} ${r2(y0 - 3)} ${r2(w)} ${r2(h)}">${this.parts.join("")}</svg>`;
  }
}

/** min, min+step, … max, without floating-point drift. */
export function ticks(min: number, max: number, step: number): number[] {
  const n = Math.round((max - min) / step);
  if (!(step > 0) || n < 1 || n > 400) throw new Error(`can't step from ${min} to ${max} by ${step}`);
  if (Math.abs(min + n * step - max) > step * 1e-6) throw new Error(`${min} to ${max} isn't a whole number of steps of ${step}`);
  return Array.from({ length: n + 1 }, (_, i) => Math.round((min + i * step) * 1e6) / 1e6);
}

/** Smallest 1, 2, 5 or 10 (…) times `step` whose labels don't crowd. */
export function labelStep(step: number, pxPerUnit: number, need: number): number {
  for (let scale = 1; ; scale *= 10)
    for (const m of [1, 2, 5]) if (step * m * scale * pxPerUnit >= need) return step * m * scale;
}

export const isMultiple = (v: number, of: number) => Math.abs(v / of - Math.round(v / of)) < 1e-6;
