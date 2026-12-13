import { describe, expect, it } from "vitest";
import { checkAnswer } from "../src/engine/checker";
import type { Problem } from "../src/engine/types";

const base: Problem = {
  id: "t-1",
  standard: "NC.7.EE.3",
  type: "numeric",
  calculator: false,
  difficulty: 1,
  prompt: "",
  answer: "13/4",
  explanation: "",
};

describe("checkAnswer", () => {
  it("accepts any equivalent numeric form", () => {
    for (const a of ["13/4", "3 1/4", "3.25", "26/8", "3.250"]) {
      expect(checkAnswer(base, a).status).toBe("correct");
    }
  });
  it("rejects wrong values and flags unreadable input", () => {
    expect(checkAnswer(base, "3.2").status).toBe("incorrect");
    expect(checkAnswer(base, "3 1/4 ft").status).toBe("invalid");
  });
  it("uses tolerance when given", () => {
    const p = { ...base, answer: "3.14", tolerance: 0.01 };
    expect(checkAnswer(p, "3.15").status).toBe("correct");
    expect(checkAnswer(p, "3.13").status).toBe("correct");
    expect(checkAnswer(p, "3.16").status).toBe("incorrect");
  });
  it("checks multiple choice by letter", () => {
    const mc: Problem = { ...base, type: "mc", choices: ["1", "2", "3", "4"], answer: "C" };
    expect(checkAnswer(mc, "C").status).toBe("correct");
    expect(checkAnswer(mc, "A").status).toBe("incorrect");
  });
});
