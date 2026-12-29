import type { Generator, Rng } from "../../engine/types";
import { fig } from "../../visuals/figure";
import { linear, mcFields, md, num } from "../helpers";

const nonZero = (rng: Rng, lo: number, hi: number) => {
  let n = 0;
  while (n === 0) n = rng.int(lo, hi);
  return n;
};

type Distractor = { text: string; note: string };

/**
 * Build the choices in random order, so the answer's position gives nothing away.
 * Returns null if two choices are equal (caller retries).
 */
function tryMc(rng: Rng, correct: string, distractors: Distractor[]) {
  const [first, ...rest] = rng.shuffle([0, 1, 2, 3]);
  try {
    return mcFields(
      { text: correct, key: first! },
      distractors.map((d, i) => ({ ...d, key: rest[i]! })),
    );
  } catch {
    return null;
  }
}

/** The step that undoes "+ q". */
const undoAdd = (q: number) => (q > 0 ? `Subtract ${q} from both sides` : `Add ${-q} to both sides`);

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** Positive a/b as LaTeX: a whole number or a mixed number in lowest terms. */
function mixed(a: number, b: number): string {
  const whole = Math.floor(a / b);
  const rest = a % b;
  if (rest === 0) return `${whole}`;
  const g = gcd(rest, b);
  return `${whole === 0 ? "" : whole}\\tfrac{${rest / g}}{${b / g}}`;
}

/** px + q = r, or (1/d)x + q = r, with a whole-number solution. DOK 1. */
export const twoStepEquation: Generator = {
  id: "7.EE.4:two-step-equation",
  standard: "NC.7.EE.4",
  make(rng) {
    const base = { standard: "NC.7.EE.4", type: "numeric", calculator: false, difficulty: 1 } as const;
    const q = nonZero(rng, -12, 12);
    if (rng.next() < 0.25) {
      const d = rng.int(2, 6);
      const quotient = nonZero(rng, -6, 6);
      const x = d * quotient;
      const r = quotient + q;
      const left = `\\tfrac{1}{${d}}x ${q < 0 ? "-" : "+"} ${Math.abs(q)}`;
      return {
        ...base,
        prompt: md`What is the value of \(x\) in the equation \(${left} = ${num(r)}\)?`,
        answer: String(x),
        explanation: md`${undoAdd(q)}: \(\tfrac{1}{${d}}x = ${num(quotient)}\). Multiply both sides by ${d}: \(x = ${num(x)}\).`,
      };
    }
    const p = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
    const x = nonZero(rng, -12, 12);
    const r = p * x + q;
    return {
      ...base,
      prompt: md`What is the value of \(x\) in the equation \(${linear(p, q)} = ${num(r)}\)?`,
      answer: String(x),
      explanation: md`${undoAdd(q)}: \(${linear(p, 0)} = ${num(p * x)}\). Divide both sides by \(${num(p)}\): \(x = ${num(x)}\).`,
    };
  },
};

/** p(x + q) = r with a whole-number solution. DOK 1. */
export const parenthesesEquation: Generator = {
  id: "7.EE.4:parentheses-equation",
  standard: "NC.7.EE.4",
  make(rng) {
    const p = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
    const q = nonZero(rng, -9, 9);
    const inside = nonZero(rng, -10, 10);
    const x = inside - q;
    return {
      standard: "NC.7.EE.4",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`What is the value of \(x\) in the equation \(${num(p)}(${linear(1, q)}) = ${num(p * inside)}\)?`,
      answer: String(x),
      explanation: md`Divide both sides by \(${num(p)}\): \(${linear(1, q)} = ${num(inside)}\). ${undoAdd(q)}: \(x = ${num(x)}\).`,
    };
  },
};

/** A two-step equation in n, with its solution for ruling out choices that happen to agree. */
type Eq = { tex: string; solution: number };
type EqDistractor = Eq & { note: string };

