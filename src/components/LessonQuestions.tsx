import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { Unit } from "../content/units";
import { localDay } from "../engine/dates";
import { answerEffects } from "../engine/effects";
import { LESSON_CAP, LESSON_PASS_RUN, lessonPassed, pickLessonQuestion, quizDue, recordLessonAnswer } from "../engine/lessons";
import { makeRng, randomSeed } from "../engine/rng";
import { getState, update } from "../storage/store";
import type { State } from "../storage/schema";
import { navigate } from "../router";
import { nextStep } from "../engine/nextStep";
import { play } from "./effects";
import { focusOn } from "./focus";
import { ProblemView } from "./ProblemView";

/**
 * The question part of a lesson: keep asking until the student gets
 * LESSON_PASS_RUN right in a row, or a quiz is due.
 * A lesson that was already passed can be practiced for as long as they like.
 */
export function LessonQuestions({ state, unit, index }: { state: State; unit: Unit; index: number }) {
  const card = unit.content.cards[index]!;
  const rng = useMemo(() => makeRng(randomSeed()), []);
  const pick = () => pickLessonQuestion(card, getState().units[unit.id]?.lessons[card.id]?.asked ?? 0, rng);
  const [question, setQuestion] = useState(pick);
  const [n, setN] = useState(0);
  // Refs, not state: a repeated submit before re-render must not record twice.
  const earned = useRef<number | null>(null);
  const repeating = useRef(lessonPassed(state.units[unit.id], card.id));
  const [answered, setAnswered] = useState(false);

  const up = state.units[unit.id];
  const lesson = up?.lessons[card.id];
  const passed = !repeating.current && (lesson?.passed ?? false);
  const capped = !repeating.current && !passed && up !== undefined && quizDue(up, unit.content.cards);

  // Leave the last answer's feedback up until the student continues.
  const finished = (passed || capped) && !answered;
  const finishedRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (finished && n > 0) focusOn(finishedRef.current);
  }, [finished]);

  if (finished) {
    const step = nextStep(state, unit);
    return (
      <section class="card result pass">
        <h2 ref={finishedRef}>{passed ? "🎉 Lesson passed!" : "Time for a quiz!"}</h2>
        <p>
          {passed
            ? `${LESSON_PASS_RUN} right in a row. You've got this one.`
            : "Take a quiz on what you've seen so far, then come back to this lesson."}
        </p>
        <a class="btn primary big" href={step.to}>
          {step.label}
        </a>
      </section>
    );
  }

  const onAnswer = (correct: boolean) => {
    if (earned.current === null) {
      const before = getState();
      const after = update((s) => {
        earned.current = recordLessonAnswer(s, unit.id, card.id, correct, localDay());
      });
      play(answerEffects(before, after, correct, "lesson", localDay()));
      setAnswered(true);
    }
    return earned.current ?? 0;
  };
  const next = () => {
    if (capped) {
      navigate(nextStep(state, unit).to);
      return;
    }
    earned.current = null;
    setAnswered(false);
    setQuestion(pick());
    setN(n + 1);
  };
  const run = Math.min(lesson?.run ?? 0, LESSON_PASS_RUN);

  return (
    <section class="card quick-check">
      <div class="lesson-run">
        {repeating.current ? (
          <span class="eyebrow">Extra practice</span>
        ) : (
          <span
            class="meter"
            role="img"
            aria-label={`${run} of ${LESSON_PASS_RUN} in a row`}
            title={`Get ${LESSON_PASS_RUN} right in a row to pass this lesson. After ${LESSON_CAP} lesson questions, you take a quiz.`}
          >
            {Array.from({ length: LESSON_PASS_RUN }, (_, i) => (
              <span class={`dot ${i < run ? "right" : ""}`} />
            ))}
          </span>
        )}
      </div>
      <ProblemView
        key={n}
        problem={question}
        feedback
        // The lesson comes first, so don't jump past it to the first question.
        takeFocus={n > 0}
        onAnswer={onAnswer}
        onContinue={next}
        continueLabel={capped ? "Take a quiz" : passed ? "Continue" : "Next question"}
      />
    </section>
  );
}
