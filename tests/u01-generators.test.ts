import { describe, expect, it } from "vitest";
import {
  addSubtractFractions,
  addSubtractIntegers,
  changeStory,
  distanceOnNumberLine,
  fractionToDecimal,
  generators,
  meanOfSigned,
  multiplyDivideFractions,
  multiplyDivideSigns,
  orderOfOperations,
} from "../src/content/u01-rational-numbers/generators";
import { add, div, eq, mul, parseRational, rat, sub, type Rational } from "../src/engine/rational";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator } from "../src/engine/types";

const SEEDS = 1000;
const read = (s: string) => {
  const r = parseRational(s);
  if (!r) throw new Error(`cannot read ${s}`);
  return r;
};

/** Exact value of the TeX in a prompt: a small recursive-descent calculator. */
function evaluate(tex: string): Rational {
  const tokens =
    tex
      .replace(/\\tfrac\{(\d+)\}\{(\d+)\}/g, "$1/$2")
      .replace(/\\ng\s*/g, "~")
      .replace(/\\div/g, "÷")
      .replace(/\\cdot/g, "×")
      .match(/~?\d+\/\d+|~?\d+(\.\d+)?|\S/g) ?? [];
  let i = 0;
  const atom = (): Rational => {
    const t = tokens[i++]!;
    if (t !== "(") return read(t.replace("~", "-"));
    const v = sum();
    if (tokens[i++] !== ")") throw new Error(`unbalanced: ${tex}`);
    return v;
  };
  const product = (): Rational => {
    let v = atom();
    for (;;) {
      if (tokens[i] === "×" || tokens[i] === "÷") v = tokens[i++] === "×" ? mul(v, atom()) : div(v, atom());
      else if (tokens[i] === "(") v = mul(v, atom());
      else return v;
    }
  };
  const sum = (): Rational => {
    let v = product();
    while (tokens[i] === "+" || tokens[i] === "-") v = tokens[i++] === "+" ? add(v, product()) : sub(v, product());
    return v;
  };
  const value = sum();
  if (i !== tokens.length) throw new Error(`cannot evaluate ${tex}`);
  return value;
}

/** Exact value of a decimal such as "\ng 0.1\overline{6}". */
function decimal(tex: string): Rational {
  const m = /^(\\ng )?(\d+)(?:\.(\d*)(?:\\overline\{(\d+)\})?)?$/.exec(tex);
  if (!m) throw new Error(`cannot read ${tex}`);
  const [, minus, whole, lead = "", loop] = m;
  const scale = 10n ** BigInt(lead.length);
  let v = rat(BigInt(whole! + lead), scale);
  if (loop) v = add(v, rat(BigInt(loop), scale * (10n ** BigInt(loop.length) - 1n)));
  return minus ? rat(-v.n, v.d) : v;
}

const math = (text: string) => /\\\((.*?)\\\)/.exec(text)![1]!;

function recompute(g: Generator, solve: (prompt: string) => Rational) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    const want = solve(p.prompt);
    expect(eq(read(p.answer), want), `seed ${seed}: ${p.prompt} gave ${p.answer}`).toBe(true);
  }
}

