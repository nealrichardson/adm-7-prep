import { md, num } from "../helpers";
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";

/** Tables and line graphs used all over this unit. */

/** Plain-text number with a raised minus. */
export const plain = (n: number) => String(n).replace("-", "⁻");

/** Point as plain text, for figures: "(⁻2, 5)". */
export const pointText = ([x, y]: XY) => `(${plain(x)}, ${plain(y)})`;

/** Markdown table with x across the top. */
export const table = (xs: readonly number[], ys: readonly (number | string)[], x = md`\(x\)`, y = md`\(y\)`) => {
  const row = (name: string, cells: readonly (number | string)[]) =>
    `| ${name} | ${cells.map((c) => (typeof c === "number" ? plain(c) : c)).join(" | ")} |`;
  return `${row(x, xs)}\n|${"---|".repeat(xs.length + 1)}\n${row(y, ys)}`;
};

/** The same table for an answer choice. Choices are inline, where Markdown tables don't work, so this one is TeX. */
export const choiceTable = (xs: readonly number[], ys: readonly number[]) => {
  const row = (name: string, cells: readonly number[]) => [name, ...cells.map(num)].join(" & ");
  return md`\(\def\arraystretch{1.3}\begin{array}{|c|${"c|".repeat(xs.length)}} \hline ${row("x", xs)} \\ \hline ${row("y", ys)} \\ \hline \end{array}\)`;
};

type LineOptions = {
  /** Half-width of the grid (default 6). */
  size?: number;
  small?: boolean;
  /** Print the coordinates of the two points. */
  labels?: boolean;
  /** Leave out the dots. */
  noDots?: boolean;
};

/** Graph of the line through two points, with a dot on each. */
export const lineGraph = (p: XY, q: XY, { size = 6, small, labels, noDots }: LineOptions = {}) => {
  const falling = (q[1] - p[1]) * (q[0] - p[0]) < 0;
  return fig({
    kind: "plane",
    alt: `A line on a coordinate grid. It passes through ${pointText(p)} and ${pointText(q)}.`,
    x: [-size, size],
    y: [-size, size],
    ...(small ? { small } : {}),
    lines: [{ through: [p, q] }],
    ...(noDots ? {} : { points: [p, q].map((at) => ({ at, ...(labels ? { label: pointText(at), dir: falling ? ("ne" as const) : ("se" as const) } : {}) })) }),
  });
};
