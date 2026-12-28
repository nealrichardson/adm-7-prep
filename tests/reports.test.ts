import { describe, expect, it } from "vitest";
import { unit04 } from "../src/content/u04-linear-expressions";
import { pickLessonQuestion } from "../src/engine/lessons";
import { addReport, REPORT_NOTE_MAX, reportsText } from "../src/engine/reports";
import { makeRng } from "../src/engine/rng";
import { problemById } from "../src/engine/scheduler";
import { defaultState } from "../src/storage/schema";

const today = "2026-12-28";
const problem = { id: "7.EE.1-01", prompt: "What is 1 + 1?\n" };

describe("addReport", () => {
  it("saves the id, day, answer, note and question, in order", () => {
    const s = defaultState();
    addReport(s, problem, " B ", "  Two answers look right ", today);
    addReport(s, { id: "gen:g:5", prompt: "q" }, "", "", today);
    expect(s.reports).toEqual([
      { problemId: "7.EE.1-01", day: today, answer: "B", note: "Two answers look right", prompt: "What is 1 + 1?\n" },
      { problemId: "gen:g:5", day: today, answer: "", note: "", prompt: "q" },
    ]);
  });
  it("cuts off a very long note", () => {
    const s = defaultState();
    addReport(s, problem, "", "x".repeat(REPORT_NOTE_MAX + 50), today);
    expect(s.reports[0]!.note).toHaveLength(REPORT_NOTE_MAX);
  });
});

describe("reportsText", () => {
  it("lists each report and says when the answer or note is missing", () => {
    const s = defaultState();
    expect(reportsText(s.reports)).toBe("");
    addReport(s, problem, "B", "typo", today);
    addReport(s, problem, "", "", today);
    expect(reportsText(s.reports)).toBe(
      [
        "Problem 7.EE.1-01 (2026-12-28)\nNote: typo\nAnswer given: B\nQuestion: What is 1 + 1?",
        "Problem 7.EE.1-01 (2026-12-28)\nNote: (none)\nAnswer given: (none)\nQuestion: What is 1 + 1?",
      ].join("\n\n---\n\n"),
    );
  });
});

describe("lesson question ids", () => {
  it("point to the exact question, including generated ones", () => {
    const units = [{ id: 4, standards: [], content: unit04 }];
    const rng = makeRng(3);
    let generated = 0;
    for (const card of unit04.cards) {
      const authored = [card.check!, ...card.practice!.questions];
      for (let n = 0; n < 20; n++) {
        const q = pickLessonQuestion(card, n, rng);
        if (q.id.startsWith("gen:")) {
          generated++;
          expect(problemById(units, q.id)).toEqual(q);
        } else {
          const [lesson, num] = q.id.split("/");
          expect(lesson).toBe(card.id);
          expect(authored[Number(num) - 1]!.prompt).toBe(q.prompt);
        }
      }
    }
    expect(generated).toBeGreaterThan(0);
  });
});