describe("unit 1 generators", () => {
  it("reads expressions and repeating decimals correctly", () => {
    expect(evaluate("\\ng 5 - \\tfrac{3}{4}(\\ng 8)")).toEqual(rat(1));
    expect(evaluate("2 + (\\ng 12) \\div 3 \\cdot 2")).toEqual(rat(-6));
    expect(decimal("\\ng 0.1\\overline{6}")).toEqual(rat(-1, 6));
    expect(decimal("4.\\overline{54}")).toEqual(rat(50, 11));
  });

  it.each(
    [
      addSubtractIntegers,
      addSubtractFractions,
      multiplyDivideSigns,
      multiplyDivideFractions,
      orderOfOperations,
    ].map((g) => [g.id, g] as const),
  )("%s", (_, g) => recompute(g, (prompt) => evaluate(math(prompt))));

  it("distance-on-number-line", () => {
    recompute(distanceOnNumberLine, (prompt) => {
      const [p, q] = [...prompt.matchAll(/\\\((.*?)\\\)/g)].map((m) => evaluate(m[1]!));
      const d = sub(p!, q!);
      expect(d.n).not.toBe(0n);
      return d.n < 0n ? rat(-d.n, d.d) : d;
    });
  });

  it("mean-of-signed-numbers", () => {
    recompute(meanOfSigned, (prompt) => {
      const list = /\\\[(.*)\\\]/.exec(prompt)![1]!.split(",\\; ").map(evaluate);
      return div(list.reduce(add), rat(list.length));
    });
  });

  it("repeated-change", () => {
    const seen = new Set<string>();
    recompute(changeStory, (prompt) => {
      const n = (re: RegExp) => read(re.exec(prompt)![1]!);
      if (prompt.includes("temperature")) {
        seen.add("temperature");
        const drop = mul(n(/dropped (\S+)°C/), n(/next (\d+) hours/));
        expect(sub(drop, rat(15)).n <= 0n, prompt).toBe(true); // a believable drop for one night
        return sub(n(/was (\S+)°C\./), drop);
      }
      if (prompt.includes("game")) {
        seen.add("game");
        return sub(n(/score of (\S+) points/), mul(n(/loses (\d+) points/), n(/next (\d+) turns/)));
      }
      if (prompt.includes("submarine")) {
        seen.add("submarine");
        const end = add(n(/elevation of (\S+) meters/), mul(n(/rises (\S+) meters/), n(/for (\d+) minutes/)));
        expect(end.n < 0n, prompt).toBe(true); // it can't rise out of the water
        return end;
      }
      seen.add("account");
      const owed = n(/balance of ⁻\$(\d+)\./);
      return sub(mul(n(/Then \$(\S+) is/), n(/for (\d+) weeks/)), owed);
    });
    expect(seen.size).toBe(4);
  });

  it("fraction-to-decimal has exactly one correct choice, in numeric order", () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const p = makeGenerated(fractionToDecimal, seed);
      const target = evaluate(math(p.prompt));
      const values = p.choices!.map((c) => decimal(math(c)));
      expect(LETTERS.filter((_, i) => eq(values[i]!, target)), `seed ${seed}: ${p.prompt}`).toEqual([p.answer]);
      for (let i = 1; i < 4; i++) expect(sub(values[i]!, values[i - 1]!).n > 0n, `seed ${seed} order`).toBe(true);
    }
  });

  it("fraction-to-decimal explanations end at the keyed answer", () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const p = makeGenerated(fractionToDecimal, seed);
      const keyed = math(p.choices![LETTERS.indexOf(p.answer as (typeof LETTERS)[number])]!);
      const last = [...p.explanation.matchAll(/\\\((.*?)\\\)/g)].at(-1)![1]!;
      expect(last.split(" = ").at(-1), `seed ${seed}: ${p.prompt}`).toBe(keyed);
    }
  });

  it("fraction-to-decimal never puts a bar over only a 0 or a 9", () => {
    for (let seed = 1; seed <= SEEDS; seed++)
      expect(makeGenerated(fractionToDecimal, seed).choices!.join(" "), `seed ${seed}`).not.toMatch(/\\overline\{[09]\}/);
  });

  it("no answer position dominates in fraction-to-decimal", () => {
    const answers = Array.from({ length: SEEDS }, (_, i) => makeGenerated(fractionToDecimal, i + 1).answer);
    for (const l of LETTERS) {
      const share = answers.filter((a) => a === l).length / SEEDS;
      expect(share, l).toBeGreaterThan(0.2);
      expect(share, l).toBeLessThan(0.3);
    }
  });

  it("every problem involves a negative number, except some fractions to decimals", () => {
    for (const g of generators.filter((g) => g !== fractionToDecimal))
      for (let seed = 1; seed <= SEEDS; seed++) {
        const p = makeGenerated(g, seed);
        expect(/\\ng|⁻|dropped|loses/.test(p.prompt) || p.answer.startsWith("-"), `${g.id} seed ${seed}: ${p.prompt}`).toBe(true);
      }
  });
});
