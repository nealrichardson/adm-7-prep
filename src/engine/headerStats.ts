/** The numbers in the header. */
import type { State } from "../storage/schema";
import type { Day } from "./dates";
import { displayStreak, xpToday } from "./progress";

export type HeaderStats = { streak: number; xp: number; goal: number; percent: number; goalMet: boolean; newBadges: number };

/**
 * During a unit check, pass the state from when it started as `checkStart`. XP, the streak and
 * badges move with each right answer, so live numbers would tell the student how they're doing.
 */
export function headerStats(live: State, checkStart: State | null, today: Day): HeaderStats {
  const s = checkStart ?? live;
  const xp = xpToday(s, today);
  const goal = s.settings.dailyGoal;
  return {
    streak: displayStreak(s, today),
    xp,
    goal,
    percent: Math.min(100, Math.round((xp / goal) * 100)),
    goalMet: xp >= goal,
    newBadges: s.news.badges.length,
  };
}
