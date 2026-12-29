import { LETTERS, type Generator, type Letter, type Rng } from "../../engine/types";
import { linear, md } from "../helpers";
import { rays } from "./figures";

const standard = "NC.7.G.5" as const;
/** Three points and the point where their rays start. */
const NAMES = [["A", "B", "C", "P"], ["D", "E", "F", "O"], ["J", "K", "L", "M"], ["R", "S", "T", "V"]] as const;
const TILTS = [0, 0, 15, 30, 150, 180, 200, 330] as const;
const angle = (...s: string[]) => md`\(\angle ${s.join("")}\)`;
const minus = (s: string) => s.replace(/-/g, "−");

/** Add or subtract to find one of two adjacent angles, or the big angle they make. DOK 1. */
export const adjacentAngles: Generator = {
  id: "7.G.5:adjacent-angles",
  standard,
  make(rng) {
    const [a, b, c, v] = rng.pick(NAMES);
    const one = rng.int(25, 85);
    const two = rng.int(25, 75);
    const whole = one + two;
    const tilt = rng.pick(TILTS);
    const dirs = { [a]: tilt, [b]: tilt + one, [c]: tilt + whole };
    const base = { standard, type: "numeric", calculator: false, difficulty: 1, unit: "degrees" } as const;
    if (rng.next() < 0.5) {
      return {
        ...base,
        prompt: md`What is the measure of ${angle(a, v, c)}, in degrees?

${rays({ vertex: v, rays: dirs, angles: [[a, b, `${one}°`], [b, c, `${two}°`]], alt: `Three rays start at ${v}. Ray ${v}${b} is between rays ${v}${a} and ${v}${c}. Angle ${a}${v}${b} is ${one}° and angle ${b}${v}${c} is ${two}°.` })}`,
        answer: String(whole),
        explanation: md`${angle(a, v, b)} and ${angle(b, v, c)} are adjacent. Together they make ${angle(a, v, c)}, so add: \(${one} + ${two} = ${whole}\). The measure is ${whole}°.`,
      };
    }
    return {
      ...base,
      prompt: md`The measure of ${angle(a, v, c)} is ${whole}°. What is the measure of ${angle(b, v, c)}, in degrees?

${rays({ vertex: v, rays: dirs, angles: [[a, b, `${one}°`], [b, c, "?"]], alt: `Three rays start at ${v}. Ray ${v}${b} is between rays ${v}${a} and ${v}${c}. Angle ${a}${v}${b} is ${one}°. Angle ${b}${v}${c} is marked with a question mark.` })}`,
      answer: String(two),
      explanation: md`The two smaller angles add up to ${angle(a, v, c)}. Subtract the part you know: \(${whole} - ${one} = ${two}\). The measure is ${two}°.`,
    };
  },
};

/** The complement or supplement of an angle, from a picture or from words. DOK 1. */
export const complementOrSupplement: Generator = {
  id: "7.G.5:complement-or-supplement",
  standard,
  make(rng) {
    const right = rng.next() < 0.5;
    const total = right ? 90 : 180;
    const word = right ? "complementary" : "supplementary";
    const [a, b, c, v] = rng.pick(NAMES);
    const known = right ? rng.int(15, 75) : rng.int(20, 160);
    const other = total - known;
    const base = { standard, type: "numeric", calculator: false, difficulty: 1, answer: String(other) } as const;
    if (rng.next() < 0.3) {
      return {
        ...base,
        prompt: md`${angle(a)} and ${angle(b)} are ${word} angles. The measure of ${angle(a)} is ${known}°. What is the measure of ${angle(b)}, in degrees?`,
        unit: "degrees",
        explanation: md`${right ? "Complementary" : "Supplementary"} angles add up to ${total}°: \(${total} - ${known} = ${other}\). The measure is ${other}°.`,
      };
    }
    const tilt = rng.pick(TILTS);
    return {
      ...base,
      prompt: md`${right ? md`${angle(a, v, c)} is a right angle.` : md`Points ${a}, ${v}, and ${c} lie on the same line.`} What is the value of \(x\)?

${rays({
  vertex: v,
  rays: { [a]: tilt, [b]: tilt + known, [c]: tilt + total },
  ...(right ? { right: [[a, c]] } : { lines: [[a, c]] }),
  angles: [[a, b, `${known}°`], [b, c, "x°"]],
  alt: `${right ? `Ray ${v}${b} is inside right angle ${a}${v}${c}.` : `Ray ${v}${b} starts at point ${v} on line ${a}${c}.`} Angle ${a}${v}${b} is ${known}° and angle ${b}${v}${c} is x°.`,
})}`,
      explanation: md`The two angles make a ${right ? "right angle" : "straight line"}, so they are ${word} and add up to ${total}°: \(x = ${total} - ${known} = ${other}\).`,
    };
  },
};

