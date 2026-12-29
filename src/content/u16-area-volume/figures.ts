import type { FigureSpec, GeometrySpec, XY } from "../../visuals/types";
import { fig as rawFig } from "../../visuals/figure";

/** Figures this unit draws more than once. Lengths are real; `u` is the unit, such as "cm". */

/** `fig`, but a sentence that ends with "in." gets only one period. */
export const fig = (spec: FigureSpec): string => rawFig({ ...spec, alt: spec.alt.replaceAll("in..", "in.") });

/** An L: `w` by `h`, with the top `w - top` by `h - right` corner missing. */
export function lShape(
  o: { w: number; h: number; top: number; right: number; u: string; x?: boolean; allSides?: boolean; split?: boolean; size?: number },
): string {
  const { w, h, top, right, u } = o;
  const segments: GeometrySpec["segments"] = [
    { from: "A", to: "B", label: `${w} ${u}`, side: "right" },
    { from: "B", to: "C", label: `${right} ${u}`, side: "right" },
    { from: "E", to: "F", label: `${top} ${u}`, side: "right" },
    { from: "F", to: "A", label: `${h} ${u}`, side: "right" },
  ];
  if (o.x) segments.push({ from: "C", to: "D", label: "x", side: "right" });
  if (o.allSides)
    segments.push({ from: "C", to: "D", label: `${w - top} ${u}`, side: "right" }, { from: "D", to: "E", label: `${h - right} ${u}`, side: "right" });
  if (o.split) segments.push({ from: "D", to: "G", dashed: true });
  const extra = o.x
    ? " The inside horizontal side is labeled x."
    : o.allSides
      ? ` The two inside sides are ${w - top} ${u} and ${h - right} ${u}.`
      : o.split
        ? " A dashed line cuts it into a bottom rectangle and a top rectangle."
        : "";
  return fig({
    kind: "geometry",
    alt: `An L-shaped figure with square corners. The bottom is ${w} ${u}, the right side is ${right} ${u}, the top is ${top} ${u}, and the left side is ${h} ${u}.${extra}`,
    size: o.size ?? 210,
    points: { A: [0, 0], B: [w, 0], C: [w, right], D: [top, right], E: [top, h], F: [0, h], ...(o.split ? { G: [0, right] as XY } : {}) },
    polygons: [{ points: ["A", "B", "C", "D", "E", "F"] }],
    segments,
  });
}

/** A rectangle with an isosceles triangle on top. */
export function rectangleWithTriangle(o: { w: number; h: number; t: number; u: string; slant?: number }): string {
  const { w, h, t, u, slant } = o;
  return fig({
    kind: "geometry",
    alt: `A rectangle ${w} ${u} wide and ${h} ${u} tall with a triangle on top. The base of the triangle is the top of the rectangle. The height of the triangle is ${t} ${u}.${slant ? ` The two slanted sides of the triangle are ${slant} ${u} each.` : ""}`,
    size: 210,
    points: { A: [0, 0], B: [w, 0], C: [w, h], T: [w / 2, h + t], D: [0, h], M: [w / 2, h] },
    polygons: [{ points: ["A", "B", "C", "T", "D"] }],
    segments: [
      { from: "A", to: "B", label: `${w} ${u}`, side: "right" },
      { from: "B", to: "C", label: `${h} ${u}`, side: "right" },
      { from: "D", to: "C", dashed: true },
      { from: "T", to: "M", label: `${t} ${u}`, side: "left", dashed: true, color: 2 },
      ...(slant ? [{ from: "C", to: "T", label: `${slant} ${u}`, side: "right" }, { from: "T", to: "D", label: `${slant} ${u}`, side: "right" }] as const : []),
    ],
    angles: [{ at: "M", from: "D", to: "T", right: true }],
  });
}

/** A rectangle with a triangle cut out of its top edge. */
export function rectangleWithNotch(o: { w: number; h: number; b: number; t: number; u: string }): string {
  const { w, h, b, t, u } = o;
  const [p, q, m] = [(w - b) / 2, (w + b) / 2, w / 2];
  return fig({
    kind: "geometry",
    alt: `A shaded rectangle ${w} ${u} wide and ${h} ${u} tall. A triangle is cut out of the top edge. The base of the triangle is ${b} ${u} and its height is ${t} ${u}.`,
    size: 230,
    points: { A: [0, 0], B: [w, 0], C: [w, h], Q: [q, h], V: [m, h - t], P: [p, h], D: [0, h], M: [m, h] },
    polygons: [{ points: ["A", "B", "C", "Q", "V", "P", "D"] }],
    segments: [
      { from: "A", to: "B", label: `${w} ${u}`, side: "right" },
      { from: "B", to: "C", label: `${h} ${u}`, side: "right" },
      { from: "P", to: "Q", label: `${b} ${u}`, side: "left", dashed: true },
      { from: "M", to: "V", dashed: true, color: 2 },
    ],
    angles: [{ at: "M", from: "P", to: "V", right: true }],
    // Near the top of the cut, where there is room for it.
    labels: [{ at: [m + (w * 20) / 230, h - (w * 13) / 230], text: `${t} ${u}` }],
  });
}

/** A trapezoid with its bottom, top and height labeled. */
export function trapezoid(o: { bottom: number; top: number; h: number; u: string }): string {
  const { bottom, top, h, u } = o;
  const x = (bottom - top) / 3;
  return fig({
    kind: "geometry",
    alt: `A trapezoid. The parallel sides are ${top} ${u} and ${bottom} ${u}. The height is ${h} ${u}.`,
    size: 200,
    points: { A: [0, 0], B: [bottom, 0], C: [x + top, h], D: [x, h], M: [x, 0] },
    polygons: [{ points: ["A", "B", "C", "D"] }],
    segments: [
      { from: "A", to: "B", label: `${bottom} ${u}`, side: "right" },
      { from: "C", to: "D", label: `${top} ${u}`, side: "right" },
      { from: "D", to: "M", label: `${h} ${u}`, side: "left", dashed: true, color: 2 },
    ],
    angles: [{ at: "M", from: "B", to: "D", right: true }],
  });
}

/** Cubes glued in a row, drawn like the solids in src/visuals. */
export function cubeRow(n: number, label: string, alt: string, size = 80 * n): string {
  const [ox, oy] = [0.45, 0.35];
  const points: Record<string, XY> = { R: [n + ox, oy] };
  const segments: NonNullable<GeometrySpec["segments"]> = [];
  for (let i = 0; i <= n; i++) {
    points[`b${i}`] = [i, 0];
    points[`t${i}`] = [i, 1];
    points[`k${i}`] = [i + ox, 1 + oy];
    segments.push({ from: `b${i}`, to: `t${i}` }, { from: `t${i}`, to: `k${i}` });
  }
  segments.push({ from: "b0", to: "b1", label, side: "right" }, { from: "t0", to: `t${n}` });
  return fig({
    kind: "geometry",
    alt,
    size,
    points,
    polygons: [{ points: ["b0", `b${n}`, "R", `k${n}`, "k0", "t0"] }],
    segments,
  });
}
