import { useEffect, useId, useLayoutEffect, useRef, useState } from "preact/hooks";
import { checkAnswer, GRID_CHARS, GRID_MAX_LENGTH } from "../engine/checker";
import { problemKey, tabStop } from "../engine/keys";
import { LETTERS, type Letter, type Problem } from "../engine/types";
import { focusKind, focusOn } from "./focus";
import { Md } from "./Md";
import { ReportProblem } from "./ReportProblem";
import { SoundButton } from "./SoundButton";

export type ProblemLike = Pick<
  Problem,
  "type" | "prompt" | "choices" | "answer" | "explanation" | "distractorNotes" | "unit" | "tolerance"
> & { id: string; calculator?: boolean };

type Props = {
  problem: ProblemLike;
  /** Show right/wrong + explanation after answering (false during a unit check). */
  feedback: boolean;
  /** Called once with the graded answer. Returns XP earned, shown in the feedback. */
  onAnswer?: (correct: boolean, input: string) => number | void;
  onContinue: () => void;
  continueLabel?: string;
  showCalculatorBadge?: boolean;
  /** An answer given earlier, to look at or change. */
  initialInput?: string;
  /** Called with whatever is picked or typed so far, before it is submitted. */
  onInput?: (input: string) => void;
  /** Move keyboard focus to this question when it appears. */
  takeFocus?: boolean;
};

/** Numeric answers are shown with the raised minus, like the test prints them. */
const prettyNumber = (s: string) => s.replace(/^-/, "⁻");

