import type { Unit } from "../content/units";
import { PARTS, shortCode } from "../content/units";
import { lessonsPassed, lessonUnitStep } from "../engine/lessons";
import { buildMap } from "../engine/map";
import { activeExam } from "../engine/exam";
import type { State, UnitStatus } from "../storage/schema";
import { News } from "../components/News";
import { RegionMap } from "../components/RegionMap";
import { href } from "../router";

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

  const { regions } = buildMap(state, units);
  const region = regions.find((r) => r.hasHero)!;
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
        {pending ? (
          <a class="btn primary big" href={href("review", pending.id)}>
            Take your review quiz
          </a>
        ) : (
          <a class="btn primary big" href={step.to}>
            {step.label}
          </a>
        )}
      </section>

      <div class="card map-card">
        <RegionMap region={region} last={region === regions.at(-1)} />
        <a class="map-all" href={href("map")}>
          See the whole map
        </a>
      </div>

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
