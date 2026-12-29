/**
 * The whole map, 3 tiles by 3: a tile for each Part, and a castle, where
 * the boss is the mock exam. What's inside a region is in map.ts and regionLayout.ts.
 */
import { PARTS, type PartId } from "../content/units";
import { href } from "../href";
import type { State } from "../storage/schema";
import { activeExam, EXAM_PASS_PERCENT, examPassed, examPercent } from "./exam";
import { lessonsPassed } from "./lessons";
import { buildMap, REGION_NAMES, type Box, type MapUnit, type PlaceState, type Point } from "./map";
import { nextStep } from "./nextStep";

export type TileId = PartId | "castle";

/** The route, up and to the right. Columns count from the left, rows from the top. */
export const ROUTE: { id: TileId; col: number; row: number }[] = [
  { id: "A", col: 0, row: 2 },
  { id: "B", col: 1, row: 2 },
  { id: "C", col: 2, row: 2 },
  { id: "D", col: 2, row: 1 },
  { id: "E", col: 1, row: 1 },
  { id: "F", col: 0, row: 1 },
  { id: "G", col: 0, row: 0 },
  { id: "H", col: 1, row: 0 },
  { id: "castle", col: 2, row: 0 },
];

export const CASTLE_NAME = "Castle Quibble";
export const BOSS_NAME = "King Quibble";

/** `soon` is a Part with no units to show yet. */
export type TileState = "soon" | "unreached" | "open" | "review" | "mastered";
export type CastleState = "waiting" | "exam" | "beaten";

export type RegionTile = {
  id: PartId;
  name: string;
  state: TileState;
  /** One per unit. */
  stops: PlaceState[];
  /** The stop the hero is at. */
  hero: number | null;
  /** Null if there's nothing to open. */
  to: string | null;
  description: string;
};

export type Castle = { state: CastleState; hero: boolean; status: string; to: string; description: string };

/** What the hero says: where the student is, and the button for what to do next. */
export type Bubble = { eyebrow: string; title: string; detail: string; button: { label: string; to: string } };

/** A way to another screen from the map. `to` is null if there's nothing there yet. */
export type Way = { name: string; to: string | null };

export type World = { tiles: RegionTile[]; castle: Castle; bubble: Bubble; hero: TileId };

export function bestExamPercent(state: State): number | null {
  return state.exams.length > 0 ? Math.max(...state.exams.map(examPercent)) : null;
}

function buildCastle(state: State, hero: boolean): Castle {
  const best = bestExamPercent(state);
  const beaten = state.exams.some(examPassed);
  const going = activeExam(state) !== null;
  const bestSoFar = best === null ? "" : `, best score ${best}%`;
  const what = going ? "exam in progress, pick up where you left off" : beaten ? "take another practice exam any time" : "open any time";
  return {
    // The boss stays a friend once beaten, whatever happens in later exams.
    state: beaten ? "beaten" : going ? "exam" : "waiting",
    hero,
    status: going ? "Exam in progress" : beaten ? `Beaten! ${best}%` : best === null ? "Mock exam" : `Best so far: ${best}%`,
    to: href("map", "castle"),
    description: `${CASTLE_NAME}, the mock exam, ${
      beaten ? `${BOSS_NAME} beaten` : `score ${EXAM_PASS_PERCENT}% to beat ${BOSS_NAME}`
    }${bestSoFar}, ${what}${hero ? ", you are here" : ""}`,
  };
}

function castleBubble(state: State, arrived: boolean): Bubble {
  const beaten = state.exams.some(examPassed);
  const best = bestExamPercent(state);
  return {
    eyebrow: arrived ? "Every unit mastered!" : "Mock exam, open any time",
    title: beaten ? `You beat ${BOSS_NAME}!` : arrived ? `Time to face ${BOSS_NAME}` : `Can you beat ${BOSS_NAME}?`,
    detail: beaten
      ? `Your best score is ${best}%. Another exam is good practice.`
      : `Score ${EXAM_PASS_PERCENT}% on the mock exam to beat him.${best === null ? "" : ` Your best so far is ${best}%.`}`,
    button: { label: activeExam(state) ? "Keep going on your exam" : beaten ? "Take a practice exam" : "Take the mock exam", to: href("exam") },
  };
}

