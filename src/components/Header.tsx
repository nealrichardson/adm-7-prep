import { headerStats } from "../engine/headerStats";
import { localDay } from "../engine/dates";
import type { State } from "../storage/schema";
import { href } from "../router";

/** `checkStart` is the state from when the unit check on screen started, if there is one. */
export function Header({ state, checkStart }: { state: State; checkStart: State | null }) {
  const { streak, xp, goal, percent, goalMet, newBadges } = headerStats(state, checkStart, localDay());
  return (
    <header class="topbar">
      <a class="brand" href={href()}>
        Math 7 Prep
      </a>
      <div class="stats">
        <span class={`streak ${streak > 0 ? "on" : ""}`} title="Day streak: meet your daily goal to keep it going">
          <span class="flame" aria-hidden="true">
            🔥
          </span>{" "}
          <span class="sr-only">Day streak:</span> {streak}
        </span>
        <span class="xpgoal" title={`${xp} of ${goal} XP today`}>
          <span class="xpbar" aria-hidden="true">
            <span class={`xpfill ${goalMet ? "met" : ""}`} style={{ width: `${percent}%` }} />
          </span>
          <span class="xptext">
            {xp}/{goal} XP<span class="sr-only"> today</span>
          </span>
        </span>
        <a class="badgelink" href={href("badges")} aria-label={newBadges > 0 ? `Badges, ${newBadges} new` : "Badges"}>
          <span aria-hidden="true">🏅</span>
          {newBadges > 0 && <span class="count">{newBadges}</span>}
        </a>
        <a class="iconlink" href={href("settings")} aria-label="Settings">
          ⚙︎
        </a>
      </div>
    </header>
  );
}
