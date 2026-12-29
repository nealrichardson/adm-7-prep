import { describe, expect, it } from "vitest";
import type { Box, HeroSpot, Point } from "../src/engine/map";
import {
  CASTLE_LAYOUT,
  FRAME,
  heroPoint,
  PLACE_BUILDING,
  PLACE_CREATURE,
  PLACE_HERO,
  regionLayout,
  SCENERY,
  standing,
  STONE_RADIUS,
  type RegionLayout,
} from "../src/engine/regionLayout";
import { ROUTE, TILE, tileLayout, type TileId } from "../src/engine/worldMap";

const REGIONS = ROUTE.flatMap((r) => (r.id === "castle" ? [] : [r.id]));
const wholeRoad = (l: RegionLayout): Point[] => [...l.places.flatMap((p) => p.road), ...l.wayOut];
const layout = (id: (typeof REGIONS)[number], places: number, lessons: number) => regionLayout(id, Array<number>(places).fill(lessons));
const entry = (id: TileId) => (id === "castle" ? CASTLE_LAYOUT.road[0]! : wholeRoad(layout(id, 3, 3))[0]!);
const exit = (id: TileId) => (id === "castle" ? CASTLE_LAYOUT.road.at(-1)! : wholeRoad(layout(id, 3, 3)).at(-1)!);
const side = ({ x, y }: Point) => (x === 0 ? "left" : x === FRAME.w ? "right" : y === 0 ? "top" : y === FRAME.h ? "bottom" : "inside");

describe("the road through each region", () => {
  it("comes in and goes out on the same sides as on the world map", () => {
    expect(ROUTE.map(({ id }) => [id, side(entry(id)), side(exit(id))])).toEqual([
      ["A", "inside", "right"],
      ["B", "left", "right"],
      ["C", "left", "top"],
      ["D", "bottom", "left"],
      ["E", "right", "left"],
      ["F", "right", "top"],
      ["G", "bottom", "right"],
      ["H", "left", "right"],
      ["castle", "left", "inside"],
    ]);
    // It starts at the left.
    expect(entry("A").x).toBeLessThan(FRAME.w / 4);
    expect(regionLayout("A", [3]).start).toEqual(entry("A"));
    expect(regionLayout("B", [3]).start).toBeNull();
  });

  it("meets the next region's road when the close-ups are put side by side, and matches the tiles", () => {
    for (const [i, here] of ROUTE.entries()) {
      const next = ROUTE[i + 1];
      if (!next) continue;
      const out = exit(here.id);
      const into = entry(next.id);
      expect(here.col * FRAME.w + out.x).toBeCloseTo(next.col * FRAME.w + into.x);
      expect(here.row * FRAME.h + out.y).toBeCloseTo(next.row * FRAME.h + into.y);
      const tile = tileLayout(i, 3).road.at(-1)!;
      expect(out.x / FRAME.w).toBeCloseTo(tile.x / TILE);
      expect(out.y / FRAME.h).toBeCloseTo(tile.y / TILE);
    }
  });

  it("goes out at the same point however many places there are", () => {
    for (const id of REGIONS)
      for (let places = 1; places <= 5; places++) {
        const road = wholeRoad(layout(id, places, 3));
        expect(road[0]).toEqual(entry(id));
        expect(road.at(-1)).toEqual(exit(id));
      }
  });
});

const overlap = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const inside = (b: Box) => b.x >= 0 && b.y >= 0 && b.x + b.w <= FRAME.w && b.y + b.h <= FRAME.h;
const around = (p: Point, r: number): Box => ({ x: p.x - r, y: p.y - r, w: 2 * r, h: 2 * r });
/** Which way round three points go. */
const turn = (a: Point, b: Point, c: Point) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
const cross = (a: Point, b: Point, c: Point, d: Point) => turn(a, b, c) * turn(a, b, d) < 0 && turn(c, d, a) * turn(c, d, b) < 0;

const cases = REGIONS.flatMap((id) => [1, 2, 3, 4, 5].flatMap((places) => [1, 2, 3, 4, 5].map((lessons) => ({ id, places, lessons }))));

