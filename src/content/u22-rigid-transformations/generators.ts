import type { Generator, Problem, Rng } from "../../engine/types";
import type { XY } from "../../visuals/types";
import { mcFields, md, num } from "../helpers";
import { at, grid, pair } from "./shapes";

type Option = { text: string; note: string };

/** Points aren't in numeric order, so the choices are shuffled. */
function shuffled(rng: Rng, correct: string, wrong: Option[]): Pick<Problem, "choices" | "answer" | "distractorNotes"> {
  const keys = rng.shuffle([0, 1, 2, 3]);
  return mcFields({ text: correct, key: keys[0]! }, wrong.map((w, i) => ({ ...w, key: keys[i + 1]! })));
}

const m = (tex: string) => `\\(${tex}\\)`;
const paren = (n: number) => (n < 0 ? `(${num(n)})` : `${n}`);

/** A point off both axes whose coordinates have different sizes, so no two flips or turns of it agree. */
function point(rng: Rng, max = 9): XY {
  const x = rng.int(1, max);
  let y = rng.int(1, max);
  while (y === x) y = rng.int(1, max);
  return [x * rng.pick([1, -1]), y * rng.pick([1, -1])];
}

/** "1 unit" or "4 units", whichever way n points. */
const units = (n: number) => `${Math.abs(n)} unit${Math.abs(n) === 1 ? "" : "s"}`;
const across = (dx: number) => `${units(dx)} ${dx < 0 ? "left" : "right"}`;
const upDown = (dy: number) => `${units(dy)} ${dy < 0 ? "down" : "up"}`;
const slideWords = (dx: number, dy: number) => `${across(dx)} and ${upDown(dy)}`;
const plus = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);

/** Slide a point, or undo a slide. DOK 1 or 2. */
export const translatePoint: Generator = {
  id: "8.G.3:translate-point",
  standard: "NC.8.G.3",
  make(rng) {
    const name = rng.pick(["A", "B", "C", "D", "K", "M", "P", "R"]);
    const p: XY = [rng.int(-9, 9), rng.int(-9, 9)];
    const [dx, dy] = point(rng);
    const q: XY = [p[0] + dx, p[1] + dy];
    const words = slideWords(dx, dy);
    const base = { standard: "NC.8.G.3", calculator: false } as const;
    const form = rng.int(1, 3);
    if (form === 1)
      return {
        ...base,
        type: "mc",
        difficulty: 1,
        prompt: md`Point \(${at(name, p)}\) is translated ${words}. What are the coordinates of \(${name}'\)?`,
        ...shuffled(rng, m(at("", q)), [
          { text: m(at("", [p[0] - dx, q[1]])), note: md`This goes the wrong way across. Moving ${dx < 0 ? "left subtracts from" : "right adds to"} \(x\).` },
          { text: m(at("", [q[0], p[1] - dy])), note: md`This goes the wrong way up or down. Moving ${dy < 0 ? "down subtracts from" : "up adds to"} \(y\).` },
          { text: m(at("", [p[0] - dx, p[1] - dy])), note: md`This goes the wrong way in both directions.` },
        ]),
        explanation: md`Left or right changes \(x\): \(${num(p[0])} ${plus(dx)} = ${num(q[0])}\). Up or down changes \(y\): \(${num(p[1])} ${plus(dy)} = ${num(q[1])}\). So \(${name}'\) is at \(${at("", q)}\).`,
      };
    const i = rng.pick([0, 1] as const);
    const axis = "xy"[i]!;
    const d = [dx, dy][i]!;
    if (form === 2)
      return {
        ...base,
        type: "numeric",
        difficulty: 1,
        prompt: md`Point \(${at(name, p)}\) is translated using the rule \((x, y) \to (x ${plus(dx)}, y ${plus(dy)})\). What is the ***${axis}***-coordinate of \(${name}'\)?`,
        answer: String(q[i]),
        explanation: md`The rule changes \(${axis}\) to \(${axis} ${plus(d)}\). So the ${axis}-coordinate is \(${num(p[i])} ${plus(d)} = ${num(q[i])}\).`,
      };
    return {
      ...base,
      type: "numeric",
      difficulty: 2,
      prompt: md`Point \(${name}\) is translated ${words}. Its image is \(${at(`${name}'`, q)}\). What is the ***${axis}***-coordinate of point \(${name}\)?`,
      answer: String(p[i]),
      explanation: md`Undo the translation by going the opposite way. The translation ${d < 0 ? `subtracted ${-d} from` : `added ${d} to`} \(${axis}\), so ${d < 0 ? "add it back" : "subtract it"}: \(${num(q[i])} ${plus(-d)} = ${num(p[i])}\).`,
    };
  },
};

