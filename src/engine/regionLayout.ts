/**
 * Where everything goes when one tile of the world map is seen close up. The
 * road comes in and goes out where it does on the tile (worldMap.ts), so the
 * close-ups would fit together edge to edge. In between it winds up and down
 * past each unit's place, with the unit's lessons as stones on the way there.
 */
import type { Box, HeroSpot, Point } from "./map";
import { ROUTE, TILE, tileLayout, type TileId } from "./worldMap";

/** The frame, about one unit per pixel on a phone. */
export const FRAME: { w: number; h: number } = { w: 360, h: 450 };
/** Sizes of the drawings, which stand on their bottom middle. */
export const PLACE_BUILDING = { w: 58, h: 48 };
export const PLACE_CREATURE = { w: 26, h: 25 };
export const PLACE_HERO = { w: 24, h: 36 };
export const STONE_RADIUS = 8;
export const SCENERY = { w: 24, h: 30 };

export type PlaceLayout = {
  /** The road from the last place to this one. */
  road: Point[];
  /** Middles of the lessons' stones, in order. */
  stones: Point[];
  /** Where the creature's feet are. */
  creature: Point;
  /** Middle of the building's bottom edge. */
  building: Point;
  label: Box;
  /** The whole area to tap: building and label. */
  link: Box;
  /** Where the hero stands to face the creature, and once he's inside. */
  challenge: Point;
  inside: Point;
};

export type RegionLayout = {
  places: PlaceLayout[];
  /** From the last place to the edge of the frame. */
  wayOut: Point[];
  /** Signposts to the regions before and after. The first region has a starting point instead. */
  before: Box | null;
  after: Box;
  start: Point | null;
  scenery: Point[];
};

const SCALE = { x: FRAME.w / TILE, y: FRAME.h / TILE };
/** The road turns at these heights, under the upper row of buildings and behind the lower one. */
const UPPER = 112;
const LOWER = 336;
/** Middle of the first or last stretch of road, in from the side it starts or ends on. */
const EDGE = 16;
const SIGN = { w: 76, h: 50 };
/** How far in the second stretch of road must be to clear a signpost beside the first. */
const CLEAR = 96;
const LABEL = { w: 102, h: 50 };

