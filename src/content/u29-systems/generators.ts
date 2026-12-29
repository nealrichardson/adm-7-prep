import type { Generator, Rng } from "../../engine/types";
import { checkFigure, replaceFigures } from "../../visuals/figure";
import { linear, mcFields, md, num, type Option } from "../helpers";
import { clearLabels, line, readable, twoLines, valueAt, type Line } from "./graphs";

const STANDARD = "NC.8.EE.8" as const;

const point = (x: number, y: number) => md`\((${num(x)}, ${num(y)})\)`;

/** y-side of a line as TeX, such as "\ng \tfrac{1}{2}x + 3". */
function rule({ n, d, b }: Line): string {
  if (d === 1) return linear(n, b);
  const tail = b === 0 ? "" : b < 0 ? ` - ${-b}` : ` + ${b}`;
  return `${n < 0 ? "\\ng " : ""}\\tfrac{${Math.abs(n)}}{${d}}x${tail}`;
}

const system = (first: string, second: string) => md`\[\begin{aligned} ${first} \\ ${second} \end{aligned}\]`;

/** Choices in random order, since points have no natural one. Null if two are equal. */
function tryMc(rng: Rng, text: string, distractors: Omit<Option, "key">[]) {
  if (new Set([text, ...distractors.map((d) => d.text)]).size !== 4) return null;
  const [first, ...rest] = rng.shuffle([0, 1, 2, 3]);
  return mcFields(
    { text, key: first! },
    distractors.map((d, i) => ({ ...d, key: rest[i]! })),
  );
}

const SLOPES = [
  [1, 1], [2, 1], [3, 1], [1, 2], [1, 3], [-1, 1], [-2, 1], [-3, 1], [-1, 2], [-1, 3],
] as const;

/** Lines that cross at a whole-number point on the grid, at an angle wide enough to read. */
function crossingLines(rng: Rng): { p: Line; q: Line; x: number; y: number } {
  for (;;) {
    const [x, y] = [rng.int(-4, 4), rng.int(-4, 4)];
    if (x === 0 || y === 0) continue; // on an axis, the lines would cover its numbers
    const [p, q] = rng
      .shuffle(SLOPES)
      .slice(0, 2)
      .map(([n, d]) => line(n, y - (n * x) / d, d)) as [Line, Line];
    if (![p, q].every((l) => Number.isInteger(l.b) && Math.abs(l.b) <= 5)) continue;
    const between = Math.abs(Math.atan(p.n / p.d) - Math.atan(q.n / q.d));
    if (Math.min(between, Math.PI - between) < 0.6) continue;
    if (readable(p, q) && clearLabels(p, q)) return { p, q, x, y };
  }
}

/** Do the line names fit without covering a number on an axis? */
function drawsCleanly(figure: string): boolean {
  let clean = true;
  replaceFigures(figure, (spec) => {
    clean &&= checkFigure(spec).length === 0;
    return "";
  });
  return clean;
}

/** Read the solution of a system from its graph. DOK 1. */
export const readCrossing: Generator = {
  id: "8.EE.8:read-crossing",
  standard: STANDARD,
  make(rng) {
    for (;;) {
      const { p, q, x, y } = crossingLines(rng);
      const sideways = x < 0 ? "left" : "right";
      const fields = tryMc(rng, point(x, y), [
        { text: point(y, x), note: md`The numbers are switched. The \(x\)-coordinate comes first: \(x = ${num(x)}\) and \(y = ${num(y)}\).` },
        { text: point(0, p.b), note: md`This is where line \(p\) crosses the \(y\)-axis. The solution is where the two **lines** cross each other.` },
        { text: point(-x, y), note: md`Check the sign of \(x\). The lines cross to the **${sideways}** of the \(y\)-axis, so \(x\) is ${x < 0 ? "negative" : "positive"}.` },
      ]);
      const graph = twoLines(p, q, { labels: ["p", "q"] });
      if (!fields || !drawsCleanly(graph)) continue;
      return {
        standard: STANDARD,
        type: "mc",
        calculator: false,
        difficulty: 1,
        prompt: md`Lines \(p\) and \(q\) show a system of equations.

${graph}

What is the solution to the system?`,
        ...fields,
        explanation: md`The solution is the point where the lines cross. From the origin, go ${Math.abs(x)} ${sideways} and ${Math.abs(y)} ${y < 0 ? "down" : "up"}. The lines cross at ${point(x, y)}.`,
      };
    }
  },
};

