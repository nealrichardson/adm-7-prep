import type { Unit } from "../content/units";
import { Md } from "../components/Md";
import { LessonQuestions } from "../components/LessonQuestions";
import { lessonOpen, lessonPassed } from "../engine/lessons";
import type { State } from "../storage/schema";
import { href } from "../router";
import { nextStep } from "../engine/nextStep";

/** One lesson: the card, then questions until it's passed. */
export function Lesson({ state, unit, cardNum }: { state: State; unit: Unit; cardNum: number }) {
  const cards = unit.content.cards;
  const i = Math.min(Math.max(cardNum || 1, 1), cards.length) - 1;
  const card = cards[i]!;
  const up = state.units[unit.id];
  const unitLocked = (up?.status ?? "locked") === "locked";
  const open = up ? lessonOpen(up, cards, i) : i === 0;

  return (
    <main class="screen lesson">
      <a class="back" href={href("unit", unit.id)}>
        ← Unit {unit.id}
      </a>
      <nav class="progress-dots" aria-label="Lessons in this unit">
        {cards.map((c, j) => (
          <a
            class={`pdot ${j === i ? "on" : lessonPassed(up, c.id) ? "done" : ""}`}
            href={href("unit", unit.id, "lesson", j + 1)}
            aria-label={`Lesson ${j + 1}${lessonPassed(up, c.id) ? ", passed" : ""}`}
            aria-current={j === i ? "page" : undefined}
          />
        ))}
      </nav>
      {!open && !unitLocked ? (
        <section class="card">
          <h1>🔒 {card.title}</h1>
          <p>Pass the lesson before this one to open it.</p>
          <a class="btn primary" href={nextStep(state, unit).to}>
            {nextStep(state, unit).label}
          </a>
        </section>
      ) : (
        <>
          <article class="card lesson-card">
            <div class="eyebrow">
              Lesson {i + 1} of {cards.length}
              {lessonPassed(up, card.id) && " · ✓ passed"}
            </div>
            <h1>{card.title}</h1>
            <Md text={card.body} />
          </article>
          {unitLocked ? (
            <p class="banner">🔒 You can read ahead. The questions open when you reach this unit.</p>
          ) : (
            <LessonQuestions state={state} unit={unit} index={i} />
          )}
        </>
      )}
      <div class="row nav">
        {i > 0 ? (
          <a class="btn" href={href("unit", unit.id, "lesson", i)}>
            ← Back
          </a>
        ) : (
          <span />
        )}
        {i + 1 < cards.length && (unitLocked || (up && lessonOpen(up, cards, i + 1))) && (
          <a class="btn" href={href("unit", unit.id, "lesson", i + 2)}>
            Next lesson →
          </a>
        )}
      </div>
    </main>
  );
}
