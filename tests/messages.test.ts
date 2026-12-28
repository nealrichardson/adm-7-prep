import { describe, expect, it } from "vitest";
import { practiceMessage } from "../src/engine/messages";
import { PRACTICE_LENGTH } from "../src/engine/progress";

describe("practiceMessage", () => {
  const title = (right: number) => practiceMessage(right, PRACTICE_LENGTH).title;

  it("changes with the score", () => {
    expect(title(10)).toBe("Perfect score!");
    expect(title(9)).toBe("Excellent work!");
    expect([7, 8].map(title)).toEqual(["Nice job!", "Nice job!"]);
    expect([4, 5, 6].map(title)).toEqual(Array(3).fill("Good practice!"));
    expect([0, 3].map(title)).toEqual(Array(2).fill("Tough round, but you finished it"));
  });

  it("handles an empty session", () => {
    expect(practiceMessage(0, 0).title).toBe("Tough round, but you finished it");
  });
});