/** Which point makes both equations true? DOK 1. */
export const checkBoth: Generator = {
  id: "8.EE.8:check-both-equations",
  standard: STANDARD,
  make(rng) {
    for (;;) {
      const [x, y] = [rng.int(-4, 5), rng.int(-9, 9)];
      const [m, k] = rng.shuffle([-4, -3, -2, -1, 1, 2, 3, 4]) as [number, number];
      const [p, q] = [line(m, y - m * x), line(k, y - k * x)];
      if (Math.abs(p.b) > 12 || Math.abs(q.b) > 12) continue;
      const only = (yes: Line, no: Line, x1: number) => {
        const y1 = valueAt(yes, x1);
        return {
          text: point(x1, y1),
          note: md`This point makes \(y = ${rule(yes)}\) true. But when \(x = ${num(x1)}\), \(${rule(no)}\) is \(${num(valueAt(no, x1))}\), not \(${num(y1)}\).`,
        };
      };
      const fields = tryMc(rng, point(x, y), [
        only(p, q, x + rng.pick([-2, -1, 1, 2])),
        only(q, p, x + rng.pick([-2, -1, 1, 2])),
        { text: point(y, x), note: md`The numbers are switched. \(x = ${num(x)}\) and \(y = ${num(y)}\) work, and \(x\) goes first.` },
      ]);
      if (!fields) continue;
      // A slope of 1 or ⁻1 isn't written out: 5, not 1(5).
      const term = (m: number) => (m === 1 ? num(x) : m !== -1 ? md`${num(m)}(${num(x)})` : x < 0 ? md`\ng (${num(x)})` : num(-x));
      const works = (l: Line) => md`\(${term(l.n)}${l.b === 0 ? "" : l.b < 0 ? ` - ${-l.b}` : ` + ${l.b}`} = ${num(y)}\) ✓`;
      return {
        standard: STANDARD,
        type: "mc",
        calculator: false,
        difficulty: 1,
        prompt: md`Which ordered pair is the solution to the system of equations shown below?

${system(`y &= ${rule(p)}`, `y &= ${rule(q)}`)}`,
        ...fields,
        explanation: md`The solution makes **both** equations true. Try ${point(x, y)}.

- First equation: ${works(p)}
- Second equation: ${works(q)}

Every other choice fails at least one equation.`,
      };
    }
  },
};

const slopeWords = ({ n, d }: Line) => `${n < 0 ? "down" : "up"} ${Math.abs(n)} and right ${d}`;

/** Graph two lines and give one coordinate of the crossing point. DOK 2. */
export const graphToSolve: Generator = {
  id: "8.EE.8:graph-to-solve",
  standard: STANDARD,
  make(rng) {
    const { p, q, x, y } = crossingLines(rng);
    const axis = rng.pick(["x", "y"] as const);
    return {
      standard: STANDARD,
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`The two equations shown below are graphed on the same coordinate plane.

${system(`y &= ${rule(p)}`, `y &= ${rule(q)}`)}

What is the \(${axis}\)-coordinate of the point where the lines cross?`,
      answer: `${axis === "x" ? x : y}`,
      explanation: md`Graph both lines.

- First line: start at ${point(0, p.b)}. The slope says to go ${slopeWords(p)}.
- Second line: start at ${point(0, q.b)}. The slope says to go ${slopeWords(q)}.

${twoLines(p, q, { mark: [x, y] })}

The lines cross at ${point(x, y)}, so the \(${axis}\)-coordinate is \(${num(axis === "x" ? x : y)}\).`,
    };
  },
};

