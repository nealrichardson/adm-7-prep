import type { PlaneSpec, XY } from "../../visuals/types";
import { fig } from "../../visuals/figure";
import { num } from "../helpers";

/** Integer in plain text, with the raised minus. */
export const plain = (n: number) => (n < 0 ? `⁻${-n}` : `${n}`);

/** "(3, ⁻2)" in LaTeX. */
export const pair = ([x, y]: XY) => `(${num(x)}, ${num(y)})`;

/** A set of points in LaTeX. */
export const pointSet = (ps: readonly XY[]) => `\\{${ps.map(pair).join(", ")}\\}`;

/** Two-row table as inline math, for answer choices (which can't hold a Markdown table). */
export const choiceTable = (xs: readonly number[], ys: readonly number[]) =>
  `\\(\\def\\arraystretch{1.3}\\begin{array}{c|${"c".repeat(xs.length)}} x & ${xs.map(num).join(" & ")} \\\\ \\hline y & ${ys.map(num).join(" & ")} \\end{array}\\)`;

/** Mapping diagram: a box of inputs, a box of outputs, and arrows between them. Coordinates are pixels. */
export function mapping(inputs: readonly number[], outputs: readonly number[], arrows: readonly XY[]): string {
  const ROW = 30;
  const half = (Math.max(inputs.length, outputs.length) * ROW) / 2;
  const at = (list: readonly number[], v: number) => ((list.length - 1) / 2 - list.indexOf(v)) * ROW;
  const [left, right, boxHalf] = [0, 150, 26];
  const points: Record<string, XY> = {};
  const box = (name: string, x: number) => {
    const names = [`${name}1`, `${name}2`, `${name}3`, `${name}4`];
    [[-boxHalf, -half], [boxHalf, -half], [boxHalf, half], [-boxHalf, half]].forEach(([dx, y], i) => (points[names[i]!] = [x + dx!, y!]));
    return names;
  };
  const polygons = [
    { points: box("in", left), color: 1 as const },
    { points: box("out", right), color: 3 as const },
  ];
  const segments = arrows.map(([i, o], n) => {
    points[`from${n}`] = [left + 15, at(inputs, i)];
    points[`to${n}`] = [right - 14, at(outputs, o)];
    return { from: `from${n}`, to: `to${n}`, arrows: "end" as const };
  });
  return fig({
    kind: "geometry",
    alt: `A mapping diagram with inputs ${inputs.map(plain).join(", ")} and outputs ${outputs.map(plain).join(", ")}. The arrows go from ${arrows
      .map(([i, o]) => `${plain(i)} to ${plain(o)}`)
      .join(", ")}.`,
    size: Math.max(right + 2 * boxHalf, 2 * half),
    points,
    polygons,
    segments,
    labels: [
      ...inputs.map((v) => ({ at: [left, at(inputs, v)] as XY, text: plain(v) })),
      ...outputs.map((v) => ({ at: [right, at(outputs, v)] as XY, text: plain(v) })),
      { at: [left, half + 13], text: "Input" },
      { at: [right, half + 13], text: "Output" },
    ],
  });
}

/** A graph on a ⁻6 to 6 grid. */
export const graph = (spec: Omit<PlaneSpec, "kind" | "x" | "y">) => fig({ kind: "plane", x: [-6, 6], y: [-6, 6], ...spec });
/** The same, sized for an answer choice. */
export const smallGraph = (spec: Omit<PlaneSpec, "kind" | "x" | "y" | "small">) => graph({ small: true, ...spec });
