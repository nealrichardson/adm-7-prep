import { BADGES } from "../content/badges";
import { badgeNames } from "../engine/badges";
import { freezeMessage } from "../engine/streak";
import type { State } from "../storage/schema";
import { update } from "../storage/store";
import { href } from "../router";
import { focusTitle } from "./focus";

/** New badges and used streak freezes. Shown on Home and result screens, never between questions. */
export function News({ state }: { state: State }) {
  const earned = BADGES.filter((b) => state.news.badges.includes(b.id));
  const freeze = freezeMessage(state);
  if (earned.length === 0 && !freeze) return null;
  return (
    <section class="card news" role="status">
      {earned.length > 0 && (
        <p>
          <strong>{earned.length === 1 ? `${earned[0]!.icon} New badge!` : `🏅 ${earned.length} new badges!`}</strong>{" "}
          {badgeNames(earned.map((b) => b.name))}
        </p>
      )}
      {freeze && <p>❄️ {freeze}</p>}
      <div class="row">
        <a class="btn" href={href("badges")}>
          See my badges
        </a>
        <button
          class="btn"
          onClick={() => {
            update((s) => void (s.news = { badges: [], freeze: null }));
            focusTitle();
          }}
        >
          Got it
        </button>
      </div>
    </section>
  );
}
