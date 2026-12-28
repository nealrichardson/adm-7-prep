/** Number line, dot plot, box plot and bar chart or histogram. */
import { Canvas, FILL, GRID, INK, STROKE, fmt, isMultiple, labelStep, textWidth, ticks } from "./canvas";
import type { BarsSpec, BoxPlotSpec, DotPlotSpec, NumberLineSpec } from "./types";

const W = 280;

/** Horizontal axis at height `y`; returns the pixel position of a value and checks that it's on the axis. */
function axis(c: Canvas, s: { min: number; max: number; step?: number; labelEvery?: number }, y: number, arrows: boolean) {
  const step = s.step ?? 1;
  const u = W / (s.max - s.min);
  const at = (v: number) => {
    if (!(v >= s.min && v <= s.max)) throw new Error(`${v} is off the number line`);
    return (v - s.min) * u;
  };
  const all = ticks(s.min, s.max, step);
  if (step * u < 4) throw new Error("the tick marks are too close; use a bigger step");
  const widest = Math.max(...all.map((v) => textWidth(fmt(v), 12)));
  const every = s.labelEvery ?? labelStep(step, u, widest + 6);
  // Count from 0 if it's on the line, otherwise from the left end.
  const origin = s.min <= 0 && s.max >= 0 ? 0 : s.min;
  c.line([arrows ? -14 : 0, y], [arrows ? W + 14 : W, y], { width: 1.5 });
  if (arrows) {
    c.arrow([0, y], [W + 16, y]);
    c.arrow([W, y], [-16, y]);
  }
  for (const v of all) {
    const big = isMultiple(v - origin, every);
    c.line([at(v), y - (big ? 6 : 4)], [at(v), y + (big ? 6 : 4)], { width: big ? 1.5 : 1 });
    if (big) c.text([at(v), y + 16], fmt(v), { size: 12 });
  }
  return at;
}

export function drawNumberLine(s: NumberLineSpec): Canvas {
  const c = new Canvas();
  if (s.title) c.text([W / 2, -34], s.title, { bold: true });
  const at = axis(c, s, 0, true);
  for (const r of s.ranges ?? []) {
    if (r.from === undefined && r.to === undefined) throw new Error("a range needs from, to or both");
    if (r.from !== undefined && r.to !== undefined && r.from >= r.to) throw new Error("a range must go from less to greater");
    const color = STROKE[r.color ?? 1];
    const [a, b] = [r.from === undefined ? -16 : at(r.from), r.to === undefined ? W + 16 : at(r.to)];
    c.line([a, 0], [b, 0], { color, width: 4 });
    if (r.from === undefined) c.arrow([b, 0], [a - 4, 0], color, 11);
    else c.dot([a, 0], color, r.openFrom, 5);
    if (r.to === undefined) c.arrow([a, 0], [b + 4, 0], color, 11);
    else c.dot([b, 0], color, r.openTo, 5);
  }
  for (const p of s.points ?? []) {
    c.dot([at(p.at), 0], STROKE[p.color ?? 1], p.open, 5);
    if (p.label) c.text([at(p.at), -17], p.label, { bold: true });
  }
  return c;
}

export function drawDotPlot(s: DotPlotSpec): Canvas {
  const c = new Canvas();
  const step = s.step ?? 1;
  const gap = Math.min(11, (step * W) / (s.max - s.min));
  let y = 0;
  if (s.title) c.text([W / 2, -14], s.title, { bold: true });
  s.rows.forEach((row, i) => {
    if (row.values.length === 0) throw new Error("a dot plot row needs values");
    const counts = new Map<number, number>();
    for (const v of row.values) {
      if (!isMultiple(v - s.min, step)) throw new Error(`${v} isn't on a tick mark`);
      counts.set(v, (counts.get(v) ?? 0) + 1);
    }
    const tallest = Math.max(...counts.values());
    if (row.name) {
      y += 8;
      c.text([0, y], row.name, { anchor: "start", bold: true });
      y += 10;
    }
    y += tallest * gap + 4;
    const at = axis(c, s, y, false);
    for (const [v, n] of counts) for (let k = 0; k < n; k++) c.dot([at(v), y - 6 - gap / 2 - k * gap], STROKE[1], false, gap * 0.38);
    y += i + 1 < s.rows.length ? 34 : 36;
  });
  if (s.axisLabel) c.text([W / 2, y], s.axisLabel, { bold: true, size: 12 });
  return c;
}