const currentUnit = (state: State, units: MapUnit[]) => units.find((u) => u.id === state.currentUnit) ?? units[0]!;

function buildBubble(state: State, units: MapUnit[], allMastered: boolean): Bubble {
  const current = currentUnit(state, units);
  const pending = units.find((u) => u.id === state.pendingReview);
  const review = pending && { label: "Take your review quiz", to: href("review", pending.id) };
  if (allMastered) {
    const castle = castleBubble(state, true);
    return { ...castle, button: review ?? castle.button };
  }
  const up = state.units[current.id];
  const { cards } = current.content;
  return {
    eyebrow: "You're on",
    title: `Unit ${current.id}: ${current.title}`,
    // Units can be mastered without their lessons, so a count would look wrong then.
    detail: up?.status === "mastered" ? "Mastered" : up?.status === "review" ? "Needs review" : `${lessonsPassed(up, cards)} of ${cards.length} lessons`,
    button: review ?? nextStep(state, current),
  };
}

/** `units` are the ones the student can see, in teaching order. There must be at least one. */
export function buildWorld(state: State, units: MapUnit[]): World {
  const { regions, mastered, total } = buildMap(state, units);
  const allMastered = mastered === total;
  const parts = ROUTE.flatMap((r) => (r.id === "castle" ? [] : [r.id]));
  const tiles = parts.map((id): RegionTile => {
    const places = regions.find((r) => r.part === id)?.places ?? [];
    const stops = places.map((p) => p.state);
    const hero = places.findIndex((p) => p.hero);
    const count = (s: PlaceState) => stops.filter((x) => x === s).length;
    const about = `Part ${id}: ${PARTS[id]}, ${REGION_NAMES[id]}`;
    const base = { id, name: REGION_NAMES[id], stops, hero: hero < 0 ? null : hero };
    if (places.length === 0) return { ...base, state: "soon", to: null, description: `${about}, coming soon` };
    const reached = count("unreached") < stops.length;
    const review = count("review");
    return {
      ...base,
      state: !reached ? "unreached" : review > 0 ? "review" : count("mastered") === stops.length ? "mastered" : "open",
      to: href("map", id),
      description: [
        about,
        reached ? `${count("mastered")} of ${stops.length} units mastered` : "not reached yet",
        ...(review > 0 ? [`${review} ${review === 1 ? "needs" : "need"} review`] : []),
        ...(hero < 0 ? [] : ["you are here"]),
      ].join(", "),
    };
  });
  return {
    tiles,
    castle: buildCastle(state, allMastered),
    bubble: buildBubble(state, units, allMastered),
    hero: tiles.find((t) => t.hero !== null)?.id ?? "castle",
  };
}

/** What a map screen shows: the whole world, or one tile close up. */
export type MapView = "world" | TileId;

/** The view for a route: home is wherever the hero is, and a map link that leads nowhere shows the world. */
export function mapView(state: State, units: MapUnit[], [section, place]: string[]): MapView {
  if (section !== "map") return buildWorld(state, units).hero;
  if (place?.toLowerCase() === "castle") return "castle";
  return units.find((u) => u.part === place?.toUpperCase())?.part ?? "world";
}

/**
 * What goes with a view: what the hero says if he's there, or else the way back
 * to him. The castle always has its own invitation.
 */
export function viewPanel(state: State, units: MapUnit[], view: MapView): { bubble: Bubble | null; back: Way | null } {
  const { hero, bubble } = buildWorld(state, units);
  if (view === hero) return { bubble, back: null };
  const back = { name: hero === "castle" ? "Back to the castle" : `Back to Unit ${currentUnit(state, units).id}`, to: href() };
  return { bubble: view === "castle" ? castleBubble(state, false) : null, back };
}

