import type { Unit } from "../content/units";
import { PARTS, shortCode } from "../content/units";
import { checkAccess, lessonsPassed, lessonUnitStep } from "../engine/lessons";
import { displayStreak, xpToday } from "../engine/progress";
import { localDay } from "../engine/dates";
import { activeExam } from "../engine/exam";
import type { State, UnitStatus } from "../storage/schema";
import { News } from "../components/News";
import { href } from "../router";
import { ResumeCode } from "../components/ResumeCode";

const STATUS_LABEL: Record<UnitStatus, string> = {
  locked: "Locked",
  open: "In progress",
  mastered: "Mastered",
  review: "Needs review",
};

/** Where "Continue" should take the student in a unit. */
export function nextStep(state: State, unit: Unit): { label: string; to: string } {
  const up = state.units[unit.id];
  const step = lessonUnitStep(up, unit.content.cards);
  switch (step.kind) {
    case "lesson": {
      const started = up?.lessons[unit.content.cards[step.index]!.id];
      return { label: `${started ? "Continue" : "Start"} lesson ${step.index + 1}`, to: href("unit", unit.id, "lesson", step.index + 1) };
    }
    case "quiz":
      return { label: "Take a quiz", to: href("unit", unit.id, "practice") };
    case "check":
      return { label: "Take the unit check", to: href("unit", unit.id, "check") };
    case "practice":
      return { label: up?.status === "review" ? "Review practice" : "Keep practicing", to: href("unit", unit.id, "practice") };
  }
}

export function Home({ state, units }: { state: State; units: Unit[] }) {
  const today = localDay();
  if (units.length === 0) {
    return (
      <main class="screen">
        <h1>Nothing to study yet</h1>
        <p>No units have been reviewed for release. An adult can turn on unreviewed units in <a href={href("settings")}>Settings</a>.</p>
      </main>
    );
  }
  const current = units.find((u) => u.id === state.currentUnit) ?? units[0]!;
  const allMastered = units.every((u) => state.units[u.id]?.status === "mastered");
  const step = nextStep(state, current);
  const masteredUnits = units.filter((u) => ["mastered", "review"].includes(state.units[u.id]?.status ?? ""));
  const pending = state.pendingReview !== null ? units.find((u) => u.id === state.pendingReview) : undefined;
  const streak = displayStreak(state, today);
  const xp = xpToday(state, today);
  const goal = state.settings.dailyGoal;

  const parts = [...new Set(units.map((u) => u.part))];

  return (
    <main class="screen home">
      <News state={state} />
      <section class="hero card">
        <div class="eyebrow">{allMastered ? "All available units mastered!" : "You're on"}</div>
        <h1>
          Unit {current.id}: {current.title}
        </h1>
        <p class="muted">
          {lessonsPassed(state.units[current.id], current.content.cards)} of {current.content.cards.length} lessons passed
        </p>
        <ResumeCode state={state} unitId={current.id} available={units.map((u) => u.id)} />
        {pending ? (
          <a class="btn primary big" href={href("review", pending.id)}>
            Take your review quiz
          </a>
        ) : (
          <a class="btn primary big" href={step.to}>
            {step.label}
          </a>
        )}
        {!pending && checkAccess(state.units[current.id], current) === "testOut" && (
          <p class="test-out">
            Already know this? <a href={href("unit", current.id, "check")}>Test out</a>
          </p>
        )}
        <div class="today">
          {xp >= goal ? (
            <span>✅ Daily goal done! {streak > 0 && `${streak}-day streak.`}</span>
          ) : (
            <span>
              {goal - xp} XP to today's goal.{streak > 0 && ` Keep your ${streak}-day streak alive!`}
            </span>
          )}
          <span class="muted"> · {state.xp.total} XP total</span>
        </div>
      </section>

      {masteredUnits.length > 0 && (
        <a class="card mixed-review" href={href("review")}>
          <strong>🔀 Mixed review</strong>
          <span class="muted">10 questions from units you've finished</span>
        </a>
      )}

      <a class="card mixed-review" href={href("exam")}>
        <strong>📝 Mock exam</strong>
        <span class="muted">
          {activeExam(state) ? "You're in the middle of one. Pick up where you left off." : "Try a whole practice test. You can take it any time."}
        </span>
      </a>

      <h2>Units</h2>
      {parts.map((part) => (
        <section class="part">
          <h3>
            Part {part}: {PARTS[part]}
          </h3>
          <ol class="unit-list">
            {units
              .filter((u) => u.part === part)
              .map((u) => {
                const status = state.units[u.id]?.status ?? "locked";
                return (
                  <li>
                    <a
                      class={`unit-row ${status} ${u.id === current.id ? "current" : ""}`}
                      href={href("unit", u.id)}
                      aria-current={u.id === current.id ? "true" : undefined}
                    >
                      <span class="unit-num" aria-hidden="true">
                        {status === "mastered" ? "✓" : status === "locked" ? "🔒" : u.id}
                      </span>
                      <span class="unit-title">
                        <span>
                          Unit {u.id}: {u.title}
                        </span>
                        <span class="codes">{u.standards.map(shortCode).join(" · ")}</span>
                      </span>
                      <span class={`chip ${status}`}>
                        {status === "open"
                          ? `${lessonsPassed(state.units[u.id], u.content.cards)}/${u.content.cards.length} lessons`
                          : STATUS_LABEL[status]}
                      </span>
                    </a>
                  </li>
                );
              })}
          </ol>
        </section>
      ))}
    </main>
  );
}
