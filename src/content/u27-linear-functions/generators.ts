import { LETTERS, type Generator, type Letter, type Rng } from "../../engine/types";
import type { XY } from "../../visuals/types";
import { linear, md, num } from "../helpers";
import { choiceTable, lineGraph, table } from "./pictures";

type Frac = readonly [top: number, bottom: number];

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Lowest terms, with any minus on top. */
const reduce = (n: number, d: number): Frac => {
  const g = gcd(n, d) * Math.sign(d);
  return [n / g || 0, d / g];
};

/** Lowest-terms fraction as TeX, with the minus in front. */
const tex = ([n, d]: Frac) => (d === 1 ? num(n) : md`${n < 0 ? "\\ng " : ""}\tfrac{${Math.abs(n)}}{${d}}`);

/** The same for a numeric answer: "-3/2". */
const typed = ([n, d]: Frac) => (d === 1 ? `${n}` : `${n}/${d}`);

const paren = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);

const nonZero = (rng: Rng, lo: number, hi: number) => {
  let n = 0;
  while (n === 0) n = rng.int(lo, hi);
  return n;
};

/** "y = mx + b" as TeX. */
const equation = (m: Frac, b: number) => {
  const [n, d] = m;
  if (d === 1) return `y = ${linear(n, b)}`;
  return `y = ${tex(m)}x${b === 0 ? "" : b < 0 ? ` - ${-b}` : ` + ${b}`}`;
};

/** Change in y over change in x (which must be positive), then the slope if that looks different. */
const quotient = (dy: number, dx: number) => {
  const simplest = dy > 0 && dx > 1 && gcd(dy, dx) === 1;
  return md`\dfrac{${num(dy)}}{${dx}}${simplest ? "" : ` = ${tex(reduce(dy, dx))}`}`;
};

const slopeSteps = ([x1, y1]: XY, [x2, y2]: XY) =>
  md`\[\text{slope} = \frac{\text{change in } y}{\text{change in } x} = \frac{${num(y2)} - ${paren(y1)}}{${num(x2)} - ${paren(x1)}} = ${quotient(y2 - y1, x2 - x1)}\]`;

const SLOPES: Frac[] = [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [4, 3], [1, 4], [3, 4]];
const anySlope = (rng: Rng): Frac => {
  const [n, d] = rng.pick(SLOPES);
  return [rng.next() < 0.5 ? n : -n, d];
};

/** Two points or a table → slope. DOK 1. */
export const slopeFromPoints: Generator = {
  id: "8.F.3:slope-from-points",
  standard: "NC.8.F.3",
  make(rng) {
    const m = anySlope(rng);
    const [n, d] = m;
    const base = { standard: "NC.8.F.3", type: "numeric", calculator: false, difficulty: 1, answer: typed(m) } as const;
    const x1 = rng.int(-5, 4);
    const y1 = rng.int(-9, 9);
    const at = (k: number): XY => [x1 + d * k, y1 + n * k];
    if (rng.next() < 0.5) {
      const p = at(0);
      const q = at(rng.int(d === 1 ? 2 : 1, d === 1 ? 5 : 3));
      return {
        ...base,
        prompt: md`A line passes through the points \((${num(p[0])}, ${num(p[1])})\) and \((${num(q[0])}, ${num(q[1])})\). What is the slope of the line?`,
        explanation: md`Subtract the coordinates in the same order, top and bottom.

${slopeSteps(p, q)}`,
      };
    }
    const [i, j] = rng.pick([[1, 2], [1, 3], [2, 3], [2, 5], [1, 4]] as const);
    const pts = [at(0), at(i), at(j)] as const;
    return {
      ...base,
      prompt: md`The table shows a linear function.

${table(pts.map((p) => p[0]), pts.map((p) => p[1]))}

What is the slope of the function?`,
      explanation: md`Pick any two columns. Here are the first two.

${slopeSteps(pts[0], pts[1])}

The first and last columns give the same slope: \(${quotient(pts[2][1] - pts[0][1], pts[2][0] - pts[0][0])}\).`,
    };
  },
};

