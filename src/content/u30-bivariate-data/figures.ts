import type { PlaneSpec, XY } from "../../visuals/types";
import { fig } from "../../visuals/figure";

type Scatter = Omit<PlaneSpec, "kind" | "alt" | "points" | "lines"> & {
  points: readonly XY[];
  /** Names for some of the points. */
  names?: NonNullable<PlaneSpec["points"]>;
  /** Two points on the line of fit. */
  line?: readonly [XY, XY];
};

const pair = ([x, y]: XY) => `(${x}, ${y})`.replace(/-/g, "⁻");

/** A scatter plot, maybe with a line of fit. The alt text lists the points, so it always matches the drawing. */
export function scatter({ points, names = [], line, ...s }: Scatter): string {
  const alt = [
    "A scatter plot.",
    ...(s.xLabel && s.yLabel ? [`The x-axis shows ${s.xLabel} and the y-axis shows ${s.yLabel}.`] : []),
    `The points are ${points.map(pair).join(", ")}${names.length ? `, and ${names.map((p) => `${p.label} ${pair(p.at)}`).join(", ")}` : ""}.`,
    ...(line ? [`A straight line goes through ${pair(line[0])} and ${pair(line[1])}.`] : []),
  ].join(" ");
  return fig({
    kind: "plane",
    alt,
    ...s,
    points: [...points.map((at) => ({ at })), ...names],
    ...(line ? { lines: [{ through: line, color: 2 as const }] } : {}),
  });
}

/** Small scatter plot on a plain 0–10 grid, for answer choices. */
export const small = (points: readonly XY[], line?: readonly [XY, XY]) => scatter({ x: [0, 10], y: [0, 10], small: true, points, line });

type Two<T> = readonly [T, T];

/** A two-way table as Markdown. The totals are worked out from the four counts. */
export function twoWay(rows: Two<string>, cols: Two<string>, [[a, b], [c, d]]: Two<Two<number>>): string {
  return grid(rows, cols, [
    [a, b, a + b],
    [c, d, c + d],
    [a + c, b + d, a + b + c + d],
  ]);
}

/** The same table with every entry given, for tables with blanks. */
export function grid(rows: Two<string>, cols: Two<string>, cells: readonly (readonly (number | string)[])[]): string {
  return [
    `| | ${cols[0]} | ${cols[1]} | **Total** |`,
    "|---|---|---|---|",
    ...[...rows, "Total"].map((r, i) => `| **${r}** | ${cells[i]!.join(" | ")} |`),
  ].join("\n");
}

/** A table as math, for answer choices: Markdown tables don't work there. */
export function choiceTable(cols: readonly string[], rows: readonly (readonly [string, ...(number | string)[]])[]): string {
  const text = (s: number | string) => `\\text{${String(s).replace(/%/g, "\\%")}}`;
  const line = (cells: readonly (number | string)[]) => `${cells.map(text).join(" & ")} \\\\ \\hline`;
  return `\\(\\small\\def\\arraystretch{1.4}\\begin{array}{|l|${"c|".repeat(cols.length)}} \\hline ${line(["", ...cols])} ${rows.map(line).join(" ")} \\end{array}\\)`;
}
