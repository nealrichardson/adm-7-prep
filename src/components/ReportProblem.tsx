import { useEffect, useRef, useState } from "preact/hooks";
import { localDay } from "../engine/dates";
import { addReport, REPORT_NOTE_MAX } from "../engine/reports";
import { update } from "../storage/store";

/** "Report a problem" link that opens a short form. Reports are listed in Settings. */
export function ReportProblem({ problem, answer }: { problem: { id: string; prompt: string }; answer: string }) {
  const [step, setStep] = useState<"closed" | "open" | "sent">("closed");
  const [note, setNote] = useState("");
  const noteRef = useRef<HTMLTextAreaElement>(null);

  // Only when the form opens, so it never takes focus from the answer box.
  useEffect(() => {
    if (step === "open") noteRef.current?.focus();
  }, [step]);

  if (step === "sent") {
    return (
      <p class="report muted" role="status">
        Thanks! Your report is saved in Settings for a grown-up to look at.
      </p>
    );
  }
  if (step === "closed") {
    return (
      <div class="report">
        <button type="button" class="link" onClick={() => setStep("open")}>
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
