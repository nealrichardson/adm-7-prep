import type { Unit } from "../content/units";
import { shortCode, STANDARD_NAMES } from "../content/units";
import { checkAccess, lessonOpen, lessonPassed, QUIZ_PASS, quizCards } from "../engine/lessons";
import { CHECK_LENGTH, CHECK_PASS, READY_WINDOW } from "../engine/progress";
import type { State } from "../storage/schema";
import { href } from "../router";
import { nextStep } from "../engine/nextStep";

export function UnitPage({ state, unit, units }: { state: State; unit: Unit; units: Unit[] }) {
  const up = state.units[unit.id];
  const status = up?.status ?? "locked";
  const locked = status === "locked";
  const cards = unit.content.cards;
  const access = checkAccess(up, unit);
  const canQuiz = up !== undefined && quizCards(up, cards).length > 0;
  const prev = units[units.indexOf(unit) - 1];
  const step = nextStep(state, unit);

  return (
    <main class="screen">
      <a class="back" href={href("units")}>
        ← All units
      </a>
      <h1>
        Unit {unit.id}: {unit.title}
      </h1>
      {status === "mastered" && <p class="banner good">✓ Mastered{up?.bestCheck !== undefined && `: best unit check ${up.bestCheck}/10`}</p>}
      {status === "review" && (
        <p class="banner warn">This unit needs a refresher. Get {READY_WINDOW - 1} of your next {READY_WINDOW} practice problems right to master it again.</p>
      )}
      {locked && prev && (
        <p class="banner">
          🔒 Finish Unit {prev.id} first. You can still read the lesson.
        </p>
      )}

      <section class="card">
        <h2>Standards</h2>
        <ul class="standards">
          {unit.standards.map((s) => {
            const sp = state.standards[s];
            const pct = sp ? Math.round(sp.ewma * 100) : 0;
            return (
              <li>
                <div>
                  <strong>{shortCode(s)}</strong> {STANDARD_NAMES[s] ?? ""}
                </div>
                <div class="mastery-row" title={sp && `${sp.correct}/${sp.attempts} correct overall`}>
                  <span class="mastery" aria-hidden="true">
                    <span class="mastery-fill" style={{ width: `${pct}%` }} />
                  </span>
                  <span class="muted">
                    <span class="sr-only">Mastery: </span>
                    {sp ? `${pct}%` : "Not started"}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {access === "testOut" && (
        <section class="card">
          <h2>Already know this?</h2>
          <p class="muted">
            Take the unit check now. Get {CHECK_PASS}/{CHECK_LENGTH} and you've mastered the unit, no lessons needed. If you don't pass, the lessons will
            get you there.
          </p>
          <a class="btn" href={href("unit", unit.id, "check")}>
            Test out
          </a>
        </section>
      )}

      <section class="card">
        <h2>Lessons</h2>
        <ol class="lesson-list">
          {cards.map((c, i) => {
            const link = <a href={href("unit", unit.id, "lesson", i + 1)}>{c.title}</a>;
            if (locked || !up) return <li>{link}</li>;
            const run = up.lessons[c.id]?.run ?? 0;
            return (
              <li>
                {lessonOpen(up, cards, i) ? link : <span class="muted">{c.title} 🔒</span>}
                {lessonPassed(up, c.id) ? " ✓" : run > 0 && <span class="muted"> · {run} in a row</span>}
              </li>
            );
          })}
        </ol>
        {!locked && step.to.includes("/lesson") && (
          <a class="btn primary" href={step.to}>
            {step.label}
          </a>
        )}
      </section>

      {!locked && (
        <section class="card">
          <h2>Quiz</h2>
          <p class="muted">
            10 questions from the lessons you've worked on. Pass every lesson, then get {QUIZ_PASS}/10 on a quiz to{" "}
            {access === "testOut" ? "get ready for" : "unlock"} the unit check. Pass the check with {CHECK_PASS}/10 to master the unit.
          </p>
          <div class="row">
            {canQuiz ? (
              <a class={`btn ${step.to.endsWith("practice") ? "primary" : ""}`} href={href("unit", unit.id, "practice")}>
                Take a quiz
              </a>
            ) : (
              <button class="btn" disabled title="Start a lesson first">
                Quiz 🔒
              </button>
            )}
            {access === "testOut" ? null : access !== "locked" ? (
              <a class={`btn ${step.to.endsWith("check") ? "primary" : ""}`} href={href("unit", unit.id, "check")}>
                {access === "retake" ? "Retake unit check" : "Take the unit check"}
              </a>
            ) : (
              <button class="btn" disabled title="Keep practicing to unlock">
                Unit check 🔒
              </button>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
