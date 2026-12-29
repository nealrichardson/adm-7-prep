/** Figures: plain data in, SVG out. Put one in any content text with `fig({...})` (see figure.ts). */

export type XY = readonly [number, number];
/** Compass direction for placing a label next to a point. */
export type Dir = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";
/** 1 blue, 2 orange, 3 green. Never the only way to tell two things apart: add a label or dashes too. */
export type Color = 1 | 2 | 3;

type Common = {
  /** What the figure shows, for a student who can't see it. Give the data they need, not the answer. */
  alt: string;
  title?: string;
};

export type PlaneSpec = Common & {
  kind: "plane";
  x: readonly [min: number, max: number];
  y: readonly [min: number, max: number];
  /** Space between grid lines (default 1). */
  step?: number | readonly [x: number, y: number];
  /** Numbers on the axes, every this many units. Chosen to fit if left out. */
  labelEvery?: readonly [x: number, y: number];
  /** Axis titles, as in "Time (minutes)". Without them it's a plain x–y grid with square cells. */
  xLabel?: string;
  yLabel?: string;
  /** Zigzag on an axis that doesn't start at 0. Required in that case. */
  breakX?: boolean;
  breakY?: boolean;
  /** Hide the numbers, for graphs that only show a shape or trend. */
  noNumbers?: boolean;
  /** Only the grid, with square cells: no axes, arrows or numbers. For shapes on grid paper. */
  noAxes?: boolean;
  /** For answer choices: about two thirds of the usual width. */
  small?: boolean;
  points?: { at: XY; label?: string; dir?: Dir; open?: boolean; color?: Color }[];
  /** Straight line through two points, drawn to the edges of the grid. `ray` starts at the first point. */
  lines?: { through: readonly [XY, XY]; ray?: boolean; label?: string; dashed?: boolean; color?: Color }[];
  /** Connected points. `smooth` draws a curve through them; `arrows` marks ends that keep going. */
  paths?: { points: readonly XY[]; smooth?: boolean; dashed?: boolean; color?: Color; arrows?: "start" | "end" | "both" }[];
  /** Closed shapes. `labels` names the corners in order. */
  polygons?: { points: readonly XY[]; labels?: readonly string[]; dashed?: boolean; color?: Color }[];
  ellipses?: { center: XY; rx: number; ry: number; color?: Color }[];
};

export type NumberLineSpec = Common & {
  kind: "numberLine";
  min: number;
  max: number;
  step?: number;
  labelEvery?: number;
  points?: { at: number; label?: string; open?: boolean; color?: Color }[];
  /** Inequality graphs. Leave out `to` or `from` for a ray that keeps going. */
  ranges?: { from?: number; to?: number; openFrom?: boolean; openTo?: boolean; color?: Color }[];
};

export type DotPlotSpec = Common & {
  kind: "dotPlot";
  min: number;
  max: number;
  step?: number;
  labelEvery?: number;
  axisLabel?: string;
  /** One plot per row, on the same scale. */
  rows: { name?: string; values: readonly number[] }[];
};

export type BoxPlotSpec = Common & {
  kind: "boxPlot";
  min: number;
  max: number;
  step?: number;
  labelEvery?: number;
  axisLabel?: string;
  rows: { name?: string; five: readonly [min: number, q1: number, median: number, q3: number, max: number] }[];
};

export type BarsSpec = Common & {
  kind: "bars";
  /** `histogram` draws the bars touching; give interval labels like "0–9". */
  histogram?: boolean;
  bars: { label: string; value: number }[];
  yStep?: number;
  xLabel?: string;
  yLabel?: string;
};

/**
 * Lines, angles, polygons and circles in real coordinates (y goes up), drawn to
 * scale. Name the points, then refer to them.
 */
export type GeometrySpec = Common & {
  kind: "geometry";
  points: Record<string, XY>;
  /** Points whose names are printed, and where. "auto" puts the name on the outside of the figure. */
  names?: Record<string, Dir | "auto">;
  /** Points drawn as dots. */
  dots?: readonly string[];
  segments?: {
    from: string;
    to: string;
    label?: string;
    /** Which side of from→to the label goes on. Default: the outside of the figure. */
    side?: "left" | "right";
    /** Tick marks for equal lengths. */
    ticks?: 1 | 2 | 3;
    /** Arrow marks for parallel lines. */
    parallel?: 1 | 2;
    dashed?: boolean;
    /** "both" for a line, "end" for a ray. */
    arrows?: "end" | "both";
    color?: Color;
  }[];
  polygons?: { points: readonly string[]; fill?: boolean; color?: Color }[];
  /** The angle under 180° between two rays. `right` draws the square and must really be 90°. */
  angles?: { at: string; from: string; to: string; label?: string; right?: boolean; arcs?: 1 | 2 | 3; radius?: number }[];
  circles?: { center: string; r: number; fill?: boolean }[];
  /** Shaded slice, counterclockwise from one point to the other. */
  sectors?: { center: string; r: number; from: string; to: string }[];
  /** Free text at a point. */
  labels?: { at: XY; text: string }[];
  /** Height and width limit in pixels (default 250). */
  size?: number;
  /** Allows angle labels that don't match the drawing, and prints "Not drawn to scale". */
  notToScale?: boolean;
};

/** Sizes set the proportions; only the labels are printed. */
export type SolidSpec = Common & {
  kind: "solid";
} & (
    | { shape: "prism"; w: number; h: number; d: number; labels?: { w?: string; h?: string; d?: string } }
    | { shape: "triangularPrism"; base: number; h: number; length: number; labels?: { base?: string; h?: string; length?: string; slant?: string } }
    | { shape: "pyramid"; w: number; h: number; d: number; labels?: { w?: string; h?: string; d?: string; slant?: string } }
    | { shape: "cylinder"; r: number; h: number; labels?: { r?: string; diameter?: string; h?: string } }
    | { shape: "cone"; r: number; h: number; labels?: { r?: string; diameter?: string; h?: string; slant?: string } }
    | { shape: "sphere"; r: number; labels?: { r?: string; diameter?: string } }
  );

export type SpinnerSpec = Common & {
  kind: "spinner";
  /** Clockwise from the top. `size` is the share of the circle, in any units (default 1). */
  sectors: { label: string; size?: number; color?: Color }[];
};

export type TreeNode = { label: string; branch?: string; children?: TreeNode[] };
/** Tree diagram, left to right. `branch` is written on the line, as for a probability. */
export type TreeSpec = Common & { kind: "tree"; heads?: readonly string[]; children: TreeNode[] };

export type FigureSpec =
  | PlaneSpec
  | NumberLineSpec
  | DotPlotSpec
  | BoxPlotSpec
  | BarsSpec
  | GeometrySpec
  | SolidSpec
  | SpinnerSpec
  | TreeSpec;
