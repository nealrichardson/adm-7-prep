import { useEffect, useRef, useState } from "preact/hooks";
import { UNIT_META } from "../content/units";
import { localDay } from "../engine/dates";
import {
  applyResume,
  changesAnything,
  describePlan,
  parseResume,
  planResume,
  RESUME_ERRORS,
  resumeCode,
  type ResumeCode as Code,
} from "../engine/resumeCode";
import type { State } from "../storage/schema";
import { update } from "../storage/store";

/** The student's resume code, and a form for entering one from another device. */
export function ResumeCode({ state, unitId, available }: { state: State; unitId: number; available: number[] }) {
  const [step, setStep] = useState<"closed" | "open" | "done">("closed");
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState<Code | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === "open") inputRef.current?.focus();
  }, [step]);

  const close = (next: "closed" | "done") => {
    setStep(next);
    setText("");
    setError(null);
    setCode(null);
  };
  const plan = code && planResume(state, code, available);

  return (
    <div class="resume">
      <div>
        Resume code: <strong class="resume-code">{resumeCode(state, unitId)}</strong>
      </div>
      <div>Write it down to pick up where you left off on another device.</div>
      {step !== "open" && (
        <button type="button" class="link" onClick={() => setStep("open")}>
          Enter a code
        </button>
      )}
      {step === "done" && <p role="status">Done! Your progress has been added.</p>}
      {step === "open" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const parsed = parseResume(text);
            setCode(parsed.ok ? parsed.code : null);
            setError(parsed.ok ? null : RESUME_ERRORS[parsed.error]);
          }}
        >
          <label for="resume-input">Your code, or just your unit number</label>
          <div class="row">
            <input
              id="resume-input"
              ref={inputRef}
              value={text}
              autocomplete="off"
              autocapitalize="characters"
              autocorrect="off"
              spellcheck={false}
              onInput={(e) => {
                setText((e.target as HTMLInputElement).value);
                setError(null);
                setCode(null);
              }}
            />
            {!plan && (
              <button type="submit" class="btn">
                Check code
              </button>
            )}
            {!plan && (
              <button type="button" class="btn" onClick={() => close("closed")}>
                Cancel
              </button>
            )}
          </div>
          <div role="status">
            {error && <p class="invalid">{error}</p>}
            {plan && describePlan(plan).map((line) => <p>{line}</p>)}
            {plan && changesAnything(plan) && <p>You'll keep everything you've done here. XP and streaks from another device don't carry over. You can't undo this.</p>}
          </div>
          {code && plan && (
            <div class="row">
              {changesAnything(plan) && (
                <button
                  type="button"
                  class="btn primary"
                  onClick={() => {
                    update((s) => applyResume(s, code, UNIT_META, available, localDay()));
                    close("done");
                  }}
                >
                  Add this progress
                </button>
              )}
              <button type="button" class="btn" onClick={() => close("closed")}>
                {changesAnything(plan) ? "Cancel" : "OK"}
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