/** Turn a sentence about a number into an equation. DOK 1. */
export const writeEquation: Generator = {
  id: "7.EE.4:write-equation",
  standard: "NC.7.EE.4",
  make(rng) {
    const form = rng.pick(["more", "less", "sum", "difference"] as const);
    for (;;) {
      const p = rng.int(2, 9);
      const q = rng.int(2, 12);
      const n = rng.int(2, 15);
      const r = form === "more" ? p * n + q : form === "less" ? p * n - q : form === "sum" ? p * (n + q) : p * (n - q);
      if (p === q || r <= 0) continue;

      // The four ways to put p and q together, and the versions with p and q switched.
      const plus: Eq = { tex: `${p}n + ${q} = ${r}`, solution: (r - q) / p };
      const minus: Eq = { tex: `${p}n - ${q} = ${r}`, solution: (r + q) / p };
      const timesSum: Eq = { tex: `${p}(n + ${q}) = ${r}`, solution: r / p - q };
      const timesDiff: Eq = { tex: `${p}(n - ${q}) = ${r}`, solution: r / p + q };
      const swapPlus: Eq = { tex: `${q}n + ${p} = ${r}`, solution: (r - p) / q };
      const swapMinus: Eq = { tex: `${q}n - ${p} = ${r}`, solution: (r + p) / q };
      const swapSum: Eq = { tex: `${q}(n + ${p}) = ${r}`, solution: r / q - p };
      const swapDiff: Eq = { tex: `${q}(n - ${p}) = ${r}`, solution: r / q + p };
      const backMinus: Eq = { tex: `${q} - ${p}n = ${r}`, solution: (q - r) / p };
      const backDiff: Eq = { tex: `${p}(${q} - n) = ${r}`, solution: q - r / p };

      const switched = md`This switches the ${p} and the ${q}. The multiplying is done by ${p}.`;
      const onlyNumber = md`Only the number is multiplied by ${p}, so there are no parentheses around \(n\) and ${q}.`;
      const { sentence, correct, wrong, why } = {
        more: {
          sentence: `${q} more than ${p} times a number, \\(n\\), is ${r}.`,
          correct: plus,
          wrong: [
            { ...timesSum, note: onlyNumber },
            { ...minus, note: md`"More than" means add ${q}, not subtract it.` },
            { ...swapPlus, note: switched },
          ] as EqDistractor[],
          why: md`"${p} times a number" is \(${p}n\). "${q} more than" that means add ${q}`,
        },
        less: {
          sentence: `${q} less than ${p} times a number, \\(n\\), is ${r}.`,
          correct: minus,
          wrong: [
            { ...backMinus, note: md`This is backwards. Start with \(${p}n\) and take away ${q}.` },
            { ...timesDiff, note: onlyNumber },
            { ...swapMinus, note: switched },
          ] as EqDistractor[],
          why: md`"${p} times a number" is \(${p}n\). "${q} less than" that means take away ${q}`,
        },
        sum: {
          sentence: `The product of ${p} and the sum of a number, \\(n\\), and ${q} is ${r}.`,
          correct: timesSum,
          wrong: [
            { ...plus, note: md`This multiplies only \(n\) by ${p}. The **whole sum** is multiplied, so it needs parentheses.` },
            { ...timesDiff, note: md`"Sum" means add, not subtract.` },
            { ...swapSum, note: switched },
          ] as EqDistractor[],
          why: md`"The sum of a number and ${q}" is \(n + ${q}\). The whole sum is multiplied by ${p}, so put it in parentheses`,
        },
        difference: {
          sentence: `When ${q} is subtracted from a number, \\(n\\), and the result is multiplied by ${p}, the answer is ${r}.`,
          correct: timesDiff,
          wrong: [
            { ...minus, note: md`This multiplies only \(n\) by ${p}. The **whole result** is multiplied, so it needs parentheses.` },
            { ...backDiff, note: md`This is backwards. ${q} is subtracted **from** \(n\), so \(n\) comes first.` },
            { ...swapDiff, note: switched },
          ] as EqDistractor[],
          why: md`"${q} is subtracted from a number" is \(n - ${q}\). That whole result is multiplied by ${p}, so put it in parentheses`,
        },
      }[form];
      if (wrong.some((w) => Math.abs(w.solution - correct.solution) < 1e-9)) continue;
      const fields = tryMc(
        rng,
        md`\(${correct.tex}\)`,
        wrong.map((w) => ({ text: md`\(${w.tex}\)`, note: w.note })),
      );
      if (!fields) continue;
      return {
        standard: "NC.7.EE.4",
        type: "mc",
        calculator: false,
        difficulty: 1,
        prompt: md`${sentence} Which equation shows this?`,
        ...fields,
        explanation: md`${why}: \(${correct.tex}\).`,
      };
    }
  },
};

