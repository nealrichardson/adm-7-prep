import { defaultState, type State } from "../storage/schema";
import { replaceState, update } from "../storage/store";
import { href } from "../router";

export function Settings({ state }: { state: State }) {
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
      </section>

      <section class="card">
        <h2>For grown-ups</h2>
        <label class="setting">
          <span>
            <strong>Show unreviewed units</strong>
            <span class="muted">Units whose lessons and problems haven't been checked by an adult yet</span>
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
        <div class="setting">
          <span>
            <strong>Reset all progress</strong>
            <span class="muted">Clears XP, streak, and mastery on this browser</span>
          </span>
          <button
            class="btn danger"
            onClick={() => {
              if (confirm("Erase all progress on this browser? This can't be undone.")) {
                const fresh = defaultState();
                fresh.settings = state.settings;
                replaceState(fresh);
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
