import { describe, expect, it } from "vitest";
import {
  betweenRoots,
  consecutiveWholes,
  countIrrational,
  nearestWhole,
  repeatingToFraction,
  solveCube,
  solveSquare,
} from "../src/content/u08-roots-irrationals/generators";
import { checkAnswer } from "../src/engine/checker";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";

const SEEDS = 2000;

function each(g: Generator, check: (p: Problem, where: string) => void) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    check(p, `seed ${seed}: ${p.prompt}`);
  }
}

/** A canonical answer such as "-3/4" as [top, bottom]. */
function parts(answer: string): [number, number] {
  const [top, bottom = "1"] = answer.split("/");
  return [Number(top), Number(bottom)];
}

/** "\tfrac{4}{9}" or "36" as [top, bottom]. */
function texParts(tex: string): [number, number] {
  const m = /^\\tfrac\{(\d+)\}\{(\d+)\}$/.exec(tex);
  if (m) return [Number(m[1]), Number(m[2])];
  if (!/^\d+$/.test(tex)) throw new Error(`cannot read ${tex}`);
  return [Number(tex), 1];
}

/** Check a root question by raising the answer to the power and putting it back in the equation. */
function checkRoot(power: 2 | 3) {
  const symbol = power === 2 ? String.raw`\\sqrt` : String.raw`\\sqrt\[3\]`;
  return (p: Problem, where: string) => {
    const [top, bottom] = parts(p.answer);
    const equation = /to \\\((\d*)[a-z]\^([23])(?: \+ (\d+))? = (.+?)\\\)\?/.exec(p.prompt);
    if (equation) {
      const [, k, exponent, c, right] = equation;
      expect(Number(exponent), where).toBe(power);
      const [rightTop, rightBottom] = texParts(right!);
      // k·(top/bottom)^power + c = rightTop/rightBottom, cross-multiplied
      const left = Number(k || 1) * top ** power + Number(c ?? 0) * bottom ** power;
      expect(left * rightBottom, where).toBe(rightTop * bottom ** power);
      if (power === 2) expect(top > 0, where).toBe(p.prompt.includes("***positive***"));
      if (power === 2) expect(top < 0, where).toBe(p.prompt.includes("***negative***"));
      return;
    }
    const given =
      new RegExp(String.raw`value of \\\(${symbol}\{(\d+)\}\\\)\?`).exec(p.prompt) ??
      (power === 2 ? /area of (\d+) square/ : /volume is (\d+) cubic/).exec(p.prompt);
    expect(given, where).not.toBeNull();
    expect(top, where).toBeGreaterThan(0);
    expect(bottom, where).toBe(1);
    expect(top ** power, where).toBe(Number(given![1]));
  };
}

const isPower = (n: number, power: number) => Array.from({ length: 30 }, (_, i) => (i + 1) ** power).includes(n);

/** Decide from the TeX alone whether a listed number is irrational. */
function irrational(tex: string): boolean {
  if (/^\d\\pi$/.test(tex)) return true;
  const bare = tex.replace(/^\\ng\s*/, "");
  if (/^\\tfrac\{\d+\}\{\d+\}$/.test(bare) || /^0\.\\overline\{\d+\}$/.test(bare)) return false;
  const fraction = /^\\sqrt\{\\tfrac\{(\d+)\}\{(\d+)\}\}$/.exec(bare);
  if (fraction) {
    // The generator writes the fraction in lowest terms, so both parts must be squares.
    return !(isPower(Number(fraction[1]), 2) && isPower(Number(fraction[2]), 2));
  }
  const root = /^\\sqrt(\[3\])?\{(\d+)\}$/.exec(bare);
  if (!root) throw new Error(`cannot classify ${tex}`);
  return !isPower(Number(root[2]), root[1] ? 3 : 2);
}

function expectBalanced(g: Generator) {
  const answers = Array.from({ length: SEEDS }, (_, i) => makeGenerated(g, i + 1).answer);
  for (const l of LETTERS) {
    const share = answers.filter((a) => a === l).length / answers.length;
    expect(share, l).toBeGreaterThan(0.2);
    expect(share, l).toBeLessThan(0.3);
  }
}

