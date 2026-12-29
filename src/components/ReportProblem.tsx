import { useEffect, useRef, useState } from "preact/hooks";
import { localDay } from "../engine/dates";
import { addReport, REPORT_NOTE_MAX } from "../engine/reports";
import { update } from "../storage/store";
import { focusOn } from "./focus";

/** "Report a problem" link that opens a short form. Reports are listed in Settings. */
export function ReportProblem({ problem, answer }: { problem: { id: string; prompt: string }; answer: string }) {
  const [step, setStep] = useState<"closed" | "open" | "sent">("closed");
  const [note, setNote] = useState("");
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const linkRef = useRef<HTMLButtonElement>(null);
  const sentRef = useRef<HTMLParagraphElement>(null);

  // Only when the form opens or closes, so it never takes focus from the answer box.
  const lastStep = useRef(step);
  useEffect(() => {
    if (step === lastStep.current) return;
    lastStep.current = step;
    if (step === "open") noteRef.current?.focus();
    else if (step === "closed") linkRef.current?.focus();
    else focusOn(sentRef.current);
  }, [step]);

  if (step === "sent") {
    return (
      <p class="report muted" ref={sentRef}>
        Thanks! Your report is saved in Settings for a grown-up to look at.
      </p>
    );
  }
  if (step === "closed") {
    return (
      <div class="report">
        <button type="button" class="link" ref={linkRef} onClick={() => setStep("open")}>
          Report a problem
        </button>
      </div>
    );
  }
  return (
    // Keep typing away from the problem's keyboard shortcuts (A–D, 1–4, Enter).
    <div class="report" onKeyDown={(e) => e.stopPropagation()}>
      <label>
        What's wrong with this question?
        <textarea
          rows={3}
          maxLength={REPORT_NOTE_MAX}
          value={note}
          ref={noteRef}
          onInput={(e) => setNote((e.target as HTMLTextAreaElement).value)}
        />
      </label>
      <div class="row">
        <button
          type="button"
          class="btn"
          onClick={() => {
            update((s) => addReport(s, problem, answer, note, localDay()));
            setStep("sent");
          }}
        >
          Send report
        </button>
        <button type="button" class="btn" onClick={() => setStep("closed")}>
          Cancel
        </button>
      </div>
    </div>
  );
}
