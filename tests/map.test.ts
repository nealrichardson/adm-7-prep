import { describe, expect, it } from "vitest";
import { UNIT_META, type PartId } from "../src/content/units";
import { LESSON_CAP } from "../src/engine/lessons";
import { buildMap, CREATURE, HERO, heroPoint, LANDMARK, MAP_WIDTH, regionLayout, STEP_RADIUS, type Box, type HeroSpot, type Point } from "../src/engine/map";
import { ensureUnits, finishCheck, unitProgress } from "../src/engine/progress";
import { applyResume } from "../src/engine/resumeCode";
import { defaultState, type State, type UnitProgress } from "../src/storage/schema";
import { mkUnit } from "./fixtures";

const card = (i: number) => ({ ...mkUnit(1, ["NC.7.NS.1"]).content.cards[0]!, id: `lesson-${i}` });
const unit = (id: number, part: PartId, lessons = 3) => ({
  id,
  part,
  title: `Title ${id}`,
  content: { cards: Array.from({ length: lessons }, (_, i) => card(i + 1)) },
});
const UNITS = [unit(1, "A"), unit(2, "A"), unit(3, "A"), unit(4, "B", 5), unit(5, "B")];
const ids = (units: { id: number }[]) => units.map((u) => u.id);

function student(currentUnit: number, units: Record<number, Partial<UnitProgress> & { passed?: number }>): State {
  const state = defaultState();
  state.currentUnit = currentUnit;
  for (const [id, { passed = 0, ...rest }] of Object.entries(units)) {
    Object.assign(unitProgress(state, Number(id)), rest);
    for (let i = 1; i <= passed; i++) unitProgress(state, Number(id)).lessons[`lesson-${i}`] = { asked: 3, run: 3, passed: true };
  }
  return state;
}

const placesOf = (state: State, units = UNITS) => buildMap(state, units).regions.flatMap((r) => r.places);
const placeOf = (state: State, id: number, units = UNITS) => placesOf(state, units).find((p) => p.id === id)!;