export function drawBoxPlot(s: BoxPlotSpec): Canvas {
  const c = new Canvas();
  if (s.title) c.text([W / 2, -14], s.title, { bold: true });
  const rowH = s.rows.some((r) => r.name) ? 54 : 40;
  const y0 = s.rows.length * rowH + 6;
  // Light lines up from the ticks, so values can be read off the higher rows.
  const step = s.step ?? 1;
  for (const v of ticks(s.min, s.max, step)) c.line([((v - s.min) * W) / (s.max - s.min), 0], [((v - s.min) * W) / (s.max - s.min), y0], { color: GRID, width: 1 });
  const at = axis(c, s, y0, false);
  s.rows.forEach((row, i) => {
    const five = row.five;
    if (five.some((v, k) => k > 0 && v < five[k - 1]!)) throw new Error("the five numbers of a box plot must be in order");
    const y = i * rowH + rowH - 18;
    const [a, q1, m, q3, b] = five.map(at) as [number, number, number, number, number];
    const color = STROKE[1];
    if (row.name) c.text([0, y - 24], row.name, { anchor: "start", bold: true });
    c.line([a, y], [q1, y], { color, width: 2 });
    c.line([q3, y], [b, y], { color, width: 2 });
    c.poly([[q1, y - 13], [q3, y - 13], [q3, y + 13], [q1, y + 13]], { color, fill: FILL[1], width: 2, closed: true });
    c.line([m, y - 13], [m, y + 13], { color, width: 3 });
    for (const e of [a, b]) c.line([e, y - 6], [e, y + 6], { color, width: 2 });
  });
  if (s.axisLabel) c.text([W / 2, y0 + 36], s.axisLabel, { bold: true, size: 12 });
  return c;
}

export function drawBars(s: BarsSpec): Canvas {
  const c = new Canvas();
  if (s.bars.length === 0 || s.bars.some((b) => !(b.value >= 0))) throw new Error("bars need values of 0 or more");
  const top = Math.max(...s.bars.map((b) => b.value));
  const [w, h] = [260, 170];
  const yStep = s.yStep ?? labelStep(1, h / Math.max(top, 1), 20);
  const max = Math.ceil(top / yStep - 1e-9) * yStep || yStep;
  const Y = (v: number) => h - (v * h) / max;
  let left = 0;
  for (const v of ticks(0, max, yStep)) {
    c.line([0, Y(v)], [w, Y(v)], { color: GRID, width: 1 });
    c.text([-6, Y(v)], fmt(v), { anchor: "end", size: 12 });
    left = Math.min(left, -6 - textWidth(fmt(v), 12));
  }
  const slot = w / s.bars.length;
  const bw = s.histogram ? slot : slot * 0.65;
  s.bars.forEach((b, i) => {
    const x = i * slot + (slot - bw) / 2;
    if (b.value > 0) c.poly([[x, h], [x, Y(b.value)], [x + bw, Y(b.value)], [x + bw, h]], { color: STROKE[1], fill: FILL[1], width: 1.8, closed: true });
    c.text([(i + 0.5) * slot, h + 12], b.label, { size: 12 });
  });
  c.poly([[0, -6], [0, h], [w, h]], { color: INK, width: 1.5 });
  if (s.title) c.text([w / 2, -18], s.title, { bold: true });
  if (s.xLabel) c.text([w / 2, h + 32], s.xLabel, { bold: true, size: 12 });
  if (s.yLabel) c.text([left - 11, h / 2], s.yLabel, { bold: true, size: 12, turn: true });
  return c;
}