/** Reflect a point or a corner of a graphed triangle over an axis. DOK 1 or 2. */
export const reflectPoint: Generator = {
  id: "8.G.3:reflect-point",
  standard: "NC.8.G.3",
  make(rng) {
    const axis = rng.pick(["x", "y"] as const);
    const graphed = rng.next() < 0.5;
    let name = rng.pick(["E", "G", "H", "N", "Q", "T", "V", "W"]);
    let p = point(rng);
    let intro = md`Point \(${at(name, p)}\) is reflected across the ***${axis}***-axis.`;
    if (graphed) {
      const labels = rng.pick(["ABC", "DEF", "JKL", "PQR", "RST"]);
      const tri = triangle(rng);
      const i = rng.pick([0, 1, 2].filter((k) => Math.abs(tri[k]![0]) !== Math.abs(tri[k]![1])));
      name = labels[i]!;
      p = tri[i]!;
      intro = md`Triangle ${labels} is shown.

${grid([{ name: "triangle", points: tri, labels: [...labels] }])}

The triangle is reflected across the ***${axis}***-axis.`;
    }
    const [x, y] = p;
    const q: XY = axis === "x" ? [x, -y] : [-x, y];
    const other: XY = axis === "x" ? [-x, y] : [x, -y];
    return {
      standard: "NC.8.G.3",
      type: "mc",
      calculator: false,
      difficulty: graphed ? 2 : 1,
      prompt: md`${intro} What are the coordinates of \(${name}'\)?`,
      ...shuffled(rng, m(at("", q)), [
        { text: m(at("", other)), note: md`This is a reflection across the **${axis === "x" ? "y" : "x"}**-axis.` },
        { text: m(at("", [-x, -y])), note: md`This changes both signs. A reflection across one axis changes only one of them.` },
        { text: m(at("", [y, x])), note: md`This switches the two numbers. A reflection across an axis keeps their order.` },
      ]),
      explanation: md`${graphed ? md`Point \(${name}\) is at \(${at("", p)}\). ` : ""}${
        axis === "x"
          ? md`A reflection across the x-axis flips up and down, so \(x\) stays the same and \(y\) changes to its opposite`
          : md`A reflection across the y-axis flips left and right, so \(y\) stays the same and \(x\) changes to its opposite`
      }: \(${at("", p)} \to ${at("", q)}\).`,
    };
  },
};

const TURNS = {
  ccw: { f: ([x, y]: XY): XY => [-y, x], rule: md`(\ng y, x)` },
  cw: { f: ([x, y]: XY): XY => [y, -x], rule: md`(y, \ng x)` },
  half: { f: ([x, y]: XY): XY => [-x, -y], rule: md`(\ng x, \ng y)` },
};