/** One, no, or infinitely many solutions? DOK 1 (both in y = mx + b) or 2 (rewrite one first). */
export const countCrossings: Generator = {
  id: "8.EE.8:count-crossings",
  standard: STANDARD,
  make(rng) {
    for (;;) {
      const kind = rng.pick(["none", "one", "one", "all"] as const);
      const m = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      const b = rng.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
      const first = line(m, b);
      let second: Line;
      let one: [number, number] | null = null;
      if (kind === "all") second = first;
      else if (kind === "none") second = line(m, rng.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]));
      else {
        const x = rng.int(-3, 3);
        const k = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
        const y = m * x + b;
        second = line(k, y - k * x);
        one = [x, y];
      }
      if (kind !== "all" && second.n === first.n && second.b === first.b) continue;
      if (kind === "one" && (second.n === first.n || second.b === 0 || Math.abs(second.b) > 15)) continue;

      const times = kind === "all" || rng.next() < 0.5 ? rng.pick([2, 3, 4]) : 1;
      const second2 = times === 1 ? `y &= ${rule(second)}` : `${times}y &= ${linear(times * second.n, times * second.b)}`;

      const single = ([x, y]: readonly [number, number]) => md`exactly one solution, ${point(x, y)}`;
      let wrong: [number, number, string][];
      if (kind === "all") {
        const why = "This point is on both lines, but so is **every** other point on the line. The equations are equivalent.";
        wrong = [[0, b, why], [1, m + b, why]];
      } else if (kind === "none") {
        const on = (which: string) => md`This point is only on the ${which} line. It is where that line crosses the \(y\)-axis.`;
        wrong = [[0, b, on("first")], [0, second.b, on("second")]];
      } else {
        const [x, y] = one!;
        wrong =
          x === y
            ? []
            : [[y, x, md`There is one solution, but these numbers are switched. The \(x\)-coordinate goes first.`]];
        if (!wrong.length) continue;
      }
      const singles = [
        ...(one ? [{ at: one, note: undefined as string | undefined }] : []),
        ...wrong.map(([x, y, note]) => ({ at: [x, y] as [number, number], note })),
      ].sort((s, t) => s.at[0] - t.at[0] || s.at[1] - t.at[1]);

      const slopes = md`The slopes are \(${num(first.n)}\) and \(${num(second.n)}\), and the \(y\)-intercepts are \(${num(first.b)}\) and \(${num(second.b)}\).`;
      const none = {
        text: "no solutions",
        key: 0,
        note: kind === "all" ? md`Lines with no solutions have the same slope and ***different*** \(y\)-intercepts. These have the same \(y\)-intercept too.` : md`Only parallel lines have no solutions. These slopes are different, so the lines cross.`,
      };
      const all = {
        text: "infinitely many solutions",
        key: 3,
        note: kind === "none" ? md`The slopes match, but the \(y\)-intercepts don't. These are two different lines.` : md`That happens only when both equations make the same line. These slopes are different.`,
      };
      const options: Option[] = [none, ...singles.map((s, i) => ({ text: single(s.at), note: s.note, key: i + 1 })), all];
      const right = kind === "none" ? 0 : kind === "all" ? 3 : options.findIndex((o) => o.text === single(one!));
      const correct = options[right]!;

      const rewrite = times === 1 ? "" : md`Divide every term in the second equation by ${times}: \(y = ${rule(second)}\). `;
      const because = {
        all: md`Both equations are \(y = ${rule(first)}\), so they make the ***same line***. Every point on it is a solution: there are infinitely many solutions.`,
        none: md`${slopes} The slopes are the same and the \(y\)-intercepts are different, so the lines are parallel. They never cross, so there are no solutions.`,
        one: one
          ? md`${slopes} The slopes are different, so the lines cross exactly once. Check ${point(...one)}: when \(x = ${num(one[0])}\), both equations give \(y = ${num(one[1])}\).`
          : "",
      }[kind];
      return {
        standard: STANDARD,
        type: "mc",
        calculator: false,
        difficulty: times === 1 ? 1 : 2,
        prompt: md`How many solutions does the system of equations shown below have?

${system(`y &= ${rule(first)}`, second2)}`,
        ...mcFields({ text: correct.text, key: correct.key }, options.filter((o) => o !== correct)),
        explanation: rewrite + because,
      };
    }
  },
};

