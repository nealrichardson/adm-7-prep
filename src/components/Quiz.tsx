import { useRef, useState } from "preact/hooks";
import type { Problem } from "../engine/types";
import { ProblemView } from "./ProblemView";
import { Md } from "./Md";
import { ReportProblem } from "./ReportProblem";
import { shortCode } from "../content/units";
import { LETTERS, type Letter } from "../engine/types";

export type QuizResult = { problem: Problem; correct: boolean; input: string };

/** "Question 3 of 10" with a bar. `index` is 0-based. */
export function QuizProgress({ index, total }: { index: number; total: number }) {
  return (
    <div class="quiz-progress">
      <span role="status">
        Question {index + 1} of {total}
      </span>
      <span class="qbar" aria-hidden="true">
        <span style={{ width: `${(index / total) * 100}%` }} />
      </span>
    </div>
  );
}

/** Runs a fixed list of problems in order, then hands the results to `onDone`. */
export function Quiz({
  problems,
  feedback,
  record,
  onDone,
}: {
  problems: Problem[];
  feedback: boolean;
  /** Persist one answer; returns XP earned. */
  record: (p: Problem, correct: boolean) => number;
  onDone: (results: QuizResult[]) => void;
}) {
  const [i, setI] = useState(0);
  // A ref, not state: in no-feedback mode onAnswer and onContinue fire in the same tick.
  const results = useRef<QuizResult[]>([]);
  const p = problems[i]!;

  return (
    <>
      <QuizProgress index={i} total={problems.length} />
      <section class="card">
        <ProblemView
          key={`${i}-${p.id}`}
          problem={p}
          feedback={feedback}
          showCalculatorBadge
          onAnswer={(correct, input) => {
            results.current = [...results.current, { problem: p, correct, input }];
            return record(p, correct);
          }}
          onContinue={() => {
            if (i + 1 < problems.length) setI(i + 1);
            else onDone(results.current);
          }}
          continueLabel={i + 1 < problems.length ? "Next question" : "See results"}
        />
      </section>
    </>
  );
}

/** Per-question summary with explanations for the misses. */
export function ResultList({ results }: { results: QuizResult[] }) {
  return (
    <ol class="result-list">
      {results.map(({ problem: p, correct, input }) => (
        <li class={correct ? "right" : "wrong"}>
          <details>
            <summary>
              <span class="mark" role="img" aria-label={correct ? "Right" : "Wrong"}>
                {correct ? "✓" : "✗"}
              </span> <span class="muted">{shortCode(p.standard)}</span>{" "}
              <Md text={p.prompt.split("\n")[0]!} inline />
            </summary>
            <Md text={p.prompt} />
            {p.type === "mc" ? (
              <p>
                Your answer: {input ? `${input}. ` : "skipped"}
                <Md text={p.choices![LETTERS.indexOf(input as Letter)] ?? ""} inline />
                <br />
                Correct answer: {p.answer}. <Md text={p.choices![LETTERS.indexOf(p.answer as Letter)]!} inline />
              </p>
            ) : (
              <p>
                Your answer: {input || "skipped"}
                <br />
                Correct answer: {p.answer.replace(/^-/, "⁻")}
              </p>
            )}
            {!correct && p.type === "mc" && p.distractorNotes?.[input as Letter] && (
              <p class="note">
                <Md text={p.distractorNotes[input as Letter]!} inline />
              </p>
            )}
            <Md text={p.explanation} />
            <ReportProblem problem={p} answer={input} />
          </details>
        </li>
      ))}
    </ol>
  );
}
