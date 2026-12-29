import { describe, expect, it } from "vitest";
import { questionSheet } from "../scripts/proofread-lib";
import { checkText } from "../src/content/validate";
import { addReport } from "../src/engine/reports";
import { renderContent } from "../src/render/markdown";
import { defaultState } from "../src/storage/schema";
import { fmt, labelStep, ticks } from "../src/visuals/canvas";
import { FIGURE_EXAMPLES } from "../src/visuals/examples";
import { checkFigure, fig, figuresAsText, renderFigure } from "../src/visuals/figure";
import { angleBetween } from "../src/visuals/geometry";
import { clipLine } from "../src/visuals/plane";
import type { BoxPlotSpec, GeometrySpec, NumberLineSpec, PlaneSpec } from "../src/visuals/types";

const line: NumberLineSpec = { kind: "numberLine", alt: "A number line.", min: -5, max: 5 };
const plane: PlaneSpec = { kind: "plane", alt: "A grid.", x: [-5, 5], y: [-5, 5] };
const right: GeometrySpec = {
  kind: "geometry", alt: "A triangle.", points: { A: [0, 0], B: [4, 0], C: [0, 3] },
  polygons: [{ points: ["A", "B", "C"] }], angles: [{ at: "A", from: "B", to: "C", right: true }],
};
/** Centers of the dots and ellipses in an SVG, in drawing order. */
const dots = (svg: string) => [...svg.matchAll(/<ellipse cx="([-\d.]+)" cy="([-\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])] as const);

describe("the example figures", () => {
  it.each(Object.entries(FIGURE_EXAMPLES))("%s draws cleanly", (_, spec) => {
    expect(checkFigure(spec)).toEqual([]);
    const svg = renderFigure(spec);
    expect(svg).toMatch(/^<svg class="figure" role="img" aria-label="[^"]+"/);
    expect(svg).not.toMatch(/NaN|Infinity|undefined/);
  });
  it("cover every kind", () => {
    expect(new Set(Object.values(FIGURE_EXAMPLES).map((s) => s.kind)).size).toBe(9);
  });
});

describe("drawing to scale", () => {
  it("puts points where their coordinates say, with y going up", () => {
    const [o, a, b] = dots(renderFigure({ ...plane, points: [{ at: [0, 0] }, { at: [2, 0] }, { at: [0, 4] }] }));
    const unit = (a![0] - o![0]) / 2;
    expect(unit).toBeGreaterThan(0);
    expect(o![1] - b![1]).toBeCloseTo(4 * unit, 1);
    expect(a![1]).toBeCloseTo(o![1], 5);
  });
  it("draws only the grid with noAxes, and keeps its cells square even with a caption", () => {
    const spec: PlaneSpec = { ...plane, noAxes: true, x: [0, 10], y: [0, 4], xLabel: "Each square = 1 foot", points: [{ at: [0, 0] }, { at: [1, 0] }, { at: [0, 1] }] };
    const svg = renderFigure(spec);
    const [o, a, b] = dots(svg);
    expect(a![0] - o![0]).toBeCloseTo(o![1] - b![1], 1);
    const words = (s: string) => [...s.matchAll(/<text[^>]*>(.*?)<\/text>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, ""));
    expect(words(svg)).toEqual(["Each square = 1 foot"]);
    expect(words(renderFigure({ ...spec, noAxes: false })).length).toBeGreaterThan(5);
  });
  it("draws grid paper dark enough to count its squares", () => {
    const luminance = (hex: string) =>
      [0.2126, 0.7152, 0.0722].reduce((sum, w, i) => {
        const v = parseInt(hex.slice(2 * i + 1, 2 * i + 3), 16) / 255;
        return sum + w * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      }, 0);
    const gridColor = (spec: PlaneSpec) => renderFigure(spec).match(/stroke="(#\w{6})" stroke-width="1"/)![1]!;
    expect(1.05 / (luminance(gridColor({ ...plane, noAxes: true })) + 0.05)).toBeGreaterThanOrEqual(3);
    // With axes to read from, the grid stays in the background.
    expect(gridColor(plane)).not.toBe(gridColor({ ...plane, noAxes: true }));
  });
  it("spaces number line values evenly", () => {
    const [a, b, c] = dots(renderFigure({ ...line, points: [{ at: -5 }, { at: 0 }, { at: 2.5 }] }));
    expect((b![0] - a![0]) / (c![0] - b![0])).toBeCloseTo(2, 2);
  });
  it("clips lines to the grid", () => {
    expect(clipLine([0, 0], [1, 1], [-5, 5], [-2, 2])).toEqual([[-2, -2], [2, 2]]);
    expect(clipLine([0, 0], [1, 1], [-5, 5], [-2, 2], true)).toEqual([[0, 0], [2, 2]]);
    expect(clipLine([3, 0], [3, 1], [-5, 5], [-2, 2])).toEqual([[3, -2], [3, 2]]);
    expect(clipLine([0, 9], [1, 9], [-5, 5], [-2, 2])).toBeNull();
    expect(() => clipLine([1, 1], [1, 1], [0, 2], [0, 2])).toThrow(/two different points/);
  });
  it("measures angles", () => {
    expect(angleBetween([0, 0], [1, 0], [0, 5])).toBeCloseTo(90);
    expect(angleBetween([1, 1], [2, 1], [0, 2])).toBeCloseTo(135);
    expect(angleBetween([0, 0], [1, -0.1], [1, 0.1])).toBeLessThan(12);
  });
  it("steps along an axis without drift", () => {
    expect(ticks(0, 0.6, 0.1)).toEqual([0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]);
    expect(() => ticks(0, 5, 2)).toThrow(/whole number of steps/);
    expect(() => ticks(0, 5, 0)).toThrow();
    expect(labelStep(1, 5, 22)).toBe(5);
    expect(fmt(-1234.5)).toBe("⁻1,234.5");
  });
});

describe("figure text", () => {
  it("puts variables in italics, but not units or the s in a possessive", () => {
    const italic = (title: string) => [...renderFigure({ ...line, title }).matchAll(/<tspan font-style="italic">(.)</g)].map((m) => m[1]);
    expect(italic("3x + y")).toEqual(["x", "y"]);
    expect(italic("5 m")).toEqual([]);
    expect(italic("Ana's Plot")).toEqual([]);
    expect(italic("Ana’s Plot")).toEqual([]);
  });
});

describe("checkFigure rejects", () => {
  const says = (spec: Parameters<typeof checkFigure>[0]) => checkFigure(spec).join("\n");
  it("missing alt text, TeX and plain minus signs", () => {
    expect(says({ ...line, alt: " " })).toMatch(/needs alt text/);
    expect(says({ ...line, points: [{ at: 1, label: "\\(x\\)" }] })).toMatch(/has TeX/);
    expect(says({ ...plane, points: [{ at: [1, 1], label: "(1, -1)" }] })).toMatch(/raised minus/);
  });
  it("things off the axes", () => {
    expect(says({ ...line, points: [{ at: 6 }] })).toMatch(/6 is off the number line/);
    expect(says({ ...plane, points: [{ at: [6, 0] }] })).toMatch(/off the grid/);
    expect(says({ ...plane, lines: [{ through: [[0, 9], [1, 9]] }] })).toMatch(/misses the grid/);
    expect(says({ kind: "dotPlot", alt: "a", min: 0, max: 5, rows: [{ values: [1.5] }] })).toMatch(/tick mark/);
  });
  it("an axis that skips 0 without a break, or has a break it doesn't need", () => {
    expect(says({ ...plane, y: [10, 20] })).toMatch(/needs breakY/);
    expect(says({ ...plane, breakX: true })).toMatch(/can't have a break/);
  });
  it("angles that aren't what the label says", () => {
    expect(says(right)).toBe("");
    expect(says({ ...right, points: { ...right.points, C: [1, 3] } })).toMatch(/marked right but is 72°/);
    const labeled = (label: string): GeometrySpec => ({ ...right, angles: [{ at: "B", from: "A", to: "C", label }] });
    expect(says(labeled("37°"))).toBe("");
    expect(says(labeled("60°"))).toMatch(/labeled 60° but drawn as 37°/);
    expect(says({ ...labeled("60°"), notToScale: true })).toBe("");
    expect(says(labeled("(2x)°"))).toBe("");
  });
  it("points that don't exist, and box plots out of order", () => {
    expect(says({ ...right, segments: [{ from: "A", to: "Z" }] })).toMatch(/no point "Z"/);
    const box: BoxPlotSpec = { kind: "boxPlot", alt: "a", min: 0, max: 10, rows: [{ five: [1, 5, 4, 6, 7] }] };
    expect(says(box)).toMatch(/in order/);
  });
  it("number line ranges and dot plots that say nothing", () => {
    expect(says({ ...line, ranges: [{ from: 1, to: 2 }] })).toBe("");
    expect(says({ ...line, ranges: [{ from: 2, to: 1 }] })).toMatch(/less to greater/);
    expect(says({ ...line, ranges: [{}] })).toMatch(/needs from, to or both/);
    expect(says({ ...line, step: 0.05 })).toMatch(/tick marks are too close/);
    expect(says({ kind: "dotPlot", alt: "a", min: 0, max: 5, rows: [{ values: [] }] })).toMatch(/needs values/);
  });
  it("bars, spinners and solids with impossible sizes", () => {
    expect(says({ kind: "bars", alt: "a", bars: [] })).toMatch(/0 or more/);
    expect(says({ kind: "bars", alt: "a", bars: [{ label: "A", value: -1 }] })).toMatch(/0 or more/);
    expect(says({ kind: "spinner", alt: "a", sectors: [{ label: "A" }] })).toMatch(/at least 2 sections/);
    expect(says({ kind: "spinner", alt: "a", sectors: [{ label: "A" }, { label: "B", size: 0 }] })).toMatch(/at least 2 sections/);
    expect(says({ kind: "solid", alt: "a", shape: "prism", w: 0, h: 1, d: 1 })).toMatch(/must be positive/);
    const both = { r: "3 cm", diameter: "6 cm" };
    expect(says({ kind: "solid", alt: "a", shape: "cylinder", r: 3, h: 5, labels: both })).toMatch(/not both/);
    expect(says({ kind: "solid", alt: "a", shape: "cone", r: 3, h: 5, labels: both })).toMatch(/not both/);
    expect(says({ kind: "solid", alt: "a", shape: "sphere", r: 3, labels: both })).toMatch(/not both/);
  });
  it("flat angles, segments with no length and points all in one place", () => {
    const points = { A: [0, 0], B: [4, 0], C: [8, 0], D: [0, 0], E: [2, 3] } as const;
    const geo: GeometrySpec = { kind: "geometry", alt: "a", points, segments: [{ from: "A", to: "E" }] };
    expect(says(geo)).toBe("");
    expect(says({ ...geo, angles: [{ at: "B", from: "A", to: "C" }] })).toMatch(/is flat/);
    expect(says({ ...geo, segments: [{ from: "A", to: "D" }] })).toMatch(/has no length/);
    expect(says({ ...geo, points: { A: [1, 1], E: [1, 1] } })).toMatch(/all in one place/);
  });
  it("grids that don't fit, and paths and polygons that don't add up", () => {
    expect(says({ ...plane, x: [0, 5], y: [0, 40] })).toMatch(/too tall/);
    expect(says({ ...plane, step: 0.1 })).toMatch(/too close/);
    expect(says({ ...plane, paths: [{ points: [[0, 0]] }] })).toMatch(/at least two points/);
    expect(says({ ...plane, polygons: [{ points: [[0, 0], [2, 0], [0, 2]], labels: ["A", "B"] }] })).toMatch(/one label per corner/);
  });
  it("overlapping labels and figures too wide for a phone", () => {
    expect(says({ ...line, points: [{ at: 1, label: "first" }, { at: 1.5, label: "second" }] })).toMatch(/"first" and "second" overlap/);
    expect(says({ ...right, size: 400 })).toMatch(/px wide/);
  });
});

describe("figures in content", () => {
  const spec: NumberLineSpec = { ...line, alt: `Tom & Ana's "50%" @ *line* < 5`, points: [{ at: 2, label: "P" }] };
  const text = `Look:\n\n${fig(spec)}\n\nWhat is \\(P\\)?`;

  it("are swapped for SVG, whatever is in the alt text", () => {
    const html = renderContent(text);
    expect(html).toContain('aria-label="Tom &amp; Ana\'s &quot;50%&quot; @ *line* &lt; 5"');
    expect(html).toContain("katex");
    expect(html).not.toContain("@@");
    expect(renderContent(fig(spec), true)).toMatch(/^<svg/); // as an answer choice
  });
  it("are checked by the validator along with the text around them", () => {
    expect(checkText({ where: "x", text })).toEqual([]);
    expect(checkText({ where: "x", text: fig({ ...line, points: [{ at: 9 }] }) })).toEqual(["x: figure (numberLine): 9 is off the number line"]);
    expect(checkText({ where: "x", text: "@@FIG:oops" }).join()).toMatch(/broken figure/);
  });
  it("become words in reports, and data for the proofreader", () => {
    expect(figuresAsText(text)).toBe(`Look:\n\n[Figure: ${spec.alt}]\n\nWhat is \\(P\\)?`);
    const s = defaultState();
    addReport(s, { id: "a", prompt: text }, "", "", "2026-12-28");
    expect(s.reports[0]!.prompt).toBe(figuresAsText(text));
    const sheet = questionSheet([{ id: "a", question: { type: "mc", prompt: text, choices: [fig(spec), "2", "3", "4"], answer: "A", explanation: "secret" } }]);
    expect(sheet.match(/\[Figure data: \{"kind":"numberLine"/g)).toHaveLength(2);
    expect(sheet).not.toContain("secret");
  });
});
