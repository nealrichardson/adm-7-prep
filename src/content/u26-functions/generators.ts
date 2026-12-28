import type { Generator, Rng } from "../../engine/types";
import type { XY } from "../../visuals/types";
import { linear, mcFields, md, num, type Option } from "../helpers";
import { graph, mapping, pair, plain } from "./figures";

/** `n` different integers from lo to hi, in random order. */
function distinct(rng: Rng, n: number, lo: number, hi: number, avoid: readonly number[] = []): number[] {
  const all = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((v) => !avoid.includes(v));
  return rng.shuffle(all).slice(0, n);
}

/** An integer from lo to hi other than `avoid`. */
const other = (rng: Rng, lo: number, hi: number, avoid: readonly number[]) => distinct(rng, 1, lo, hi, avoid)[0]!;

/** Outputs for a function's points, with one value used twice. */
function repeatedOutputs(rng: Rng, n: number, lo: number, hi: number): number[] {
  const ys = distinct(rng, n - 1, lo, hi);
  return rng.shuffle([...ys, ys[0]!]);
}

const outputList = (ys: readonly number[]) => ys.map((y) => md`\(${num(y)}\)`).join(" and ");

/** Choose the unknown x-coordinate that keeps y a function of x, or the one that stops it. DOK 2. */
export const missingInput: Generator = {
  id: "8.F.1:missing-input",
  standard: "NC.8.F.1",
  make(rng) {
    const keeps = rng.next() < 0.5;
    const xs = distinct(rng, 4, -6, 9);
    const ys = repeatedOutputs(rng, 4, -6, 9);
    const newY = other(rng, -6, 9, ys);
    const known = xs.map((x, i): XY => [x, ys[i]!]);
    const shown = known.map(pair);
    shown.splice(rng.int(1, 3), 0, `(k, ${num(newY)})`);
    const clash = ([x, y]: XY): Omit<Option, "note"> & { why: string } => ({
      text: md`\(${num(x)}\)`,
      key: x,
      why: md`If \(k = ${num(x)}\), then the input \(${num(x)}\) has two outputs, ${outputList([y, newY])}.`,
    });
    const fresh = distinct(rng, 3, -6, 9, xs).map((x) => ({
      text: md`\(${num(x)}\)`,
      key: x,
      why: md`No other point has the input \(${num(x)}\), so each input still has only one output.`,
    }));
    const clashes = rng.shuffle(known).map(clash);
    const right = keeps ? fresh[0]! : clashes[0]!;
    const wrong = keeps ? clashes.slice(0, 3) : fresh;
    return {
      standard: "NC.8.F.1",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`A set of points is shown below.

\[\{${shown.join(", ")}\}\]

For which value of \(k\) is \(y\) ${keeps ? "" : "***not*** "}a function of \(x\)?`,
      ...mcFields({ text: right.text, key: right.key }, wrong.map(({ text, key, why }) => ({ text, key, note: why }))),
      explanation: keeps
        ? md`Each input can have only one output. The inputs already used are ${xs.map((x) => md`\(${num(x)}\)`).join(", ")}, and none of them has the output \(${num(newY)}\). So \(k\) has to be a new input. The only new one in the choices is \(${num(right.key)}\).`
        : md`Look for a value of \(k\) that repeats an input. ${right.why} So \(y\) is not a function of \(x\) when \(k = ${num(right.key)}\).`,
    };
  },
};

/** Four choices for a point to add to a function. */
function pointChoices(rng: Rng, known: readonly XY[], keeps: boolean, lo: number, hi: number) {
  const [xs, ys] = [known.map((p) => p[0]), known.map((p) => p[1])];
  const clashes = rng.shuffle(known).map(([x, y]) => {
    const newY = other(rng, lo, hi, [y]);
    return { at: [x, newY] as XY, why: md`The input \(${num(x)}\) would have two outputs, ${outputList([y, newY])}.` };
  });
  const fresh = distinct(rng, 3, lo, hi, xs).map((x, i) => {
    // The first repeats an output, which is the tempting mistake.
    const y = i === 0 ? rng.pick(ys) : other(rng, lo, hi, []);
    return {
      at: [x, y] as XY,
      why: ys.includes(y)
        ? md`This repeats the output \(${num(y)}\), and that's allowed. The input \(${num(x)}\) is new, so it has only one output.`
        : md`The input \(${num(x)}\) is new, so it has only one output.`,
    };
  });
  const right = keeps ? fresh[0]! : clashes[0]!;
  const wrong = keeps ? clashes.slice(0, 3) : fresh;
  const option = ({ at, why }: (typeof fresh)[number]) => ({ text: md`\(${pair(at)}\)`, key: at[0], note: why });
  return { right, fields: mcFields({ text: option(right).text, key: right.at[0] }, wrong.map(option)) };
}

