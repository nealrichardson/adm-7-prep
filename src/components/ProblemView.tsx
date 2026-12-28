import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { checkAnswer, GRID_CHARS, GRID_MAX_LENGTH } from "../engine/checker";
import { LETTERS, type Letter, type Problem } from "../engine/types";
import { Md } from "./Md";
import { ReportProblem } from "./ReportProblem";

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
}: Props) {
  const [choice, setChoice] = useState<Letter | null>(problem.type === "mc" ? ((initialInput || null) as Letter | null) : null);
  const [text, setText] = useState(problem.type === "numeric" ? initialInput : "");
  const [invalid, setInvalid] = useState<string | null>(null);
  const [result, setResult] = useState<{ correct: boolean; xp: number } | null>(null);
  const continueRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

  useEffect(() => {
    if (problem.type === "numeric") inputRef.current?.focus();
  }, [problem.type]);

  // Keyboard: A–D or 1–4 pick a choice; Enter checks / continues.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const inField = e.target instanceof HTMLInputElement;
      const onChoice = e.target instanceof HTMLElement && e.target.closest(".choice") !== null;
      if (e.key === "Enter" && !inField && (onChoice || !(e.target instanceof HTMLButtonElement))) {
        e.preventDefault();
        if (result) onContinue();
        else submit();
        return;
      }
      if (problem.type === "mc" && !result && !inField) {
        const k = e.key.toUpperCase();
        const idx = "ABCD".includes(k) ? "ABCD".indexOf(k) : "1234".indexOf(k);
        if (idx >= 0 && k.length === 1) setChoice(LETTERS[idx]!);
      }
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
      <Md text={problem.prompt} class="prompt" />

      {problem.type === "mc" ? (
        <div class="choices" role="radiogroup">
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
                class={`choice ${state}`}
                disabled={!!result}
                onClick={() => setChoice(letter)}
              >
                <span class="letter">{letter}</span>
                <Md text={c} inline />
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
          <div class="hint">Use digits, . - / and a space for mixed numbers (1 3/4).</div>
        </form>
      )}

      {invalid && <div class="invalid">{invalid}</div>}

      {!result ? (
        <button class="btn primary wide" disabled={!canSubmit} onClick={submit}>
          {feedback ? "Check" : "Submit"}
        </button>
      ) : (
        <div class={`feedback ${result.correct ? "good" : "bad"}`} aria-live="polite">
          <div class="verdict">
            {result.correct ? "Correct!" : "Not quite."}
            {result.xp > 0 && <span class="xp-pop">+{result.xp} XP</span>}
          </div>
          {!result.correct && (
            <div class="answer-line">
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
          <button ref={continueRef} class="btn primary wide" onClick={onContinue}>
            {continueLabel}
          </button>
        </div>
      )}
      <ReportProblem problem={problem} answer={input} />
    </div>
  );
}
