import type { Dir, GeometrySpec, XY } from "../../visuals/types";
import { fig } from "../../visuals/figure";

/** Every circle is drawn with this radius. The labels give the real sizes. */
const R = 5;

const at = (deg: number): XY => [R * Math.cos((deg * Math.PI) / 180), R * Math.sin((deg * Math.PI) / 180)];
const DIRS: readonly Dir[] = ["e", "ne", "n", "nw", "w", "sw", "s", "se"];
const outward = (deg: number): Dir => DIRS[((Math.round(deg / 45) % 8) + 8) % 8]!;

/** A circle with its radius or diameter drawn and labeled. */
export function circleFigure(part: "radius" | "diameter", label: string): string {
  const [from, to] = part === "radius" ? ["O", "B"] : ["A", "B"];
  return fig({
    kind: "geometry",
    alt: `A circle. A line segment labeled ${label} goes ${part === "radius" ? "from the center to the edge" : "from edge to edge through the center"}.`,
    size: 150,
    points: { O: [0, 0], A: at(180), B: at(0) },
    dots: ["O"],
    circles: [{ center: "O", r: R }],
    segments: [{ from, to, label, side: "left" }],
  });
}

/**
 * A circle with a shaded slice of `deg` degrees, counterclockwise from `start`.
 * `mark` labels the slice's angle; `names` prints letters at the center, start and end.
 */
export function sliceFigure(o: { deg: number; start?: number; radius: string; mark?: boolean; names?: readonly [string, string, string]; alt: string }): string {
  const { deg, start = 0, radius, mark = true, names, alt } = o;
  const [c, p, n] = names ?? ["O", "P", "N"];
  const spec: GeometrySpec = {
    kind: "geometry",
    alt,
    size: 180,
    points: { [c]: [0, 0], [p]: at(start), [n]: at(start + deg) },
    dots: [c],
    circles: [{ center: c, r: R }],
    sectors: [{ center: c, r: R, from: p, to: n }],
    segments: [{ from: c, to: p, label: radius, side: "right" }, { from: c, to: n }],
  };
  if (names) spec.names = { [c]: outward(start + deg / 2 + 180), [p]: outward(start), [n]: outward(start + deg) };
  if (mark && deg < 180) spec.angles = [{ at: c, from: p, to: n, ...(deg === 90 ? { right: true } : { label: `${deg}°` }) }];
  return fig(spec);
}

/** A half circle sitting on its diameter. */
export const halfCircleFigure = (label: string, alt: string): string =>
  fig({
    kind: "geometry",
    alt,
    size: 180,
    points: { O: [0, 0], A: at(180), B: at(0) },
    sectors: [{ center: "O", r: R, from: "B", to: "A" }],
    segments: [{ from: "A", to: "B", label, side: "right" }],
  });

/** A circle that just fits inside a square. */
export const circleInSquareFigure = (label: string, alt: string): string =>
  fig({
    kind: "geometry",
    alt,
    size: 160,
    points: { O: [0, 0], A: [-R, -R], B: [R, -R], C: [R, R], D: [-R, R] },
    polygons: [{ points: ["A", "B", "C", "D"], fill: false }],
    circles: [{ center: "O", r: R }],
    segments: [{ from: "A", to: "B", label, side: "right" }],
  });

/** A circle with the square on its radius shaded. */
export const radiusSquareFigure = (): string =>
  fig({
    kind: "geometry",
    alt: "A circle with center O and radius r. A shaded square with sides r has one corner at the center. It covers one quarter of the circle, and its far corner sticks out past the circle.",
    size: 160,
    points: { O: [0, 0], A: [R, 0], B: [R, R], C: [0, R] },
    polygons: [{ points: ["O", "A", "B", "C"] }],
    dots: ["O"],
    circles: [{ center: "O", r: R }],
    segments: [{ from: "O", to: "A", label: "r", side: "right" }, { from: "O", to: "C", label: "r", side: "left" }],
  });
