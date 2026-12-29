/**
 * The adventure map: each Part is a region, each unit a place, each lesson a
 * step on the road to it, and the unit check the creature guarding it.
 * This says what state everything is in; worldMap.ts puts the regions together, and
 * regionLayout.ts says where things go inside one.
 * Everything comes from saved progress, so the map stores nothing itself.
 */
import type { PartId } from "../content/units";
import type { State } from "../storage/schema";
import { lessonPassed, lessonsPassed, lessonUnitStep } from "./lessons";
import type { UnitContent } from "./types";

export const REGION_NAMES: Record<PartId, string> = {
  A: "Evenshare Meadows",
  B: "Balance Bluffs",
  C: "The Doublewood",
  D: "Compass Canyon",
  E: "Maybe Marsh",
  F: "Mirrorwater Isles",
  G: "Steadyclimb Peaks",
  H: "Scatterstar Summit",
};

export type MapUnit = { id: number; part: PartId; title: string; mapTitle: string; content: Pick<UnitContent, "cards"> };

/** `unreached` is a locked unit; the rest are named as in UnitStatus. */
export type PlaceState = "unreached" | "open" | "mastered" | "review";
export type StepState = "done" | "next" | "todo";
/** Where in a place the hero stands: on a lesson's step, facing the creature, or inside. */
export type HeroSpot = { at: "step"; index: number } | { at: "challenge" } | { at: "place" };

export type MapPlace = {
  id: number;
  /** The short one. The description has the unit's full title. */
  title: string;
  state: PlaceState;
  /** One per lesson. */
  steps: StepState[];
  /** The unit check has been passed at some point. */
  challengeDone: boolean;
  /** Null unless the hero is here. */
  hero: HeroSpot | null;
  /** A word shown beside the place. */
  status: string;
  /** The place's whole description, for screen readers. */
  description: string;
};

export type MapRegion = {
  part: PartId;
  name: string;
  places: MapPlace[];
  mastered: boolean;
  hasHero: boolean;
};

export type WorldMap = { regions: MapRegion[]; mastered: number; total: number };

function buildPlace(state: State, unit: MapUnit, here: boolean): MapPlace {
  const { cards } = unit.content;
  const up = state.units[unit.id];
  const next = lessonUnitStep(up, cards);
  const finished = next.kind === "practice";
  // The student's own unit always counts as reached, even before its progress is saved.
  const status = up?.status ?? "locked";
  const placeState = status !== "locked" ? status : here ? "open" : "unreached";

  const upNext = placeState === "unreached" ? -1 : cards.findIndex((c) => !lessonPassed(up, c.id));
  // Testing out masters a unit without its lessons, so a finished unit's steps are all done.
  const steps = cards.map((c, i): StepState => (finished || lessonPassed(up, c.id) ? "done" : i === upNext ? "next" : "todo"));

  // With every lesson passed but not the quiz, the hero waits on the last step.
  const step = upNext >= 0 ? upNext : cards.length - 1;
  const spot: HeroSpot = finished ? { at: "place" } : next.kind === "check" ? { at: "challenge" } : { at: "step", index: step };

  const passed = lessonsPassed(up, cards);
  const quizWaiting = state.pendingReview === unit.id;
  const words = {
    unreached: ["Later", "not reached yet"],
    open: [
      next.kind === "check" ? "Check!" : `${passed}/${cards.length}`,
      `in progress, ${passed} of ${cards.length} lessons passed${next.kind === "check" ? ", unit check ready" : ""}`,
    ],
    mastered: ["Done", "mastered"],
    review: ["Review", "needs review"],
  }[placeState] as [string, string];

  return {
    id: unit.id,
    title: unit.mapTitle,
    state: placeState,
    steps,
    challengeDone: finished,
    hero: here ? spot : null,
    status: quizWaiting ? "Quiz!" : words[0],
    description: `Unit ${unit.id}: ${unit.title}, ${words[1]}${quizWaiting ? ", review quiz waiting" : ""}${here ? ", you are here" : ""}`,
  };
}

/**
 * The regions of the units the student can see, in teaching order. Parts with no units are left out.
 * The hero is at the current unit, or gone to the castle (worldMap.ts) once every unit is mastered.
 */
export function buildMap(state: State, units: MapUnit[]): WorldMap {
  const done = units.every((u) => state.units[u.id]?.status === "mastered");
  const current = done ? undefined : (units.find((u) => u.id === state.currentUnit) ?? units[0]);
  const places = units.map((u) => buildPlace(state, u, u === current));
  const regions = [...new Set(units.map((u) => u.part))].map((part): MapRegion => {
    const mine = places.filter((_, i) => units[i]!.part === part);
    return {
      part,
      name: REGION_NAMES[part],
      places: mine,
      mastered: mine.every((p) => p.state === "mastered"),
      hasHero: mine.some((p) => p.hero),
    };
  });
  return { regions, mastered: places.filter((p) => p.state === "mastered").length, total: places.length };
}

export type Point = { x: number; y: number };
export type Box = { x: number; y: number; w: number; h: number };