/** Whether a view needs its own link to the mock exam, which is always open: its main button may go somewhere else, such as a waiting review quiz. */
export function needsExamLink(bubble: Bubble | null): boolean {
  return bubble?.button.to !== href("exam");
}

/** The tiles before and after one on the route, for its signposts. */
export function neighbors({ tiles }: World, id: TileId): { before: Way | null; after: Way | null } {
  const at = ROUTE.findIndex((r) => r.id === id);
  const way = (i: number): Way | null => {
    const other = ROUTE[i]?.id;
    if (!other) return null;
    if (other === "castle") return { name: CASTLE_NAME, to: href("map", "castle") };
    const tile = tiles.find((t) => t.id === other)!;
    return { name: tile.name, to: tile.to };
  };
  return { before: way(at - 1), after: way(at + 1) };
}

// ---------- layout ----------

/** Each tile is drawn in a square this wide. */
export const TILE = 120;
export const STOP_RADIUS = 6;
const ROAD_Y = 71;
/** Where the road turns up into the next row, in from the edge of the map. */
const TURN = 22;
const BEND = 28;
const START_X = 16;

export type TileLayout = {
  col: number;
  row: number;
  /** These are measured from the tile's own top left corner. */
  road: Point[];
  stops: Point[];
  /** Middle of the bottom of the tile's building. */
  building: Point;
  label: Box;
};

/** Where things go in the tile at this place on the route, with this many units. */
export function tileLayout(index: number, units: number): TileLayout {
  const { id, col, row } = ROUTE[index]!;
  const before = ROUTE[index - 1];
  const after = ROUTE[index + 1];
  const turn = col === 0 ? TURN : TILE - TURN;
  const side = (other: { col: number }) => (other.col > col ? TILE : 0);
  const fromBelow = before !== undefined && before.row > row;
  const goesUp = after !== undefined && after.row < row;
  const from = !before ? START_X : fromBelow ? turn : side(before);
  const to = !after ? 66 : goesUp ? turn : side(after);
  const way = Math.sign(to - from);
  // The points beside a corner keep it tight, so the stops stay on a straight stretch.
  const road = [
    ...(fromBelow ? [{ x: turn, y: TILE }, { x: turn, y: ROAD_Y + BEND }] : []),
    { x: from, y: ROAD_Y },
    ...(fromBelow ? [{ x: from + way * BEND, y: ROAD_Y }] : []),
    ...(goesUp || !after ? [{ x: to - way * BEND, y: ROAD_Y }] : []),
    { x: to, y: ROAD_Y },
    ...(goesUp ? [{ x: turn, y: ROAD_Y - BEND }, { x: turn, y: 0 }] : []),
    // Up to the castle gate.
    ...(!after ? [{ x: to, y: ROAD_Y - 10 }] : []),
  ];
  const margin = 7;
  const step = (Math.abs(to - from) - 2 * margin) / Math.max(units, 1);
  // Leave the side of the tile that the road goes up or comes in from below clear.
  const clear = (x: number, w: number) => (turn < TILE / 2 ? { x: x + TURN + 12, w: w - TURN - 12 } : { x, w: w - TURN - 12 });
  return {
    col,
    row,
    road,
    stops: Array.from({ length: units }, (_, i) => ({ x: from + way * (margin + (i + 0.5) * step), y: ROAD_Y })),
    building: { x: id === "castle" ? 66 : goesUp ? (turn < TILE / 2 ? 76 : 44) : TILE / 2, y: id === "castle" ? 69 : 56 },
    label: { y: 82, h: 33, ...(fromBelow ? clear(3, TILE - 6) : { x: 3, w: TILE - 6 }) },
  };
}

/** Where the hero's feet go. `stop` is null at the castle. */
export function tileHeroPoint(layout: TileLayout, stop: number | null): Point {
  return stop === null ? { x: 17, y: ROAD_Y + 6 } : { x: layout.stops[stop]!.x, y: ROAD_Y + 3 };
}
