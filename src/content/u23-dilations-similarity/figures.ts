import { fig } from "../../visuals/figure";
import type { Dir, GeometrySpec, PlaneSpec, XY } from "../../visuals/types";

type PlaneOptions = Omit<PlaneSpec, "kind" | "alt" | "x" | "y" | "polygons">;
type Polygon = NonNullable<PlaneSpec["polygons"]>[number];

/** A coordinate grid with shapes on it. `size` is a number for a grid from ⁻size to size both ways. */
export function grid(alt: string, size: number | readonly [x: XY, y: XY], polygons: Polygon[], options: PlaneOptions = {}): string {
  const [x, y] = typeof size === "number" ? ([[-size, size], [-size, size]] as const) : size;
  return fig({ kind: "plane", alt, x, y, polygons, ...options });
}

/** An original drawn solid, and its image drawn dashed in orange. */
export const beforeAndAfter = (points: readonly XY[], image: readonly XY[]): Polygon[] => [
  { points },
  { points: image, color: 2, dashed: true },
];

export const dilate = (points: readonly XY[], k: number): XY[] => points.map(([x, y]) => [x * k, y * k]);

/** A triangle with side AB flat on the bottom, then turned. Points are in the order A, B, C. */
export function triangle(ab: number, bc: number, ca: number, turn = 0): XY[] {
  const cx = (ab * ab + ca * ca - bc * bc) / (2 * ab);
  const cy = Math.sqrt(ca * ca - cx * cx);
  const t = (turn * Math.PI) / 180;
  return ([[0, 0], [ab, 0], [cx, cy]] as XY[]).map(([x, y]): XY => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]);
}

export type Shape = {
  names: readonly string[];
  points: readonly XY[];
  /** Label for the side from each corner to the next one; "" for none. */
  sides?: readonly string[];
  /** Position of the corner with a right angle. */
  right?: number;
  /** Leave the corner names off. */
  unnamed?: boolean;
};

/** Two shapes side by side, drawn to the same scale, with the labels outside. */
export function shapePair(alt: string, a: Shape, b: Shape, size = 250): string {
  const span = (s: Shape, i: 0 | 1) => [Math.min(...s.points.map((p) => p[i])), Math.max(...s.points.map((p) => p[i]))] as const;
  const width = (s: Shape) => span(s, 0)[1] - span(s, 0)[0];
  const spec: GeometrySpec & { points: Record<string, XY> } = { kind: "geometry", alt, size, points: {} };
  const names: Record<string, Dir> = {};
  const [polygons, segments, angles]: [GeometrySpec["polygons"] & {}, GeometrySpec["segments"] & {}, GeometrySpec["angles"] & {}] = [[], [], []];
  let left = 0;
  for (const s of [a, b]) {
    const [x0, y0] = [span(s, 0)[0], span(s, 1)[0]];
    const pts = s.points.map(([x, y]): XY => [x - x0 + left, y - y0]);
    const n = pts.length;
    const mid: XY = [pts.reduce((t, p) => t + p[0], 0) / n, pts.reduce((t, p) => t + p[1], 0) / n];
    const area = pts.reduce((t, p, i) => t + p[0] * pts[(i + 1) % n]![1] - pts[(i + 1) % n]![0] * p[1], 0);
    pts.forEach((p, i) => {
      const name = s.names[i]!;
      spec.points[name] = p;
      if (!s.unnamed) names[name] = compass(p[0] - mid[0], p[1] - mid[1]);
      const label = s.sides?.[i];
      if (label) segments.push({ from: name, to: s.names[(i + 1) % n]!, label, side: area > 0 ? "right" : "left" });
    });
    polygons.push({ points: s.names });
    if (s.right !== undefined)
      angles.push({ at: s.names[s.right]!, from: s.names[(s.right + n - 1) % n]!, to: s.names[(s.right + 1) % n]!, right: true, radius: 9 });
    left += width(s) + 0.3 * (width(a) + width(b));
  }
  return fig({ ...spec, names, polygons, segments, angles });
}

function compass(dx: number, dy: number): Dir {
  const dirs: Dir[] = ["e", "ne", "n", "nw", "w", "sw", "s", "se"];
  return dirs[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]!;
}