/** Where the road meets the edge of the close-up: the tile's own road, scaled up. */
function roadEnds(id: TileId): { entry: Point; exit: Point } {
  const { road } = tileLayout(
    ROUTE.findIndex((r) => r.id === id),
    1,
  );
  const scale = (p: Point) => ({ x: p.x * SCALE.x, y: p.y * SCALE.y });
  return { entry: scale(road[0]!), exit: scale(road.at(-1)!) };
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const between = (a: Point, b: Point, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** Rounds the corners and gives long straight stretches a slight wave, as many short steps. */
function wander(corners: Point[]): Point[] {
  const out: Point[] = [corners[0]!];
  let from = corners[0]!;
  for (let i = 1; i < corners.length; i++) {
    const corner = corners[i]!;
    const next = corners[i + 1];
    const turn = next ? Math.min(24, distance(corners[i - 1]!, corner) / 2, distance(corner, next) / 2) : 0;
    const to = between(corner, corners[i - 1]!, turn / distance(corner, corners[i - 1]!));
    const length = distance(from, to);
    const steps = Math.max(1, Math.ceil(length / 6));
    const wave = length > 70 ? 4 : 0;
    for (let k = 1; k <= steps; k++) {
      const p = between(from, to, k / steps);
      const side = wave * Math.sin((k / steps) * 2 * Math.PI);
      out.push({ x: p.x + (side * (to.y - from.y)) / (length || 1), y: p.y - (side * (to.x - from.x)) / (length || 1) });
    }
    if (next) {
      const after = between(corner, next, turn / distance(corner, next));
      for (let k = 1; k <= 6; k++) out.push(between(between(to, corner, k / 6), between(corner, after, k / 6), k / 6));
      from = after;
    }
  }
  return out;
}

/** Side by side with these middles if there's room, or else pushed apart, from `min` to `max`. */
function spread(middles: number[], min: number, max: number): number[] {
  const gap = 4;
  const lefts = middles.map((m) => m - LABEL.w / 2);
  for (let i = 0; i < lefts.length; i++) lefts[i] = Math.max(lefts[i]!, i > 0 ? lefts[i - 1]! + LABEL.w + gap : min);
  for (let i = lefts.length - 1; i >= 0; i--) lefts[i] = Math.min(lefts[i]!, (i < lefts.length - 1 ? lefts[i + 1]! - gap : max) - LABEL.w);
  return lefts;
}

const union = (a: Box, b: Box): Box => {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
};
/** What a drawing of this size covers when it stands on `p`. */
export const standing = (p: Point, { w, h }: { w: number; h: number }): Box => ({ x: p.x - w / 2, y: p.y - h, w, h });
const overlap = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** `lessonCounts` has one entry per place, and at least one. */
export function regionLayout(id: Exclude<TileId, "castle">, lessonCounts: number[]): RegionLayout {
  const ends = roadEnds(id);
  // Work out the ones that go left as if they went right, then turn them over.
  const flipped = ends.entry.x === FRAME.w || ends.exit.x === 0;
  const flip = (p: Point): Point => (flipped ? { ...p, x: FRAME.w - p.x } : p);
  const flipBox = (b: Box): Box => (flipped ? { ...b, x: FRAME.w - b.x - b.w } : b);
  const first = ROUTE[0]!.id === id;
  const exit = flip(ends.exit);
  const entry = first ? { x: 28, y: ends.entry.y } : flip(ends.entry);
  const upward = entry.y === FRAME.h;
  const out = exit.y === 0;

  // Places take turns in the upper and lower rows, with a stretch of road up or down between them.
  // To leave by the top the road must finish in the lower row, so an odd one out goes beside the way up.
  const count = lessonCounts.length;
  const beside = out && count % 2 === 1;
  const inRows = beside ? count - 1 : count;
  // A place on its own goes in the middle of the lower row, so the road still winds.
  const alone = count === 1 && !out;
  const bends = alone ? 3 : inRows;
  const from = upward ? entry.x : first ? entry.x : EDGE;
  const to = out ? exit.x : FRAME.w - EDGE;
  // Leave room for the signposts next to the first and last stretches.
  const start = bends > 1 && !upward ? Math.max(from + (to - from) / bends, CLEAR) : from + (to - from) / bends;
  const end = bends > 1 && !out ? Math.min(to - (to - from) / bends, FRAME.w - CLEAR) : to - (to - from) / bends;
  const lanes = [from, ...Array.from({ length: Math.max(bends - 1, 0) }, (_, i) => (bends > 2 ? start + ((end - start) * i) / (bends - 2) : (from + to) / 2)), to];
  const upper = (i: number) => i % 2 === 0;
  const rowY = (i: number) => (upper(i) ? UPPER : LOWER);

  const corners = [
    entry,
    ...(upward || first ? [] : [{ x: from, y: entry.y }]),
    ...Array.from({ length: bends }, (_, i) => [
      { x: lanes[i]!, y: rowY(i) },
      { x: lanes[i + 1]!, y: rowY(i) },
    ]).flat(),
    ...(out ? (bends === 0 ? [{ x: to, y: entry.y }] : []) : [{ x: to, y: exit.y }]),
    exit,
  ];
  const road = wander(corners);
  const along = road.reduce<number[]>((sum, p, i) => [...sum, i === 0 ? 0 : sum[i - 1]! + distance(p, road[i - 1]!)], []);
  const at = (d: number): Point => {
    const i = Math.max(
      1,
      along.findIndex((a) => a >= d),
    );
    return between(road[i - 1]!, road[i]!, (d - along[i - 1]!) / (along[i]! - along[i - 1]!));
  };

  const beforeBox: Box | null = first
    ? null
    : upward
      ? { x: 20, y: FRAME.h - SIGN.h - 4, ...SIGN }
      : { x: 3, y: entry.y + 13, ...SIGN };
  const afterBox: Box = out
    ? { x: exit.x - SIGN.w / 2 + 6, y: 4, ...SIGN }
    : { x: FRAME.w - SIGN.w - 3, y: upper(bends - 1) ? exit.y + 13 : exit.y - 13 - SIGN.h, ...SIGN };

  const middles = Array.from({ length: bends }, (_, i) => (lanes[i]! + lanes[i + 1]!) / 2);
  const upperX = spread(alone ? [] : middles.filter((_, i) => upper(i)), 4, out ? afterBox.x - 4 : FRAME.w - 4);
  const lowerX = spread(middles.filter((_, i) => !upper(i)), upward ? beforeBox!.x + SIGN.w + 4 : 4, FRAME.w - 4);

  let last = 0;
  const places = lessonCounts.map((lessons, n): PlaceLayout => {
    const isBeside = n >= inRows;
    const i = alone ? 1 : n;
    const spot = isBeside ? { x: to, y: 180 } : { x: middles[i]!, y: rowY(i) };
    const near = road.reduce((best, p, k) => (along[k]! > last && distance(p, spot) < distance(road[best]!, spot) ? k : best), road.length - 1);
    const here = along[near]!;
    const creatureAt = here - (isBeside ? 46 : 50);
    const lastStone = creatureAt - (isBeside ? 23 : 40);
    const firstStone = last + (n > 0 ? (isBeside ? 38 : 44) : upward ? 63 : 14);
    const gap = (lastStone - firstStone) / Math.max(lessons - 1, 1);
    const stones = Array.from({ length: lessons }, (_, k) => at(lessons === 1 ? (firstStone + lastStone) / 2 : firstStone + k * gap));

    const building = isBeside ? { x: to + 34, y: 178 } : { x: spot.x, y: upper(i) ? UPPER - 10 : LOWER + 48 };
    const label: Box = isBeside
      ? { x: FRAME.w - 4 - LABEL.w, y: 72, ...LABEL }
      : upper(i)
        ? { x: upperX[i / 2]!, y: 4, ...LABEL }
        : { x: lowerX[(i - 1) / 2]!, y: LOWER + 52, ...LABEL };
    const c = at(creatureAt);
    const creature = { x: c.x, y: c.y + 6 };
    const level = Math.abs(at(creatureAt + 2).y - at(creatureAt - 2).y) < 2;
    // Behind the creature on a level road, or down the road if that's off the edge; otherwise next to it.
    const challenge = level
      ? creature.x - 27 < 14
        ? { x: 14, y: creature.y + 38 }
        : { x: creature.x - 27, y: creature.y }
      : { x: creature.x + (isBeside ? -27 : 27), y: creature.y };
    const inside = isBeside ? { x: to - 2, y: 196 } : upper(i) ? { x: spot.x, y: UPPER + 26 } : { x: spot.x + 42, y: building.y };

    const stretch = road.filter((_, k) => along[k]! >= last && along[k]! <= here);
    last = here;
    return {
      road: stretch.map(flip),
      stones: stones.map(flip),
      creature: flip(creature),
      building: flip(building),
      label: flipBox(label),
      link: flipBox(union(label, standing(building, PLACE_BUILDING))),
      challenge: flip(challenge),
      inside: flip(inside),
    };
  });

  const layout = {
    places,
    wayOut: road.filter((_, k) => along[k]! >= last).map(flip),
    before: beforeBox && flipBox(beforeBox),
    after: flipBox(afterBox),
    start: first ? flip(entry) : null,
  };
  return { ...layout, scenery: findRoom(layout) };
}

/** Spots for trees and such, clear of everything else. */
function findRoom(layout: Omit<RegionLayout, "scenery">): Point[] {
  const taken = [
    layout.after,
    ...(layout.before ? [layout.before] : []),
    ...layout.places.flatMap((p) => [p.label, standing(p.building, PLACE_BUILDING), standing(p.creature, PLACE_CREATURE)]),
  ];
  const road = [...layout.places.flatMap((p) => p.road), ...layout.wayOut];
  const spots: Point[] = [];
  for (let row = 0; row < 7; row++)
    for (let col = 0; col < 9; col++) {
      // Scattered rather than lined up.
      const p = { x: 16 + col * 41 + ((row * 17 + col * 7) % 23) - 6, y: 84 + row * 58 + ((col * 23 + row * 11) % 31) };
      if ((row * 2 + col) % 3 === 0) continue;
      const box = standing(p, SCENERY);
      if (box.x < 2 || box.x + box.w > FRAME.w - 2 || p.y > FRAME.h - 4) continue;
      if (taken.some((t) => overlap(box, t))) continue;
      // 11 is a little more than half the width of the road.
      if (road.some((r) => overlap(box, { x: r.x - 11, y: r.y - 11, w: 22, h: 22 }))) continue;
      spots.push(p);
    }
  return spots;
}

/** Where the hero's feet go. */
export function heroPoint(place: PlaceLayout, spot: HeroSpot): Point {
  if (spot.at === "challenge") return place.challenge;
  if (spot.at === "place") return place.inside;
  const stone = place.stones[spot.index]!;
  return { x: stone.x, y: stone.y + 3 };
}

/** The castle has the whole frame to itself. */
export const CASTLE_LAYOUT = {
  road: wander([roadEnds("castle").entry, { x: 40, y: roadEnds("castle").entry.y }, { x: 58, y: 336 }, { x: 212, y: 344 }, { x: 212, y: 290 }]),
  castle: { x: 212, y: 296 },
  scale: 2.5,
  hero: { x: 122, y: 350 },
  before: { x: 3, y: 200, ...SIGN } satisfies Box,
};