/** Graph → slope. DOK 1. */
export const slopeFromGraph: Generator = {
  id: "8.F.3:slope-from-graph",
  standard: "NC.8.F.3",
  make(rng) {
    for (;;) {
      const m = anySlope(rng);
      const k = m[1] === 1 ? rng.int(1, 3) : rng.int(1, 2);
      const p: XY = [rng.int(-5, 3), rng.int(-5, 5)];
      const q: XY = [p[0] + m[1] * k, p[1] + m[0] * k];
      if (q[0] > 5 || Math.abs(q[1]) > 5) continue;
      const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
      return {
        standard: "NC.8.F.3",
        type: "numeric",
        calculator: false,
        difficulty: 1,
        prompt: md`A line is graphed.

${lineGraph(p, q)}

What is the slope of the line?`,
        answer: typed(m),
        explanation: md`Go from the left dot, \((${num(p[0])}, ${num(p[1])})\), to the right dot, \((${num(q[0])}, ${num(q[1])})\). The line goes ${dy > 0 ? "**up**" : "**down**"} ${Math.abs(dy)} and **right** ${dx}. So the slope is \(${quotient(dy, dx)}\).${dy < 0 ? " It is negative because the line goes down from left to right." : ""}`,
      };
    }
  },
};

/** Graph → equation. The equations are in random order. DOK 2. */
export const equationFromGraph: Generator = {
  id: "8.F.3:equation-from-graph",
  standard: "NC.8.F.3",
  make(rng) {
    for (;;) {
      const m = anySlope(rng);
      const [n, d] = m;
      const b = nonZero(rng, -5, 5);
      const side = rng.pick([1, -1]);
      const q: XY = [side * d, b + side * n];
      if (Math.abs(n) === d || Math.abs(q[1]) > 5 || (d === 1 && Math.abs(n) === Math.abs(b))) continue;
      const flipped = reduce(d, n);
      const options = [
        { text: equation(m, b) },
        { text: equation([-n, d], b), note: md`The slope has the wrong sign. The line goes ${n > 0 ? "up" : "down"} from left to right, so the slope is ${n > 0 ? "positive" : "negative"}.` },
        { text: equation(flipped, b), note: md`This slope is upside down. Put the change in \(y\) on top and the change in \(x\) on the bottom.` },
        {
          text: `y = ${linear(b, 0)} ${n < 0 ? "-" : "+"} ${tex([Math.abs(n), d])}`,
          note: md`This swaps the slope and the \(y\)-intercept. The slope goes in front of \(x\).`,
        },
      ];
      const shuffled = rng.shuffle(options);
      const notes: Partial<Record<Letter, string>> = {};
      shuffled.forEach((o, i) => {
        if (o.note) notes[LETTERS[i]!] = o.note;
      });
      return {
        standard: "NC.8.F.3",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`A linear function is graphed.

${lineGraph([0, b], q)}

Which equation represents the function?`,
        choices: shuffled.map((o) => md`\(${o.text}\)`),
        answer: LETTERS[shuffled.findIndex((o) => !o.note)]!,
        distractorNotes: notes,
        explanation: md`The line crosses the \(y\)-axis at \((0, ${num(b)})\), so \(b = ${num(b)}\). From one dot to the other, moving right, the line goes ${n > 0 ? "up" : "down"} ${Math.abs(n)} and right ${d}. The slope is \(m = ${tex(m)}\). So the equation is \(${equation(m, b)}\).`,
      };
    }
  },
};

