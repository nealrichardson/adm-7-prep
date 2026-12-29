/** Pictures this unit draws more than once: right triangles, squares on the sides, the area proof, and a box with its diagonals. */
import { fig } from "../../visuals/figure";
import type { XY } from "../../visuals/types";

/**
 * A right triangle with one leg flat and one upright. `corner` is the end of the flat leg with the right angle.
 * `names` are the corners: [right angle, end of the flat leg, end of the upright leg].
 */
export function rightTriangle(o: {
  flat: number;
  up: number;
  labels: { flat?: string; up?: string; long?: string };
  alt: string;
  corner?: "left" | "right";
  names?: readonly [string, string, string];
  size?: number;
}): string {
  const [p, q, r] = o.names ?? ["P", "Q", "R"];
  const way = o.corner === "right" ? -1 : 1;
  return fig({
    kind: "geometry",
    alt: o.alt,
    size: o.size ?? 180,
    points: { [p]: [0, 0], [q]: [way * o.flat, 0], [r]: [0, o.up] },
    ...(o.names ? { names: { [p]: "auto", [q]: "auto", [r]: "auto" } as const } : {}),
    polygons: [{ points: [p, q, r] }],
    segments: [
      { from: p, to: q, ...(o.labels.flat ? { label: o.labels.flat } : {}) },
      { from: p, to: r, ...(o.labels.up ? { label: o.labels.up } : {}) },
      { from: q, to: r, ...(o.labels.long ? { label: o.labels.long } : {}) },
    ],
    angles: [{ at: p, from: q, to: r, right: true }],
  });
}

/** A right triangle with legs a (flat) and b (upright), and a square built on each side. Labels go inside the squares. */
export function squaresOnSides(a: number, b: number, labels: { a: string; b: string; c: string }, alt: string): string {
  return fig({
    kind: "geometry",
    alt,
    size: 250,
    points: {
      P: [0, 0], Q: [a, 0], R: [0, b],
      A1: [a, -a], A2: [0, -a],
      B1: [-b, b], B2: [-b, 0],
      C1: [a + b, a], C2: [b, a + b],
    },
    polygons: [
      { points: ["P", "Q", "A1", "A2"], color: 2 },
      { points: ["P", "R", "B1", "B2"], color: 3 },
      { points: ["Q", "C1", "C2", "R"], color: 1 },
      { points: ["P", "Q", "R"], fill: false },
    ],
    angles: [{ at: "P", from: "Q", to: "R", right: true, radius: 10 }],
    labels: [
      { at: [a / 2, -a / 2], text: labels.a },
      { at: [-b / 2, b / 2], text: labels.b },
      { at: [(a + b) / 2, (a + b) / 2], text: labels.c },
    ],
  });
}

/** A square with side a + b that holds four right triangles around a tilted square. */
export function tiltedSquare(a: number, b: number, inside: string, alt: string, sides: { a: string; b: string; c?: string }, size = 190): string {
  const s = a + b;
  return fig({
    kind: "geometry",
    alt,
    size,
    points: { A: [0, 0], B: [s, 0], C: [s, s], D: [0, s], P: [a, 0], Q: [s, a], R: [b, s], S: [0, b] },
    polygons: [
      { points: ["A", "P", "S"] },
      { points: ["B", "Q", "P"] },
      { points: ["C", "R", "Q"] },
      { points: ["D", "S", "R"] },
      { points: ["P", "Q", "R", "S"], color: 2 },
    ],
    segments: [
      { from: "A", to: "P", label: sides.a },
      { from: "P", to: "B", label: sides.b },
      { from: "B", to: "Q", label: sides.a },
      { from: "Q", to: "C", label: sides.b },
      ...(sides.c ? [{ from: "P", to: "S", label: sides.c, side: "right" } as const] : []),
    ],
    angles: [
      { at: "A", from: "P", to: "S", right: true, radius: 9 },
      { at: "B", from: "Q", to: "P", right: true, radius: 9 },
      { at: "C", from: "R", to: "Q", right: true, radius: 9 },
      { at: "D", from: "S", to: "R", right: true, radius: 9 },
    ],
    labels: [{ at: [s / 2, s / 2], text: inside }],
  });
}

/** The same four triangles pushed into two rectangles, leaving a square on each leg. */
export function twoSquares(a: number, b: number, inside: { a: string; b: string }, alt: string, sides: { a: string; b: string }, size = 190): string {
  const s = a + b;
  return fig({
    kind: "geometry",
    alt,
    size,
    points: { A: [0, 0], B: [s, 0], C: [s, s], D: [0, s], P: [a, 0], Q: [s, a], R: [a, s], S: [0, a], M: [a, a] },
    polygons: [
      { points: ["A", "P", "M", "S"], color: 2 },
      { points: ["M", "Q", "C", "R"], color: 2 },
      { points: ["P", "B", "Q"] },
      { points: ["P", "Q", "M"] },
      { points: ["S", "M", "R"] },
      { points: ["S", "R", "D"] },
    ],
    segments: [
      { from: "A", to: "P", label: sides.a },
      { from: "P", to: "B", label: sides.b },
      { from: "B", to: "Q", label: sides.a },
      { from: "Q", to: "C", label: sides.b },
    ],
    labels: [
      { at: [a / 2, a / 2], text: inside.a },
      { at: [a + b / 2, a + b / 2], text: inside.b },
    ],
  });
}

/**
 * A see-through box, w long, d deep and h tall, drawn at an angle. The dashed line crosses the bottom
 * from corner to corner. The orange line goes from that same bottom corner to the opposite top corner.
 */
export function boxWithDiagonal(w: number, d: number, h: number, labels: { w: string; d: string; h: string; floor?: string; long?: string }, alt: string): string {
  // Slant the depth differently from the diagonal, or the two lines would lie on top of each other.
  const [right, up] = h / w > 0.6 ? [0.62, 0.22] : [0.42, 0.42];
  const back = ([x, y]: XY): XY => [x + d * right, y + d * up];
  const [a, b, c, e]: XY[] = [[0, 0], [w, 0], [w, h], [0, h]] as [XY, XY, XY, XY];
  return fig({
    kind: "geometry",
    alt,
    size: 220,
    points: { A: a!, B: b!, C: c!, D: e!, E: back(a!), F: back(b!), G: back(c!), H: back(e!) },
    polygons: [{ points: ["A", "B", "F", "G", "H", "D"] }],
    segments: [
      { from: "D", to: "C" },
      { from: "C", to: "G" },
      { from: "B", to: "C" },
      { from: "E", to: "A", dashed: true },
      { from: "E", to: "F", dashed: true },
      { from: "E", to: "H", dashed: true },
      { from: "A", to: "B", label: labels.w },
      { from: "B", to: "F", label: labels.d },
      { from: "F", to: "G", label: labels.h },
      { from: "A", to: "F", dashed: true, color: 3, side: "right", ...(labels.floor ? { label: labels.floor } : {}) },
      { from: "A", to: "G", color: 2, side: "left", ...(labels.long ? { label: labels.long } : {}) },
    ],
  });
}