/** A short story to write as an equation and solve. DOK 2. */
export const equationStory: Generator = {
  id: "7.EE.4:equation-story",
  standard: "NC.7.EE.4",
  make(rng) {
    const base = { standard: "NC.7.EE.4", type: "numeric", calculator: false, difficulty: 2 } as const;
    const kind = rng.pick(["once-plus-each", "going-down", "groups"] as const);
    if (kind === "once-plus-each") {
      const p = rng.int(2, 9);
      const q = rng.int(5, 30);
      const x = rng.int(3, 12);
      const r = p * x + q;
      const [story, ask, unit] = rng.pick([
        [`A necklace costs $${q} plus $${p} for each charm. Amara's necklace costs $${r}.`, "How many charms does it have?", "charms"],
        [`A gym charges $${q} to join plus $${p} for each climbing class. Diego pays $${r}.`, "How many climbing classes does he take?", "classes"],
        [`Mei has $${q} in a jar. She adds $${p} each week.`, `After how many weeks will she have $${r}?`, "weeks"],
      ] as const);
      return {
        ...base,
        prompt: `${story} ${ask}`,
        unit,
        answer: String(x),
        explanation: md`Let \(x\) be the number of ${unit}. The ${q} is counted once, and the ${p} is counted for each one: \(${p}x + ${q} = ${r}\). Subtract ${q}: \(${p}x = ${p * x}\). Divide by ${p}: \(x = ${x}\).`,
      };
    }
    if (kind === "going-down") {
      const p = rng.int(2, 9);
      const x = rng.int(3, 12);
      const left = rng.int(3, 30);
      const start = p * x + left;
      const [story, ask, unit] = rng.pick([
        [`Omar has $${start} on a lunch card. Each lunch costs $${p}. Now there is $${left} left on the card.`, "How many lunches did he buy?", "lunches"],
        [`A baker has ${start} pounds of flour. She uses ${p} pounds each day. Now she has ${left} pounds left.`, "For how many days has she been using the flour?", "days"],
        [`A balloon is ${start} meters above the ground. It comes down ${p} meters each minute.`, `After how many minutes will it be ${left} meters above the ground?`, "minutes"],
      ] as const);
      return {
        ...base,
        prompt: `${story} ${ask}`,
        unit,
        answer: String(x),
        explanation: md`Let \(x\) be the number of ${unit}. Start with ${start} and take away ${p} for each one: \(${start} - ${p}x = ${left}\). Subtract ${start} from both sides: \(\ng ${p}x = \ng ${p * x}\). Divide by \(\ng ${p}\): \(x = ${x}\).`,
      };
    }
    const p = rng.int(3, 9);
    const q = rng.int(2, 9);
    const x = rng.int(4, 20);
    const r = p * (x + q);
    const [story, ask] = rng.pick([
      [`${p} friends go to a museum. Each friend buys a ticket, and a map for $${q}. They pay $${r} in all.`, "What is the cost, in dollars, of one ticket?"],
      [`A teacher buys ${p} art kits. Each kit has a paint set, and a brush that costs $${q}. The total cost is $${r}.`, "What is the cost, in dollars, of one paint set?"],
      [`Lucy orders ${p} flower baskets. The baskets all have the same price, and it costs $${q} more to deliver each one. She pays $${r} in all.`, "What is the cost, in dollars, of one basket without delivery?"],
    ] as const);
    return {
      ...base,
      prompt: `${story} ${ask}`,
      unit: "dollars",
      answer: String(x),
      explanation: md`Let \(x\) be the cost you want. Each group costs \(x + ${q}\), and there are ${p} groups: \(${p}(x + ${q}) = ${r}\). Divide by ${p}: \(x + ${q} = ${x + q}\). Subtract ${q}: \(x = ${x}\).`,
    };
  },
};

type Op = "<" | ">" | "\\le" | "\\ge";
const OPS: readonly Op[] = ["<", ">", "\\le", "\\ge"];
const FLIP: Record<Op, Op> = { "<": ">", ">": "<", "\\le": "\\ge", "\\ge": "\\le" };
const isClosed = (op: Op) => op === "\\le" || op === "\\ge";
const pointsRight = (op: Op) => op === ">" || op === "\\ge";

/** Negative numbers in plain text use the raised minus. */
const plain = (n: number) => (n < 0 ? `⁻${-n}` : `${n}`);

