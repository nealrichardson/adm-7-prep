import { useMemo, useRef, useState } from "preact/hooks";
import type { Unit } from "../content/units";
import { shortCode } from "../content/units";
import { ProblemView } from "../components/ProblemView";
import { QuizProgress, ResultList, type QuizResult } from "../components/Quiz";
import { ReadinessMeter } from "../components/ReadinessMeter";
import { practiceMessage } from "../engine/messages";
import { isReady, PRACTICE_LENGTH, READY_MIN_CORRECT, READY_WINDOW, recordAnswer } from "../engine/progress";
import { pickPractice } from "../engine/scheduler";
import { makeRng, randomSeed } from "../engine/rng";
import { localDay } from "../engine/dates";
import type { Problem, StandardCode } from "../engine/types";
import { getState, update } from "../storage/store";
import type { State } from "../storage/schema";
import { href } from "../router";

/** One practice session: PRACTICE_LENGTH adaptive questions, then a summary. */
export function Practice({ state, unit, focus }: { state: State; unit: Unit; focus: StandardCode[] }) {
  const rng = useMemo(() => makeRng(randomSeed()), []);
  const [problem, setProblem] = useState<Problem>(() => pickPractice(getState(), unit, rng, { focus }));
  const [results, setResults] = useState<QuizResult[]>([]);
  const [index, setIndex] = useState(0);
  const startStatus = useRef(state.units[unit.id]?.status);
  const up = state.units[unit.id];
  const ready = up ? isReady(up) : false;
  const wasMastered = up?.status === "mastered";

  if ((up?.status ?? "locked") === "locked") {
    return (
      <main class="screen">
        <p>This unit is locked. <a href={href("unit", unit.id)}>Back to the unit</a></p>
      </main>
    );
  }

  const next = () => {
    if (index + 1 < PRACTICE_LENGTH) {
      setProblem(pickPractice(getState(), unit, rng, { avoidIds: results.map((r) => r.problem.id), focus }));
    }
    setIndex(index + 1);
    window.scrollTo(0, 0);
  };

  const right = results.filter((r) => r.correct).length;

  if (index >= PRACTICE_LENGTH) {
    const message = practiceMessage(right, PRACTICE_LENGTH);
    const offerCheck = ready && !wasMastered;
    return (
      <main class="screen">
        <section class={`card result ${right >= 7 ? "pass" : ""}`}>
          <div class="big-score">
            {right}/{PRACTICE_LENGTH}
          </div>
          <h1>{message.title}</h1>
          <p>{message.body}</p>
          {startStatus.current === "review" && wasMastered && <p class="banner good">✓ Unit {unit.id} is mastered again!</p>}
          {offerCheck && (
            <div class="banner good ready">
              <span>🎯 You're ready for the unit check!</span>
              <a class="btn" href={href("unit", unit.id, "check")}>
                Take it now
              </a>
            </div>
          )}
          <a class="btn primary big" href={href()}>
            Home
          </a>
        </section>
        {!wasMastered && (
          <section class="card">
            <h2>Unit check progress</h2>
            <ReadinessMeter recent={up?.recent ?? []} />
            <p class="muted">
              Your last {READY_WINDOW} practice answers. Get {READY_MIN_CORRECT} right, including some harder ones, to unlock the unit check.
            </p>
          </section>
        )}
        <h2>Your answers</h2>
        <ResultList results={results} />
      </main>
    );
  }

  return (
    <main class="screen practice">
      <div class="practice-head">
        <a class="back" href={href("unit", unit.id)}>
          ← Unit {unit.id}
        </a>
        <span class="muted">{right} right so far</span>
      </div>
      <QuizProgress index={index} total={PRACTICE_LENGTH} />
      {focus.length > 0 && <p class="banner">Focused practice: {focus.map(shortCode).join(", ")}</p>}
      {ready && !wasMastered && (
        <div class="banner good ready">
          <span>🎯 You're ready for the unit check!</span>
          <a class="btn primary" href={href("unit", unit.id, "check")}>
            Take it now
          </a>
        </div>
      )}
      <section class="card">
        <div class="eyebrow">
          {shortCode(problem.standard)} · {"★".repeat(problem.difficulty)}
          {"☆".repeat(3 - problem.difficulty)}
        </div>
        <ProblemView
          key={`${index}-${problem.id}`}
          problem={problem}
          feedback
          showCalculatorBadge
          onAnswer={(correct, input) => {
            let xp = 0;
            update((s) => {
              xp = recordAnswer(s, problem, correct, { mode: "practice", unitId: unit.id, today: localDay() });
            });
            setResults((rs) => [...rs, { problem, correct, input }]);
            return xp;
          }}
          onContinue={next}
          continueLabel={index + 1 < PRACTICE_LENGTH ? "Next question" : "See results"}
        />
      </section>
    </main>
  );
}
