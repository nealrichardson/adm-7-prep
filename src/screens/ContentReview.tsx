import type { Unit } from "../content/units";
import { shortCode } from "../content/units";
import { Md } from "../components/Md";
import { makeGenerated } from "../engine/scheduler";
import { LETTERS, type Letter, type Problem } from "../engine/types";
import { href } from "../router";

/**
 * Everything in a unit on one page (lesson, problems with keys and
 * explanations, sample generator output), for the adult review pass that
 * precedes setting `reviewed: true`.
 */
export function ContentReview({ units, unitId }: { units: Unit[]; unitId?: number }) {
  const shown = unitId ? units.filter((u) => u.id === unitId) : units;
  return (
    <main class="screen content-review">
      <a class="back" href={href("settings")}>
        ← Settings
      </a>
      <h1>Content review</h1>
      <p class="muted">
        Check each lesson card and problem. When a unit is right, set <code>reviewed: true</code> in its <code>index.ts</code>.
      </p>
      <div class="row">
        {units.map((u) => (
          <a class={`btn ${u.id === unitId ? "primary" : ""}`} href={href("content-review", u.id)}>
            Unit {u.id}
          </a>
        ))}
      </div>
      {shown.map((u) => (
        <section>
          <h2>
            Unit {u.id}: {u.title} {u.content.reviewed ? "✓ reviewed" : "(not reviewed)"}
          </h2>
          <h3>Lessons</h3>
          {u.content.cards.map((c, i) => (
            <article class="card">
              <div class="eyebrow">Lesson {i + 1}</div>
              <h3>{c.title}</h3>
              <Md text={c.body} />
              {[...(c.check ? [c.check] : []), ...(c.practice?.questions ?? [])].map((q, j) => (
                <ProblemDetail p={{ ...q, id: `lesson ${i + 1} question ${j + 1}` }} />
              ))}
            </article>
          ))}
          <h3>Authored problems</h3>
          {u.content.problems.map((p) => (
            <article class="card">
              <ProblemDetail p={p} />
            </article>
          ))}
          <h3>Generator samples</h3>
          {u.content.generators.flatMap((g) =>
            [1, 2, 3].map((seed) => (
              <article class="card">
                <ProblemDetail p={makeGenerated(g, seed)} />
              </article>
            )),
          )}
        </section>
      ))}
    </main>
  );
}

function ProblemDetail({ p }: { p: Partial<Problem> & Pick<Problem, "type" | "prompt" | "answer" | "explanation"> }) {
  return (
    <div class="problem-detail">
      <div class="eyebrow">
        {p.id}
        {p.standard && ` · ${shortCode(p.standard)}`}
        {p.difficulty && ` · DOK ${p.difficulty}`}
        {p.calculator !== undefined && (p.calculator ? " · calculator" : " · no calculator")}
      </div>
      <Md text={p.prompt} />
      {p.type === "mc" ? (
        <ol class="detail-choices" type="A">
          {p.choices!.map((c, i) => {
            const letter = LETTERS[i]! as Letter;
            return (
              <li class={letter === p.answer ? "key" : ""}>
                <Md text={c} inline />
                {letter === p.answer ? (
                  <strong> ← answer</strong>
                ) : (
                  p.distractorNotes?.[letter] && (
                    <div class="muted">
                      <Md text={p.distractorNotes[letter]!} inline />
                    </div>
                  )
                )}
              </li>
            );
          })}
        </ol>
      ) : (
        <p>
          <strong>Answer:</strong> {p.answer}
          {p.unit && ` ${p.unit}`}
        </p>
      )}
      <div class="detail-explanation">
        <Md text={p.explanation} />
      </div>
    </div>
  );
}