/** Match an inequality with its graph on a number line, in either direction. DOK 1. */
export const graphInequality: Generator = {
  id: "7.EE.4:graph-inequality",
  standard: "NC.7.EE.4",
  make(rng) {
    const k = rng.int(-12, 12);
    const op = rng.pick(OPS);
    const symbol = (o: Op) => md`\(x ${o} ${num(k)}\)`;
    const graph = (o: Op) =>
      `${isClosed(o) ? "closed" : "open"} circle at ${plain(k)} with an arrow to the ${pointsRight(o) ? "right" : "left"}`;
    const picture = (o: Op) =>
      fig({
        kind: "numberLine",
        alt: `${isClosed(o) ? "A" : "An"} ${graph(o)}.`,
        min: k - 5,
        max: k + 5,
        ranges: [pointsRight(o) ? { from: k, openFrom: !isClosed(o) } : { to: k, openTo: !isClosed(o) }],
      });
    const toGraph = rng.next() < 0.5;
    const text = toGraph ? picture : symbol;

    const circleWhy = isClosed(op)
      ? md`${plain(k)} is included, so the circle is closed`
      : md`${plain(k)} is not included, so the circle is open`;
    const arrowWhy = pointsRight(op)
      ? "Greater numbers are to the right, so the arrow points right"
      : "Smaller numbers are to the left, so the arrow points left";
    const wrong = OPS.filter((o) => o !== op).map((o) => {
      const badCircle = isClosed(o) !== isClosed(op);
      const badArrow = pointsRight(o) !== pointsRight(op);
      const what = toGraph ? md`This is the graph of ${symbol(o)}.` : `The graph of this has ${isClosed(o) ? "a" : "an"} ${graph(o)}.`;
      const check = badCircle && badArrow ? "Check both the circle and the arrow." : badCircle ? "Check the circle." : "Check the arrow.";
      return { text: text(o), note: `${what} ${check}` };
    });
    const fields = tryMc(rng, text(op), wrong);
    if (!fields) throw new Error("graph choices are always distinct");
    return {
      standard: "NC.7.EE.4",
      type: "mc",
      calculator: false,
      difficulty: 1,
      prompt: toGraph
        ? md`Which graph shows ${symbol(op)}?`
        : `Which inequality does the graph show?\n\n${picture(op)}`,
      ...fields,
      explanation: toGraph
        ? `${circleWhy}. ${arrowWhy}.`
        : md`${circleWhy.replace(", so the circle is closed", " because the circle is closed").replace(", so the circle is open", " because the circle is open")}. The arrow points ${pointsRight(op) ? "right, toward greater" : "left, toward smaller"} numbers. So the graph shows ${symbol(op)}.`,
    };
  },
};

/** Solve px + q < r (any symbol). DOK 1 (p > 0) or 2 (p < 0, so the symbol flips). */
export const solveInequality: Generator = {
  id: "7.EE.4:solve-inequality",
  standard: "NC.7.EE.4",
  make(rng) {
    for (;;) {
      const p = rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
      const q = nonZero(rng, -12, 12);
      const k = nonZero(rng, -9, 9);
      const r = p * k + q;
      const given = rng.pick(OPS);
      const op = p < 0 ? FLIP[given] : given;
      const ineq = (o: Op, n: number) => md`\(x ${o} ${num(n)}\)`;

      const mistakes: Distractor[] = [
        {
          text: ineq(given, r - q),
          note: md`This stops too soon. After \(${linear(p, 0)} ${given} ${num(r - q)}\), divide both sides by \(${num(p)}\).`,
        },
      ];
      if ((2 * q) % p === 0) {
        mistakes.push({
          text: ineq(op, (r + q) / p),
          note: md`The first step undoes the wrong way. ${undoAdd(q)}.`,
        });
      }
      if (p < 0) {
        mistakes.push({ text: ineq(given, -k), note: md`This divides by ${-p} instead of \(${num(p)}\).` });
      } else {
        mistakes.push({
          text: ineq(given, r - q - p),
          note: md`This subtracts ${p} at the end. The ${p} multiplies \(x\), so **divide** by ${p}.`,
        });
      }
      const distractors: Distractor[] = [
        {
          text: ineq(FLIP[op], k),
          note:
            p < 0
              ? md`When you divide both sides by a negative number, the symbol has to flip.`
              : md`The symbol flips only when you multiply or divide by a **negative** number. Here you divide by ${p}.`,
        },
        ...rng.shuffle(mistakes).slice(0, 2),
      ];
      const fields = tryMc(rng, ineq(op, k), distractors);
      if (!fields) continue;
      const left = p < 0 && q > 0 && rng.next() < 0.5 ? `${q} - ${-p}x` : linear(p, q);
      return {
        standard: "NC.7.EE.4",
        type: "mc",
        calculator: false,
        difficulty: p < 0 ? 2 : 1,
        prompt: md`Which choice is the solution to the inequality \(${left} ${given} ${num(r)}\)?`,
        ...fields,
        explanation: md`${undoAdd(q)}: \(${linear(p, 0)} ${given} ${num(r - q)}\). Divide both sides by \(${num(p)}\)${p < 0 ? " and flip the symbol" : ""}: ${ineq(op, k)}.`,
      };
    }
  },
};

