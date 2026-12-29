import { useRef, useState } from "preact/hooks";
import { focusOn } from "../components/focus";
import { ResumeCode } from "../components/ResumeCode";
import type { Unit } from "../content/units";
import { reportsText } from "../engine/reports";
import { resetProgress, type State } from "../storage/schema";
import { replaceState, update } from "../storage/store";
import { href } from "../router";

export function Settings({ state, units }: { state: State; units: Unit[] }) {
  const current = units.find((u) => u.id === state.currentUnit) ?? units[0];
  return (
    <main class="screen">
      <a class="back" href={href()}>
        ← Home
      </a>
      <h1>Settings</h1>

      <section class="card">
        <label class="setting">
          <span>
            <strong>Daily goal</strong>
            <span class="muted">XP you need each day to keep your streak</span>
          </span>
          <select
            value={state.settings.dailyGoal}
            onChange={(e) => update((s) => void (s.settings.dailyGoal = Number((e.target as HTMLSelectElement).value)))}
          >
            {[20, 30, 50, 80, 100, 150].map((n) => (
              <option value={n}>{n} XP</option>
            ))}
          </select>
        </label>
        <label class="setting">
          <span>
            <strong>Sounds</strong>
            <span class="muted">Short sounds when you answer or master a unit</span>
          </span>
          <input
            type="checkbox"
            checked={state.settings.sound}
            onChange={(e) => update((s) => void (s.settings.sound = (e.target as HTMLInputElement).checked))}
          />
        </label>
      </section>

      {current && (
        <section class="card">
          <h2>Use another device</h2>
          <ResumeCode state={state} unitId={current.id} available={units.map((u) => u.id)} />
        </section>
      )}

      <section class="card">
        <h2>For grown-ups</h2>
        <label class="setting">
          <span>
            <strong>Show unreviewed units</strong>
            <span class="muted">Units whose lessons and problems haven't been proofread yet</span>
          </span>
          <input
            type="checkbox"
            checked={state.settings.showUnreviewed}
            onChange={(e) => update((s) => void (s.settings.showUnreviewed = (e.target as HTMLInputElement).checked))}
          />
        </label>
        <div class="setting">
          <span>
            <strong>Review content</strong>
            <span class="muted">Every lesson and problem with answers and explanations</span>
          </span>
          <a class="btn" href={href("content-review")}>
            Open
          </a>
        </div>
        <Reports state={state} />
        <div class="setting">
          <span>
            <strong>Reset all progress</strong>
            <span class="muted">Clears XP, streak, and mastery on this browser</span>
          </span>
          <button
            class="btn danger"
            onClick={() => {
              if (confirm("Erase all progress on this browser? This can't be undone.")) {
                replaceState(resetProgress(state));
                location.hash = "#/";
              }
            }}
          >
            Reset
          </button>
        </div>
      </section>
    </main>
  );
}

/** Questions flagged with "Report a problem", with a button to copy them all. */
function Reports({ state }: { state: State }) {
  const { reports } = state;
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reportsText(reports));
      setCopied("yes");
    } catch {
      setCopied("failed"); // The text below can still be selected by hand.
    }
  };

  return (
    <div class="reports" ref={ref}>
      <strong>Reported problems ({reports.length})</strong>
      {reports.length === 0 ? (
        <span class="muted">Questions flagged with "Report a problem" show up here.</span>
      ) : (
        <>
          <pre>{reportsText(reports)}</pre>
          <div class="row">
            <button class="btn" onClick={copy}>
              Copy all
            </button>
            <button
              class="btn danger"
              onClick={() => {
                if (confirm("Delete all reported problems? Copy them first if you still need them.")) {
                  update((s) => void (s.reports = []));
                  setCopied(null);
                  focusOn(ref.current); // This button is about to go away.
                }
              }}
            >
              Clear
            </button>
            <span class="muted" role="status">
              {copied === "yes" ? "Copied!" : copied === "failed" && "Couldn't copy. Select the text above instead."}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