/** Equation, sometimes in disguise → slope or y-intercept. DOK 1 or 2. */
export const readEquation: Generator = {
  id: "8.F.3:read-equation",
  standard: "NC.8.F.3",
  make(rng) {
    const wantSlope = rng.next() < 0.5;
    const ask = wantSlope ? "slope" : md`\(y\)-intercept`;
    const base = { standard: "NC.8.F.3", type: "numeric", calculator: false } as const;
    const finish = (m: Frac, b: Frac) =>
      wantSlope ? md`The slope is the number multiplied by \(x\), which is \(${tex(m)}\).` : md`The \(y\)-intercept is the constant, which is \(${tex(b)}\).`;
    const form = rng.int(0, 2);
    if (form === 0) {
      // b + mx, constant first
      const m = nonZero(rng, -9, 9);
      let b = 0;
      while (b === 0 || b === m) b = nonZero(rng, -12, 12);
      const xTerm = `${m < 0 ? "-" : "+"} ${linear(Math.abs(m), 0)}`;
      return {
        ...base,
        difficulty: 1,
        prompt: md`What is the ${ask} of the line \(y = ${num(b)} ${xTerm}\)?`,
        answer: `${wantSlope ? m : b}`,
        explanation: md`Put the \(x\)-term first: \(y = ${linear(m, b)}\). This is \(y = mx + b\). ${finish([m, 1], [b, 1])}`,
      };
    }
    if (form === 1) {
      // (px + q) / r
      const r = rng.int(2, 6);
      const p = nonZero(rng, -12, 12);
      const q = nonZero(rng, -12, 12);
      const [m, b] = [reduce(p, r), reduce(q, r)];
      const mx = m[1] === 1 ? linear(m[0], 0) : `${tex(m)}x`;
      return {
        ...base,
        difficulty: 2,
        prompt: md`What is the ${ask} of the line \(y = \dfrac{${linear(p, q)}}{${r}}\)?`,
        answer: typed(wantSlope ? m : b),
        explanation: md`Divide **each** term on the top by ${r}: \(y = ${mx} ${b[0] < 0 ? "-" : "+"} ${tex([Math.abs(b[0]), b[1]])}\). ${finish(m, b)}`,
      };
    }
    // a(x + c) + d
    const a = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
    const c = nonZero(rng, -6, 6);
    const d = nonZero(rng, -9, 9);
    const b = a * c + d;
    return {
      ...base,
      difficulty: 2,
      prompt: md`What is the ${ask} of the line \(y = ${num(a)}(${linear(1, c)}) ${d < 0 ? "-" : "+"} ${Math.abs(d)}\)?`,
      answer: `${wantSlope ? a : b}`,
      explanation: md`Distribute: \(y = ${linear(a, a * c)} ${d < 0 ? "-" : "+"} ${Math.abs(d)}\). Combine the constants: \(y = ${linear(a, b)}\). ${
        wantSlope ? finish([a, 1], [b, 1]) : b === 0 ? md`Nothing is left over, so the \(y\)-intercept is 0.` : finish([a, 1], [b, 1])
      }`,
    };
  },
};

/** Three x-values on the same side of 0. */
const oneSide = (rng: Rng): number[] => {
  const start = rng.int(1, 4);
  const [i, j] = rng.pick([[1, 2], [1, 3], [2, 3], [2, 5], [3, 4]] as const);
  const xs = [start, start + i, start + j];
  return rng.next() < 0.3 ? xs.map((x) => -x).reverse() : xs;
};

/** Table that doesn't show x = 0 → y-intercept. DOK 2. */
export const interceptFromTable: Generator = {
  id: "8.F.3:intercept-from-table",
  standard: "NC.8.F.3",
  make(rng) {
    const m = nonZero(rng, -6, 6);
    const b = nonZero(rng, -10, 15);
    const xs = oneSide(rng);
    const ys = xs.map((x) => m * x + b);
    const [x, y] = [xs[0]!, ys[0]!];
    return {
      standard: "NC.8.F.3",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`The table shows a linear function.

${table(xs, ys)}

What is the \(y\)-intercept of the function?`,
      answer: `${b}`,
      explanation: md`First find the slope from two columns.

${slopeSteps([x, y], [xs[1]!, ys[1]!])}

Then use one column in \(y = mx + b\). At \(x = ${num(x)}\), \(y = ${num(y)}\):

\[\begin{aligned} ${num(y)} &= ${num(m)}(${num(x)}) + b \\ ${num(y)} &= ${num(m * x)} + b \\ ${num(b)} &= b \end{aligned}\]

The \(y\)-intercept is \(${num(b)}\).`,
    };
  },
};

/** Which k makes the table linear? DOK 2. */
export const missingValue: Generator = {
  id: "8.F.3:missing-value",
  standard: "NC.8.F.3",
  make(rng) {
    const m = nonZero(rng, -7, 7);
    const b = rng.int(-12, 15);
    const [g1, g2, g3] = rng.pick([[2, 1, 3], [1, 3, 2], [3, 1, 2], [2, 4, 1], [1, 2, 1], [2, 2, 3]] as const);
    const x0 = rng.int(-3, 3);
    const xs = [x0, x0 + g1, x0 + g1 + g2, x0 + g1 + g2 + g3];
    const ys = xs.map((x) => m * x + b);
    const missing = rng.int(2, 3);
    const gap = xs[missing]! - xs[missing - 1]!;
    return {
      standard: "NC.8.F.3",
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`The table shows four pairs of values.

${table(xs, ys.map((y, i) => (i === missing ? md`\(k\)` : y)))}

For what value of \(k\) is \(y\) a linear function of \(x\)?`,
      answer: `${ys[missing]!}`,
      explanation: md`A linear function has the same rate of change everywhere. Find it from the first two columns.

${slopeSteps([xs[0]!, ys[0]!], [xs[1]!, ys[1]!])}

From \(x = ${num(xs[missing - 1]!)}\) to \(x = ${num(xs[missing]!)}\), \(x\) goes up by ${gap}, so \(y\) must change by \(${gap} \cdot ${paren(m)} = ${num(m * gap)}\). So \(k = ${num(ys[missing - 1]!)} + ${paren(m * gap)} = ${num(ys[missing]!)}\).`,
    };
  },
};

