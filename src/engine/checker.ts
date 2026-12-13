import { parseRational, eq, sub, toNumber } from "./rational";
import type { Problem } from "./types";

/** Characters allowed in a gridded-response box on the real test (plus raised minus). */
export const GRID_CHARS = /^[0-9./\- ⁻−]*$/;
export const GRID_MAX_LENGTH = 10;

export type CheckResult =
  | { status: "correct" }
  | { status: "incorrect" }
  /** Input could not be read as a number; don't count it as an attempt. */
  | { status: "invalid"; message: string };

export function checkAnswer(problem: Problem, input: string): CheckResult {
  if (problem.type === "mc") {
    return input === problem.answer ? { status: "correct" } : { status: "incorrect" };
  }
  const given = parseRational(input);
  if (!given) {
    return {
      status: "invalid",
      message: "Enter a number, like 12, -3.5, 3/4, or 1 3/4.",
    };
  }
  const expected = parseRational(problem.answer);
  if (!expected) throw new Error(`Problem ${problem.id} has an unparseable answer "${problem.answer}"`);
  if (problem.tolerance !== undefined) {
    return Math.abs(toNumber(sub(given, expected))) <= problem.tolerance + 1e-12
      ? { status: "correct" }
      : { status: "incorrect" };
  }
  return eq(given, expected) ? { status: "correct" } : { status: "incorrect" };
}
