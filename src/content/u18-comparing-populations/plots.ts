import type { BoxPlotSpec, DotPlotSpec } from "../../visuals/types";
import { fig } from "../../visuals/figure";

/** Dot plots and box plots whose alt text is built from the data, so the two always agree. */

const intro = (kind: string, rows: number, axisLabel?: string) => `${rows > 1 ? `${kind}s` : kind}${axisLabel ? ` of ${axisLabel.charAt(0).toLowerCase()}${axisLabel.slice(1)}` : ""}.`;

export function dotPlot(s: Omit<DotPlotSpec, "kind" | "alt">): string {
  const rows = s.rows.map(({ name, values }) => {
    const counts = new Map<number, number>();
    for (const v of [...values].sort((a, b) => a - b)) counts.set(v, (counts.get(v) ?? 0) + 1);
    const list = [...counts].map(([v, n]) => `${n} ${n === 1 ? "dot" : "dots"} at ${v}`).join(", ");
    return name ? `${name}: ${list}.` : `There ${list.startsWith("1 ") ? "is" : "are"} ${list}.`;
  });
  return fig({ kind: "dotPlot", alt: [intro("Dot plot", s.rows.length, s.axisLabel), ...rows].join(" "), ...s });
}

export function boxPlot(s: Omit<BoxPlotSpec, "kind" | "alt">): string {
  const rows = s.rows.map(
    ({ name, five: [a, q1, m, q3, b] }) => `${name ? `${name}: the` : "The"} whiskers end at ${a} and ${b}, and the box goes from ${q1} to ${q3} with a line inside at ${m}.`,
  );
  return fig({ kind: "boxPlot", alt: [intro("Box plot", s.rows.length, s.axisLabel), ...rows].join(" "), ...s });
}