describe("buildMap", () => {
  it("starts a new student on the first step, before and after their progress is first saved", () => {
    const state = defaultState();
    const check = () => {
      const world = buildMap(state, UNITS);
      expect(world).toMatchObject({ mastered: 0, total: 5 });
      expect(world.regions.map((r) => [r.part, r.name, r.offset, r.hasHero, r.mastered])).toEqual([
        ["A", "Evenshare Meadows", 0, true, false],
        ["B", "Balance Bluffs", 3, false, false],
      ]);
      const places = placesOf(state);
      expect(places.map((p) => p.state)).toEqual(["open", "unreached", "unreached", "unreached", "unreached"]);
      expect(places[0]).toMatchObject({ steps: ["next", "todo", "todo"], hero: { at: "step", index: 0 }, challengeDone: false, status: "0/3 lessons" });
      expect(places[0]!.description).toBe("Unit 1: Title 1, in progress, 0 of 3 lessons passed, you are here");
      expect(places[1]).toMatchObject({ steps: ["todo", "todo", "todo"], hero: null, status: "Not reached yet", description: "Unit 2: Title 2, not reached yet" });
    };
    check();
    ensureUnits(state, ids(UNITS));
    check();
  });

  it("stands the hero on the first lesson not passed", () => {
    const place = placeOf(student(4, { 4: { status: "open", passed: 2 } }), 4);
    expect(place).toMatchObject({ state: "open", steps: ["done", "done", "next", "todo", "todo"], hero: { at: "step", index: 2 }, status: "2/5 lessons" });
    expect(place.description).toBe("Unit 4: Title 4, in progress, 2 of 5 lessons passed, you are here");
  });

  it("keeps the hero on the lesson when a quiz is due partway through", () => {
    const place = placeOf(student(4, { 4: { status: "open", passed: 2, sinceQuiz: LESSON_CAP } }), 4);
    expect(place.hero).toEqual({ at: "step", index: 2 });
  });

  it("waits on the last step for the quiz, then goes to the creature for the unit check", () => {
    const quiz = placeOf(student(4, { 4: { status: "open", passed: 5 } }), 4);
    expect(quiz).toMatchObject({ steps: Array(5).fill("done"), hero: { at: "step", index: 4 }, status: "5/5 lessons" });
    const check = placeOf(student(4, { 4: { status: "open", passed: 5, quizPassed: true } }), 4);
    expect(check).toMatchObject({ hero: { at: "challenge" }, status: "Unit check ready!", challengeDone: false });
    expect(check.description).toBe("Unit 4: Title 4, in progress, 5 of 5 lessons passed, unit check ready, you are here");
  });

  it("moves the hero on after a unit check and says a review quiz is waiting", () => {
    const state = student(1, { 1: { status: "open", passed: 3, quizPassed: true } });
    finishCheck(state, 1, 10, ids(UNITS), "2026-12-29");
    expect(placeOf(state, 1)).toMatchObject({ state: "mastered", challengeDone: true, hero: null, status: "Review quiz waiting" });
    expect(placeOf(state, 1).description).toBe("Unit 1: Title 1, mastered, review quiz waiting");
    expect(placeOf(state, 2).hero).toEqual({ at: "step", index: 0 });
  });

  it("counts every step as done in a unit mastered by testing out", () => {
    const place = placeOf(student(2, { 1: { status: "mastered" }, 2: { status: "open" } }), 1);
    expect(place).toMatchObject({ steps: ["done", "done", "done"], challengeDone: true, status: "Mastered", description: "Unit 1: Title 1, mastered" });
  });

  it("marks a unit that needs review, whether or not the hero is there", () => {
    const units = { 1: { status: "review" as const }, 2: { status: "open" as const } };
    expect(placeOf(student(2, units), 1)).toMatchObject({
      state: "review",
      steps: ["done", "done", "done"],
      hero: null,
      status: "Needs review",
      description: "Unit 1: Title 1, needs review",
    });
    expect(placeOf(student(1, units), 1)).toMatchObject({ hero: { at: "place" }, description: "Unit 1: Title 1, needs review, you are here" });
  });

  it("shows units open before and after the current one without the hero", () => {
    const places = placesOf(student(3, { 1: { status: "open", passed: 1 }, 2: { status: "mastered" }, 3: { status: "open" }, 4: { status: "open", passed: 1 } }));
    expect(places.map((p) => p.state)).toEqual(["open", "mastered", "open", "open", "unreached"]);
    expect(places.map((p) => p.hero !== null)).toEqual([false, false, true, false, false]);
    expect(places[0]!.steps).toEqual(["done", "next", "todo"]);
    expect(places[3]!.description).toBe("Unit 4: Title 4, in progress, 1 of 5 lessons passed");
  });

  it("shows lessons passed in a unit that's still locked, but nothing as next", () => {
    expect(placeOf(student(1, { 1: { status: "open" }, 2: { status: "locked", passed: 1 } }), 2)).toMatchObject({ state: "unreached", steps: ["done", "todo", "todo"] });
  });

  it("lights everything up at the end, when the hero has gone to the castle", () => {
    const state = student(5, Object.fromEntries(UNITS.map((u) => [u.id, { status: "mastered" }])));
    const world = buildMap(state, UNITS);
    expect(world).toMatchObject({ mastered: 5, total: 5 });
    expect(world.regions.every((r) => r.mastered)).toBe(true);
    expect(world.regions.some((r) => r.hasHero)).toBe(false);
    expect(placesOf(state).every((p) => p.hero === null)).toBe(true);
  });

  it("doesn't light up a region with a unit that needs review", () => {
    const state = student(4, { 1: { status: "mastered" }, 2: { status: "review" }, 3: { status: "mastered" }, 4: { status: "open" } });
    expect(buildMap(state, UNITS)).toMatchObject({ mastered: 2, regions: [{ mastered: false }, { mastered: false }] });
  });

  it("maps only the units it's given, and puts the hero on the first if the current one is hidden", () => {
    const world = buildMap(student(1, { 1: { status: "open" } }), UNITS.slice(3));
    expect(world.regions).toMatchObject([{ part: "B", offset: 0, hasHero: true }]);
    expect(world.regions[0]!.places.map((p) => p.hero)).toEqual([{ at: "step", index: 0 }, null]);
    expect(buildMap(defaultState(), [])).toEqual({ regions: [], mastered: 0, total: 0 });
  });

  it("follows a resume code that jumps ahead", () => {
    const state = defaultState();
    ensureUnits(state, ids(UNITS));
    const units = UNITS.map((u) => ({ id: u.id, standards: [] }));
    applyResume(state, { unit: 4, mastered: [1, 3] } as Parameters<typeof applyResume>[1], units, ids(UNITS), "2026-12-29");
    const places = placesOf(state);
    expect(places.map((p) => p.state)).toEqual(["mastered", "open", "mastered", "open", "unreached"]);
    expect(places[3]!.hero).toEqual({ at: "step", index: 0 });
  });

  it("handles 1 to 5 lessons and always has exactly one hero", () => {
    for (let n = 1; n <= 5; n++)
      for (let passed = 0; passed <= n; passed++) {
        const units = [unit(1, "A", n), unit(2, "A")];
        const places = placesOf(student(1, { 1: { status: "open", passed } }), units);
        expect(places[0]!.steps.filter((s) => s === "done")).toHaveLength(passed);
        expect(places[0]!.hero).toEqual({ at: "step", index: Math.min(passed, n - 1) });
        expect(places.filter((p) => p.hero)).toHaveLength(1);
      }
  });

  it("gives all eight parts a different name", () => {
    const { regions } = buildMap(
      defaultState(),
      UNIT_META.map((m) => ({ ...m, content: { cards: [card(1)] } })),
    );
    expect(regions.map((r) => r.part).join("")).toBe("ABCDEFGH");
    expect(new Set(regions.map((r) => r.name)).size).toBe(8);
  });
});

