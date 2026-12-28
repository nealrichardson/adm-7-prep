import { useRef, useState } from "preact/hooks";
import type { Unit } from "../content/units";
import { Md } from "../components/Md";
import { LessonQuestions } from "../components/LessonQuestions";
import { ProblemView } from "../components/ProblemView";
import { localDay } from "../engine/dates";
import { hasLessons, lessonOpen, lessonPassed, lessonQuestions } from "../engine/lessons";
import { recordAnswer, unitProgress } from "../engine/progress";
import { update } from "../storage/store";
import type { State } from "../storage/schema";
import { href, navigate } from "../router";
import { nextStep } from "./Home";

export function Lesson(props: { state: State; unit: Unit; cardNum: number }) {
  return hasLessons(props.unit.content) ? <PracticedLesson {...props} /> : <LessonCards {...props} />;
}

/** One lesson in a unit taught lesson by lesson: the card, then questions until it's passed. */
function PracticedLesson({ state, unit, cardNum }: { state: State; unit: Unit; cardNum: number }) {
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
      <div class="progress-dots" aria-label={`Lesson ${i + 1} of ${cards.length}`}>
        {cards.map((c, j) => (
          <a
            class={`pdot ${j === i ? "on" : lessonPassed(up, c.id) ? "done" : ""}`}
            href={href("unit", unit.id, "lesson", j + 1)}
            aria-label={`Lesson ${j + 1}${lessonPassed(up, c.id) ? ", passed" : ""}`}
          />
        ))}
      </div>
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

/** A unit whose lesson is a series of cards with one quick check each. */
function LessonCards({ state, unit, cardNum }: { state: State; unit: Unit; cardNum: number }) {
  const cards = unit.content.cards;
  const i = Math.min(Math.max(cardNum, 1), cards.length) - 1;
  const card = cards[i]!;
  const last = i === cards.length - 1;
  const [checkDone, setCheckDone] = useState(false);
  // XP earned by this card's check, or null if unanswered. A ref, so a repeated submit before re-render can't earn twice.
  const checkXp = useRef<number | null>(null);
  const locked = (state.units[unit.id]?.status ?? "locked") === "locked";

  const recordCheck = (correct: boolean) => {
    if (checkXp.current === null) {
      update((s) => {
        checkXp.current = recordAnswer(s, null, correct, { mode: "lesson", today: localDay() });
      });
      setCheckDone(true);
    }
    return checkXp.current ?? 0;
  };
  const go = (n: number) => {
    setCheckDone(false);
    navigate(href("unit", unit.id, "lesson", n));
  };
  const finish = () => {
    update((s) => {
      unitProgress(s, unit.id).lessonSeen = true;
    });
    navigate(locked ? href("unit", unit.id) : href("unit", unit.id, "practice"));
  };

  return (
    <main class="screen lesson">
      <a class="back" href={href("unit", unit.id)}>
        ← Unit {unit.id}
      </a>
      <div class="progress-dots" aria-label={`Card ${i + 1} of ${cards.length}`}>
        {cards.map((_, j) => (
          <a class={`pdot ${j === i ? "on" : j < i ? "done" : ""}`} href={href("unit", unit.id, "lesson", j + 1)} aria-label={`Card ${j + 1}`} />
        ))}
      </div>
      <article class="card lesson-card">
        <h1>{card.title}</h1>
        <Md text={card.body} />
      </article>

      {card.check && (
        <section class="card quick-check" key={`${unit.id}-${i}`}>
          <div class="eyebrow">Quick check</div>
          <ProblemView
            key={`${unit.id}-${i}`}
            problem={lessonQuestions(card)[0]!}
            feedback
            onContinue={() => (last ? finish() : go(i + 2))}
            onAnswer={recordCheck}
            continueLabel={last ? (locked ? "Done" : "Start practicing") : "Next card"}
          />
        </section>
      )}

      <div class="row nav">
        {i > 0 ? (
          <button class="btn" onClick={() => go(i)}>
            ← Back
          </button>
        ) : (
          <span />
        )}
        {(!card.check || !checkDone) && (
          <button class={`btn ${card.check ? "" : "primary"}`} onClick={() => (last ? finish() : go(i + 2))}>
            {card.check ? "Skip →" : last ? (locked ? "Done" : "Start practicing") : "Next →"}
          </button>
        )}
      </div>
    </main>
  );
}