/** Two lines cross. One angle is given; find one of the other three. DOK 1. */
export const crossingLines: Generator = {
  id: "7.G.5:crossing-lines",
  standard,
  make(rng) {
    let known = 90;
    while (Math.abs(known - 90) < 5) known = rng.int(30, 150);
    const tilt = rng.pick([0, 0, 10, 20, 160, 170]);
    const which = rng.pick(["vertical", "vertical", "left", "right"] as const);
    const value = which === "vertical" ? known : 180 - known;
    const [from, to] = which === "vertical" ? ["B", "D"] : which === "left" ? ["C", "B"] : ["D", "A"];
    return {
      standard,
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`Lines AB and CD intersect at point P. What is the value of \(y\)?

${rays({
  rays: { A: tilt, C: tilt + known, B: tilt + 180, D: tilt + known + 180 },
  lines: [["A", "B"], ["C", "D"]],
  angles: [["A", "C", `${known}°`], [from!, to!, "y°"]],
  alt: `Lines AB and CD cross at P. Angle APC is ${known}° and angle ${from}P${to} is y°.`,
})}`,
      answer: String(value),
      explanation:
        which === "vertical"
          ? md`The two marked angles are across from each other, so they are vertical angles. Vertical angles are equal: \(y = ${known}\).`
          : md`The two marked angles are side by side on a straight line, so they are supplementary: \(y = 180 - ${known} = ${value}\).`,
    };
  },
};

type Kind = "complementary" | "supplementary" | "vertical";
type Line = readonly [a: number, b: number];
type Pair = { kind: Kind; x: number; one: Line; two: Line; m1: number; m2: number };

/** Two related angles written as ax + b. The second may be just a number. */
function makePair(rng: Rng): Pair {
  for (;;) {
    const kind = rng.pick(["complementary", "supplementary", "vertical"] as const);
    const x = rng.int(5, 32);
    const m1 = kind === "complementary" ? rng.int(30, 60) : rng.int(35, 145);
    const m2 = kind === "complementary" ? 90 - m1 : kind === "supplementary" ? 180 - m1 : m1;
    if (m1 === 45 || Math.abs(m1 - 90) < 5) continue; // a wrong equation would give the right x
    const a1 = rng.int(1, 6);
    const a2 = rng.int(0, 6);
    const [b1, b2] = [m1 - a1 * x, m2 - a2 * x];
    if (a1 === a2 && kind === "vertical") continue;
    if (Math.abs(b1) > 40 || (a2 > 0 && Math.abs(b2) > 40)) continue;
    if (a1 === 1 && b1 === 0 && a2 === 0) continue; // nothing to solve
    return { kind, x, one: [a1, b1], two: [a2, b2], m1, m2 };
  }
}

/** For a figure: "x°", "50°" or "(3x + 10)°". */
const label = ([a, b]: Line) => {
  const s = minus(linear(a, b));
  return /^(\d+|x)$/.test(s) ? `${s}°` : `(${s})°`;
};
/** For an equation: parentheses only when there are two terms. */
const term = ([a, b]: Line) => (a !== 0 && b !== 0 ? `(${linear(a, b)})` : linear(a, b));
const sum = (p: Pair, total: number) => `${term(p.one)} + ${term(p.two)} = ${total}`;
const equal = (p: Pair) => `${linear(...p.one)} = ${linear(...p.two)}`;

const given = (kind: Kind) =>
  kind === "vertical"
    ? "Lines AB and CD intersect at point P."
    : kind === "complementary"
      ? md`\(\angle APB\) is a right angle.`
      : "Points A, P, and B lie on the same line.";
/** The names of the two labeled angles. */
const pairNames = (kind: Kind) => (kind === "vertical" ? ["APC", "BPD"] : ["APC", "CPB"]);

