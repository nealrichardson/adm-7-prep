import { useState } from "preact/hooks";
import type { Unit } from "../content/units";
import { Md } from "../components/Md";
import { ProblemView } from "../components/ProblemView";
import { unitProgress } from "../engine/progress";
import { update } from "../storage/store";
import type { State } from "../storage/schema";
import { href, navigate } from "../router";

export function Lesson({ state, unit, cardNum }: { state: State; unit: Unit; cardNum: number }) {
  const cards = unit.content.cards;
  const i = Math.min(Math.max(cardNum, 1), cards.length) - 1;
  const card = cards[i]!;
  const last = i === cards.length - 1;
  const [checkDone, setCheckDone] = useState(false);
  const locked = (state.units[unit.id]?.status ?? "locked") === "locked";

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
            problem={card.check}
            feedback
            onContinue={() => (last ? finish() : go(i + 2))}
            onAnswer={() => setCheckDone(true)}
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