/** Which pair can (or can't) join a table so that y stays a function of x. DOK 2. */
export const addAPair: Generator = {
  id: "8.F.1:add-a-pair",
  standard: "NC.8.F.1",
  make(rng) {
    const keeps = rng.next() < 0.5;
    const xs = distinct(rng, 5, 0, 12);
    const ys = repeatedOutputs(rng, 5, 0, 12);
    const { right, fields } = pointChoices(rng, xs.map((x, i): XY => [x, ys[i]!]), keeps, 0, 12);
    return {
      standard: "NC.8.F.1",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`The table shows \(y\) as a function of \(x\).

| \(x\) | ${xs.join(" | ")} |
|---|${"---|".repeat(5)}
| \(y\) | ${ys.join(" | ")} |

${
  keeps
    ? md`Which ordered pair can be added to the table so that \(y\) is ***still*** a function of \(x\)?`
    : md`If one of these ordered pairs is added to the table, \(y\) will ***not*** be a function of \(x\). Which one is it?`
}`,
      ...fields,
      explanation: keeps
        ? md`A new pair is safe if its input isn't in the table yet. The \(x\)-values in the table are ${xs.join(", ")}. The input \(${right.at[0]}\) is new, so \(${pair(right.at)}\) can be added. It doesn't matter that the output \(${right.at[1]}\) is already in the table.`
        : md`Look for a pair whose input is already in the table with a different output. That is \(${pair(right.at)}\). ${right.why}`,
    };
  },
};

/** Same idea with plotted points and the vertical line test. DOK 2. */
export const addAPoint: Generator = {
  id: "8.F.1:add-a-point",
  standard: "NC.8.F.1",
  make(rng) {
    const keeps = rng.next() < 0.5;
    const xs = distinct(rng, 5, -5, 5);
    const ys = repeatedOutputs(rng, 5, -5, 5);
    const known = xs.map((x, i): XY => [x, ys[i]!]).sort((a, b) => a[0] - b[0]);
    const { right, fields } = pointChoices(rng, known, keeps, -5, 5);
    const [x] = right.at;
    return {
      standard: "NC.8.F.1",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`The five points on the graph show \(y\) as a function of \(x\).

${graph({ alt: `Points at ${known.map(([a, b]) => `(${plain(a)}, ${plain(b)})`).join(", ")}.`, points: known.map((at) => ({ at })) })}

${
  keeps
    ? md`Which point can be added to the graph so that \(y\) is ***still*** a function of \(x\)?`
    : md`If one of these points is added to the graph, \(y\) will ***not*** be a function of \(x\). Which one is it?`
}`,
      ...fields,
      explanation: keeps
        ? md`Picture a vertical line through each choice. At \(x = ${num(x)}\) there is no point on the graph yet, so the line would hit only the new point, \(${pair(right.at)}\). Each of the other choices is directly above or below a point that is already there.`
        : md`Picture a vertical line through each choice. The point \(${pair(right.at)}\) is directly above or below a point that is already there, so the line at \(x = ${num(x)}\) would hit two points. ${right.why}`,
    };
  },
};

/** Take away the extra arrow from a mapping diagram. DOK 1. */
export const removeAnArrow: Generator = {
  id: "8.F.1:remove-an-arrow",
  standard: "NC.8.F.1",
  make(rng) {
    const up = (ns: number[]) => ns.sort((a, b) => a - b);
    const inputs = up(distinct(rng, 4, -3, 9));
    const outputs = up(distinct(rng, 3, -9, 20));
    // Every output is used, so one of them is used twice.
    const to = rng.shuffle([...outputs, rng.pick(outputs)]);
    const double = rng.int(0, 3);
    const extra = rng.pick(outputs.filter((o) => o !== to[double]));
    const arrows = inputs.flatMap((x, i): XY[] => (i === double ? up([to[i]!, extra]).map((o): XY => [x, o]) : [[x, to[i]!]]));
    const bad = inputs[double]!;
    const name = (x: number, y: number) => md`the arrow from \(${num(x)}\) to \(${num(y)}\)`;
    return {
      standard: "NC.8.F.1",
      type: "mc",
      calculator: false,
      difficulty: 1,
      prompt: md`The mapping diagram does ***not*** show a function.

${mapping(inputs, outputs, arrows)}

Which arrow can be taken away so that the diagram shows a function?`,
      ...mcFields(
        { text: name(bad, extra), key: bad },
        inputs.flatMap((x, i) =>
          i === double
            ? []
            : [{ text: name(x, to[i]!), key: x, note: md`This is the only arrow from \(${num(x)}\). The input \(${num(bad)}\) would still have two outputs.` }],
        ),
      ),
      explanation: md`Find the input with more than one arrow. The input \(${num(bad)}\) has two arrows, to ${outputList(up([to[double]!, extra]))}. Take away the arrow from \(${num(bad)}\) to \(${num(extra)}\). Then each input has exactly one output.`,
    };
  },
};

