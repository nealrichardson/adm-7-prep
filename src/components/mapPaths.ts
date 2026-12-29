import type { CSSProperties } from "preact";
import type { Box, Point } from "../engine/map";

const xy = ({ x, y }: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

export const move = (p: Point) => `translate(${xy(p)})`;

export const line = (points: Point[]) => `M${points.map(xy).join("L")}`;

/** Through the middle of each stretch, rounding every corner. */
export function curve(points: Point[]): string {
  const curves = points.slice(1, -1).map((p, i) => `Q${xy(p)} ${xy({ x: (p.x + points[i + 2]!.x) / 2, y: (p.y + points[i + 2]!.y) / 2 })}`);
  return `M${xy(points[0]!)}${curves.join("")}L${xy(points.at(-1)!)}`;
}

/** As percentages of the drawing, so that text laid over it stays put at any size. */
export function boxStyle({ x, y, w, h }: Box, of: { w: number; h: number }): CSSProperties {
  const pct = (n: number, total: number) => `${((n / total) * 100).toFixed(3)}%`;
  return { left: pct(x, of.w), top: pct(y, of.h), width: pct(w, of.w), height: pct(h, of.h) };
}