describe("unit 8 generators", () => {
  it("solve-square", () => each(solveSquare, checkRoot(2)));

  it("solve-cube", () => each(solveCube, checkRoot(3)));

  it("describes objects of a realistic size", () => {
    const inches: Record<string, number> = { inches: 1, feet: 12, centimeters: 1 / 2.54 };
    // Smallest and largest sensible side, in inches.
    const sizes: Record<string, [number, number]> = {
      tile: [1, 24],
      window: [12, 96],
      quilt: [36, 120],
      "game board": [6, 24],
      sign: [6, 48],
      tabletop: [18, 72],
      "block of ice": [1, 24],
      candle: [1, 8],
      "gift box": [2, 24],
      "storage bin": [12, 48],
      "block of clay": [1, 12],
    };
    const seen = new Set<string>();
    const check = (p: Problem, where: string) => {
      const m = /^A (?:square (.+) has an area|(.+) is shaped like a cube)/.exec(p.prompt);
      if (!m) return;
      const thing = (m[1] ?? m[2])!;
      seen.add(thing);
      const side = Number(p.answer) * inches[p.unit!]!;
      const [min, max] = sizes[thing]!;
      expect(side, where).toBeGreaterThanOrEqual(min);
      expect(side, where).toBeLessThanOrEqual(max);
    };
    each(solveSquare, check);
    each(solveCube, check);
    expect([...seen].sort()).toEqual(Object.keys(sizes).sort());
  });

  it("count-irrational", () => {
    each(countIrrational, (p, where) => {
      const list = [...p.prompt.matchAll(/^- \\\((.*)\\\)$/gm)].map((m) => m[1]!);
      expect(list.length, where).toBe(p.difficulty === 1 ? 3 : 5);
      expect(new Set(list).size, where).toBe(list.length);
      expect(Number(p.answer), where).toBe(list.filter(irrational).length);
      // The explanation must give each number the right label too.
      for (const line of p.explanation.split("\n").filter((l) => l.startsWith("- "))) {
        const tex = /^- \\\((.*?)\\\):/.exec(line)![1]!;
        expect(/irrational/.test(line), `${where} ${line}`).toBe(irrational(tex));
      }
    });
  });

  it("repeating-to-fraction", () => {
    each(repeatingToFraction, (p, where) => {
      const [, whole, start, block] = /\\\((\d)\.(\d?)\\overline\{(\d+)\}\\\)/.exec(p.prompt)!;
      // Long division of the answer must produce the digits in the prompt, repeating.
      const [top, bottom] = parts(p.answer);
      expect(Math.floor(top / bottom), where).toBe(Number(whole));
      let rest = top % bottom;
      let digits = "";
      for (let i = 0; i < 25; i++) {
        rest *= 10;
        digits += Math.floor(rest / bottom);
        rest %= bottom;
      }
      expect(digits, where).toBe((start! + block!.repeat(25)).slice(0, 25));
    });
  });

  it("repeating-to-fraction accepts an unreduced fraction but not a rounded decimal", () => {
    each(repeatingToFraction, (p, where) => {
      const [top, bottom] = parts(p.answer);
      expect(checkAnswer(p, `${2 * top}/${2 * bottom}`).status, where).toBe("correct");
      expect(checkAnswer(p, (top / bottom).toFixed(4)).status, where).toBe("incorrect");
    });
  });

  it("nearest-whole", () => {
    each(nearestWhole, (p, where) => {
      const root = Math.sqrt(Number(/\\sqrt\{(\d+)\}/.exec(p.prompt)![1]));
      expect(Math.abs(root - Number(p.answer)), where).toBeLessThan(0.5);
      expect(Number.isInteger(root), where).toBe(false);
    });
  });

  it("consecutive-wholes has exactly one correct choice", () => {
    each(consecutiveWholes, (p, where) => {
      const [, cube, n] = /\\sqrt(\[3\])?\{(\d+)\}/.exec(p.prompt)!;
      const power = cube ? 3 : 2;
      const matches = LETTERS.filter((_, i) => {
        const [a, b] = p.choices![i]!.split(" and ").map(Number);
        expect(b, where).toBe(a! + 1);
        return a! ** power < Number(n) && Number(n) < b! ** power;
      });
      expect(matches, where).toEqual([p.answer]);
    });
  });

  it("between-roots has exactly one correct choice", () => {
    each(betweenRoots, (p, where) => {
      const [a, b] = [...p.prompt.matchAll(/\\sqrt\{(\d+)\}/g)].map((m) => Number(m[1]));
      expect(a!, where).toBeLessThan(b!);
      const values = p.choices!.map(Number);
      expect([...values].sort((x, y) => x - y), where).toEqual(values);
      const matches = LETTERS.filter((_, i) => values[i]! ** 2 > a! && values[i]! ** 2 < b!);
      expect(matches, where).toEqual([p.answer]);
    });
  });

  it.each([consecutiveWholes, betweenRoots].map((g) => [g.id, g] as const))(
    "%s puts the answer in each position about equally often",
    (_, g) => expectBalanced(g),
  );
});