describe("regionLayout", () => {
  it.each(cases)("fits region $id with $places places of $lessons lessons", ({ id, places, lessons }) => {
    const l = layout(id, places, lessons);
    expect(l.places).toHaveLength(places);
    const signs = [l.after, ...(l.before ? [l.before] : [])];
    expect(l.before === null).toBe(id === "A");
    const words = [...signs, ...l.places.map((p) => p.label)];
    const creatures = l.places.map((p) => standing(p.creature, PLACE_CREATURE));
    const stones = l.places.flatMap((p) => p.stones.map((s) => around(s, STONE_RADIUS)));
    const things = [...words, ...l.places.map((p) => standing(p.building, PLACE_BUILDING)), ...creatures, ...stones];
    for (const [i, a] of things.entries()) {
      expect(inside(a), JSON.stringify(a)).toBe(true);
      for (const b of things.slice(i + 1)) expect(overlap(a, b), JSON.stringify([a, b])).toBe(false);
    }

    for (const p of l.places) {
      expect(p.stones).toHaveLength(lessons);
      const spots: HeroSpot[] = [...p.stones.map((_, index) => ({ at: "step" as const, index })), { at: "challenge" }, { at: "place" }];
      for (const spot of spots) {
        const hero = standing(heroPoint(p, spot), PLACE_HERO);
        expect(inside(hero), JSON.stringify([spot, hero])).toBe(true);
        for (const w of words) expect(overlap(hero, w), JSON.stringify([spot, hero, w])).toBe(false);
      }
      expect(overlap(standing(p.challenge, PLACE_HERO), standing(p.creature, PLACE_CREATURE))).toBe(false);
    }

    // Links: big enough on a 320 px phone, inside, and apart.
    const links = [...l.places.map((p) => p.link), ...signs];
    for (const [i, a] of links.entries()) {
      expect(inside(a)).toBe(true);
      expect((Math.min(a.w, a.h) * 320) / FRAME.w).toBeGreaterThanOrEqual(44);
      for (const b of links.slice(i + 1)) expect(overlap(a, b), JSON.stringify([a, b])).toBe(false);
    }

    for (const s of l.scenery) for (const t of [...words, ...creatures, ...l.places.map((p) => standing(p.building, PLACE_BUILDING))]) expect(overlap(standing(s, SCENERY), t)).toBe(false);
  });

  it.each(cases)("puts region $id's $lessons stones in order along the road to each of $places places", ({ id, places, lessons }) => {
    const l = layout(id, places, lessons);
    for (const [i, p] of l.places.entries()) {
      if (i > 0) expect(Math.hypot(p.road[0]!.x - l.places[i - 1]!.road.at(-1)!.x, p.road[0]!.y - l.places[i - 1]!.road.at(-1)!.y)).toBeLessThan(1);
      const nearest = (q: Point) => {
        const d = p.road.map((r) => Math.hypot(r.x - q.x, r.y - q.y));
        const best = Math.min(...d);
        expect(best).toBeLessThan(8);
        return d.indexOf(best);
      };
      const order = [...p.stones, p.creature].map(nearest);
      expect(order).toEqual([...order].sort((a, b) => a - b));
      // The road reaches the building.
      const end = p.road.at(-1)!;
      expect(Math.abs(end.x - p.building.x)).toBeLessThan(40);
      expect(Math.abs(end.y - p.building.y)).toBeLessThan(60);
    }
  });

  it("never crosses its own road or leaves the frame", () => {
    for (const id of REGIONS)
      for (let places = 1; places <= 5; places++) {
        const road = wholeRoad(layout(id, places, 5));
        for (const p of road) expect(p.x >= 0 && p.x <= FRAME.w && p.y >= 0 && p.y <= FRAME.h).toBe(true);
        for (let i = 1; i < road.length; i++)
          for (let k = i + 2; k < road.length; k++) if (cross(road[i - 1]!, road[i]!, road[k - 1]!, road[k]!)) expect.fail(`${id} with ${places} places crosses`);
      }
  });

  it("handles places with different numbers of lessons", () => {
    expect(regionLayout("C", [1, 5, 2]).places.map((p) => p.stones.length)).toEqual([1, 5, 2]);
  });
});