/** Is this table linear, and why? The x-values never go up evenly. DOK 2. */
export const linearOrNot: Generator = {
  id: "8.F.3:linear-or-not",
  standard: "NC.8.F.3",
  make(rng) {
    const gaps = rng.pick([[1, 2, 3], [2, 1, 4], [1, 3, 2], [2, 1, 3], [3, 1, 2], [1, 1, 4], [2, 2, 1]] as const);
    const x0 = rng.int(-2, 4);
    const xs = [x0, x0 + gaps[0], x0 + gaps[0] + gaps[1], x0 + gaps[0] + gaps[1] + gaps[2]];
    const isLinear = rng.next() < 0.5;
    const m = nonZero(rng, -5, 6);
    const b = rng.int(-8, 12);
    // Not linear: y changes evenly while x doesn't. The step is a multiple of 6, so the rates are whole or half numbers.
    const step = rng.pick([-12, -6, 6, 12]);
    const ys = xs.map((x, i) => (isLinear ? m * x + b : b + step * i));
    const rates = gaps.map((g, i) => {
      const dy = ys[i + 1]! - ys[i]!;
      return md`from \(x = ${num(xs[i]!)}\) to \(x = ${num(xs[i + 1]!)}\), \(${quotient(dy, g)}\)`;
    });
    const texts = {
      same: "It is linear, because the rate of change is the same everywhere.",
      even: md`It is linear, because the \(y\)-values change by the same amount each time.`,
      differs: "It is not linear, because the rate of change is not the same everywhere.",
      uneven: md`It is not linear, because the \(y\)-values change by different amounts.`,
    };
    const notes: Partial<Record<keyof typeof texts, string>> = isLinear
      ? {
          even: md`The \(y\)-values don't change by the same amount here. That's fine, because the \(x\)-values don't either.`,
          differs: md`Divide each change in \(y\) by the change in \(x\). You get \(${num(m)}\) every time.`,
          uneven: md`The \(x\)-values change by different amounts too. Divide each change in \(y\) by its change in \(x\) before you decide.`,
        }
      : {
          same: md`Divide each change in \(y\) by the change in \(x\). The results are not all equal.`,
          even: md`This looks only at \(y\). The \(x\)-values don't go up evenly, so the rate of change isn't the same.`,
          uneven: md`The \(y\)-values do change by the same amount each time. It's the \(x\)-values that don't.`,
        };
    const order = rng.shuffle(Object.keys(texts) as (keyof typeof texts)[]);
    const distractorNotes: Partial<Record<Letter, string>> = {};
    order.forEach((k, i) => {
      if (notes[k]) distractorNotes[LETTERS[i]!] = notes[k];
    });
    return {
      standard: "NC.8.F.3",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`The table shows a function.

${table(xs, ys)}

Which statement about the function is true?`,
      choices: order.map((k) => texts[k]),
      answer: LETTERS[order.indexOf(isLinear ? "same" : "differs")]!,
      distractorNotes,
      explanation: md`Divide the change in \(y\) by the change in \(x\) for each pair of neighbors: ${rates.join("; ")}. ${
        isLinear ? "The rate of change is always the same, so the function is linear." : "The rate of change is not the same, so the function is not linear."
      }`,
    };
  },
};