/** Read an output from a graph made of straight pieces. DOK 1. */
export const readAGraph: Generator = {
  id: "8.F.1:read-a-graph",
  standard: "NC.8.F.1",
  make(rng) {
    // One unit of x at a time, with a whole-number change, so every whole x has a whole y.
    const ys = [rng.int(-4, 4)];
    let slope = 0;
    while (ys.length < 11) {
      const last = ys.at(-1)!;
      if (ys.length % 2 === 1) slope = rng.pick([-2, -1, 0, 1, 2].filter((s) => s !== slope && Math.abs(last + 2 * s) <= 5));
      ys.push(last + slope);
    }
    const all = ys.map((y, i): XY => [i - 5, y]);
    const [x, y] = rng.pick(all.filter((p) => p[0] !== p[1] && p[0] !== 0));
    const corners = all.filter((_, i) => i % 2 === 0);
    return {
      standard: "NC.8.F.1",
      type: "numeric",
      calculator: false,
      difficulty: 1,
      prompt: md`The graph shows \(y\) as a function of \(x\).

${graph({ alt: `A graph made of straight pieces that connect ${corners.map(([a, b]) => `(${plain(a)}, ${plain(b)})`).join(", ")}.`, paths: [{ points: corners }] })}

What is the output when the input is \(${num(x)}\)?`,
      answer: String(y),
      explanation: md`The input is the \(x\)-value. Find \(${num(x)}\) on the \(x\)-axis${y === 0 ? md`. The graph is right on the axis there` : md`, then go straight ${y > 0 ? "up" : "down"} to the graph. The graph is at the point \(${pair([x, y])}\)`}, so the output is \(${num(y)}\).`,
    };
  },
};

/** Evaluate a rule, or work backward from an output. DOK 1–2. */
export const useARule: Generator = {
  id: "8.F.1:use-a-rule",
  standard: "NC.8.F.1",
  make(rng) {
    const base = { standard: "NC.8.F.1", type: "numeric", calculator: false } as const;
    const kind = rng.pick(["forward", "square", "words", "backward"] as const);
    const b = rng.int(1, 9) * rng.pick([1, -1]);
    const signed = b < 0 ? `- ${-b}` : `+ ${b}`;
    const then = b < 0 ? `subtract ${-b}` : `add ${b}`;
    if (kind === "square") {
      const x = rng.int(2, 9) * rng.pick([1, -1]);
      return {
        ...base,
        difficulty: 2,
        prompt: md`A function has the rule \(y = x^2 ${signed}\). What is the output when the input is \(${num(x)}\)?`,
        answer: String(x * x + b),
        explanation: md`Put \(${num(x)}\) in place of \(x\). Square it first: \(${x < 0 ? `(${num(x)})` : x}^2 = ${x * x}\).${x < 0 ? " A negative times a negative is positive." : ""} Then ${then}: \(${x * x} ${signed} = ${num(x * x + b)}\).`,
      };
    }
    const a = rng.int(2, 9);
    const x = rng.pick([-1, 1, 1]) * rng.int(2, 9);
    const y = a * x + b;
    const times = md`\(${a} \cdot ${x < 0 ? `(${num(x)})` : x} = ${num(a * x)}\)`;
    if (kind === "backward")
      return {
        ...base,
        difficulty: 2,
        prompt: md`A function has the rule \(y = ${linear(a, b)}\). For what input is the output \(${num(y)}\)?`,
        answer: String(x),
        explanation: md`The output is \(y\), so solve \(${num(y)} = ${linear(a, b)}\). First ${b < 0 ? `add ${-b} to` : `subtract ${b} from`} both sides: \(${num(a * x)} = ${a}x\). Then divide both sides by ${a}: \(x = ${num(x)}\).`,
      };
    return {
      ...base,
      difficulty: 1,
      prompt:
        kind === "words"
          ? md`A function has this rule: multiply the input by ${a}, then ${then}. What is the output when the input is \(${num(x)}\)?`
          : md`A function has the rule \(y = ${linear(a, b)}\). What is the output when the input is \(${num(x)}\)?`,
      answer: String(y),
      explanation: md`${kind === "words" ? "Multiply first" : md`Put \(${num(x)}\) in place of \(x\) and multiply first`}: ${times}. Then ${then}: \(${num(a * x)} ${signed} = ${num(y)}\).`,
    };
  },
};

export const generators: Generator[] = [missingInput, addAPair, removeAnArrow, addAPoint, readAGraph, useARule];
