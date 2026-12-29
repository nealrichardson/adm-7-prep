import type { PlaneSpec, XY } from "../../visuals/types";
import { fig } from "../../visuals/figure";
import { num } from "../helpers";

/** "A(⁻3, 2)" for inside math. The name can be empty. */
export const at = (name: string, [x, y]: XY) => `${name}(${num(x)}, ${num(y)})`;

const plain = (n: number) => (n < 0 ? `⁻${-n}` : `${n}`);
const plainPoint = (name: string, [x, y]: XY) => `${name}(${plain(x)}, ${plain(y)})`;

export type Shape = { name: string; points: readonly XY[]; labels: readonly string[]; image?: boolean };

const describe = (s: Shape) =>
  `${s.image ? "a dashed" : "a solid"} ${s.name} with corners ${s.points.map((p, i) => plainPoint(s.labels[i]!, p)).join(", ")}`;

/**
 * A grid from ⁻r to r. Images are dashed and orange. The alt text is built from
 * the same points as the drawing, so the two always agree.
 */
export function grid(shapes: readonly Shape[], r = 8, more: Partial<PlaneSpec> = {}): string {
  return fig({
    kind: "plane",
    alt: `A coordinate grid with ${shapes.map(describe).join(" and ")}.`,
    x: [-r, r],
    y: [-r, r],
    polygons: shapes.map((s) => ({ points: s.points, labels: s.labels, ...(s.image ? { color: 2 as const, dashed: true } : {}) })),
    ...more,
  });
}

export const primes = (labels: readonly string[]) => labels.map((l) => `${l}′`);

/** A figure and its image, with matching corner names. */
export const pair = (name: string, labels: string, before: readonly XY[], after: readonly XY[], r = 8, more: Partial<PlaneSpec> = {}) =>
  grid([{ name, points: before, labels: [...labels] }, { name, points: after, labels: primes([...labels]), image: true }], r, more);
