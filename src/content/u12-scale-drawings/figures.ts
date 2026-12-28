import { fig } from "../../visuals/figure";
import type { GeometrySpec, XY } from "../../visuals/types";

type Size = readonly [w: number, h: number];
type Segments = NonNullable<GeometrySpec["segments"]>;

/** Corners listed counterclockwise, so that "right" of each side is the outside. */
const corners = (name: string, x: number, [w, h]: Size): Record<string, XY> => ({
  [`${name}1`]: [x, 0],
  [`${name}2`]: [x + w, 0],
  [`${name}3`]: [x + w, h],
  [`${name}4`]: [x, h],
});
const polygon = (name: string) => ({ points: [1, 2, 3, 4].map((i) => `${name}${i}`) });

/** A rectangle with its bottom and right sides labeled in `unit`. */
export const rectangle = (size: Size, unit: string, alt: string, options: { px?: number; title?: string } = {}) =>
  fig({
    kind: "geometry",
    alt,
    title: options.title,
    size: options.px ?? 200,
    points: corners("R", 0, size),
    polygons: [polygon("R")],
    segments: [
      { from: "R1", to: "R2", side: "right", label: `${size[0]} ${unit}` },
      { from: "R2", to: "R3", side: "right", label: `${size[1]} ${unit}` },
    ],
  });

/** Two rectangles side by side, drawn at the same scale, with names inside. */
export function twoRectangles(p: Size, q: Size, unit: string, alt: string, names: readonly [string, string] = ["P", "Q"]) {
  const start = p[0] + 0.25 * (p[0] + q[0]);
  const sides: Segments = [
    { from: "P1", to: "P2", side: "right", label: `${p[0]} ${unit}` },
    { from: "P4", to: "P1", side: "right", label: `${p[1]} ${unit}` },
    { from: "Q1", to: "Q2", side: "right", color: 2, label: `${q[0]} ${unit}` },
    { from: "Q2", to: "Q3", side: "right", color: 2, label: `${q[1]} ${unit}` },
  ];
  return fig({
    kind: "geometry",
    alt,
    size: 240,
    points: { ...corners("P", 0, p), ...corners("Q", start, q) },
    polygons: [polygon("P"), { ...polygon("Q"), color: 2 }],
    segments: sides,
    labels: [
      { at: [p[0] / 2, p[1] / 2], text: names[0] },
      { at: [start + q[0] / 2, q[1] / 2], text: names[1] },
    ],
  });
}

/**
 * A shape on a grid of 10 by 8 squares, with what a square stands for written below.
 * The caption also keeps the letters x and y off the edges. A captioned plane is 5:4,
 * so 10 by 8 is what makes the cells square.
 */
export const onGrid = (points: readonly XY[], side: string, alt: string, options: { small?: boolean; labels?: readonly string[] } = {}) =>
  fig({
    kind: "plane",
    alt: `${alt} The side of each square stands for ${side}.`,
    x: [0, 10],
    y: [0, 8],
    noNumbers: true,
    xLabel: `Side of each square = ${side}`,
    small: options.small,
    polygons: [{ points, labels: options.labels }],
  });