function pairFigure(p: Pair, rng: Rng): string {
  const [l1, l2] = [label(p.one), label(p.two)];
  const [n1, n2] = pairNames(p.kind);
  const labels = `Angle ${n1} is labeled ${l1} and angle ${n2} is labeled ${l2}.`;
  if (p.kind === "vertical") {
    const tilt = rng.pick([0, 0, 10, 170]);
    return rays({
      size: 290,
      rays: { A: tilt, C: tilt + p.m1, B: tilt + 180, D: tilt + p.m1 + 180 },
      lines: [["A", "B"], ["C", "D"]],
      angles: [["A", "C", l1], ["B", "D", l2]],
      alt: `Lines AB and CD cross at P. ${labels}`,
    });
  }
  const right = p.kind === "complementary";
  const tilt = right ? rng.pick(p.m2 < 40 ? [315, 135] : [315, 135, 0, 180]) : rng.pick([0, 0, 15, 180, 345]);
  return rays({
    size: 290,
    rays: { A: tilt, C: tilt + p.m1, B: tilt + (right ? 90 : 180) },
    ...(right ? { right: [["A", "B"]] } : { lines: [["A", "B"]] }),
    angles: [["A", "C", l1], ["C", "B", l2]],
    alt: `${right ? "Ray PC is inside right angle APB." : "Ray PC starts at point P on line AB."} ${labels}`,
  });
}

const reason = (p: Pair) =>
  p.kind === "vertical"
    ? "The angles are vertical angles, so they are equal"
    : `The angles are ${p.kind}, so they add up to ${p.kind === "complementary" ? 90 : 180}°`;

/** The equation and the steps to x. */
function solveSteps(p: Pair): string {
  const steps: string[] = [];
  const push = (s: string) => {
    if (steps[steps.length - 1] !== s) steps.push(s);
  };
  if (p.kind === "vertical") {
    push(equal(p));
    // Keep the bigger x-term.
    const [big, small] = p.one[0] > p.two[0] ? [p.one, p.two] : [p.two, p.one];
    const a = big[0] - small[0];
    push(p.one[0] > p.two[0] ? `${linear(a, big[1])} = ${linear(0, small[1])}` : `${linear(0, small[1])} = ${linear(a, big[1])}`);
    push(`${linear(a, 0)} = ${linear(0, small[1] - big[1])}`);
  } else {
    const total = p.kind === "complementary" ? 90 : 180;
    const [a, b] = [p.one[0] + p.two[0], p.one[1] + p.two[1]];
    push(sum(p, total));
    push(`${linear(a, b)} = ${total}`);
    push(`${linear(a, 0)} = ${total - b}`);
  }
  push(`x = ${p.x}`);
  return md`\[\begin{aligned}${steps.map((s) => s.replace(" = ", " &= ")).join(" \\\\ ")}\end{aligned}\]`;
}

/** "3(12) + 10 = 46", or nothing to work out if the angle is a number. */
function plugIn([a, b]: Line, x: number): string {
  const value = a * x + b;
  if (a === 0 || (a === 1 && b === 0)) return `${value}`;
  const tail = b === 0 ? "" : b < 0 ? ` - ${-b}` : ` + ${b}`;
  return `${a === 1 ? x : `${a}(${x})`}${tail} = ${value}`;
}

/** Angles labeled with expressions: find x. DOK 2. */
export const solveForX: Generator = {
  id: "7.G.5:solve-for-x",
  standard,
  make(rng) {
    const p = makePair(rng);
    const check = p.kind === "vertical" ? "The angles match." : `The sum is \\(${p.m1} + ${p.m2} = ${p.m1 + p.m2}\\).`;
    return {
      standard,
      type: "numeric",
      calculator: false,
      difficulty: 2,
      prompt: md`${given(p.kind)} What is the value of \(x\)?

${pairFigure(p, rng)}`,
      answer: String(p.x),
      explanation: md`${reason(p)}:

${solveSteps(p)}

Check: the angles are \(${plugIn(p.one, p.x)}\) and \(${plugIn(p.two, p.x)}\) degrees. ${check}`,
    };
  },
};

