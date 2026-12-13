import { useMemo, useState } from "preact/hooks";
import type { Unit } from "../content/units";
import { shortCode } from "../content/units";
import { ProblemView } from "../components/ProblemView";
import { ReadinessMeter } from "../components/ReadinessMeter";
import { isReady, recordAnswer } from "../engine/progress";
import { pickPractice } from "../engine/scheduler";
import { makeRng, randomSeed } from "../engine/rng";
import { localDay } from "../engine/dates";
import type { Problem, StandardCode } from "../engine/types";
import { getState, update } from "../storage/store";
import type { State } from "../storage/schema";
import { href } from "../router";

export function Practice({ state, unit, focus }: { state: State; unit: Unit; focus: StandardCode[] }) {
  const rng = useMemo(() => makeRng(randomSeed()), []);
  const [session, setSession] = useState<string[]>([]);
  const [problem, setProblem] = useState<Problem>(() => pickPractice(getState(), unit, rng, { focus }));
  const [count, setCount] = useState({ right: 0, total: 0 });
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
    const ids = [...session, problem.id].slice(-20);
    setSession(ids);
    setProblem(pickPractice(getState(), unit, rng, { avoidIds: ids, focus }));
  };

  return (
    <main class="screen practice">
      <div class="practice-head">
        <a class="back" href={href("unit", unit.id)}>
          ← Unit {unit.id}
        </a>
        <span class="muted">
          {count.right}/{count.total} this session
        </span>
      </div>
      <ReadinessMeter recent={up?.recent ?? []} />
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
          key={problem.id}
          problem={problem}
          feedback
          showCalculatorBadge
          onAnswer={(correct) => {
            let xp = 0;
            update((s) => {
              xp = recordAnswer(s, problem, correct, { mode: "practice", unitId: unit.id, today: localDay() });
            });
            setCount((c) => ({ right: c.right + (correct ? 1 : 0), total: c.total + 1 }));
            return xp;
          }}
          onContinue={next}
          continueLabel="Next problem"
        />
      </section>
    </main>
  );
}