/** Two functions in different forms → difference of slopes or of y-intercepts. DOK 2. */
export const howMuchGreater: Generator = {
  id: "8.F.2:how-much-greater",
  standard: "NC.8.F.2",
  make(rng) {
    for (;;) {
      const useGraph = rng.next() < 0.5;
      const [m1, m2] = [nonZero(rng, -6, 6), nonZero(rng, useGraph ? -4 : -6, useGraph ? 4 : 6)];
      const [b1, b2] = [nonZero(rng, -9, 9), nonZero(rng, useGraph ? -5 : -9, useGraph ? 5 : 9)];
      if (m1 === m2 || b1 === b2) continue;
      let shown: string;
      let how: string;
      if (useGraph) {
        const side = rng.pick([1, -1]);
        const q: XY = [side, b2 + side * m2];
        if (Math.abs(q[1]) > 5) continue;
        shown = `**Function B**\n\n${lineGraph([0, b2], q)}`;
        how = md`Its graph crosses the \(y\)-axis at \(${num(b2)}\), and it goes ${m2 > 0 ? "up" : "down"} ${Math.abs(m2)} for every 1 to the right.`;
      } else {
        const xs = oneSide(rng);
        const ys = xs.map((x) => m2 * x + b2);
        shown = `**Function B**\n\n${table(xs, ys)}`;
        how = md`From the first two columns, the slope is \(${quotient(ys[1]! - ys[0]!, xs[1]! - xs[0]!)}\). At \(x = ${num(xs[0]!)}\), \(${num(ys[0]!)} = ${num(m2)}(${num(xs[0]!)}) + b\), so \(b = ${num(b2)}\).`;
      }
      const slope = rng.next() < 0.5;
      const [one, two] = slope ? [m1, m2] : [b1, b2];
      const first = one > two;
      const [hi, lo] = first ? [one, two] : [two, one];
      const what = slope ? "slope" : md`\(y\)-intercept`;
      return {
        standard: "NC.8.F.2",
        type: "numeric",
        calculator: false,
        difficulty: 2,
        prompt: md`Two linear functions are shown.

**Function A:** \(y = ${linear(m1, b1)}\)

${shown}

How much greater is the ${what} of Function ${first ? "A" : "B"} than the ${what} of Function ${first ? "B" : "A"}?`,
        answer: `${hi - lo}`,
        explanation: md`**Function A:** the slope is \(${num(m1)}\) and the \(y\)-intercept is \(${num(b1)}\).

**Function B:** ${how} So the slope is \(${num(m2)}\) and the \(y\)-intercept is \(${num(b2)}\).

Subtract the ${slope ? "slopes" : md`\(y\)-intercepts`}: \(${num(hi)} - ${paren(lo)} = ${hi - lo}\).`,
      };
    }
  },
};

/** Which table has a greater slope than the equation? DOK 2. */
export const tableWithGreaterSlope: Generator = {
  id: "8.F.2:table-with-greater-slope",
  standard: "NC.8.F.2",
  make(rng) {
    const m = rng.int(3, 9);
    // At most 4 above 0, which keeps clear of a released item's equation.
    const b = nonZero(rng, -12, 4);
    const start = rng.int(1, 4);
    const make = (slope: number, first: number, i: number, j: number) => {
      const xs = [start, start + i, start + j];
      return { slope, xs, ys: xs.map((x) => first + slope * (x - start)) };
    };
    const low = rng.int(1, 6);
    const [i, j] = rng.pick([[1, 2], [1, 3], [2, 3]] as const);
    const less = rng.int(1, 2);
    const options = [
      { ...make(m + rng.int(1, 2), low, i, j) },
      { ...make(m, low + rng.int(8, 15), i, j), note: md`This table's slope is ${m}. That is **equal** to the slope of the equation, not greater.` },
      {
        ...make(m - less, low + rng.int(20, 30), i, j),
        note: md`The \(y\)-values are big, but the slope is only ${m - less}. Slope is about how fast \(y\) changes, not how big it is.`,
      },
      {
        ...make(m - 1, low + rng.int(2, 6), 3, 5),
        note: md`\(y\) goes up by ${3 * (m - 1)} at first, but \(x\) goes up by 3. The slope is \(${3 * (m - 1)} \div 3 = ${m - 1}\).`,
      },
    ];
    const shuffled = rng.shuffle(options);
    const right = shuffled.findIndex((o) => !("note" in o));
    const notes: Partial<Record<Letter, string>> = {};
    shuffled.forEach((o, k) => {
      if ("note" in o && o.note) notes[LETTERS[k]!] = o.note;
    });
    return {
      standard: "NC.8.F.2",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`Each table shows a linear function. Which one has a greater slope than the line \(y = ${linear(m, b)}\)?`,
      choices: shuffled.map((o) => choiceTable(o.xs, o.ys)),
      answer: LETTERS[right]!,
      distractorNotes: notes,
      explanation: md`The slope of the equation is ${m}. Find the slope of each table by dividing the change in \(y\) by the change in \(x\).

${shuffled.map((o, k) => md`- ${LETTERS[k]!}: \(${quotient(o.ys[1]! - o.ys[0]!, o.xs[1]! - o.xs[0]!)}\)`).join("\n")}

Only ${LETTERS[right]!} has a slope greater than ${m}.`,
    };
  },
};

export const generators: Generator[] = [
  slopeFromPoints,
  slopeFromGraph,
  equationFromGraph,
  readEquation,
  interceptFromTable,
  missingValue,
  linearOrNot,
  howMuchGreater,
  tableWithGreaterSlope,
];
