import type { Generator, Rng } from "../../engine/types";
import type { XY } from "../../visuals/types";
import { linear, mcFields, md } from "../helpers";
import { grid, scatter, twoWay } from "./figures";

/** Share of the variation in y that a line explains (r², from 0 to 1), and the sign of the slope. */
function lineShare(pts: readonly XY[]): { share: number; slope: number } {
  const mean = (i: 0 | 1) => pts.reduce((s, p) => s + p[i], 0) / pts.length;
  const [mx, my] = [mean(0), mean(1)];
  const sum = (f: (dx: number, dy: number) => number) => pts.reduce((s, [x, y]) => s + f(x - mx, y - my), 0);
  const [xx, yy, xy] = [sum((a) => a * a), sum((_, b) => b * b), sum((a, b) => a * b)];
  return { share: (xy * xy) / (xx * yy || 1), slope: xy / xx };
}

/** The most that a U-shaped curve explains, for a bottom (or top) near the middle of the grid. */
const curveShare = (pts: readonly XY[]) =>
  Math.max(...[3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7].map((mid) => lineShare(pts.map(([x, y]): XY => [(x - mid) ** 2, y])).share));

const XS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
type Kind = "positive" | "negative" | "nonlinear" | "none";

function cloud(rng: Rng, kind: Kind): XY[] {
  // Draw again until the pattern is clear. Each try is likely to work, so this ends quickly.
  for (;;) {
    const jitter = () => rng.int(-1, 1);
    let pts: XY[];
    if (kind === "none") pts = XS.map((x) => [x, rng.int(1, 9)]);
    else if (kind === "nonlinear") {
      const mid = rng.int(4, 6);
      const up = rng.next() < 0.5;
      pts = XS.map((x) => {
        const h = Math.round(((x - mid) ** 2 * 8) / 20 + jitter() / 2);
        return [x, up ? 1 + h : 9 - h];
      });
    } else {
      const m = rng.pick([0.6, 0.8, 1]) * (kind === "positive" ? 1 : -1);
      const middle = rng.int(4, 6);
      pts = XS.map((x) => [x, Math.round(middle + m * (x - 5)) + jitter()]);
    }
    if (pts.some(([, y]) => y < 0 || y > 10)) continue;
    const { share } = lineShare(pts);
    if (kind === "none") {
      // No straight trend, no U shape, and no trend in either half that could look like part of a curve.
      const halves = [pts.slice(0, 5), pts.slice(4)].map((h) => lineShare(h).share);
      const spread = Math.max(...pts.map((p) => p[1])) - Math.min(...pts.map((p) => p[1]));
      if (share < 0.05 && curveShare(pts) < 0.4 && halves.every((h) => h < 0.2) && spread >= 6) return pts;
    } else if (kind === "nonlinear") {
      if (share < 0.3) return pts;
    } else if (share > 0.85) return pts;
  }
}

const KINDS: { kind: Kind; text: string; note: string }[] = [
  { kind: "positive", text: "Positive linear association", note: "In a positive association, the points go **up** from left to right along a line." },
  { kind: "negative", text: "Negative linear association", note: "In a negative association, the points go **down** from left to right along a line." },
  { kind: "nonlinear", text: "Nonlinear association", note: "In a nonlinear association, the points follow a **curve**." },
  { kind: "none", text: "No association", note: "With no association, the points are scattered without any pattern." },
];

/** Name the association in a scatter plot. DOK 1. */
export const associationType: Generator = {
  id: "8.SP.1:association-type",
  standard: "NC.8.SP.1",
  make(rng) {
    const right = rng.int(0, 3);
    const { kind } = KINDS[right]!;
    const option = (i: number) => ({ text: KINDS[i]!.text, note: KINDS[i]!.note, key: i });
    const why: Record<Kind, string> = {
      positive: "From left to right, the points go up, and they stay close to a straight line. That is a positive linear association.",
      negative: "From left to right, the points go down, and they stay close to a straight line. That is a negative linear association.",
      nonlinear: "The points follow a clear pattern, but it bends. One straight line can't follow it, so the association is nonlinear.",
      none: "The points are spread out with no pattern. As \\(x\\) gets bigger, \\(y\\) doesn't tend to go up or down. There is no association.",
    };
    return {
      standard: "NC.8.SP.1",
      type: "mc",
      calculator: false,
      difficulty: 1,
      prompt: md`Which choice ***best*** describes the association shown in the scatter plot?

${scatter({ x: [0, 10], y: [0, 10], points: cloud(rng, kind) })}`,
      ...mcFields({ text: KINDS[right]!.text, key: right }, [0, 1, 2, 3].filter((i) => i !== right).map(option)),
      explanation: why[kind],
    };
  },
};

