import type { Unit } from "../content/units";
import type { State } from "../storage/schema";
import { News } from "../components/News";
import { WorldMap } from "../components/WorldMap";
import { href } from "../router";

export function Home({ state, units }: { state: State; units: Unit[] }) {
  if (units.length === 0) {
    return (
      <main class="screen">
        <h1>Nothing to study yet</h1>
        <p>No units have been reviewed for release. An adult can turn on unreviewed units in <a href={href("settings")}>Settings</a>.</p>
      </main>
    );
  }
  const finishedAny = units.some((u) => ["mastered", "review"].includes(state.units[u.id]?.status ?? ""));

  return (
    <main class="screen home">
      <News state={state} />
      <WorldMap state={state} units={units} />
      <a class="all-units" href={href("units")}>
        All units
      </a>
      {finishedAny && (
        <a class="card mixed-review" href={href("review")}>
          <strong>🔀 Mixed review</strong>
          <span class="muted">10 questions from units you've finished</span>
        </a>
      )}
    </main>
  );
}