/** A limit, a goal, or something running down; the answer is a whole number. DOK 2. */
export const inequalityStory: Generator = {
  id: "7.EE.4:inequality-story",
  standard: "NC.7.EE.4",
  make(rng) {
    const base = { standard: "NC.7.EE.4", type: "numeric", calculator: true, difficulty: 2 } as const;
    const kind = rng.pick(["limit", "goal", "running-down"] as const);
    const p = rng.int(3, 15);
    const whole = rng.int(4, 20);
    const extra = rng.int(0, p - 1); // 0 means the division comes out even
    const total = p * whole + extra;
    const quotient = mixed(total, p);

    if (kind === "limit") {
      const q = rng.int(5, 40);
      const max = total + q;
      const [story, ask, unit] = rng.pick([
        [`Ruby has $${max} to spend on swim lessons. It costs $${q} to sign up and $${p} for each lesson.`, "What is the ***greatest*** number of lessons she can take?", "lessons"],
        [`A cart can hold at most ${max} pounds. A toolbox in the cart weighs ${q} pounds. Each brick weighs ${p} pounds.`, "What is the ***greatest*** number of bricks that can be added to the cart?", "bricks"],
        [`Jamal can spend at most $${max} on a party. He pays $${q} for decorations and $${p} for each guest's meal.`, "What is the ***greatest*** number of guests he can have?", "guests"],
      ] as const);
      const round = extra === 0 ? md`So the greatest number is ${whole}.` : md`The number has to be whole, and ${whole + 1} is too many, so the greatest number is ${whole}.`;
      return {
        ...base,
        prompt: `${story} ${ask}`,
        unit,
        answer: String(whole),
        explanation: md`Let \(n\) be the number of ${unit}: \(${p}n + ${q} \le ${max}\). Subtract ${q}: \(${p}n \le ${total}\). Divide by ${p}: \(n \le ${quotient}\). ${round}`,
      };
    }

    if (kind === "goal") {
      const q = rng.int(5, 40);
      const goal = total + q;
      const answer = extra === 0 ? whole : whole + 1;
      const [story, ask, unit] = rng.pick([
        [`Andre wants to save at least $${goal}. He has $${q} now. He earns $${p} for each dog he walks.`, "What is the ***least*** number of dogs he needs to walk?", "dogs"],
        [`A team needs at least ${goal} points to win a contest. It has ${q} points now. It gets ${p} points for each puzzle it solves.`, "What is the ***least*** number of puzzles it needs to solve?", "puzzles"],
        [`Freya wants to collect at least ${goal} cans for a food drive. She has ${q} cans now. She collects ${p} cans each day.`, "What is the ***least*** number of days she needs to reach her goal?", "days"],
      ] as const);
      const round = extra === 0 ? md`So the least number is ${whole}.` : md`The number has to be whole, and ${whole} is not enough, so the least number is ${answer}.`;
      return {
        ...base,
        prompt: `${story} ${ask}`,
        unit,
        answer: String(answer),
        explanation: md`Let \(n\) be the number of ${unit}: \(${p}n + ${q} \ge ${goal}\). Subtract ${q}: \(${p}n \ge ${total}\). Divide by ${p}: \(n \ge ${quotient}\). ${round}`,
      };
    }

    const limit = rng.int(p, p + 30);
    const start = total + limit;
    const answer = whole + 1; // the first whole number greater than total / p, whether or not it is whole
    const [story, ask, unit] = rng.pick([
      [`A roll has ${start} feet of ribbon. Each banner uses ${p} feet of ribbon.`, `What is the ***least*** number of banners that will leave ***less than*** ${limit} feet of ribbon on the roll?`, "banners"],
      [`Tess has $${start} on a train card. Each train ride costs $${p}.`, `What is the ***least*** number of rides that will leave ***less than*** $${limit} on the card?`, "rides"],
      [`A printer has ${start} sheets of paper. Each booklet uses ${p} sheets.`, `What is the ***least*** number of booklets that will leave ***fewer than*** ${limit} sheets in the printer?`, "booklets"],
    ] as const);
    const round =
      extra === 0
        ? md`${whole} would leave exactly ${limit}, which is not less than ${limit}. So the least number is ${answer}.`
        : md`The least whole number that works is ${answer}.`;
    return {
      ...base,
      prompt: `${story} ${ask}`,
      unit,
      answer: String(answer),
      explanation: md`Let \(n\) be the number of ${unit}: \(${start} - ${p}n < ${limit}\). Subtract ${start} from both sides: \(\ng ${p}n < \ng ${total}\). Divide by \(\ng ${p}\) and flip the symbol: \(n > ${quotient}\). ${round}`,
    };
  },
};

export const generators: Generator[] = [
  twoStepEquation,
  parenthesesEquation,
  writeEquation,
  equationStory,
  graphInequality,
  solveInequality,
  inequalityStory,
];