/** Pick the equation of a line that fits a scatter plot. DOK 2. */
export const fitEquation: Generator = {
  id: "8.SP.2:fit-equation",
  standard: "NC.8.SP.2",
  make(rng) {
    const up = rng.next() < 0.5;
    const size = rng.int(1, up ? 3 : 2);
    let b = up ? rng.int(2, 8) : 8 * size + rng.int(1, 4);
    if (b === size) b += 3;
    const m = up ? size : -size;
    const off = rng.shuffle([1, -1, 1, -1, 1, -1, 0, 0]);
    const points = off.map((d, i): XY => [i + 1, m * (i + 1) + b + d]);
    const top = Math.max(b, ...points.map((p) => p[1]));
    const step = top > 16 ? 2 : 1;
    const eq = (slope: number, start: number) => md`\(y = ${linear(slope, start)}\)`;
    const [k0, k1, k2, k3] = rng.shuffle([0, 1, 2, 3]) as [number, number, number, number];
    return {
      standard: "NC.8.SP.2",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`Which equation ***best*** models the data in the scatter plot?

${scatter({ x: [0, 9], y: [0, Math.ceil((top + 1) / step) * step], step: [1, step], xLabel: "x", yLabel: "y", points })}`,
      ...mcFields({ text: eq(m, b), key: k0 }, [
        { text: eq(-m, b), key: k1, note: md`The slope has the wrong sign. The points go **${up ? "up" : "down"}** from left to right, so the slope is ${up ? "positive" : "negative"}.` },
        { text: eq(m, -b), key: k2, note: md`This line would meet the \(y\)-axis **below** 0. The trend meets it near ${b}.` },
        { text: eq(up ? b : -b, size), key: k3, note: md`The slope and the \(y\)-intercept are switched. The trend meets the \(y\)-axis near ${b}, not near ${size}.` },
      ]),
      explanation: md`Follow the trend back to the \(y\)-axis: it meets the axis near ${b}, so the \(y\)-intercept is about ${b}. Each time \(x\) goes up by 1, \(y\) goes ${up ? "up" : "down"} by about ${size}, so the slope is about \(${linear(0, m)}\). The equation is \(y = ${linear(m, b)}\).`,
    };
  },
};

type Story = {
  /** "The equation … models" what. */
  setup: string;
  /** Size of the slope, starting value and x, with the direction of the slope. */
  m: readonly [number, number];
  b: readonly [number, number];
  x: readonly [number, number];
  up: boolean;
  slope: (n: number) => string;
  start: (n: number) => string;
  askY: (x: number) => string;
  askX: (y: number) => string;
  xUnit: string;
  yUnit: string;
};

