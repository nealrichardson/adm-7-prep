import { useEffect, useState } from "preact/hooks";
import { BADGES } from "../content/badges";
import { UNIT_META, type Unit } from "../content/units";
import { listedBadges, type Badge } from "../engine/badges";
import { localDay } from "../engine/dates";
import { displayStreak, FREEZE_EVERY, freezeMessage, MAX_FREEZES } from "../engine/streak";
import { getState, update } from "../storage/store";
import type { State } from "../storage/schema";
import { href } from "../router";

const GROUPS: { id: Badge["group"]; title: string }[] = [
  { id: "skill", title: "Challenges" },
  { id: "part", title: "Parts" },
  { id: "unit", title: "Units" },
];

export function Badges({ state, units }: { state: State; units: Unit[] }) {
  // Opening this screen counts as seeing the news, so remember what was new.
  const [news] = useState(() => ({ badges: getState().news.badges, freeze: freezeMessage(getState()) }));
  useEffect(() => {
    update((s) => void (s.news = { badges: [], freeze: null }));
  }, []);
  const badges = listedBadges(
    state,
    BADGES,
    UNIT_META,
    units.map((u) => u.id),
  );
  const { freezes } = state.streak;

  return (
    <main class="screen">
      <a class="back" href={href()}>
        ← Home
      </a>
      <h1>Badges</h1>
      <section class="card">
        <h2>
          🔥 {displayStreak(state, localDay())}-day streak · ❄️ {freezes} of {MAX_FREEZES} streak freezes
        </h2>
        {news.freeze && <p class="banner">❄️ {news.freeze}</p>}
        <p class="muted">
          Every {FREEZE_EVERY} days of your streak earns a freeze, and you can hold {MAX_FREEZES}. If you miss a day, a freeze is used
          automatically to save your streak.
        </p>
      </section>
      {GROUPS.map(({ id, title }) => {
        const group = badges.filter((b) => b.group === id);
        if (group.length === 0) return null;
        const earned = group.filter((b) => state.badges[b.id]).length;
        return (
          <section>
            <h2>
              {title}{" "}
              <span class="muted">
                {earned} of {group.length}
              </span>
            </h2>
            <ul class="badge-list">
              {group.map((b) => (
                <li class={`badge ${state.badges[b.id] ? "earned" : ""}`}>
                  <span class="badge-icon" aria-hidden="true">
                    {b.icon}
                  </span>
                  <span>
                    <strong>{b.name}</strong>
                    {news.badges.includes(b.id) && <span class="chip open">New</span>}
                    <span class="muted">{b.how}</span>
                    <span class="badge-status">{state.badges[b.id] ? "✓ Earned" : "Not yet"}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