describe("regionLayout", () => {
  /** A drawing that stands on `p`. */
  const standing = (p: Point, { w, h }: { w: number; h: number }): Box => ({ x: p.x - w / 2, y: p.y - h, w, h });
  const overlap = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const inside = (a: Box, height: number) => a.x >= 0 && a.y >= 0 && a.x + a.w <= MAP_WIDTH && a.y + a.h <= height;

  const cases = [0, 1].flatMap((offset) =>
    [1, 2, 3, 4, 5].flatMap((places) => [1, 2, 3, 4, 5].map((lessons) => ({ offset, places, lessons }))),
  );

  it.each(cases)("keeps $places places with $lessons lessons apart and in the frame (offset $offset)", ({ offset, places, lessons }) => {
    const layout = regionLayout(Array<number>(places).fill(lessons), offset);
    const r = STEP_RADIUS;
    const signs = [layout.sign, ...layout.places.map((p) => p.label)];
    const boxes = [
      ...signs,
      ...layout.places.flatMap((p) => [
        standing(p.base, LANDMARK),
        standing(p.creature, CREATURE),
        ...p.steps.map((s) => ({ x: s.x - r, y: s.y - r, w: 2 * r, h: 2 * r })),
      ]),
    ];
    for (const [i, a] of boxes.entries()) {
      expect(inside(a, layout.height)).toBe(true);
      for (const b of boxes.slice(i + 1)) expect(overlap(a, b), JSON.stringify([a, b])).toBe(false);
    }

    // The hero may stand in front of a step or building, but never covers words or a creature.
    for (const p of layout.places) {
      const spots: HeroSpot[] = [...p.steps.map((_, index) => ({ at: "step" as const, index })), { at: "challenge" }, { at: "place" }];
      for (const spot of spots) {
        const hero = standing(heroPoint(p, spot), HERO);
        expect(inside(hero, layout.height)).toBe(true);
        for (const b of [...signs, standing(p.creature, CREATURE)]) expect(overlap(hero, b), JSON.stringify([spot, hero, b])).toBe(false);
      }
    }

    // Tap areas stay at least 44 px high in the narrowest frame (288 px, on a 320 px phone), and don't overlap.
    for (const [i, p] of layout.places.entries()) {
      expect((p.link.h * 288) / MAP_WIDTH).toBeGreaterThanOrEqual(44);
      expect(inside(p.link, layout.height)).toBe(true);
      const next = layout.places[i + 1];
      if (next) expect(overlap(p.link, next.link)).toBe(false);
    }
  });

  it("carries the road from one region into the next", () => {
    for (const offset of [0, 1, 2, 3]) {
      const here = regionLayout([3, 3, 3].slice(offset % 3), offset);
      const next = regionLayout([3], offset + here.places.length);
      expect(next.places[0]!.road[0]!.x).toBe(here.exit.x);
    }
  });
});
