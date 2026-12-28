import { describe, expect, it } from "vitest";
import { UNIT_META } from "../src/content/units";
import { unit04 } from "../src/content/u04-linear-expressions";
import { checkCards, checkLessonPractice, checkUniqueIds } from "../src/content/validate";
import type { LessonCard } from "../src/engine/types";

const meta = UNIT_META.find((m) => m.id === 4)!;

/** What the lesson rules say about Unit 4 with one lesson changed. */
function errorsWith(index: number, change: (c: LessonCard) => LessonCard): string {
  const cards = unit04.cards.map((c, i) => (i === index ? change(c) : c));
  return [...checkCards(cards, meta), ...checkLessonPractice({ ...unit04, cards }, meta)].join("\n");
}
const withPractice = (p: Partial<LessonCard["practice"]>) => (c: LessonCard) => ({
  ...c,
  practice: { ...c.practice, ...p },
});

/** What a content author could still get past the types. */
const without = (c: LessonCard, key: "check" | "practice") => ({ ...c, [key]: undefined }) as unknown as LessonCard;

describe("number of lessons", () => {
  const count = (n: number, reviewUnit: boolean) =>
    checkCards(unit04.cards.slice(0, n), { ...meta, reviewUnit }).filter((e) => e.includes("lesson cards"));
  it("is 1–3 in review units and 2–5 in others", () => {
    expect([0, 1, 3, 4].map((n) => count(n, true).length)).toEqual([1, 0, 0, 1]);
    expect([1, 2, 5].map((n) => count(n, false).length)).toEqual([1, 0, 0]);
  });
});

describe("lesson rules in the validator", () => {
  const [first, , , , last] = unit04.cards;

  it("needs enough questions, with or without a generator", () => {
    expect(errorsWith(0, withPractice({ questions: first!.practice.questions.slice(1) }))).toMatch(/has 3 questions \(want at least 4\)/);
    expect(errorsWith(4, withPractice({ questions: last!.practice.questions.slice(1) }))).toMatch(/has 9 questions \(want at least 10\)/);
  });
  it("rejects a lesson without practice or a check", () => {
    expect(errorsWith(0, (c) => without(c, "practice"))).toMatch(/needs check and practice/);
    expect(errorsWith(0, (c) => without(c, "check"))).toMatch(/needs check and practice/);
  });
  it("rejects a unit where no lesson has practice", () => {
    const cards = unit04.cards.map((c) => without(c, "practice"));
    const errors = checkLessonPractice({ ...unit04, cards }, meta);
    expect(errors.filter((e) => e.includes("needs check and practice"))).toHaveLength(cards.length);
  });
  it("rejects repeated questions and reused unit problems", () => {
    const q = first!.practice.questions;
    expect(errorsWith(0, withPractice({ questions: [...q, q[0]!] }))).toMatch(/repeats a question/);
    expect(errorsWith(0, withPractice({ questions: [...q, unit04.problems[0]!] }))).toMatch(/reuses a unit problem/);
  });
  it("rejects a lesson with nothing to quiz", () => {
    expect(errorsWith(0, withPractice({ quiz: [], generators: [] }))).toMatch(/has nothing to quiz/);
  });
  it("puts each unit problem in exactly one lesson", () => {
    expect(errorsWith(0, withPractice({ quiz: ["7.EE.1-01"] }))).toMatch(/7\.EE\.1-04 is in 0 lesson quizzes/);
    expect(errorsWith(0, withPractice({ quiz: ["7.EE.1-01", "7.EE.1-04", "7.EE.1-02"] }))).toMatch(/7\.EE\.1-02 is in 2/);
    expect(errorsWith(0, withPractice({ quiz: ["7.EE.1-01", "7.EE.1-04", "7.EE.1-99"] }))).toMatch(/unknown problem 7\.EE\.1-99/);
  });
  it("rejects a generator the unit doesn't list, and bad or duplicate ids", () => {
    const g = { ...unit04.generators[0]! };
    expect(errorsWith(0, withPractice({ generators: [g] }))).toMatch(/is not in the unit's generators/);
    expect(errorsWith(0, (c) => ({ ...c, id: "Like Terms" }))).toMatch(/should be kebab-case/);
    expect(errorsWith(0, (c) => ({ ...c, id: last!.id }))).toMatch(/duplicate lesson card ids/);
  });
});

describe("ids across units", () => {
  const { cards, problems } = unit04;
  it("rejects a problem or lesson id used in two units", () => {
    expect(checkUniqueIds([{ content: { cards, problems: [] } }, { content: { cards: [cards[1]!], problems: [] } }])).toEqual([
      `lesson id "${cards[1]!.id}" is in two units`,
    ]);
    expect(checkUniqueIds([{ content: { cards: [], problems } }, { content: { cards: [], problems: [problems[0]!] } }])).toEqual([
      `duplicate problem id ${problems[0]!.id}`,
    ]);
  });
  it("rejects a problem id used twice in one unit", () => {
    expect(checkUniqueIds([{ content: { cards: [], problems: [problems[0]!, problems[0]!] } }])).toHaveLength(1);
  });
});
