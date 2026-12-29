import { PARTS, shortCode, type Unit } from "../content/units";
import { lessonsPassed } from "../engine/lessons";
import type { State, UnitStatus } from "../storage/schema";
import { href } from "../router";

const STATUS_LABEL: Record<UnitStatus, string> = {
  locked: "Locked",
  open: "In progress",
  mastered: "Mastered",
  review: "Needs review",
};

export function Units({ state, units }: { state: State; units: Unit[] }) {
  const parts = [...new Set(units.map((u) => u.part))];
  return (
    <main class="screen units">
      <a class="back" href={href()}>
        ← Home
      </a>
      <h1>All units</h1>
      {parts.map((part) => (
        <section class="part">
          <h2 class="part-title">
            Part {part}: {PARTS[part]}
          </h2>
          <ol class="unit-list">
            {units
              .filter((u) => u.part === part)
              .map((u) => {
                const status = state.units[u.id]?.status ?? "locked";
                return (
                  <li>
                    <a
                      class={`unit-row ${status} ${u.id === state.currentUnit ? "current" : ""}`}
                      href={href("unit", u.id)}
                      aria-current={u.id === state.currentUnit ? "true" : undefined}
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
