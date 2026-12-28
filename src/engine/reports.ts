/** "Report a problem": what a student flags, and the text an adult copies out of Settings. */
import { figuresAsText } from "../visuals/figure";
import type { State } from "../storage/schema";
import type { Day } from "./dates";
import type { LessonQuestion } from "./types";

export const REPORT_NOTE_MAX = 500;

export type ProblemReport = {
  /** Authored id, `gen:<generator>:<seed>`, or `<lesson id>/<n>` for a lesson question. */
  problemId: string;
  day: Day;
  /** What the student had answered or typed so far; empty if nothing. */
  answer: string;
  note: string;
  /** The question as the student saw it, since the content may change later. */
  prompt: string;
};

export function addReport(
  state: State,
  problem: Pick<LessonQuestion, "prompt"> & { id: string },
  answer: string,
  note: string,
  today: Day,
): void {
  state.reports.push({
    problemId: problem.id,
    day: today,
    answer: answer.trim(),
    note: note.trim().slice(0, REPORT_NOTE_MAX),
    prompt: figuresAsText(problem.prompt),
  });
}

/** Plain text for pasting into an email or an issue. */
export function reportsText(reports: ProblemReport[]): string {
  return reports
    .map((r) =>
      [
        `Problem ${r.problemId} (${r.day})`,
        `Note: ${r.note || "(none)"}`,
        `Answer given: ${r.answer || "(none)"}`,
        `Question: ${r.prompt.trim()}`,
      ].join("\n"),
    )
    .join("\n\n---\n\n");
}
