import { describe, expect, it } from "vitest";
import {
  addSubtract,
  changeUnits,
  divide,
  multiply,
  readCalculator,
} from "../src/content/u10-scientific-notation-operations/generators";
import { add, div, eq, mul, parseRational, rat, sub, toNumber, type Rational } from "../src/engine/rational";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";

const SEEDS = Array.from({ length: 1000 }, (_, i) => i + 1);

const pow10 = (e: number): Rational => (e < 0 ? rat(1n, 10n ** BigInt(-e)) : rat(10n ** BigInt(e)));

/** Exact value of "3.2 \times 10^{\ng 4}", "10^{3}" or "45{,}000". */
function value(tex: string): Rational {
  const m = /^(?:([\d.]+) \\times )?10\^\{(\\ng )?(\d+)\}$/.exec(tex);
  if (m) return mul(parseRational(m[1] ?? "1")!, pow10(m[2] ? -Number(m[3]) : Number(m[3])));
  const plain = parseRational(tex.replaceAll("{,}", ""));
  if (!plain) throw new Error(`cannot read ${tex}`);
  return plain;
}

const math = (text: string) => [...text.matchAll(/\\\((.*?)\\\)/g)].map((m) => m[1]!);

/** Exact value of the product, quotient, sum or difference in a prompt. */
function evaluate(expr: string): Rational {
  const frac = /^\\dfrac\{(.*)\}\{(.*)\}$/.exec(expr);
  if (frac) {
    // The greedy match can split at the wrong brace, so split at the one between top and bottom.
    const [top, bottom] = expr.slice("\\dfrac{".length, -1).split(/(?<=\}|\d)\}\{(?=\d)/);
    return div(value(top!), value(bottom!));
  }
  const product = /^\((.*)\)\((.*)\)$/.exec(expr);
  if (product) return mul(value(product[1]!), value(product[2]!));
  const [, a, op, b] = /^\(?(.*?)\)? ([+-]) \(?(.*?)\)?$/.exec(expr)!;
  return (op === "+" ? add : sub)(value(a!), value(b!));
}

function checkChoices(p: Problem, target: Rational, where: string) {
  const choices = p.choices!.map((c) => math(c)[0]!);
  const values = choices.map(value);
  expect(LETTERS.filter((_, i) => eq(values[i]!, target)), where).toEqual([p.answer]);
  // Every choice is in proper scientific notation, and they're in order.
  for (const c of choices) expect(c, where).toMatch(/^[1-9](\.\d*[1-9])? \\times 10\^/);
  const order = values.map(toNumber);
  const up = [...order].sort((a, b) => a - b);
  expect([up, [...up].reverse()], where).toContainEqual(order);
  expect(Object.keys(p.distractorNotes!), where).toHaveLength(3);
}

const each = (g: Generator, check: (p: Problem, where: string) => void) => {
  for (const seed of SEEDS) {
    const p = makeGenerated(g, seed);
    check(p, `seed ${seed}: ${p.prompt}`);
  }
};

describe("unit 10 generators", () => {
  it.each([multiply, divide].map((g) => [g.id, g] as const))("%s has exactly one correct choice", (_, g) => {
    each(g, (p, where) => checkChoices(p, evaluate(math(p.prompt)[0]!), where));
  });

  it("add-subtract is right in both formats", () => {
    const types = new Set<string>();
    each(addSubtract, (p, where) => {
      types.add(p.type);
      const [expr, form] = math(p.prompt);
      const target = evaluate(expr!);
      if (p.type === "mc") return checkChoices(p, target, where);
      const power = value(form!.replace("n \\times ", ""));
      expect(eq(parseRational(p.answer)!, div(target, power)), where).toBe(true);
    });
    expect(types).toEqual(new Set(["mc", "numeric"]));
  });

  it.each([multiply, divide, addSubtract].map((g) => [g.id, g] as const))(
    "%s puts the answer in each position about equally often",
    (_, g) => {
      const answers = SEEDS.map((s) => makeGenerated(g, s))
        .filter((p) => p.type === "mc")
        .map((p) => p.answer);
      for (const l of LETTERS) {
        const share = answers.filter((a) => a === l).length / answers.length;
        expect(share, l).toBeGreaterThan(0.19);
        expect(share, l).toBeLessThan(0.31);
      }
    },
  );

  it("some problems mix scientific notation with standard form", () => {
    for (const g of [multiply, divide, addSubtract]) {
      const mixed = SEEDS.filter((s) => makeGenerated(g, s).explanation.startsWith("Rewrite"));
      expect(mixed.length, g.id).toBeGreaterThan(50);
    }
  });

  it("reading a display and changing units need no calculator: they only move the decimal point", () => {
    for (const g of [readCalculator, changeUnits]) {
      each(g, (p, where) => expect(p.calculator, where).toBe(false));
    }
  });

  it("read-calculator", () => {
    each(readCalculator, (p, where) => {
      const [, c, minus, e] = /shows ([\d.]+)E(⁻?)(\d+)\./.exec(p.prompt)!;
      const target = mul(parseRational(c!)!, pow10(minus ? -Number(e) : Number(e)));
      expect(eq(parseRational(p.answer)!, target), where).toBe(true);
    });
  });

  it("change-units converts correctly to a number from 1 to 1,000", () => {
    /** Each unit's size in meters, grams or liters, as a power of 10. */
    const size: Record<string, number> = {
      kilometer: 3, meter: 0, centimeter: -2, millimeter: -3,
      "metric ton": 6, kilogram: 3, gram: 0, milligram: -3,
      liter: 0, milliliter: -3,
    };
    each(changeUnits, (p, where) => {
      const m = /is \\\((.*?)\\\) (.*?)s\. What is this \w+ in (.*?)s\? \(1 (.*?) = \\\((.*?)\\\) (.*?)s\)/.exec(p.prompt)!;
      const [, given, from, to, large, factor, small] = m;
      expect(eq(value(factor!), pow10(size[large!]! - size[small!]!)), where).toBe(true);
      const target = mul(value(given!), pow10(size[from!]! - size[to!]!));
      expect(eq(parseRational(p.answer)!, target), where).toBe(true);
      expect(toNumber(target), where).toBeGreaterThanOrEqual(1);
      expect(toNumber(target), where).toBeLessThanOrEqual(1000);
      expect(p.unit, where).toBe(`${to}s`);
    });
  });
});
