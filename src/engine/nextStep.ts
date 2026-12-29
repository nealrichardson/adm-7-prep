import { href } from "../href";
import type { State } from "../storage/schema";
import { lessonUnitStep } from "./lessons";
import type { UnitContent } from "./types";

/** Where "Continue" should take the student in a unit. */
export function nextStep(state: State, unit: { id: number; content: Pick<UnitContent, "cards"> }): { label: string; to: string } {
  const up = state.units[unit.id];
  const step = lessonUnitStep(up, unit.content.cards);
  switch (step.kind) {
    case "lesson": {
      const started = up?.lessons[unit.content.cards[step.index]!.id];
      return { label: `${started ? "Continue" : "Start"} lesson ${step.index + 1}`, to: href("unit", unit.id, "lesson", step.index + 1) };
    }
    case "quiz":
      return { label: "Take a quiz", to: href("unit", unit.id, "practice") };
    case "check":
      return { label: "Take the unit check", to: href("unit", unit.id, "check") };
    case "practice":
      return { label: up?.status === "review" ? "Review practice" : "Keep practicing", to: href("unit", unit.id, "practice") };
  }
}
