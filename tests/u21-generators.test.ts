import { describe, expect, it } from "vitest";
import {
  countOutcomes,
  generators,
  simulationTable,
  sumOfTwo,
  twoDevices,
  twoDraws,
} from "../src/content/u21-compound-events/generators";
import { cards } from "../src/content/u21-compound-events/lesson";
import { makeGenerated } from "../src/engine/scheduler";
import { LETTERS, type Generator, type Problem } from "../src/engine/types";
import { replaceFigures } from "../src/visuals/figure";
import type { FigureSpec } from "../src/visuals/types";

/**
 * Every answer is worked out from the prompt alone, by listing the whole
 * sample space and counting.
 */

const SEEDS = 1000;
type Fraction = [number, number];

const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
const same = ([a, b]: Fraction, [c, d]: Fraction) => a * d === c * b;
const words = (p: Problem) => p.prompt.replace(/\*/g, "");

function match(re: RegExp, text: string): string[] {
  const m = re.exec(text);
  if (!m) throw new Error(`no match for ${re} in: ${text}`);
  return m.slice(1);
}

function fraction(text: string): Fraction {
  const [n, d] = match(/^(\d+)(?:\/(\d+))?$/, text.replace(/^\\\(\\tfrac\{(\d+)\}\{(\d+)\}\\\)$/, "$1/$2"));
  return [Number(n), Number(d ?? 1)];
}

function checkNumeric(g: Generator, solve: (prompt: string) => Fraction) {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    const want = solve(words(p));
    expect(p.type).toBe("numeric");
    expect(same(fraction(p.answer), want), `seed ${seed}: got ${p.answer}, want ${want.join("/")}\n${p.prompt}`).toBe(true);
  }
}

/** Exactly one right choice, choices in numeric order, a note on each wrong one, and no favored letter. */
function checkMc(g: Generator, solve: (prompt: string) => Fraction) {
  const positions = { A: 0, B: 0, C: 0, D: 0 };
  for (let seed = 1; seed <= SEEDS; seed++) {
    const p = makeGenerated(g, seed);
    const want = solve(words(p));
    const values = p.choices!.map(fraction);
    const right = LETTERS.filter((_, i) => same(values[i]!, want));
    expect(right, `seed ${seed}, want ${want.join("/")}: ${p.choices!.join(" ")}\n${p.prompt}`).toEqual([p.answer]);
    expect(Object.keys(p.distractorNotes!).sort()).toEqual(LETTERS.filter((l) => l !== p.answer));

    const decimals = values.map(([n, d]) => n / d);
    for (const x of decimals) expect(x > 0 && x < 1).toBe(true);
    const up = [...decimals].sort((a, b) => a - b);
    expect([up, [...up].reverse()], `seed ${seed}: choices out of order`).toContainEqual(decimals);
    positions[p.answer as "A"]++;
  }
  for (const l of LETTERS) {
    expect(positions[l], `${l} in ${JSON.stringify(positions)}`).toBeGreaterThan(SEEDS * 0.15);
    expect(positions[l], `${l} in ${JSON.stringify(positions)}`).toBeLessThan(SEEDS * 0.4);
  }
}

/** "less than 4", "greater than 2", "an even number", "at least 5", "exactly 3", "fewer than 2". */
function test(phrase: string): (x: number) => boolean {
  if (/an even number/.test(phrase)) return (x) => x % 2 === 0;
  if (/an odd number/.test(phrase)) return (x) => x % 2 === 1;
  const [kind, k] = match(/(less than|fewer than|greater than|at least|exactly) (\d+)/, phrase);
  const limit = Number(k);
  if (kind === "greater than") return (x) => x > limit;
  if (kind === "at least") return (x) => x >= limit;
  if (kind === "exactly") return (x) => x === limit;
  return (x) => x < limit;
}

/** The numbers on the spinner drawn in a prompt. Its sections must be equal, and the alt text must agree. */
function spinnerNumbers(prompt: string): number[] {
  const specs: FigureSpec[] = [];
  replaceFigures(prompt, (s) => (specs.push(s), ""));
  expect(specs.length).toBe(1);
  const s = specs[0]!;
  if (s.kind !== "spinner") throw new Error(`not a spinner: ${s.kind}`);
  expect(new Set(s.sectors.map((x) => x.size ?? 1)).size).toBe(1);
  const numbers = s.sectors.map((x) => Number(x.label));
  expect(numbers).toEqual(range(numbers.length));
  expect(s.alt).toBe(`A spinner with ${numbers.length} equal sections numbered 1 to ${numbers.length}.`);
  return numbers;
}