const STORIES: Story[] = [
  {
    setup: "the height, \\(y\\), in centimeters, of a bean plant \\(x\\) weeks after it was moved to a sunny window",
    m: [2, 5], b: [8, 20], x: [2, 10], up: true,
    slope: (n) => `The plant grows about ${n} centimeters each week.`,
    start: (n) => `The plant was about ${n} centimeters tall when it was moved.`,
    askY: (x) => `What height, in centimeters, does the model predict after ${x} weeks?`,
    askX: (y) => `After how many weeks does the model predict a height of ${y} centimeters?`,
    xUnit: "weeks", yUnit: "centimeters",
  },
  {
    setup: "the number of gallons of water, \\(y\\), in a tank \\(x\\) hours after a sprinkler is turned on",
    m: [5, 12], b: [90, 150], x: [2, 7], up: false,
    slope: (n) => `The amount of water goes down by about ${n} gallons each hour.`,
    start: (n) => `The tank had about ${n} gallons in it when the sprinkler was turned on.`,
    askY: (x) => `How many gallons does the model predict after ${x} hours?`,
    askX: (y) => `After how many hours does the model predict that ${y} gallons will be left?`,
    xUnit: "hours", yUnit: "gallons",
  },
  {
    setup: "the cost, \\(y\\), in dollars, of a skating party with \\(x\\) guests",
    m: [8, 15], b: [40, 90], x: [5, 20], up: true,
    slope: (n) => `The cost goes up by about $${n} for each guest.`,
    start: (n) => `A party costs about $${n} before any guests are added.`,
    askY: (x) => `What cost, in dollars, does the model predict for ${x} guests?`,
    askX: (y) => `For how many guests does the model predict a cost of $${y}?`,
    xUnit: "guests", yUnit: "dollars",
  },
  {
    setup: "the temperature, \\(y\\), in degrees Fahrenheit, \\(x\\) hours after sunset",
    m: [2, 4], b: [60, 80], x: [2, 6], up: false,
    slope: (n) => `The temperature drops about ${n} degrees each hour.`,
    start: (n) => `The temperature was about ${n} degrees at sunset.`,
    askY: (x) => `What temperature, in degrees Fahrenheit, does the model predict ${x} hours after sunset?`,
    askX: (y) => `How many hours after sunset does the model predict a temperature of ${y} degrees?`,
    xUnit: "hours", yUnit: "degrees",
  },
  {
    setup: "the score, \\(y\\), on a 100-point science test for a student who studied \\(x\\) hours",
    m: [3, 6], b: [50, 60], x: [2, 6], up: true,
    slope: (n) => `Each hour of studying goes with a score about ${n} points higher.`,
    start: (n) => `A student who does not study can expect a score of about ${n} points.`,
    askY: (x) => `What score, in points, does the model predict for a student who studied ${x} hours?`,
    askX: (y) => `For how many hours of studying does the model predict a score of ${y} points?`,
    xUnit: "hours", yUnit: "points",
  },
  {
    setup: "the percent of charge, \\(y\\), left in a tablet \\(x\\) hours after it is unplugged",
    m: [5, 9], b: [85, 99], x: [2, 9], up: false,
    slope: (n) => `The charge goes down by about ${n} percentage points each hour.`,
    start: (n) => `The tablet had about ${n}% charge when it was unplugged.`,
    askY: (x) => `What percent of charge does the model predict after ${x} hours?`,
    askX: (y) => `After how many hours does the model predict that ${y}% of the charge will be left?`,
    xUnit: "hours", yUnit: "percent",
  },
];

/** What the slope or the y-intercept means in a story. DOK 1. */
export const interpretModel: Generator = {
  id: "8.SP.3:interpret-model",
  standard: "NC.8.SP.3",
  make(rng) {
    const s = rng.pick(STORIES);
    const [m, b] = [rng.int(...s.m), rng.int(...s.b)];
    const askSlope = rng.next() < 0.5;
    const signed = s.up ? m : -m;
    const [k0, k1, k2, k3] = rng.shuffle([0, 1, 2, 3]) as [number, number, number, number];
    const slopeText = md`\(${linear(0, signed)}\)`;
    return {
      standard: "NC.8.SP.3",
      type: "mc",
      calculator: false,
      difficulty: 1,
      prompt: md`The equation \(y = ${linear(signed, b)}\) models ${s.setup}. What is the meaning of the ${askSlope ? "slope" : md`\(y\)-intercept`} of the model?`,
      ...mcFields({ text: askSlope ? s.slope(m) : s.start(b), key: k0 }, [
        askSlope
          ? { text: s.start(b), key: k1, note: md`This is the meaning of the \(y\)-intercept, ${b}. The slope tells how \(y\) **changes**.` }
          : { text: s.slope(m), key: k1, note: md`This is the meaning of the slope, ${slopeText}. The \(y\)-intercept is the value of \(y\) when \(x = 0\).` },
        askSlope
          ? { text: s.slope(b), key: k2, note: md`This uses the \(y\)-intercept, ${b}. The slope is the number multiplied by \(x\).` }
          : { text: s.start(m), key: k2, note: md`This uses the ${m} from the slope. The \(y\)-intercept is ${b}.` },
        askSlope
          ? { text: s.start(m), key: k3, note: md`This uses the ${m} from the slope but describes the start, when \(x = 0\). The slope tells how \(y\) **changes**.` }
          : { text: s.slope(b), key: k3, note: md`This uses the right number, ${b}, but describes a change. The \(y\)-intercept is the value when \(x = 0\).` },
      ]),
      explanation: askSlope
        ? md`The slope is the number multiplied by \(x\), which is ${slopeText}. It tells how much \(y\) changes each time \(x\) goes up by 1. ${s.slope(m)}`
        : md`The \(y\)-intercept is the value of \(y\) when \(x = 0\), which is ${b}. ${s.start(b)}`,
    };
  },
};

