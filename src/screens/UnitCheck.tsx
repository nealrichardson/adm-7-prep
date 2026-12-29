import { useEffect, useState } from "preact/hooks";
import type { Unit } from "../content/units";
import { shortCode } from "../content/units";
import { play } from "../components/effects";
import { focusTitle } from "../components/focus";
import { News } from "../components/News";
import { Quiz, ResultList, type QuizResult } from "../components/Quiz";
import { checkAccess } from "../engine/lessons";
import { CHECK_PASS, finishCheck, recordAnswer, XP } from "../engine/progress";
import { pickCheck } from "../engine/scheduler";
import { makeRng, randomSeed } from "../engine/rng";
import { localDay } from "../engine/dates";
import { answerEffects, resultEffects } from "../engine/effects";
import { getState, update } from "../storage/store";
import type { State } from "../storage/schema";
import { href } from "../router";
import { nextStep } from "../engine/nextStep";
import type { StandardCode } from "../engine/types";

export function UnitCheck({
  state,
  unit,
  units,
  setCheckStart,
}: {
  state: State;
  unit: Unit;
  units: Unit[];
  /** Tells the header to hold its numbers while questions are being answered (null: show live ones). */
  setCheckStart: (s: State | null) => void;
}) {
  const [problems] = useState(() => pickCheck(getState(), unit, makeRng(randomSeed())));
  const [startState] = useState(getState);
  const [done, setDone] = useState<{ results: QuizResult[]; passed: boolean; nextUnit: number | null } | null>(null);
  useEffect(() => {
    if (done) focusTitle();
  }, [done]);
  useEffect(() => {
    setCheckStart(done ? null : startState);
    return () => setCheckStart(null);
  }, [done]);
  const up = state.units[unit.id];
  const access = checkAccess(up, unit);

  if (!done && access === "locked") {
    return (
      <main class="screen">
        <a class="back" href={href("unit", unit.id)}>
          ← Unit {unit.id}
        </a>
        <h1>Unit {unit.id} check</h1>
        <p>The unit check is still locked. Keep going!</p>
        <a class="btn primary" href={nextStep(state, unit).to}>
          {nextStep(state, unit).label}
        </a>
      </main>
    );
  }

  if (!done) {
    return (
      <main class="screen">
        <a class="back" href={href("unit", unit.id)}>
          ← Unit {unit.id}
        </a>
        <h1>Unit {unit.id} check</h1>
        <p class="muted">
          10 new questions. You'll see your results at the end. Get {CHECK_PASS} right to master the unit.
          {access === "testOut" && " If you don't, no problem: you'll go to the lessons next."}
        </p>
        <Quiz
          problems={problems}
          feedback={false}
          record={(p, correct) => {
            let xp = 0;
            const before = getState();
            const after = update((s) => {
              xp = recordAnswer(s, p, correct, { mode: "check", today: localDay() });
            });
            play(answerEffects(before, after, correct, "check", localDay()));
            return xp;
          }}
          onDone={(results) => {
            const score = results.filter((r) => r.correct).length;
            let outcome = { passed: false, nextUnit: null as number | null };
            const after = update((s) => {
              outcome = finishCheck(s, unit.id, score, units.map((u) => u.id), localDay());
            });
            play(resultEffects(startState, after, { id: unit.id, startStatus: startState.units[unit.id]?.status }, localDay()));
            setDone({ results, ...outcome });
          }}
        />
      </main>
    );
  }

  const score = done.results.filter((r) => r.correct).length;
  const missed = [...new Set(done.results.filter((r) => !r.correct).map((r) => r.problem.standard))] as StandardCode[];
  const next = units.find((u) => u.id === done.nextUnit);

  return (
    <main class="screen">
      <section class={`card result ${done.passed ? "pass" : "fail"}`}>
        <div class="big-score" id="score">
          {score}/10
        </div>
        {done.passed ? (
          <>
            <h1 aria-describedby="score">🎉 Unit {unit.id} mastered!</h1>
            <p>+{XP.checkPassed} XP bonus. Next, a quick mixed review to lock it in.</p>
            <a class="btn primary big" href={href("review", unit.id)}>
              Take the review quiz
            </a>
            {next && <p class="muted">Then on to Unit {next.id}: {next.title}.</p>}
          </>
        ) : access === "testOut" ? (
          <>
            <h1 aria-describedby="score">Not yet, and that's OK</h1>
            <p>
              You need {CHECK_PASS}/10 to test out. The lessons will help with what you missed.
            </p>
            <a class="btn primary big" href={nextStep(state, unit).to}>
              {nextStep(state, unit).label}
            </a>
          </>
        ) : (
          <>
            <h1 aria-describedby="score">Almost there</h1>
            <p>
              You need {CHECK_PASS}/10 to master this unit. Practice the standards you missed, then try again.
            </p>
            <div class="row">
              {missed.map((s) => (
                <a class="btn primary" href={`${href("unit", unit.id, "practice")}?focus=${s}`}>
                  Practice {shortCode(s)}
                </a>
              ))}
            </div>
          </>
        )}
      </section>
      <News state={state} />
      <h2>Your answers</h2>
      <ResultList results={done.results} />
      <a class="btn" href={href("unit", unit.id)}>
        Back to Unit {unit.id}
      </a>
    </main>
  );
}