describe("unit 21 generators", () => {
  it("count-outcomes", () => {
    checkNumeric(countOutcomes, (prompt) => {
      const groups = [...prompt.matchAll(/^- (\d+) /gm)].map((m) => Number(m[1]));
      expect(groups.length).toBeGreaterThanOrEqual(2);
      let paths: number[][] = [[]];
      for (const size of groups) paths = paths.flatMap((path) => range(size).map((x) => [...path, x]));
      return [paths.length, 1];
    });
  });

  it("two-devices", () => {
    checkNumeric(twoDevices, (prompt) => {
      const numbers = spinnerNumbers(prompt);
      const [spinnerEvent, secondEvent] = match(/spinner lands on (.*) and (the .*)\?$/, prompt);
      const spinner = test(spinnerEvent!);
      let faces: string[];
      let works: (face: string) => boolean;
      if (/flips a fair coin/.test(prompt)) {
        const [side] = match(/the coin lands on (heads|tails)/, secondEvent!);
        faces = ["heads", "tails"];
        works = (f) => f === side;
      } else if (/rolls a number cube/.test(prompt)) {
        faces = range(6).map(String);
        const single = /the number cube lands on (\d)$/.exec(secondEvent!);
        works = single ? (f) => f === single[1] : (f) => test(secondEvent!)(Number(f));
      } else {
        const [count, list] = match(/from (\d) cards labeled ([A-Z, ]+)\./, prompt);
        const [letter] = match(/the card is labeled ([A-Z])$/, secondEvent!);
        faces = list!.split(", ");
        expect(faces).toHaveLength(Number(count));
        works = (f) => f === letter;
      }
      const space = numbers.flatMap((x) => faces.map((f) => [x, f] as const));
      return [space.filter(([x, f]) => spinner(x) && works(f)).length, space.length];
    });
  });

  it("sum-of-two", () => {
    checkMc(sumOfTwo, (prompt) => {
      const [n] = match(/numbered 1 to (\d+)/, prompt);
      const [event] = match(/the sum of the two numbers is (.*)\?$/, prompt);
      const inEvent = test(event!);
      const sums = range(Number(n)).flatMap((a) => range(Number(n)).map((b) => a + b));
      return [sums.filter(inEvent).length, sums.length];
    });
  });

  it("two-draws", () => {
    checkMc(twoDraws, (prompt) => {
      const [a, x, b, y] = match(/holds (\d+) (\w+) \w+ and (\d+) (\w+) \w+\./, prompt);
      const putBack = /puts it back/.test(prompt);
      expect(putBack).toBe(!/does not put it back/.test(prompt));
      const [event] = match(/probability that (.*)\?$/, prompt);
      const both = /^both \w+ are (\w+)$/.exec(event!);
      const [first, second] = both ? [both[1], both[1]] : match(/first \w+ is (\w+) and the second \w+ is (\w+)$/, event!);
      const bag = [...range(Number(a)).map(() => x), ...range(Number(b)).map(() => y)];
      const draws = bag.flatMap((c1, i) => bag.flatMap((c2, j) => (putBack || i !== j ? [[c1, c2]] : [])));
      return [draws.filter(([c1, c2]) => c1 === first && c2 === second).length, draws.length];
    });
  });

  it("simulation-table", () => {
    checkNumeric(simulationTable, (prompt) => {
      const rows = [...prompt.matchAll(/^\| (\d+) \| (\d+) \|$/gm)].map((m) => [Number(m[1]), Number(m[2])] as const);
      const trials = rows.reduce((sum, [, f]) => sum + f, 0);
      expect(Number(match(/results of (\d+) trials/, prompt)[0])).toBe(trials);
      const parts = Number(match(/(?:has|jump|on) (\d) (?:true|times|days)/, prompt)[0]);
      expect(rows.map(([x]) => x)).toEqual([0, ...range(parts)]);
      const inEvent = test(match(/probability of (.*)\?$/, prompt)[0]!);
      const hits = rows.filter(([x]) => inEvent(x)).reduce((sum, [, f]) => sum + f, 0);
      expect(hits > 0 && hits < trials).toBe(true);
      return [hits, trials];
    });
  });

  it("simulation-table never asks for an event with an unnatural limit", () => {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const { prompt } = makeGenerated(simulationTable, seed);
      const event = match(/probability of (.*)\?$/, prompt)[0]!;
      if (event.startsWith("exactly")) continue;
      const rows = [...prompt.matchAll(/^\| (\d+) \| \d+ \|$/gm)].filter((m) => test(event)(Number(m[1])));
      expect(rows.length, `seed ${seed}: ${event}`).toBeGreaterThan(1);
    }
  });

  it("each generator is practiced in exactly one lesson", () => {
    const used = cards.flatMap((c) => c.practice.generators.map((g) => g.id));
    expect(used.sort()).toEqual(generators.map((g) => g.id).sort());
  });
});
