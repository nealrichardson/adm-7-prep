import { fig } from "../../visuals/figure";
import { clipLine } from "../../visuals/plane";
import type { XY } from "../../visuals/types";

/** The line y = (n/d)x + b, with d > 0 and n/d in lowest terms. */
export type Line = { n: number; d: number; b: number };

export const line = (n: number, b: number, d = 1): Line => ({ n, d, b });
export const valueAt = (l: Line, x: number) => (l.n * x) / l.d + l.b;

const GRID = 6;
const plain = (n: number) => (n < 0 ? `⁻${-n}` : `${n}`);
const pair = ([x, y]: XY) => `(${plain(x)}, ${plain(y)})`;

/** Two whole-number points of a line for the alt text, as far apart as possible and never on the other line. */
function twoPoints(l: Line, other: Line): [XY, XY] | null {
  const pts: XY[] = [];
  for (let x = -GRID; x <= GRID; x++) {
    const y = valueAt(l, x);
    if (Number.isInteger(y) && Math.abs(y) <= GRID && y !== valueAt(other, x)) pts.push([x, y]);
  }
  return pts.length < 2 ? null : [pts[0]!, pts.at(-1)!];
}

/** Can both lines be read off the grid without the crossing point? */
export const readable = (p: Line, q: Line) => twoPoints(p, q) !== null && twoPoints(q, p) !== null;

/** Is each line's name, printed near its right-hand end, away from the other line? */
export function clearLabels(p: Line, q: Line): boolean {
  const clear = (l: Line, other: Line) => {
    const [a, b] = clipLine([0, l.b], [l.d, l.b + l.n], [-GRID, GRID], [-GRID, GRID])!;
    const [left, right] = a[0] < b[0] ? [a, b] : [b, a];
    const x = left[0] + 0.84 * (right[0] - left[0]);
    const y = left[1] + 0.84 * (right[1] - left[1]);
    return Math.abs(y - valueAt(other, x)) / Math.hypot(1, other.n / other.d) > 1.5;
  };
  return clear(p, q) && clear(q, p);
}

/** Two lines on a grid from ⁻6 to 6. The first is solid and the second is dashed. */
export function twoLines(p: Line, q: Line, opts: { labels?: readonly [string, string]; small?: boolean; mark?: XY } = {}): string {
  const [a, b] = [twoPoints(p, q), twoPoints(q, p)];
  if (!a || !b) throw new Error("a line has too few whole-number points on the grid");
  const [first, second] = opts.labels ?? ["", ""];
  const name = (style: string, label: string) => `${style} line${label ? ` ${label}` : ""}`;
  return fig({
    kind: "plane",
    alt:
      `A ${name("solid", first)} goes through ${pair(a[0])} and ${pair(a[1])}. A ${name("dashed", second)} goes through ${pair(b[0])} and ${pair(b[1])}.` +
      (opts.mark ? ` The point ${pair(opts.mark)}, where they cross, is marked.` : ""),
    x: [-GRID, GRID],
    y: [-GRID, GRID],
    small: opts.small,
    lines: [
      { through: [[0, p.b], [p.d, p.b + p.n]], label: first || undefined },
      { through: [[0, q.b], [q.d, q.b + q.n]], label: second || undefined, color: 2, dashed: true },
    ],
    points: opts.mark ? [{ at: opts.mark }] : undefined,
  });
}

/** Two amounts that change steadily, drawn from 0 to the right edge. */
export function twoAmounts(o: {
  x: number;
  y: number;
  step: readonly [number, number];
  labelEvery?: readonly [number, number];
  xLabel: string;
  yLabel: string;
  title?: string;
  /** Name, starting amount and change for each 1 on the x-axis. */
  a: readonly [string, number, number];
  b: readonly [string, number, number];
  mark?: XY;
}): string {
  const says = ([name, start, rate]: readonly [string, number, number]) => `${name} goes from (0, ${start}) to (${o.x}, ${start + rate * o.x})`;
  return fig({
    kind: "plane",
    title: o.title,
    alt: `A graph of ${o.yLabel} and ${o.xLabel}. The solid line for ${says(o.a)}. The dashed line for ${says(o.b)}.` + (o.mark ? ` The point ${pair(o.mark)}, where they cross, is marked.` : ""),
    x: [0, o.x],
    y: [0, o.y],
    step: o.step,
    labelEvery: o.labelEvery,
    xLabel: o.xLabel,
    yLabel: o.yLabel,
    lines: [
      { through: [[0, o.a[1]], [1, o.a[1] + o.a[2]]], ray: true, label: o.a[0] },
      { through: [[0, o.b[1]], [1, o.b[1] + o.b[2]]], ray: true, label: o.b[0], color: 2, dashed: true },
    ],
    points: o.mark ? [{ at: o.mark }] : undefined,
  });
}
