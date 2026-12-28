import { describe, expect, it } from "vitest";
import { defaultState } from "../src/storage/schema";
import { makeRng } from "../src/engine/rng";
import { pickCheck, pickPractice, pickReview, problemById } from "../src/engine/scheduler";
import { ensureUnits, recordAnswer } from "../src/engine/progress";
import { mkUnit } from "./fixtures";

const today = "2026-12-13";
const u4 = mkUnit(4, ["NC.7.EE.1", "NC.7.EE.2"]);
const u5 = mkUnit(5, ["NC.7.EE.3"]);

describe("scheduler", () => {
  it("unit check uses never-seen problems spread across standards", () => {
    const s = defaultState();
    ensureUnits(s, [4, 5]);
    const rng = makeRng(1);
    for (let i = 0; i < 25; i++) {
      const p = pickPractice(s, u4, rng);
      recordAnswer(s, p, true, { mode: "practice", unitId: 4, today });
    }
    const check = pickCheck(s, u4, makeRng(2));
    expect(check).toHaveLength(10);
    expect(new Set(check.map((p) => p.id)).size).toBe(10);
    for (const p of check) expect(s.problems[p.id]).toBeUndefined();
    const per = (code: string) => check.filter((p) => p.standard === code).length;
    expect(per("NC.7.EE.1")).toBe(5);
    expect(per("NC.7.EE.2")).toBe(5);
  });

  it("practice avoids repeating the recent problems", () => {
    const s = defaultState();
    const rng = makeRng(3);
    const ids: string[] = [];
    for (let i = 0; i < 30; i++) {
      const p = pickPractice(s, u5, rng);
      ids.push(p.id);
      recordAnswer(s, p, true, { mode: "practice", unitId: 5, today });
    }
    for (let i = 1; i < ids.length; i++) expect(ids.slice(Math.max(0, i - 10), i)).not.toContain(ids[i]);
  });

  it("focused practice sticks to the standards missed on the check", () => {
    const s = defaultState();
    ensureUnits(s, [4, 5]);
    const rng = makeRng(7);
    for (let i = 0; i < 30; i++) {
      const p = pickPractice(s, u4, rng, { focus: ["NC.7.EE.2"] });
      expect(p.standard).toBe("NC.7.EE.2");
      recordAnswer(s, p, i % 3 > 0, { mode: "practice", unitId: 4, today });
    }
  });

  it("review mixes in earlier units when they exist", () => {
    const s = defaultState();
    const quiz = pickReview(s, u5, [u4], makeRng(4), today);
    expect(quiz).toHaveLength(10);
    expect(quiz.filter((p) => p.standard === "NC.7.EE.3")).toHaveLength(4);
    const alone = pickReview(s, u4, [], makeRng(5), today);
    expect(alone.every((p) => p.standard !== "NC.7.EE.3")).toBe(true);
  });

  it("rebuilds generated problems from their id", () => {
    const s = defaultState();
    const rng = makeRng(6);
    let gen = pickPractice(s, u5, rng);
    for (let i = 0; i < 50 && !gen.id.startsWith("gen:"); i++) gen = pickPractice(s, u5, rng);
    expect(gen.id.startsWith("gen:")).toBe(true);
    expect(problemById([u4, u5], gen.id)).toEqual(gen);
  });
});