type Shop = {
  intro: string;
  names: [string, string];
  /** "charges a $20 ___ plus $4 for each ___" */
  fee: string;
  each: string;
  question: string;
  unit: string;
  rate: [number, number];
  smallFee: [number, number];
  gap: [number, number];
  count: [number, number];
  maxFee: number;
};

const SHOPS: Shop[] = [
  { intro: "Two shops rent bikes.", names: ["Pedal Place", "Wheel World"], fee: "fee", each: "hour", question: "How many hours", unit: "hours", rate: [4, 9], smallFee: [3, 10], gap: [1, 3], count: [2, 8], maxFee: 25 },
  { intro: "Two companies rent moving trucks.", names: ["Haul-It", "Big Box Trucks"], fee: "rental fee", each: "mile", question: "How many miles", unit: "miles", rate: [1, 2], smallFee: [20, 40], gap: [1, 1], count: [10, 40], maxFee: 75 },
  { intro: "Two teachers give violin lessons.", names: ["Ms. Rao", "Mr. Lund"], fee: "sign-up fee", each: "lesson", question: "How many lessons", unit: "lessons", rate: [25, 38], smallFee: [10, 30], gap: [2, 5], count: [4, 12], maxFee: 75 },
  { intro: "Two companies print stickers.", names: ["Peel Press", "Sticky Studio"], fee: "design fee", each: "sheet", question: "How many sheets", unit: "sheets", rate: [2, 5], smallFee: [4, 12], gap: [1, 2], count: [5, 20], maxFee: 40 },
];

/** When do two costs become equal, and what is the cost then? DOK 2. */
export const equalCosts: Generator = {
  id: "8.EE.8:equal-costs",
  standard: STANDARD,
  make(rng) {
    for (;;) {
      const s = rng.pick(SHOPS);
      const low = rng.int(...s.rate);
      const gap = rng.int(...s.gap);
      const small = rng.int(...s.smallFee);
      const n = rng.int(...s.count);
      const big = small + gap * n;
      if (big > s.maxFee) continue;
      const cost = big + low * n;
      const askCost = rng.next() < 0.3;
      const [first, second] = rng.shuffle([
        { fee: big, rate: low },
        { fee: small, rate: low + gap },
      ]) as [{ fee: number; rate: number }, { fee: number; rate: number }];
      const v = s.each === "lesson" ? "n" : s.each[0]!; // an l looks like a 1
      const expr = (o: { fee: number; rate: number }) => `${o.fee} + ${linear(o.rate, 0, v)}`;
      const bullet = (name: string, o: { fee: number; rate: number }) => `- ${name} charges ${[8, 11, 18].includes(o.fee) ? "an" : "a"} $${o.fee} ${s.fee} plus $${o.rate} for each ${s.each}.`;
      return {
        standard: STANDARD,
        type: "numeric",
        calculator: false,
        difficulty: 2,
        prompt: md`${s.intro}

${bullet(s.names[0], first)}
${bullet(s.names[1], second)}

${askCost ? md`For a certain number of ${s.unit}, the two costs are the same. What is that cost, in dollars?` : md`${s.question} would make the two costs the same?`}`,
        unit: askCost ? "dollars" : s.unit,
        answer: `${askCost ? cost : n}`,
        explanation: md`Let \(${v}\) be the number of ${s.unit}. The costs are \(${expr(first)}\) and \(${expr(second)}\). Set them equal, with the bigger fee on the left:

\[\begin{aligned} ${big} + ${linear(low, 0, v)} &= ${small} + ${linear(low + gap, 0, v)} \\ ${big} &= ${small} + ${linear(gap, 0, v)} \\ ${gap * n} &= ${linear(gap, 0, v)}${gap === 1 ? "" : md` \\ ${n} &= ${v}`} \end{aligned}\]

Check: \(${big} + ${low === 1 ? n : `${low}(${n})`} =${cost}\) and \(${small} + ${low + gap}(${n}) = ${cost}\). ✓ The costs are both $${cost} for ${n} ${s.unit}.`,
      };
    }
  },
};

export const generators: Generator[] = [readCrossing, checkBoth, graphToSolve, countCrossings, equalCosts];