/** Use a model to predict y from x (DOK 1) or find x from y (DOK 2). */
export const predictWithModel: Generator = {
  id: "8.SP.3:predict-with-model",
  standard: "NC.8.SP.3",
  make(rng) {
    const s = rng.pick(STORIES);
    const [m, b, x] = [rng.int(...s.m), rng.int(...s.b), rng.int(...s.x)];
    const signed = s.up ? m : -m;
    const y = signed * x + b;
    const intro = md`The equation \(y = ${linear(signed, b)}\) models ${s.setup}.`;
    const slope = linear(0, signed);
    const base = { standard: "NC.8.SP.3", type: "numeric", calculator: false } as const;
    if (rng.next() < 0.6)
      return {
        ...base,
        difficulty: 1,
        prompt: `${intro} ${s.askY(x)}`,
        unit: s.yUnit,
        answer: String(y),
        explanation: md`Substitute ${x} for \(x\): \(y = ${slope}(${x}) + ${b} = ${linear(0, signed * x)} + ${b} = ${y}\).`,
      };
    return {
      ...base,
      difficulty: 2,
      prompt: `${intro} ${s.askX(y)}`,
      unit: s.xUnit,
      answer: String(x),
      explanation: md`Substitute ${y} for \(y\): \(${y} = ${linear(signed, b)}\). Subtract ${b} from both sides: \(${linear(0, y - b)} = ${linear(signed, 0)}\). Divide by \(${slope}\): \(x = ${x}\).`,
    };
  },
};

type Survey = {
  intro: string;
  groups: readonly [string, string];
  options: readonly [string, string];
  /** "What percent of the 7th graders" + this + "?" */
  verbs: readonly [string, string];
};

const SURVEYS: Survey[] = [
  { intro: "The two-way table shows how some students get to school.", groups: ["7th graders", "8th graders"], options: ["Bus", "Car"], verbs: ["take the bus", "ride in a car"] },
  { intro: "The two-way table shows which snack people chose at a movie.", groups: ["Adults", "Children"], options: ["Popcorn", "Pretzel"], verbs: ["chose popcorn", "chose a pretzel"] },
  { intro: "The two-way table shows which class people signed up for at a gym.", groups: ["New members", "Returning members"], options: ["Swimming", "Cycling"], verbs: ["signed up for swimming", "signed up for cycling"] },
  { intro: "The two-way table shows which trip some campers picked.", groups: ["Campers under 12", "Campers 12 and over"], options: ["Hike", "Canoe"], verbs: ["picked the hike", "picked the canoe trip"] },
];

