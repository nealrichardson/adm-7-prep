import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { Unit } from "../content/units";
import { shortCode } from "../content/units";
import { play } from "../components/effects";
import { focusTitle } from "../components/focus";
import { News } from "../components/News";
import { ProblemView } from "../components/ProblemView";
import { QuizProgress, ResultList, type QuizResult } from "../components/Quiz";
import { practiceMessage } from "../engine/messages";
import { checkAccess, finishQuiz, lessonsPassed, QUIZ_PASS, quizCards } from "../engine/lessons";
import { PRACTICE_LENGTH, READY_MIN_CORRECT, READY_WINDOW, recordAnswer } from "../engine/progress";
import { pickPractice, pickQuiz } from "../engine/scheduler";
import { makeRng, randomSeed } from "../engine/rng";
import { localDay } from "../engine/dates";
import { answerEffects, resultEffects } from "../engine/effects";
import type { Problem, StandardCode } from "../engine/types";
import { getState, update } from "../storage/store";
import type { State } from "../storage/schema";
import { href } from "../router";
import { nextStep } from "../engine/nextStep";

/**
 * One practice session: PRACTICE_LENGTH questions, then a summary. This is the
 * quiz, drawn from the lessons worked on so far, or, with a focus (standards
 * missed on a unit check), questions that adapt to the student.
 */
export function Practice({ state, unit, focus }: { state: State; unit: Unit; focus: StandardCode[] }) {
  const rng = useMemo(() => makeRng(randomSeed()), []);
  const [quiz] = useState<Problem[] | null>(() => {
    const progress = getState().units[unit.id];
    if (focus.length > 0 || !progress) return null;
    const cards = quizCards(progress, unit.content.cards);
    return cards.length ? pickQuiz(getState(), unit, cards, rng) : null;
  });
  const [problem, setProblem] = useState<Problem>(() => quiz?.[0] ?? pickPractice(getState(), unit, rng, { focus }));
  const [results, setResults] = useState<QuizResult[]>([]);
  const [index, setIndex] = useState(0);
  const startStatus = useRef(state.units[unit.id]?.status);
  const up = state.units[unit.id];
  const access = checkAccess(up, unit);
  const wasMastered = up?.status === "mastered";
  const over = index >= PRACTICE_LENGTH;
  useEffect(() => {
    if (over) focusTitle();
  }, [over]);

  if ((up?.status ?? "locked") === "locked") {
    return (
      <main class="screen">
        <h1>Unit {unit.id} quiz</h1>
        <p>This unit is locked. <a href={href("unit", unit.id)}>Back to the unit</a></p>
      </main>
    );
  }

  if (!quiz && focus.length === 0) {
    return (
      <main class="screen">
        <h1>Unit {unit.id} quiz</h1>
        <p>The quiz covers lessons you've worked on, so start one first.</p>
        <a class="btn primary" href={nextStep(state, unit).to}>
          {nextStep(state, unit).label}
        </a>
      </main>
    );
  }

  const next = () => {
    if (index + 1 < PRACTICE_LENGTH) {
      setProblem(quiz?.[index + 1] ?? pickPractice(getState(), unit, rng, { avoidIds: results.map((r) => r.problem.id), focus }));
    }
    if (index + 1 === PRACTICE_LENGTH) {
      const before = getState();
      const after = quiz ? update((s) => finishQuiz(s, unit, right)) : before;
      play(resultEffects(before, after, { id: unit.id, startStatus: startStatus.current }, localDay()));
    }
    setIndex(index + 1);
    window.scrollTo(0, 0);
  };

  const right = results.filter((r) => r.correct).length;

  if (over) {
    const message = practiceMessage(right, PRACTICE_LENGTH);
    return (
      <main class="screen">
        <section class={`card result ${right >= 7 ? "pass" : ""}`}>
          <div class="big-score" id="score">
            {right}/{PRACTICE_LENGTH}
          </div>
          <h1 aria-describedby="score">{message.title}</h1>
          <p>{message.body}</p>
          {startStatus.current === "review" && wasMastered && <p class="banner good">✓ Unit {unit.id} is mastered again!</p>}
          {access === "ready" && (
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
        <News state={state} />
        {up?.status === "review" && (
          <section class="card">
            <h2>Keep going!</h2>
            <p class="muted">
              Get {READY_MIN_CORRECT} of your last {READY_WINDOW} practice problems right to master Unit {unit.id} again.
            </p>
          </section>
        )}
        {up?.status === "open" && access !== "ready" && (
          <section class="card">
            <h2>Up next: {nextStep(state, unit).label.toLowerCase()}</h2>
            <p class="muted">
              {lessonsPassed(up, unit.content.cards)} of {unit.content.cards.length} lessons passed. Once they're all passed, get {QUIZ_PASS}/
              {PRACTICE_LENGTH} on a quiz to {access === "testOut" ? "get ready for" : "unlock"} the unit check.
              {access === "testOut" && " Already know it all? You can test out from the unit page any time."}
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
      <h1 class="sr-only">
        Unit {unit.id} {quiz ? "quiz" : "practice"}
      </h1>
      <div class="practice-head">
        <a class="back" href={href("unit", unit.id)}>
          ← Unit {unit.id}
        </a>
        <span class="muted">{right} right so far</span>
      </div>
      <QuizProgress index={index} total={PRACTICE_LENGTH} />
      {focus.length > 0 && <p class="banner">Focused practice: {focus.map(shortCode).join(", ")}</p>}
      <section class="card">
        <div class="eyebrow">
          {shortCode(problem.standard)} ·{" "}
          <span role="img" aria-label={`Difficulty ${problem.difficulty} of 3`}>
            {"★".repeat(problem.difficulty)}
            {"☆".repeat(3 - problem.difficulty)}
          </span>
        </div>
        <ProblemView
          key={`${index}-${problem.id}`}
          problem={problem}
          feedback
          showCalculatorBadge
          onAnswer={(correct, input) => {
            let xp = 0;
            const before = getState();
            const after = update((s) => {
              xp = recordAnswer(s, problem, correct, { mode: "practice", unitId: unit.id, today: localDay() });
            });
            play(answerEffects(before, after, correct, "practice", localDay()));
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