/** Rotate a point about the origin by a multiple of 90°. DOK 1, or 2 for 270°. */
export const rotatePoint: Generator = {
  id: "8.G.3:rotate-point",
  standard: "NC.8.G.3",
  make(rng) {
    const [words, turn, same] = rng.pick([
      ["90° counterclockwise", "ccw", ""],
      ["90° clockwise", "cw", ""],
      ["180°", "half", ""],
      ["270° counterclockwise", "cw", "90° clockwise"],
      ["270° clockwise", "ccw", "90° counterclockwise"],
    ] as const);
    const name = rng.pick(["B", "C", "F", "J", "L", "M", "S", "Z"]);
    const p = point(rng);
    const [x, y] = p;
    const { f, rule } = TURNS[turn];
    const q = f(p);
    const wrong: Option[] =
      turn === "half"
        ? [
            { text: m(at("", [x, -y])), note: md`This changes only the sign of \(y\). That is a reflection across the x-axis.` },
            { text: m(at("", [-x, y])), note: md`This changes only the sign of \(x\). That is a reflection across the y-axis.` },
            { text: m(at("", TURNS.ccw.f(p))), note: md`This is a 90° counterclockwise rotation, only half of the turn.` },
          ]
        : [
            turn === "cw"
              ? { text: m(at("", TURNS.ccw.f(p))), note: md`This is a 90° counterclockwise rotation.${same ? " A 270° counterclockwise turn goes three times as far." : " It turns the wrong way."}` }
              : { text: m(at("", TURNS.cw.f(p))), note: md`This is a 90° clockwise rotation.${same ? " A 270° clockwise turn goes three times as far." : " It turns the wrong way."}` },
            { text: m(at("", TURNS.half.f(p))), note: md`This is a 180° rotation.` },
            { text: m(at("", [y, x])), note: md`This switches the numbers but doesn't change a sign.` },
          ];
    return {
      standard: "NC.8.G.3",
      type: "mc",
      calculator: false,
      difficulty: same ? 2 : 1,
      prompt: md`Point \(${at(name, p)}\) is rotated ${words} about the origin. What are the coordinates of \(${name}'\)?`,
      ...shuffled(rng, m(at("", q)), wrong),
      explanation: md`${same ? md`A ${words} rotation ends in the same place as a ${same} rotation. ` : ""}The rule is \((x, y) \to ${rule}\). So \(${at("", p)} \to ${at("", q)}\).`,
    };
  },
};

/** A flip or a turn, then a slide. DOK 2. */
export const flipOrTurnThenSlide: Generator = {
  id: "8.G.3:two-moves",
  standard: "NC.8.G.3",
  make(rng) {
    const flipX = { words: "reflected across the x-axis", f: ([x, y]: XY): XY => [x, -y] };
    const flipY = { words: "reflected across the y-axis", f: ([x, y]: XY): XY => [-x, y] };
    const ccw = { words: "rotated 90° counterclockwise about the origin", f: TURNS.ccw.f };
    const cw = { words: "rotated 90° clockwise about the origin", f: TURNS.cw.f };
    const half = { words: "rotated 180° about the origin", f: TURNS.half.f };
    // Each first move with the move it is most often mixed up with.
    const [first, mixUp] = rng.pick([[flipX, flipY], [flipY, flipX], [ccw, cw], [cw, ccw], [half, flipX]] as const);
    const name = rng.pick(["A", "D", "G", "K", "N", "P", "T", "W"]);
    for (;;) {
      const p = point(rng, 8);
      const amount = rng.int(2, 9);
      const [word, dx, dy] = rng.pick([["right", 1, 0], ["left", -1, 0], ["up", 0, 1], ["down", 0, -1]] as const);
      const slide = ([x, y]: XY, k = 1): XY => [x + k * dx * amount, y + k * dy * amount];
      const mid = first.f(p);
      const q = slide(mid);
      const texts = [q, slide(mixUp.f(p)), slide(mid, -1), mid].map((c) => m(at("", c)));
      if (new Set(texts).size < 4) continue;
      return {
        standard: "NC.8.G.3",
        type: "mc",
        calculator: false,
        difficulty: 2,
        prompt: md`Point \(${at(name, p)}\) is ${first.words} and then translated ${amount} units ${word}. What are the coordinates of its final image?`,
        ...shuffled(rng, texts[0]!, [
          { text: texts[1]!, note: md`The first move is wrong. This point was ${mixUp.words}.` },
          { text: texts[2]!, note: md`The translation goes the wrong way. It should go ${word}.` },
          { text: texts[3]!, note: md`This stops after the first move. The point still has to be translated.` },
        ]),
        explanation: md`Do the moves in order. First, the point is ${first.words}: \(${at("", p)} \to ${at("", mid)}\). Then it moves ${amount} units ${word}: \(${at("", mid)} \to ${at("", q)}\).`,
      };
    }
  },
};

