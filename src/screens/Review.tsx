import { useEffect, useState } from "preact/hooks";
import type { Unit } from "../content/units";
import { play } from "../components/effects";
import { focusTitle } from "../components/focus";
import { News } from "../components/News";
import { Quiz, ResultList, type QuizResult } from "../components/Quiz";
import { finishReview, recordAnswer, XP } from "../engine/progress";
import { pickReview } from "../engine/scheduler";
import { makeRng, randomSeed } from "../engine/rng";
import { localDay } from "../engine/dates";
import { answerEffects, resultEffects } from "../engine/effects";
import { getState, update } from "../storage/store";
import type { State } from "../storage/schema";
import { href } from "../router";

/**
 * Mixed review quiz. After a unit is mastered (`justFinished`), ~40% of the
 * questions come from it and ~60% from earlier finished units.
 */
export function Review({ state, units, justFinished }: { state: State; units: Unit[]; justFinished: number | null }) {
  const finished = units.filter((u) => ["mastered", "review"].includes(state.units[u.id]?.status ?? ""));
  const current = (justFinished !== null ? units.find((u) => u.id === justFinished) : undefined) ?? finished[finished.length - 1];
  const [problems] = useState(() => {
    if (!current) return [];
    const earlier = finished.filter((u) => u.id !== current.id && units.indexOf(u) < units.indexOf(current));
    return pickReview(getState(), current, earlier, makeRng(randomSeed()), localDay());
  });
  const [done, setDone] = useState<{ results: QuizResult[]; flagged: number[] } | null>(null);
  useEffect(() => {
    if (done) focusTitle();
  }, [done]);

  if (!current || problems.length === 0) {
    return (
      <main class="screen">
        <h1>Mixed review</h1>
        <p>Finish a unit first, then come back for a mixed review.</p>
        <a class="btn" href={href()}>
          Home
        </a>
      </main>
    );
  }

  if (!done) {
    return (
      <main class="screen">
        <a class="back" href={href()}>
          ← Home
        </a>
        <h1>{justFinished !== null ? `Review quiz: after Unit ${current.id}` : "Mixed review"}</h1>
        <Quiz
          problems={problems}
          feedback
          record={(p, correct) => {
            let xp = 0;
            const before = getState();
            const after = update((s) => {
              xp = recordAnswer(s, p, correct, { mode: "review", today: localDay() });
            });
            play(answerEffects(before, after, correct, "review", localDay()));
            return xp;
          }}
          onDone={(results) => {
            let flagged: number[] = [];
            const before = getState();
            const after = update((s) => {
              flagged = finishReview(
                s,
                units,
                results.map((r) => r.problem.standard),
                justFinished,
                localDay(),
              );
            });
            play(resultEffects(before, after, null, localDay()));
            setDone({ results, flagged });
          }}
        />
      </main>
    );
  }

  const score = done.results.filter((r) => r.correct).length;
  const next = units.find((u) => u.id === getState().currentUnit);
  return (
    <main class="screen">
      <section class={`card result ${score >= 7 ? "pass" : ""}`}>
        <div class="big-score" id="score">{score}/10</div>
        <h1 aria-describedby="score">Review done! +{XP.reviewFinished} XP</h1>
        {done.flagged.length > 0 && (
          <p class="banner warn">
            Some earlier material is getting rusty. Unit{done.flagged.length > 1 ? "s" : ""} {done.flagged.join(", ")} now{" "}
            {done.flagged.length > 1 ? "need" : "needs"} a refresher. Look for "Needs review" on the unit map.
          </p>
        )}
        {next && state.units[next.id]?.status !== "mastered" ? (
          <a class="btn primary big" href={href("unit", next.id)}>
            On to Unit {next.id}: {next.title}
          </a>
        ) : (
          <a class="btn primary big" href={href()}>
            Home
          </a>
        )}
      </section>
      <News state={state} />
      <h2>Your answers</h2>
      <ResultList results={done.results} />
    </main>
  );
}
