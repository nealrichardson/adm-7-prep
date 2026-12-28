/**
 * Figures inside content text. `fig(spec)` turns a figure into a marker that can
 * go anywhere Markdown goes: a prompt, a choice, a lesson, an explanation.
 * renderContent() swaps the marker for the SVG.
 *
 *   prompt: md`Which inequality is graphed?
 *
 * ${fig({ kind: "numberLine", min: ⁻5, max: 5, ranges: [{ from: 2, openFrom: true }], alt: "…" })}`
 */
import type { Canvas } from "./canvas";
import { drawGeometry } from "./geometry";
import { drawBars, drawBoxPlot, drawDotPlot, drawNumberLine } from "./lines";
import { drawSolid, drawSpinner, drawTree } from "./objects";
import { drawPlane } from "./plane";
import type { FigureSpec } from "./types";

const MARKER = /@@FIG:([^@]*)@@/g;

export const fig = (spec: FigureSpec): string => `@@FIG:${encodeURIComponent(JSON.stringify(spec))}@@`;

/** Replace every figure marker in a text. */
export function replaceFigures(text: string, f: (spec: FigureSpec) => string): string {
  return text.replace(MARKER, (_, json: string) => f(JSON.parse(decodeURIComponent(json)) as FigureSpec));
}

/** Figures as words, where a picture can't be shown. */
export const figuresAsText = (text: string) => replaceFigures(text, (s) => `[Figure: ${s.alt}]`);

function draw(s: FigureSpec): Canvas {
  switch (s.kind) {
    case "plane":
      return drawPlane(s);
    case "numberLine":
      return drawNumberLine(s);
    case "dotPlot":
      return drawDotPlot(s);
    case "boxPlot":
      return drawBoxPlot(s);
    case "bars":
      return drawBars(s);
    case "geometry":
      return drawGeometry(s);
    case "solid":
      return drawSolid(s);
    case "spinner":
      return drawSpinner(s);
    case "tree":
      return drawTree(s);
  }
}

export const renderFigure = (s: FigureSpec): string => draw(s).svg(s.alt);

/** Every string in the spec, for checking how it's written. */
function strings(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (v && typeof v === "object") return Object.values(v).flatMap(strings);
  return [];
}

/** What's wrong with a figure; empty if it's fine. */
export function checkFigure(s: FigureSpec): string[] {
  const errors: string[] = [];
  if (!s.alt.trim()) errors.push("needs alt text");
  for (const t of strings(s)) {
    if (/\\/.test(t)) errors.push(`"${t}" has TeX; figure text is plain`);
    if (/(^|[\s(,])-\d/.test(t)) errors.push(`"${t}" should use the raised minus ⁻`);
  }
  try {
    errors.push(...draw(s).problems());
  } catch (e) {
    errors.push((e as Error).message);
  }
  return errors.map((e) => `figure (${s.kind}): ${e}`);
}