export function ProblemView({
  problem,
  feedback,
  onAnswer,
  onContinue,
  continueLabel = "Continue",
  showCalculatorBadge = false,
  initialInput = "",
  onInput,
  takeFocus = true,
}: Props) {
  const [choice, setChoice] = useState<Letter | null>(problem.type === "mc" ? ((initialInput || null) as Letter | null) : null);
  const [text, setText] = useState(problem.type === "numeric" ? initialInput : "");
  const [invalid, setInvalid] = useState<string | null>(null);
  const [result, setResult] = useState<{ correct: boolean; xp: number } | null>(null);
  const continueRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const choicesRef = useRef<HTMLDivElement>(null);
  const id = useId();

  const input = problem.type === "mc" ? (choice ?? "") : text;
  // A layout effect, so a quick Enter right after typing can't move on before this has run.
  useLayoutEffect(() => onInput?.(input), [input]);
  const canSubmit = input.trim() !== "" && !result;

  function submit() {
    if (!canSubmit) return;
    const r = checkAnswer({ standard: "NC.7.EE.1", difficulty: 1, calculator: false, ...problem }, input);
    if (r.status === "invalid") {
      setInvalid(r.message);
      return;
    }
    const correct = r.status === "correct";
    const xp = onAnswer?.(correct, input) ?? 0;
    if (feedback) setResult({ correct, xp });
    else onContinue();
  }

  useEffect(() => {
    if (result) continueRef.current?.focus();
  }, [result]);

  // Focus the answer box, or the question if there are choices, and make sure the question is in view.
  useEffect(() => {
    if (!takeFocus) return;
    if (problem.type === "numeric") inputRef.current?.focus({ preventScroll: true });
    else focusOn(promptRef.current, { preventScroll: true });
    promptRef.current?.scrollIntoView({ block: "nearest" });
  }, []);

  const picked = choice ? LETTERS.indexOf(choice) : -1;

  // Keyboard shortcuts. problemKey() decides what each key does.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const buttons = [...(choicesRef.current?.querySelectorAll<HTMLElement>(".choice") ?? [])];
      const action = problemKey(e.key, {
        focus: focusKind(e.target),
        choices: problem.type === "mc" ? problem.choices!.length : 0,
        at: buttons.findIndex((b) => b.contains(e.target as Node)),
        hasAnswer: input.trim() !== "",
        answered: result !== null,
      });
      if (!action) return;
      e.preventDefault();
      if (action.do === "pick") {
        setChoice(LETTERS[action.index]!);
        buttons[action.index]?.focus();
      } else if (result) onContinue();
      else submit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const correctText =
    problem.type === "mc"
      ? `${problem.answer}. ${problem.choices![LETTERS.indexOf(problem.answer as Letter)]}`
      : prettyNumber(problem.answer) + (problem.unit ? ` ${problem.unit}` : "");
  const note = problem.type === "mc" && result && !result.correct && choice ? problem.distractorNotes?.[choice] : undefined;

  return (
    <div class="problem">
      {showCalculatorBadge && problem.calculator !== undefined && (
        <div class={`calc-badge ${problem.calculator ? "yes" : "no"}`}>
          {problem.calculator ? "🧮 Calculator allowed" : "✏️ No calculator"}
        </div>
      )}
      <div ref={promptRef} id={`${id}-prompt`} class="prompt-box">
        <Md text={problem.prompt} class="prompt" />
      </div>

      {problem.type === "mc" ? (
        <div class="choices" role="radiogroup" ref={choicesRef} aria-labelledby={`${id}-prompt`}>
          {problem.choices!.map((c, i) => {
            const letter = LETTERS[i]!;
            const state = !result
              ? choice === letter
                ? "selected"
                : ""
              : letter === problem.answer
                ? "right"
                : choice === letter
                  ? "wrong"
                  : "dim";
            return (
              <button
                type="button"
                role="radio"
                aria-checked={choice === letter}
                tabIndex={i === tabStop(picked) ? 0 : -1}
                class={`choice ${state}`}
                disabled={!!result}
                onClick={() => setChoice(letter)}
              >
                <span class="letter">{letter}</span>
                <Md text={c} inline />
                {state === "right" && (
                  <span class="mark">
                    ✓<span class="sr-only"> right answer</span>
                  </span>
                )}
                {state === "wrong" && (
                  <span class="mark">
                    ✗<span class="sr-only"> your answer</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <form
          class="numeric"
          onSubmit={(e) => {
            e.preventDefault();
            if (result) onContinue();
            else submit();
          }}
        >
          <input
            ref={inputRef}
            type="text"
            inputMode="text"
            autoComplete="off"
            spellcheck={false}
            aria-label="Your answer"
            aria-describedby={`${id}-prompt ${id}-hint`}
            aria-invalid={invalid !== null}
            placeholder="Your answer"
            maxLength={GRID_MAX_LENGTH}
            value={text}
            disabled={!!result}
            class={result ? (result.correct ? "right" : "wrong") : ""}
            onInput={(e) => {
              const v = (e.target as HTMLInputElement).value;
              if (GRID_CHARS.test(v)) setText(v);
              else (e.target as HTMLInputElement).value = text;
              setInvalid(null);
            }}
          />
          {problem.unit && <span class="unit">{problem.unit}</span>}
          <div class="hint" id={`${id}-hint`}>Use digits, . - / and a space for mixed numbers (1 3/4).</div>
        </form>
      )}

      <div role="alert">{invalid && <div class="invalid">{invalid}</div>}</div>
      {/* Always here, so a screen reader notices when it changes. The rest is read with the button below. */}
      <div class="sr-only" role="status">
        {result && (result.correct ? "Correct!" : "Not quite.")}
      </div>

      {!result ? (
        <button class="btn primary wide" disabled={!canSubmit} onClick={submit}>
          {feedback ? "Check" : "Submit"}
        </button>
      ) : (
        <div class={`feedback ${result.correct ? "good" : "bad"}`}>
          <div class="verdict">
            {result.correct ? "Correct!" : "Not quite."}
            {result.xp > 0 && <span class="xp-pop">+{result.xp} XP</span>}
          </div>
          {!result.correct && (
            <div class="answer-line" id={`${id}-answer`}>
              Correct answer: <Md text={correctText} inline />
            </div>
          )}
          {note && (
            <div class="note">
              <strong>Why {choice} is tempting but wrong:</strong> <Md text={note} inline />
            </div>
          )}
          <details open={!result.correct} class="explanation">
            <summary>How to solve it</summary>
            <Md text={problem.explanation} />
          </details>
          <button ref={continueRef} class="btn primary wide" aria-describedby={result.correct ? undefined : `${id}-answer`} onClick={onContinue}>
            {continueLabel}
          </button>
        </div>
      )}
      <div class="problem-foot">
        <ReportProblem problem={problem} answer={input} />
        {/* Nothing makes a sound where feedback is held back. */}
        {feedback && <SoundButton />}
      </div>
    </div>
  );
}
