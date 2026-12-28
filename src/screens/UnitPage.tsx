import type { Unit } from "../content/units";
import { shortCode, STANDARD_NAMES } from "../content/units";
import { checkReady, hasLessons, LESSON_CAP, LESSON_PASS_RUN, lessonOpen, lessonPassed, QUIZ_PASS, quizCards } from "../engine/lessons";
import { CHECK_PASS, READY_WINDOW } from "../engine/progress";
import type { State } from "../storage/schema";
import { href } from "../router";
import { ReadinessMeter } from "../components/ReadinessMeter";
import { nextStep } from "./Home";

export function UnitPage({ state, unit, units }: { state: State; unit: Unit; units: Unit[] }) {
  const up = state.units[unit.id];
  const status = up?.status ?? "locked";
  const locked = status === "locked";
  const cards = unit.content.cards;
  const byLesson = hasLessons(unit.content);
  const ready = checkReady(up, unit.content);
  const canQuiz = !byLesson || (up !== undefined && quizCards(up, cards).length > 0);
  const prev = units[units.indexOf(unit) - 1];
  const step = nextStep(state, unit);

  return (
    <main class="screen">
      <a class="back" href={href()}>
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
                <div class="mastery" title={sp ? `${sp.correct}/${sp.attempts} correct overall` : "Not started"}>
                  <span class="mastery-fill" style={{ width: `${sp ? pct : 0}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section class="card">
        <h2>{byLesson ? "Lessons" : "Lesson"}</h2>
        <ol class="lesson-list">
          {cards.map((c, i) => {
            const link = <a href={href("unit", unit.id, "lesson", i + 1)}>{c.title}</a>;
            if (!byLesson || locked || !up) return <li>{link}</li>;
            const run = up.lessons[c.id]?.run ?? 0;
            return (
              <li>
                {lessonOpen(up, cards, i) ? link : <span class="muted">{c.title} 🔒</span>}
                {lessonPassed(up, c.id) ? " ✓" : run > 0 && <span class="muted"> · {run} in a row</span>}
              </li>
            );
          })}
        </ol>
        {byLesson && !locked && status !== "mastered" && (
          <>
            <p class="muted">
              Get {LESSON_PASS_RUN} right in a row to pass a lesson. After {LESSON_CAP} lesson questions, you take a quiz.
            </p>
            {step.to.includes("/lesson") && (
              <a class="btn primary" href={step.to}>
                {step.label}
              </a>
            )}
          </>
        )}
      </section>

      {!locked && (
        <section class="card">
          <h2>{byLesson ? "Quiz" : "Practice"}</h2>
          {byLesson ? (
            <p class="muted">
              10 questions from the lessons you've worked on. Pass every lesson, then get {QUIZ_PASS}/10 on a quiz to unlock the unit check. Pass the
              check with {CHECK_PASS}/10 to master the unit.
            </p>
          ) : (
            <>
              <ReadinessMeter recent={up?.recent ?? []} />
              <p class="muted">
                Get {READY_WINDOW - 1} of your last {READY_WINDOW} right, including some harder ones, to unlock the unit check. Pass the check
                with {CHECK_PASS}/10 to master the unit.
              </p>
            </>
          )}
          <div class="row">
            {canQuiz ? (
              <a class={`btn ${step.to.endsWith("practice") ? "primary" : ""}`} href={href("unit", unit.id, "practice")}>
                {byLesson ? "Take a quiz" : "Practice"}
              </a>
            ) : (
              <button class="btn" disabled title="Start a lesson first">
                Quiz 🔒
              </button>
            )}
            {ready || status === "mastered" ? (
              <a class={`btn ${step.to.endsWith("check") ? "primary" : ""}`} href={href("unit", unit.id, "check")}>
                {status === "mastered" ? "Retake unit check" : "Take the unit check"}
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
