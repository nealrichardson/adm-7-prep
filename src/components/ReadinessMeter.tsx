import { READY_WINDOW } from "../engine/progress";
import type { PracticeAttempt } from "../storage/schema";

/** Ten dots for the last ten practice answers: green right, red wrong, empty not yet. */
export function ReadinessMeter({ recent }: { recent: PracticeAttempt[] }) {
  const last = recent.slice(-READY_WINDOW);
  const dots = [...last, ...Array<null>(READY_WINDOW - last.length).fill(null)];
  const right = last.filter((a) => a.correct).length;
  return (
    <div class="meter" aria-label={`${right} of the last ${last.length} practice answers correct`}>
      {dots.map((a) => (
        <span class={`dot ${a === null ? "" : a.correct ? "right" : "wrong"} ${a && a.difficulty >= 2 ? "hard" : ""}`} />
      ))}
    </div>
  );
}
