import { fig } from "../../visuals/figure";
import type { Dir, GeometrySpec, XY } from "../../visuals/types";

/** The point `r` away from the origin at `deg` degrees, counterclockwise from the right. */
const polar = (r: number, deg: number, from: XY = [0, 0]): XY => [
  from[0] + r * Math.cos((deg * Math.PI) / 180),
  from[1] + r * Math.sin((deg * Math.PI) / 180),
];

type Corners = readonly [left: string, right: string, top: string];

/**
 * A triangle with a flat bottom, drawn to scale from the bottom side and the
 * angle and side at its left end. Only the labels given are printed.
 */
export function triangle(t: {
  alt: string;
  bottom: number;
  leftAngle: number;
  left: number;
  sides?: { bottom?: string; left?: string; right?: string };
  /** Labels for the angles at the left, right and top corners. */
  angles?: readonly (string | undefined)[];
  names?: Corners;
  dashedRight?: boolean;
  size?: number;
}): string {
  const [L, R, T] = t.names ?? ["L", "R", "T"];
  const around: [string, string, string][] = [[L, R, T], [R, T, L], [T, L, R]];
  return fig({
    kind: "geometry",
    alt: t.alt,
    size: t.size ?? 210,
    points: { [L]: [0, 0], [R]: [t.bottom, 0], [T]: polar(t.left, t.leftAngle) },
    ...(t.dashedRight ? {} : { polygons: [{ points: [L, R, T] }] }),
    segments: [
      { from: L, to: R, label: t.sides?.bottom, side: "right" },
      { from: L, to: T, label: t.sides?.left, side: "left" },
      { from: R, to: T, label: t.sides?.right, side: "right", dashed: t.dashedRight },
    ],
    angles: (t.angles ?? []).flatMap((label, i) => {
      const [at, from, to] = around[i]!;
      return label ? [{ at, from, to, label }] : [];
    }),
    ...(t.names ? { names: { [L]: "sw" as Dir, [R]: "se" as Dir, [T]: "n" as Dir } } : {}),
  });
}

/** The left angle of a triangle, in degrees, from its three sides. */
export const angleFromSides = (bottom: number, left: number, right: number) =>
  (Math.acos((bottom ** 2 + left ** 2 - right ** 2) / (2 * bottom * left)) * 180) / Math.PI;

/** A triangle with angles `l` and `r` at the ends of its bottom side. */
export const triangleFromAngles = (
  l: number,
  r: number,
  rest: Omit<Parameters<typeof triangle>[0], "bottom" | "leftAngle" | "left">,
) => {
  const sin = (d: number) => Math.sin((d * Math.PI) / 180);
  return triangle({ ...rest, bottom: 10, leftAngle: l, left: (10 * sin(r)) / sin(l + r) });
};

/**
 * Two sides and an angle that isn't between them: the angle at the first point,
 * the known side up to the second, and the ray the swinging side has to reach.
 * `reach` marks the closest point of the ray; `swings` draws the places a side
 * of that length lands.
 */
export function swing(s: {
  alt: string;
  angle: number;
  side: number;
  sideLabel: string;
  names?: readonly [vertex: string, top: string];
  reach?: string;
  swings?: { length: number; label: string; names: readonly string[] };
  size?: number;
}): string {
  const [V, T] = s.names ?? ["A", "C"];
  const top = polar(s.side, s.angle);
  const [x, h] = top;
  const run = s.swings && s.swings.length > h ? Math.sqrt(s.swings.length ** 2 - h ** 2) : 0;
  const lands = run ? [x - run, x + run].filter((p) => p > 1e-6) : [];
  const end = Math.max(s.side * 1.25, x + run + s.side * 0.2);
  const points: Record<string, XY> = { [V]: [0, 0], [T]: top, end: [end, 0] };
  const segments: NonNullable<GeometrySpec["segments"]> = [
    { from: V, to: "end", arrows: "end" },
    { from: V, to: T, label: s.sideLabel, side: "left" },
  ];
  const names: Record<string, Dir> = { [V]: "sw", [T]: "n" };
  if (s.reach) {
    points.foot = [x, 0];
    segments.push({ from: T, to: "foot", label: s.reach, side: "left", dashed: true });
  }
  lands.forEach((p, i) => {
    const name = s.swings!.names[i]!;
    points[name] = [p, 0];
    names[name] = "s";
    segments.push({ from: T, to: name, label: s.swings!.label, side: "left", color: 2 });
  });
  return fig({
    kind: "geometry",
    alt: s.alt,
    size: s.size ?? 250,
    points,
    segments,
    names,
    angles: [
      { at: V, from: "end", to: T, label: `${s.angle}°` },
      ...(s.reach ? [{ at: "foot", from: T, to: "end", right: true }] : []),
    ],
  });
}

/** The number with "a" or "an" in front, as it is read aloud: "a 7", "an 8", "an 11", "an 85". For 1 to 180. */
export const withArticle = (n: number) => `${n === 8 || n === 11 || n === 18 || (n >= 80 && n < 90) ? "an" : "a"} ${n}`;
const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1);

/** Two sides that lean in from the ends of the longest one but can't meet. */
export const gap = (longest: number, left: number, right: number, unit: string, lean = 32) =>
  fig({
    kind: "geometry",
    alt: `${capital(withArticle(longest))} ${unit} side lies flat. ${capital(withArticle(left))} ${unit} side leans in from its left end and ${withArticle(right)} ${unit} side leans in from its right end. Their ends don't touch.`,
    size: 260,
    points: { A: [0, 0], B: [longest, 0], P: polar(left, lean), Q: polar(right, 180 - lean, [longest, 0]) },
    dots: ["P", "Q"],
    segments: [
      { from: "A", to: "B", label: `${longest} ${unit}`, side: "right" },
      { from: "A", to: "P", label: `${left} ${unit}`, side: "left", color: 1 },
      { from: "B", to: "Q", label: `${right} ${unit}`, side: "right", color: 2 },
    ],
  });
