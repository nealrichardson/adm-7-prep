import { fig } from "../../visuals/figure";
import type { PlaneSpec, XY } from "../../visuals/types";

/** What a path does, in grid squares, so the alt text gives the shape and nothing more. */
export function describePath(points: readonly XY[]): string {
  const squares = (n: number) => `${n} ${n === 1 ? "square" : "squares"}`;
  const parts = points.slice(1).map(([x, y], i) => {
    const [px, py] = points[i]!;
    const over = squares(x - px);
    return y === py ? `level for ${over}` : `${y > py ? "up" : "down"} ${squares(Math.abs(y - py))} over the next ${over}`;
  });
  const start = points[0]![1];
  return `starts ${start === 0 ? "at the bottom, at 0" : `${squares(start)} above 0`}; then goes ${parts.join(", then ")}`;
}

/** A graph without numbers, made of straight pieces on a 10-by-8 grid. Small, for answer choices, unless told otherwise. */
export function sketch(points: readonly XY[], yLabel: string, opts: Partial<PlaneSpec> = {}): string {
  return fig({
    kind: "plane", alt: `A graph of ${yLabel.toLowerCase()} over time. From left to right, it ${describePath(points)}.`,
    small: true, noNumbers: true, x: [0, 10], y: [0, 8], xLabel: "Time", yLabel, paths: [{ points }], ...opts,
  });
}
