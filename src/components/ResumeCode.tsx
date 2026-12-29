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
import { focusOn } from "./focus";

/** The student's resume code, and a form for entering one from another device. */
export function ResumeCode({ state, unitId, available }: { state: State; unitId: number; available: number[] }) {
  const [step, setStep] = useState<"closed" | "open" | "done">("closed");
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState<Code | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLButtonElement>(null);
  const planRef = useRef<HTMLDivElement>(null);

  const lastStep = useRef(step);
  useEffect(() => {
    if (step === lastStep.current) return;
    lastStep.current = step;
    (step === "open" ? inputRef : linkRef).current?.focus();
  }, [step]);
  // "Check code" is gone once there's a plan. Focus the plan, not its button: it can't be undone.
  useEffect(() => {
    if (code) focusOn(planRef.current);
  }, [code]);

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
        <button type="button" class="link" ref={linkRef} onClick={() => setStep("open")}>
          Enter a code
        </button>
      )}
      <div role="status">{step === "done" && <p>Done! Your progress has been added.</p>}</div>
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
          <div role="status" ref={planRef}>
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
