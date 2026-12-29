import type { Dir, GeometrySpec, XY } from "../../visuals/types";
import { FONT, textWidth } from "../../visuals/canvas";
import { fig } from "../../visuals/figure";

/** Rays from one point, drawn to scale. */
export type Rays = {
  alt: string;
  /** Point name → direction in degrees, counterclockwise from the right. */
  rays: Record<string, number>;
  /** Pairs of opposite rays that make one line. */
  lines?: readonly (readonly [string, string])[];
  /** Marked angles: the two rays and a label. */
  angles?: readonly (readonly [from: string, to: string, label?: string])[];
  /** Angles marked with a square. */
  right?: readonly (readonly [from: string, to: string])[];
  /** Name of the shared point (default P). */
  vertex?: string;
  /** Leave the point names off. */
  noNames?: boolean;
  /** Plain ends instead of arrows, for a picture of an object. */
  noArrows?: boolean;
  size?: number;
};

/** A name placed "n" of a point is drawn this many pixels above it. */
const NAME_LIFT = 12.5;

const rad = (deg: number) => (deg * Math.PI) / 180;
const turn = (deg: number) => ((deg % 360) + 360) % 360;
const compass = (deg: number) => (["e", "ne", "n", "nw", "w", "sw", "s", "se"] as Dir[])[Math.round(turn(deg) / 45) % 8]!;
const tip = (deg: number): XY => {
  return [Number((5 * Math.cos(rad(deg))).toFixed(4)), Number((5 * Math.sin(rad(deg))).toFixed(4))];
};

/** The widest space around the vertex, avoiding spaces that hold a mark if possible. */
function openSpace(o: Rays): { mid: number; width: number } {
  const dirs = Object.values(o.rays).map(turn).sort((a, b) => a - b);
  const marked = [...(o.angles ?? []), ...(o.right ?? [])].map(([a, b]) => {
    const [p, q] = [turn(o.rays[a]!), turn(o.rays[b]!)];
    return turn(q - p) < 180 ? { start: p, width: turn(q - p) } : { start: q, width: turn(p - q) };
  });
  const spaces = dirs.map((d, i) => {
    const width = turn(dirs[(i + 1) % dirs.length]! - d) || 360;
    const mid = d + width / 2;
    return { mid, width, used: marked.some((m) => turn(mid - m.start) < m.width) };
  });
  spaces.sort((a, b) => Number(a.used) - Number(b.used) || b.width - a.width);
  return spaces[0]!;
}

/** Arc radius that puts the label far enough out to clear both sides of a narrow angle. */
function arcRadius(start: number, end: number, label: string | undefined, least: number): number {
  if (!label) return least;
  const width = turn(end - start) < 180 ? turn(end - start) : turn(start - end);
  const mid = rad(turn(end - start) < 180 ? start + width / 2 : end + width / 2);
  const [w, h] = [textWidth(label) / 2, FONT * 0.55];
  // How far the text box sticks out toward each side of the angle, and along the middle.
  const toward = (deg: number) => w * Math.abs(Math.sin(rad(deg))) + h * Math.abs(Math.cos(rad(deg))) + 3;
  const reach = w * Math.abs(Math.cos(mid)) + h * Math.abs(Math.sin(mid));
  return Math.max(least, Math.round(Math.max(toward(start), toward(end)) / Math.sin(rad(width / 2)) - 5 - reach));
}

export function rays(o: Rays): string {
  const v = o.vertex ?? "P";
  const lines = o.lines ?? [];
  const inLine = new Set(lines.flat());
  const names = Object.fromEntries(Object.entries(o.rays).map(([n, d]) => [n, compass(d)]));
  const tips = Object.entries(o.rays).map(([n, d]) => [n, tip(d)] as const);
  const size = o.size ?? 260;

  // The vertex's name goes in the middle of an open space, clear of the lines. Names can only
  // be placed next to a point, so its point is moved to make the text land there.
  const reachOf = (i: 0 | 1) => Math.max(0, ...tips.map(([, p]) => p[i])) - Math.min(0, ...tips.map(([, p]) => p[i]));
  const pixel = Math.max(reachOf(0), reachOf(1)) / size;
  const open = openSpace(o);
  const out = Math.max(15, 11 / Math.sin(rad(Math.min(open.width, 180) / 2)));
  const at: XY = [out * Math.cos(rad(open.mid)) * pixel, (out * Math.sin(rad(open.mid)) - NAME_LIFT) * pixel];

  const arrow = (kind: "both" | "end") => (o.noArrows ? {} : { arrows: kind });
  const spec: GeometrySpec = {
    kind: "geometry",
    alt: o.alt,
    size,
    points: { vertex: [0, 0], ...(o.noNames ? {} : { [v]: at }), ...Object.fromEntries(tips) },
    segments: [
      ...lines.map(([from, to]) => ({ from, to, ...arrow("both") })),
      ...Object.keys(o.rays).filter((n) => !inLine.has(n)).map((to) => ({ from: "vertex", to, ...arrow("end") })),
    ],
    angles: [
      ...(o.right ?? []).map(([from, to]) => ({ at: "vertex", from, to, right: true })),
      // Neighboring arcs get different sizes, so that they don't run together into one.
      ...(o.angles ?? []).map(([from, to, label], i) => ({
        at: "vertex",
        from,
        to,
        radius: arcRadius(o.rays[from]!, o.rays[to]!, label, i % 2 ? 29 : 22),
        ...(label ? { label } : {}),
      })),
    ],
    ...(o.noNames ? {} : { names: { [v]: "n" as Dir, ...names }, dots: ["vertex"] }),
  };
  return fig(spec);
}
