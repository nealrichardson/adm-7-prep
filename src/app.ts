import { availableUnits, type Unit } from "./content/units";
import type { State } from "./storage/schema";

/** Unreviewed content is visible in dev builds, or when an adult turns it on in Settings. */
export function visibleUnits(state: State): Unit[] {
  return availableUnits(import.meta.env.DEV || state.settings.showUnreviewed);
}

export function findUnit(units: Unit[], id: number): Unit | undefined {
  return units.find((u) => u.id === id);
}