/** Fill in a two-way table: one step (DOK 1) or three steps (DOK 2). */
export const missingCount: Generator = {
  id: "8.SP.4:missing-count",
  standard: "NC.8.SP.4",
  make(rng) {
    const s = rng.pick(SURVEYS);
    const [a, b, c, d] = [rng.int(8, 60), rng.int(8, 60), rng.int(8, 60), rng.int(8, 60)] as const;
    const full: (number | string)[][] = [
      [a, b, a + b],
      [c, d, c + d],
      [a + c, b + d, a + b + c + d],
    ];
    const at = (i: number, j: number) => full[i]![j] as number;
    const [i, j] = [rng.int(0, 1), rng.int(0, 1)] as const;
    const base = { standard: "NC.8.SP.4", type: "numeric", calculator: false } as const;
    const ask = md`What number belongs in the cell with the question mark?`;
    if (rng.next() < 0.5) {
      const shown = full.map((r) => [...r]);
      shown[i]![j] = "**?**";
      return {
        ...base,
        difficulty: 1,
        prompt: md`${s.intro}

${grid(s.groups, s.options, shown)}

${ask}`,
        answer: String(at(i, j)),
        explanation: md`The numbers in a row add up to the row's total. The "${s.groups[i]}" row has a total of ${at(i, 2)}, and its other number is ${at(i, 1 - j)}: \(${at(i, 2)} - ${at(i, 1 - j)} = ${at(i, j)}\). Check with the column: \(${at(2, j)} - ${at(1 - i, j)} = ${at(i, j)}\).`,
      };
    }
    // Known: one cell, its row and column totals, and the grand total. Asked: the opposite cell.
    const shown: (number | string)[][] = [["", "", ""], ["", "", ""], ["", "", at(2, 2)]];
    shown[i]![j] = at(i, j);
    shown[i]![2] = at(i, 2);
    shown[2]![j] = at(2, j);
    shown[1 - i]![1 - j] = "**?**";
    return {
      ...base,
      difficulty: 2,
      prompt: md`${s.intro} Some of the numbers are missing.

${grid(s.groups, s.options, shown)}

${ask}`,
      answer: String(at(1 - i, 1 - j)),
      explanation: md`Find the missing numbers one at a time.

- Total for "${s.groups[1 - i]}": \(${at(2, 2)} - ${at(i, 2)} = ${at(1 - i, 2)}\).
- "${s.groups[1 - i]}" and "${s.options[j]}": \(${at(2, j)} - ${at(i, j)} = ${at(1 - i, j)}\).
- The cell with the question mark: \(${at(1 - i, 2)} - ${at(1 - i, j)} = ${at(1 - i, 1 - j)}\).`,
    };
  },
};

/** The percent of one group that picked an option. The groups can be rows or columns. DOK 2. */
export const percentOfGroup: Generator = {
  id: "8.SP.4:percent-of-group",
  standard: "NC.8.SP.4",
  make(rng) {
    const s = rng.pick(SURVEYS);
    const total = () => rng.pick([20, 40, 60, 80, 100, 120, 140]);
    const percent = () => 5 * rng.int(2, 18);
    const totals = [total(), total()] as const;
    const first = percent();
    let second = percent();
    while (second === first) second = percent();
    const yes = [(totals[0] * first) / 100, (totals[1] * second) / 100] as const;
    const no = [totals[0] - yes[0], totals[1] - yes[1]] as const;
    const asRows = rng.next() < 0.5;
    const g = rng.int(0, 1);
    const o = rng.int(0, 1);
    const count = (o === 0 ? yes : no)[g]!;
    const answer = (100 * count) / totals[g]!;
    const table = asRows
      ? twoWay(s.groups, s.options, [[yes[0], no[0]], [yes[1], no[1]]])
      : twoWay(s.options, s.groups, [[yes[0], yes[1]], [no[0], no[1]]]);
    const name = s.groups[g]!.replace(/^[A-Z]/, (l) => l.toLowerCase());
    return {
      standard: "NC.8.SP.4",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`${s.intro}

${table}

What percent of the ***${name}*** ${s.verbs[o]}?`,
      unit: "percent",
      answer: String(answer),
      explanation: md`The question is about the ${name} only, so divide by their total, ${totals[g]}. Of those ${totals[g]}, ${count} ${s.verbs[o]}: \(\tfrac{${count}}{${totals[g]}} = ${answer / 100} = ${answer}\%\).`,
    };
  },
};

export const generators: Generator[] = [associationType, fitEquation, interpretModel, predictWithModel, missingCount, percentOfGroup];