/** Pick the equation that fits the picture. Choices are shuffled. DOK 1. */
export const chooseEquation: Generator = {
  id: "7.G.5:choose-equation",
  standard,
  make(rng) {
    const p = makePair(rng);
    const about =
      p.kind === "vertical"
        ? "These angles are across from each other, so they are vertical angles, and vertical angles are equal."
        : p.kind === "complementary"
          ? "These two angles fit together to make a right angle, which is 90°."
          : "These two angles fit together to make a straight line, which is 180°.";
    const options = [
      { tex: equal(p), ok: p.kind === "vertical", note: `This makes the angles equal, which is the rule for vertical angles. ${about}` },
      { tex: sum(p, 90), ok: p.kind === "complementary", note: `This makes the angles add up to 90°, which is the rule for complementary angles. ${about}` },
      { tex: sum(p, 180), ok: p.kind === "supplementary", note: `This makes the angles add up to 180°, which is the rule for supplementary angles. ${about}` },
      { tex: sum(p, 360), ok: false, note: `360° is all the way around a point. ${about}` },
    ];
    const shuffled = rng.shuffle(options);
    const notes: Partial<Record<Letter, string>> = {};
    shuffled.forEach((o, i) => {
      if (!o.ok) notes[LETTERS[i]!] = o.note;
    });
    return {
      standard,
      type: "mc",
      calculator: false,
      difficulty: 1,
      prompt: md`${given(p.kind)} Which equation can be used to find the value of \(x\)?

${pairFigure(p, rng)}`,
      choices: shuffled.map((o) => md`\(${o.tex}\)`),
      answer: LETTERS[shuffled.findIndex((o) => o.ok)]!,
      explanation: md`${reason(p)}: \(${p.kind === "vertical" ? equal(p) : sum(p, p.kind === "complementary" ? 90 : 180)}\).`,
      distractorNotes: notes,
    };
  },
};

/** Find an angle's measure: solve for x first, or turn words into an equation. DOK 2. */
export const findTheMeasure: Generator = {
  id: "7.G.5:find-the-measure",
  standard,
  make(rng) {
    const base = { standard, type: "numeric", calculator: false, difficulty: 2, unit: "degrees" } as const;
    if (rng.next() < 0.35) {
      const right = rng.next() < 0.5;
      const total = right ? 90 : 180;
      const word = right ? "complement" : "supplement";
      const intro = md`Let \(x\) be the measure of the ${word}.`;
      if (rng.next() < 0.5) {
        const k = rng.pick(right ? [2, 4, 5, 8, 9] : [2, 3, 4, 5, 8, 9]);
        const x = total / (k + 1);
        return {
          ...base,
          prompt: md`The measure of an angle is ${k} times the measure of its ${word}. What is the measure of the angle, in degrees?`,
          answer: String(k * x),
          explanation: md`${intro} The angle is \(${k}x\), and the two add up to ${total}°: \(x + ${k}x = ${total}\), so \(${k + 1}x = ${total}\) and \(x = ${x}\). The angle is \(${k} \cdot ${x} = ${k * x}\) degrees.`,
        };
      }
      const more = 2 * rng.int(2, right ? 30 : 60);
      const x = (total - more) / 2;
      return {
        ...base,
        prompt: md`The measure of an angle is ${more}° more than the measure of its ${word}. What is the measure of the angle, in degrees?`,
        answer: String(x + more),
        explanation: md`${intro} The angle is \(x + ${more}\), and the two add up to ${total}°: \(x + (x + ${more}) = ${total}\), so \(2x = ${total - more}\) and \(x = ${x}\). The angle is \(${x} + ${more} = ${x + more}\) degrees.`,
      };
    }
    let p = makePair(rng);
    // If the second angle is a number, x isn't needed. If the first is just x, there's no last step.
    while (p.two[0] === 0 || (p.one[0] === 1 && p.one[1] === 0)) p = makePair(rng);
    return {
      ...base,
      prompt: md`${given(p.kind)} What is the measure of \(\angle APC\), in degrees?

${pairFigure(p, rng)}`,
      answer: String(p.m1),
      explanation: md`${reason(p)}:

${solveSteps(p)}

Now find the angle. \(\angle APC\) is \(${plugIn(p.one, p.x)}\) degrees.`,
    };
  },
};

export const generators: Generator[] = [adjacentAngles, complementOrSupplement, crossingLines, solveForX, chooseEquation, findTheMeasure];
