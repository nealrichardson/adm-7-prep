/**
 * The day streak and its freezes. A freeze is earned with every 7th day of a
 * streak (hold at most MAX_FREEZES) and covers one missed day automatically.
 *
 * Missed days are settled in order: each one uses a freeze, and the first one
 * without a freeze ends the streak. So it doesn't matter whether the student
 * opened the app during the gap or only after it.
 */
import type { State } from "../storage/schema";
import { addDays, daysBetween, type Day } from "./dates";

export const MAX_FREEZES = 2;
/** Streak days needed to earn a freeze. */
export const FREEZE_EVERY = 7;

/** Full days missed since the streak's last covered day. Today isn't missed until it's over. */
function missedDays(state: State, today: Day): number {
  const { lastDay, current } = state.streak;
  return lastDay === null || current === 0 ? 0 : Math.max(0, daysBetween(lastDay, today) - 1);
}

/** Use freezes for days missed before `today`, or end the streak. Safe to call any number of times. */
export function settleStreak(state: State, today: Day): void {
  const s = state.streak;
  const missed = missedDays(state, today);
  if (missed === 0) return;

  const used = Math.min(missed, s.freezes);
  const saved = used === missed;
  const days = Array.from({ length: used }, (_, i) => addDays(s.lastDay!, i + 1));
  s.freezes -= used;
  if (used > 0) s.lastDay = days[used - 1]!;
  if (!saved) s.current = 0;

  // Add to a message the student hasn't seen yet, unless that one is about a streak that already ended.
  const earlier = state.news.freeze?.saved ? state.news.freeze.days : [];
  if (used > 0 || earlier.length > 0) state.news.freeze = { days: [...earlier, ...days], saved };
}

/** Count today toward the streak, once its daily goal is met. */
export function extendStreak(state: State, today: Day): void {
  const s = state.streak;
  if (s.lastDay === today) return;
  settleStreak(state, today);
  s.current = s.lastDay === addDays(today, -1) ? s.current + 1 : 1;
  s.longest = Math.max(s.longest, s.current);
  s.lastDay = today;
  if (s.current % FREEZE_EVERY === 0) s.freezes = Math.min(MAX_FREEZES, s.freezes + 1);
}

/** Streak as the student should see it today: 0 once a missed day has no freeze to cover it. */
export function displayStreak(state: State, today: Day): number {
  const { lastDay, current, freezes } = state.streak;
  if (lastDay === null || lastDay > today) return 0;
  return missedDays(state, today) <= freezes ? current : 0;
}

/** "A streak freeze covered Friday, Dec 25…", or null if there's nothing new to tell. */
export function freezeMessage(state: State): string | null {
  const news = state.news.freeze;
  if (!news || news.days.length === 0) return null;
  const names = news.days.map(dayName);
  const days = names.length === 1 ? names[0]! : `${names.slice(0, -1).join("; ")} and ${names[names.length - 1]!}`;
  const covered = names.length === 1 ? `A streak freeze covered ${days}.` : `Streak freezes covered ${days}.`;
  return news.saved
    ? `${covered} Your streak is safe!`
    : `${covered} Then you missed another day with no freeze left, so your streak starts over. You can build it back!`;
}

function dayName(day: Day): string {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  return new Date(y, m - 1, d, 12).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
}
