/**
 * The adventure map: each Part is a region, each unit a place, each lesson a
 * step on the road to it, and the unit check the creature guarding it.
 * `buildMap` says what state everything is in; `regionLayout` says where it goes.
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

export type MapUnit = { id: number; part: PartId; title: string; content: Pick<UnitContent, "cards"> };

/** `unreached` is a locked unit; the rest are named as in UnitStatus. */
export type PlaceState = "unreached" | "open" | "mastered" | "review";
export type StepState = "done" | "next" | "todo";
/** Where in a place the hero stands: on a lesson's step, facing the creature, or inside. */
export type HeroSpot = { at: "step"; index: number } | { at: "challenge" } | { at: "place" };

export type MapPlace = {
  id: number;
  title: string;
  state: PlaceState;
  /** One per lesson. */
  steps: StepState[];
  /** The unit check has been passed at some point. */
  challengeDone: boolean;
  /** Null unless the hero is here. */
  hero: HeroSpot | null;
  /** A few words shown beside the place. */
  status: string;
  /** The place's whole description, for screen readers. */
  description: string;
};

export type MapRegion = {
  part: PartId;
  name: string;
  places: MapPlace[];
  /** How many places come before this region, which decides the side its road starts on. */
  offset: number;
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
    unreached: ["Not reached yet", "not reached yet"],
    open: [
      next.kind === "check" ? "Unit check ready!" : `${passed}/${cards.length} lessons`,
      `in progress, ${passed} of ${cards.length} lessons passed${next.kind === "check" ? ", unit check ready" : ""}`,
    ],
    mastered: ["Mastered", "mastered"],
    review: ["Needs review", "needs review"],
  }[placeState] as [string, string];

  return {
    id: unit.id,
    title: unit.title,
    state: placeState,
    steps,
    challengeDone: finished,
    hero: here ? spot : null,
    status: quizWaiting ? "Review quiz waiting" : words[0],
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
      offset: units.findIndex((u) => u.part === part),
      mastered: mine.every((p) => p.state === "mastered"),
      hasHero: mine.some((p) => p.hero),
    };
  });
  return { regions, mastered: places.filter((p) => p.state === "mastered").length, total: places.length };
}

// ---------- layout ----------

export type Point = { x: number; y: number };
export type Box = { x: number; y: number; w: number; h: number };

/** Every region is drawn in a frame this wide, about one unit per pixel on a phone. */
export const MAP_WIDTH = 360;
const SIGN_HEIGHT = 74;
const ROW = 134;
const FOOT = 16;
/** Where the road begins in the first region. In the others it comes in from the region above. */
const START = 18;
/** Middle of the buildings, in from the left or right edge. */
const INSET = 60;
/** How far across the row the steps start and end, from the side the road comes in on. */
const STEPS_FROM = 86;
const STEPS_TO = 246;
const CREATURE_AT = 276;

export const LANDMARK = { w: 96, h: 80 };
export const CREATURE = { w: 34, h: 32 };
export const HERO = { w: 24, h: 36 };
export const STEP_RADIUS = 9;

export type PlaceLayout = {
  /** Which side the building is on. */
  side: "left" | "right";
  /** Top of the place's row. */
  top: number;
  /** Middle of the building's bottom edge. */
  base: Point;
  /** Middles of the steps. */
  steps: Point[];
  /** Where the creature's feet are. */
  creature: Point;
  /** The road that leads here, as points to join. */
  road: Point[];
  label: Box;
  /** The whole area to tap: building and label. */
  link: Box;
};

export type RegionLayout = { height: number; sign: Box; places: PlaceLayout[]; exit: Point };

/**
 * Where everything in a region goes. The road zigzags down: buildings alternate
 * sides, with each label across from its building and the steps in between rows.
 * `lessonCounts` has one entry per place.
 */
export function regionLayout(lessonCounts: number[], offset: number): RegionLayout {
  const startsRight = offset % 2 === 0;
  const places = lessonCounts.map((count, i): PlaceLayout => {
    const top = SIGN_HEIGHT + i * ROW;
    const left = (offset + i) % 2 === 0;
    // Measured from the side the road comes in on, which is across from the building.
    const x = (d: number) => (left ? MAP_WIDTH - d : d);
    const roadY = (d: number) => top + 28 + 4 * Math.sin(((d - STEPS_FROM) / (STEPS_TO - STEPS_FROM)) * 2 * Math.PI);
    const on = (d: number): Point => ({ x: x(d), y: roadY(d) });
    const base = { x: x(MAP_WIDTH - INSET), y: top + 126 };
    const wave = Array.from({ length: 13 }, (_, k) => on(STEPS_FROM - 6 + (k * (CREATURE_AT - STEPS_FROM + 6)) / 12));
    return {
      side: left ? "left" : "right",
      top,
      base,
      steps: Array.from({ length: count }, (_, k) => on(STEPS_FROM + ((k + 0.5) * (STEPS_TO - STEPS_FROM)) / count)),
      creature: { x: x(CREATURE_AT), y: top + 38 },
      road: [
        { x: x(INSET), y: i > 0 ? top - 12 : offset > 0 ? -10 : START },
        { x: x(INSET), y: top + 8 },
        { x: x(INSET + 7), y: top + 20 },
        ...wave,
        { x: x(MAP_WIDTH - INSET - 7), y: top + 36 },
        { x: base.x, y: top + 48 },
        base,
      ],
      label: { x: left ? 116 : 8, y: top + 50, w: 236, h: 72 },
      link: { x: 6, y: top + 46, w: MAP_WIDTH - 12, h: 82 },
    };
  });
  const height = SIGN_HEIGHT + lessonCounts.length * ROW + FOOT;
  const last = places.at(-1)?.base.x ?? MAP_WIDTH - INSET;
  return { height, sign: { x: startsRight ? 8 : 92, y: 6, w: 260, h: 58 }, places, exit: { x: last, y: height } };
}

/** Where the hero's feet go. */
export function heroPoint(place: PlaceLayout, spot: HeroSpot): Point {
  if (spot.at === "step") {
    const step = place.steps[spot.index]!;
    return { x: step.x, y: step.y + 3 };
  }
  const inward = place.side === "left" ? 1 : -1;
  if (spot.at === "challenge") return { x: place.creature.x + inward * 29, y: place.creature.y - 5 };
  return { x: place.base.x + inward * 41, y: place.base.y + 4 };
}
