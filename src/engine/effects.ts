/** Which sounds and animations a moment gets. The UI only plays what these functions return. */
import type { State, UnitStatus } from "../storage/schema";
import type { Day } from "./dates";
import type { Mode } from "./progress";

export type Sound = "correct" | "incorrect" | "mastered";

export type Effects = {
  sound: Sound | null;
  confetti: boolean;
  /** The streak flame leaps. */
  flame: boolean;
};

/** Right or wrong is only told at the end of these, so nothing may give it away sooner. */
const HELD_BACK: readonly Mode[] = ["check", "exam"];

/** For one answer, given the state before and after it was recorded. */
export function answerEffects(before: State, after: State, correct: boolean, mode: Mode, today: Day): Effects {
  if (HELD_BACK.includes(mode)) return { sound: null, confetti: false, flame: false };
  return {
    sound: after.settings.sound ? (correct ? "correct" : "incorrect") : null,
    confetti: false,
    flame: goalJustMet(before, after, today),
  };
}

/**
 * For the moment results come up. `before` is the state when the student last saw an effect:
 * the start of a unit check or mock exam, or just before a review quiz was finished.
 * `unit` is the unit worked on, with its status when the student started.
 */
export function resultEffects(
  before: State,
  after: State,
  unit: { id: number; startStatus: UnitStatus | undefined } | null,
  today: Day,
): Effects {
  const mastered = unit !== null && unit.startStatus !== "mastered" && after.units[unit.id]?.status === "mastered";
  return {
    sound: mastered && after.settings.sound ? "mastered" : null,
    confetti: mastered,
    flame: goalJustMet(before, after, today),
  };
}

/** The streak counts a day once, the first time its goal is met, so this is true at most once a day. */
function goalJustMet(before: State, after: State, today: Day): boolean {
  return before.streak.lastDay !== today && after.streak.lastDay === today;
}