/** A right triangle with different legs, at least 3 units from both axes so its labels stay clear of the numbers. */
function triangle(rng: Rng): XY[] {
  const [w, h] = rng.pick([[2, 3], [2, 4], [3, 2], [3, 4], [4, 2], [4, 3]] as const);
  const [sx, sy] = [rng.pick([1, -1]), rng.pick([1, -1])];
  const [x0, y0] = [rng.int(3, 7 - w), rng.int(3, 7 - h)];
  const right = rng.pick([0, 1, 2, 3] as const); // which corner of the w-by-h box has the right angle
  const [cx, cy] = [right & 1 ? x0 + w : x0, right & 2 ? y0 + h : y0];
  const [ox, oy] = [2 * x0 + w - cx, 2 * y0 + h - cy];
  return ([[cx, cy], [ox, cy], [cx, oy]] as XY[]).map(([x, y]) => [x * sx, y * sy]);
}

/** Name the one move that takes a graphed triangle onto its image. DOK 2. */
export const nameTheMove: Generator = {
  id: "8.G.2:name-the-move",
  standard: "NC.8.G.2",
  make(rng) {
    const before = triangle(rng);
    const labels = rng.pick(["ABC", "DEF", "JKL", "PQR", "RST"]);
    const moves: { text: string; f: (p: XY) => XY; why: string }[] = [
      { text: "reflection across the x-axis", f: ([x, y]) => [x, -y], why: md`\(x\) stays the same and \(y\) changes sign` },
      { text: "reflection across the y-axis", f: ([x, y]) => [-x, y], why: md`\(y\) stays the same and \(x\) changes sign` },
      { text: "180° rotation about the origin", f: TURNS.half.f, why: md`\(x\) and \(y\) both change sign` },
      { text: "90° clockwise rotation about the origin", f: TURNS.cw.f, why: md`the rule is \((x, y) \to (y, \ng x)\)` },
      { text: "90° counterclockwise rotation about the origin", f: TURNS.ccw.f, why: md`the rule is \((x, y) \to (\ng y, x)\)` },
    ];
    const slides = rng.next() < 1 / 6;
    const [a, b] = [before[0]!, before[1]!];
    const move = rng.pick(moves);
    // Across an axis or two, but still pointing the same way.
    const [sx, sy] = [Math.sign(a[0]), Math.sign(a[1])];
    const shift: XY = rng.pick([[-10 * sx, 0], [0, -10 * sy], [-10 * sx, -10 * sy]] as const);
    const after = before.map((p): XY => (slides ? [p[0] + shift[0], p[1] + shift[1]] : move.f(p)));
    const [a2, b2] = [after[0]!, after[1]!];
    const [dx, dy] = [a2[0] - a[0], a2[1] - a[1]];
    const parts = [dx && across(dx), dy && upDown(dy)];
    const slideText = `translation ${parts.filter(Boolean).join(" and ")}`;
    /** A wrong move can still get one corner right, so the note uses a corner it gets wrong. */
    const miss = (f: (p: XY) => XY, moreWords = ""): string => {
      const i = before.findIndex((p, k) => at("", f(p)) !== at("", after[k]!));
      return md`This would take \(${at(labels[i]!, before[i]!)}\) to \(${at("", f(before[i]!))}\), not \(${at("", after[i]!)}\).${moreWords}`;
    };
    const wrongMove = (o: (typeof moves)[number]): Option => ({ text: o.text, note: miss(o.f) });
    const others = rng.shuffle(moves.filter((o) => slides || o !== move));
    const wrong = slides
      ? others.slice(0, 3).map(wrongMove)
      : [
          ...others.slice(0, 2).map(wrongMove),
          {
            text: slideText,
            note: miss(([x, y]) => [x + dx, y + dy], " A translation can't turn or flip a figure."),
          },
        ];
    const see = md`\(${at("", a)} \to ${at("", a2)}\) and \(${at("", b)} \to ${at("", b2)}\)`;
    return {
      standard: "NC.8.G.2",
      type: "mc",
      calculator: false,
      difficulty: 2,
      prompt: md`Triangle ${labels} and its image, triangle ${[...labels].map((l) => `${l}′`).join("")}, are shown.

${pair("triangle", labels, before, after)}

Which transformation maps triangle ${labels} onto its image?`,
      ...shuffled(rng, slides ? slideText : move.text, wrong),
      explanation: slides
        ? md`Compare matching corners: ${see}. Every corner moves the same way, and the triangle still points the same way. It is a ${slideText}.`
        : md`Compare matching corners: ${see}. Each time, ${move.why}. That is a ${move.text}.`,
    };
  },
};

