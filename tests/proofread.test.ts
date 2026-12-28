import { describe, expect, it } from "vitest";
import { compareAnswers, GENERATOR_SAMPLES, questionSheet, unitItems, type Answers } from "../scripts/proofread-lib";
import { unit04 } from "../src/content/u04-linear-expressions";

const items = unitItems(unit04);
const key: Answers = Object.fromEntries(items.map((i) => [i.id, i.question.answer]));

describe("proofreading a unit", () => {
  it("covers every lesson question, authored problem and generator, with unique ids", () => {
    const lesson = unit04.cards.reduce((n, c) => n + 1 + c.practice!.questions.length, 0);
    expect(items).toHaveLength(lesson + unit04.problems.length + unit04.generators.length * GENERATOR_SAMPLES);
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
  });

  it("keeps answers, explanations and notes off the question sheet", () => {
    const secret = { explanation: "SECRET-E", distractorNotes: { A: "SECRET-N" } };
    const sheet = questionSheet([
      { id: "a", question: { type: "mc", prompt: "Pick", choices: ["w", "x", "y", "z"], answer: "B", ...secret } },
      { id: "b", calculator: true, question: { type: "numeric", prompt: "How many?", answer: "98765", unit: "cats", explanation: "SECRET-E" } },
    ]);
    expect(sheet).toContain("B. x");
    expect(sheet).toContain("Numeric answer in cats");
    expect(sheet).not.toMatch(/SECRET|98765/);
  });

  it("passes when every answer matches, including equivalent numbers", () => {
    expect(compareAnswers(items, key)).toEqual({ solved: items.length, mismatches: [], missing: [], unknown: [], notes: [] });
    const half = [{ id: "h", question: { type: "numeric", prompt: "", answer: "1/2", explanation: "" } as const }];
    expect(compareAnswers(half, { h: "0.5" }).mismatches).toEqual([]);
  });

  it("reports wrong, multiple, missing and unknown answers, and notes", () => {
    const answers: Answers = { ...key, "7.EE.1-01": "A", "7.EE.1-02": "BC", "7.EE.1-04": "none", nope: "A" };
    answers["7.EE.1-05"] = { answer: key["7.EE.1-05"] as string, note: "clumsy" };
    delete answers["7.EE.1-03"];
    const r = compareAnswers(items, answers);
    expect(r.mismatches.map((m) => m.split(":")[0])).toEqual(["7.EE.1-01", "7.EE.1-02", "7.EE.1-04"]);
    expect(r.missing).toEqual(["7.EE.1-03"]);
    expect(r.unknown).toEqual(["nope"]);
    expect(r.notes).toEqual(["7.EE.1-05: clumsy"]);
  });
});