/** Use a congruence statement to find a side, an angle or a variable. DOK 1 or 2. */
export const matchingParts: Generator = {
  id: "8.G.2:matching-parts",
  standard: "NC.8.G.2",
  make(rng) {
    const [one, two] = rng.pick([["ABC", "PQR"], ["DEF", "KLM"], ["GHJ", "TUV"], ["RST", "WXY"], ["JKL", "ABC"], ["MNP", "DEF"]] as const);
    const statement = md`\(\triangle ${one} \cong \triangle ${two}\)`;
    const base = { standard: "NC.8.G.2", type: "numeric", calculator: false } as const;
    const [i, j] = rng.pick([[0, 1], [1, 2], [0, 2]] as const);
    const k = 3 - i - j;
    const side = (t: string) => `${t[i]}${t[j]}`;
    const form = rng.int(1, 3);
    if (form === 1) {
      // Three different sides that make a real triangle.
      const small = rng.int(5, 12);
      const middle = small + rng.int(1, 4);
      const [s, t, u] = rng.shuffle([small, middle, middle + rng.int(1, small - 2)]) as [number, number, number];
      const lengths: Record<string, number> = { "01": s, "12": t, "02": u };
      return {
        ...base,
        difficulty: 1,
        prompt: md`${statement}. The side lengths of triangle ${one} are shown.

- \(${one[0]}${one[1]} = ${s}\) cm
- \(${one[1]}${one[2]} = ${t}\) cm
- \(${one[0]}${one[2]} = ${u}\) cm

What is the length of \(\overline{${side(two)}}\), in centimeters?`,
        unit: "cm",
        answer: String(lengths[`${i}${j}`]),
        explanation: md`The order of the letters matches the corners: \(${one[i]}\) goes with \(${two[i]}\), and \(${one[j]}\) goes with \(${two[j]}\). So \(\overline{${side(two)}}\) matches \(\overline{${side(one)}}\), and \(${side(two)} = ${side(one)} = ${lengths[`${i}${j}`]}\) cm.`,
      };
    }
    if (form === 2) {
      const a = rng.int(35, 80);
      const b = rng.int(35, 80);
      const c = 180 - a - b;
      return {
        ...base,
        difficulty: 2,
        prompt: md`${statement}. In triangle ${one}, \(m\angle ${one[i]} = ${a}^\circ\). In triangle ${two}, \(m\angle ${two[j]} = ${b}^\circ\). What is \(m\angle ${two[k]}\), in degrees?`,
        unit: "degrees",
        answer: String(c),
        explanation: md`Angle \(${two[i]}\) matches angle \(${one[i]}\), so \(m\angle ${two[i]} = ${a}^\circ\). The angles of a triangle add up to 180°: \(180 - ${a} - ${b} = ${c}\).`,
      };
    }
    const coef = rng.int(2, 6);
    const x = rng.int(3, 9);
    let add = 0;
    while (add === 0) add = rng.int(-5, 9);
    const total = coef * x + add;
    return {
      ...base,
      difficulty: 2,
      prompt: md`${statement}. \(${side(one)} = ${coef}x ${plus(add)}\) and \(${side(two)} = ${total}\). What is the value of \(x\)?`,
      answer: String(x),
      explanation: md`\(\overline{${side(one)}}\) matches \(\overline{${side(two)}}\), so the lengths are equal: \(${coef}x ${plus(add)} = ${total}\). ${add < 0 ? `Add ${-add} to` : `Subtract ${add} from`} both sides: \(${coef}x = ${total - add}\). Divide by ${paren(coef)}: \(x = ${x}\).`,
    };
  },
};

export const generators: Generator[] = [translatePoint, reflectPoint, rotatePoint, flipOrTurnThenSlide, nameTheMove, matchingParts];
