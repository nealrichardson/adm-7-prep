import { describe, expect, it } from "vitest";
import type { PartId } from "../src/content/units";
import { EXAM_PASS_PERCENT, examPercent } from "../src/engine/exam";
import type { Box } from "../src/engine/map";
import { PLACE_HERO as HERO } from "../src/engine/regionLayout";
import { nextStep } from "../src/engine/nextStep";
import { unitProgress } from "../src/engine/progress";
import {
  bestExamPercent,
  buildWorld,
  mapView,
  neighbors,
  ROUTE,
  STOP_RADIUS,
  TILE,
  tileHeroPoint,
  tileLayout,
  needsExamLink,
  viewPanel,
} from "../src/engine/worldMap";
import { defaultState, type ExamRecord, type State, type UnitProgress } from "../src/storage/schema";
import { mkUnit } from "./fixtures";

const card = mkUnit(1, ["NC.7.NS.1"]).content.cards[0]!;
const unit = (id: number, part: PartId, lessons = 3) => ({
  id,
  part,
  title: `Title ${id}`,
  mapTitle: `Short ${id}`,
  content: { cards: Array.from({ length: lessons }, (_, i) => ({ ...card, id: `lesson-${i + 1}` })) },
});
/** Two units in each Part: 1 and 2 in A, 3 and 4 in B, and so on. */
const PART_IDS = "ABCDEFGH".split("") as PartId[];
const UNITS = PART_IDS.flatMap((p, i) => [unit(2 * i + 1, p), unit(2 * i + 2, p)]);

function student(currentUnit: number, units: Record<number, Partial<UnitProgress> & { passed?: number }>, exams: ExamRecord[] = []): State {
  const state = defaultState();
  state.currentUnit = currentUnit;
  state.exams = exams;
  for (const [id, { passed = 0, ...rest }] of Object.entries(units)) {
    Object.assign(unitProgress(state, Number(id)), rest);
    for (let i = 1; i <= passed; i++) unitProgress(state, Number(id)).lessons[`lesson-${i}`] = { asked: 3, run: 3, passed: true };
  }
  return state;
}
/** Everything before `n` mastered, `n` under way. */
const reached = (n: number, x: Partial<UnitProgress> & { passed?: number } = {}) =>
  student(n, { ...Object.fromEntries(UNITS.filter((u) => u.id < n).map((u) => [u.id, { status: "mastered" as const }])), [n]: { status: "open", ...x } });
const finished = (exams: ExamRecord[] = []) => {
  const state = reached(17);
  state.currentUnit = 16;
  state.exams = exams;
  return state;
};
const exam = (score: number, total = 45): ExamRecord => ({ date: "2026-12-29", score, byStandard: { "NC.7.EE.1": [score, total] } });
const taking = (state: State): State => {
  state.exam = { started: "2026-12-29", finished: null, parts: { 1: ["x"], 2: [] }, part: 1, at: 0, answers: {}, seconds: 0 };
  return state;
};
const tile = (state: State, id: PartId, units = UNITS) => buildWorld(state, units).tiles.find((t) => t.id === id)!;

describe("the route", () => {
  it("starts bottom left, winds up, and ends at the castle in the top right", () => {
    // Columns from the left and rows from the top, both from 0.
    expect(ROUTE.map((r) => [r.id, r.col, r.row])).toEqual([
      ["A", 0, 2],
      ["B", 1, 2],
      ["C", 2, 2],
      ["D", 2, 1],
      ["E", 1, 1],
      ["F", 0, 1],
      ["G", 0, 0],
      ["H", 1, 0],
      ["castle", 2, 0],
    ]);
  });

  it("only moves to a tile that touches the last one, and the road joins up there", () => {
    for (const [i, here] of ROUTE.entries()) {
      const next = ROUTE[i + 1];
      if (!next) continue;
      expect(Math.abs(next.col - here.col) + Math.abs(next.row - here.row)).toBe(1);
      const end = tileLayout(i, 3).road.at(-1)!;
      const start = tileLayout(i + 1, 3).road[0]!;
      expect([here.col * TILE + end.x, here.row * TILE + end.y]).toEqual([next.col * TILE + start.x, next.row * TILE + start.y]);
    }
  });
});

describe("buildWorld", () => {
  it("starts a new student in the first tile, with the castle open from day one", () => {
    const world = buildWorld(defaultState(), UNITS);
    expect(world.hero).toBe("A");
    expect(world.tiles.map((t) => t.state)).toEqual(["open", ...Array<string>(7).fill("unreached")]);
    expect(world.tiles[0]).toMatchObject({
      stops: ["open", "unreached"],
      hero: 0,
      to: "#/map/A",
      description: "Part A: Number & ratio review, Evenshare Meadows, 0 of 2 units mastered, you are here",
    });
    expect(world.tiles[1]!.description).toBe("Part B: Expressions & equations, Balance Bluffs, not reached yet");
    expect(world.castle).toEqual({
      state: "waiting",
      hero: false,
      status: "Mock exam",
      to: "#/map/castle",
      description: `Castle Quibble, the mock exam, score ${EXAM_PASS_PERCENT}% to beat King Quibble, open any time`,
    });
    expect(world.bubble).toEqual({
      eyebrow: "You're on",
      title: "Unit 1: Title 1",
      detail: "0 of 3 lessons",
      button: { label: "Start lesson 1", to: "#/unit/1/lesson/1" },
    });
  });

  it("puts the hero at the current unit's stop, in exactly one place", () => {
    for (const u of UNITS) {
      const world = buildWorld(reached(u.id), UNITS);
      expect(world.hero).toBe(u.part);
      expect(world.castle.hero).toBe(false);
      expect(world.tiles.filter((t) => t.hero !== null).map((t) => [t.id, t.hero])).toEqual([[u.part, (u.id - 1) % 2]]);
    }
  });

  it("marks a tile as mastered only when every unit is, and as needing review if any does", () => {
    const state = student(5, { 1: { status: "mastered" }, 2: { status: "mastered" }, 3: { status: "mastered" }, 4: { status: "review" }, 5: { status: "open" } });
    expect(tile(state, "A")).toMatchObject({ state: "mastered", description: "Part A: Number & ratio review, Evenshare Meadows, 2 of 2 units mastered" });
    expect(tile(state, "B")).toMatchObject({
      state: "review",
      stops: ["mastered", "review"],
      description: "Part B: Expressions & equations, Balance Bluffs, 1 of 2 units mastered, 1 needs review",
    });
    state.units[3]!.status = "review";
    expect(tile(state, "B").description).toContain("0 of 2 units mastered, 2 need review");
  });

  it("keeps the place of a Part with no units to show, without a link", () => {
    const world = buildWorld(defaultState(), UNITS.filter((u) => u.part !== "A" && u.part !== "D"));
    expect(world.tiles.map((t) => t.id).join("")).toBe("ABCDEFGH");
    expect(world.hero).toBe("B");
    expect(world.tiles[3]).toMatchObject({ state: "soon", stops: [], hero: null, to: null });
    expect(world.tiles[3]!.description).toBe("Part D: Geometry (grade 7), Compass Canyon, coming soon");
    expect(world.bubble.title).toBe("Unit 3: Title 3");
  });

  it("sends the hero to the castle once every unit he can see is mastered", () => {
    const world = buildWorld(finished(), UNITS);
    expect(world).toMatchObject({ hero: "castle", castle: { hero: true, state: "waiting" } });
    expect(world.tiles.every((t) => t.hero === null && t.state === "mastered")).toBe(true);
    expect(world.castle.description).toMatch(/you are here$/);
    expect(world.bubble).toEqual({
      eyebrow: "Every unit mastered!",
      title: "Time to face King Quibble",
      detail: "Score 90% on the mock exam to beat him.",
      button: { label: "Take the mock exam", to: "#/exam" },
    });
    // Not while one needs review.
    const state = finished();
    state.units[3]!.status = "review";
    expect(buildWorld(state, UNITS).hero).toBe("H");
  });
});

describe("the bubble", () => {
  const bubble = (state: State) => buildWorld(state, UNITS).bubble;

  it("leads to the unit's next step", () => {
    const lesson = reached(4, { passed: 1 });
    lesson.units[4]!.lessons["lesson-2"] = { asked: 1, run: 1, passed: false };
    for (const [state, label, to, detail] of [
      [lesson, "Continue lesson 2", "#/unit/4/lesson/2", "1 of 3 lessons"],
      [reached(4, { passed: 3 }), "Take a quiz", "#/unit/4/practice", "3 of 3 lessons"],
      [reached(4, { passed: 3, quizPassed: true }), "Take the unit check", "#/unit/4/check", "3 of 3 lessons"],
      [reached(4, { status: "review" }), "Review practice", "#/unit/4/practice", "Needs review"],
      [reached(4, { status: "mastered" }), "Keep practicing", "#/unit/4/practice", "Mastered"],
    ] as const) {
      expect(bubble(state)).toEqual({ eyebrow: "You're on", title: "Unit 4: Title 4", detail, button: { label, to } });
      expect(bubble(state).button).toEqual(nextStep(state, UNITS[3]!));
    }
  });

  it("offers a waiting review quiz first, even at the castle, but not for a unit that's hidden", () => {
    const state = reached(4);
    state.pendingReview = 3;
    expect(bubble(state)).toMatchObject({ title: "Unit 4: Title 4", button: { label: "Take your review quiz", to: "#/review/3" } });
    state.pendingReview = 99;
    expect(bubble(state).button.label).toBe("Start lesson 1");
    const done = finished();
    done.pendingReview = 16;
    expect(bubble(done)).toMatchObject({ title: "Time to face King Quibble", button: { label: "Take your review quiz", to: "#/review/16" } });
  });

  it("knows how the exam is going once the hero is at the castle", () => {
    expect(bubble(finished([exam(20), exam(30), exam(25)])).detail).toBe("Score 90% on the mock exam to beat him. Your best so far is 67%.");
    expect(bubble(taking(finished())).button).toEqual({ label: "Keep going on your exam", to: "#/exam" });
    expect(bubble(finished([exam(45)]))).toMatchObject({
      title: "You beat King Quibble!",
      detail: "Your best score is 100%. Another exam is good practice.",
      button: { label: "Take a practice exam", to: "#/exam" },
    });
    expect(bubble(taking(finished([exam(45)]))).button.label).toBe("Keep going on your exam");
  });
});

describe("the castle", () => {
  const castle = (exams: ExamRecord[], going = false) => {
    const state = student(1, { 1: { status: "open" } }, exams);
    return buildWorld(going ? taking(state) : state, UNITS).castle;
  };

  it("is beaten exactly when the score shown is 90% or more", () => {
    for (let total = 1; total <= 45; total++)
      for (let score = 0; score <= total; score++) {
        const record = exam(score, total);
        const { state, status } = castle([record]);
        expect(state).toBe(examPercent(record) >= 90 ? "beaten" : "waiting");
        expect(status).toContain(`${examPercent(record)}%`);
      }
    // The closest scores on a full exam, then on ones that round to 90 and 89.
    expect(castle([exam(40)])).toMatchObject({ state: "waiting", status: "Best so far: 89%" });
    expect(castle([exam(41)])).toMatchObject({ state: "beaten", status: "Beaten! 91%" });
    expect(castle([exam(34, 38)])).toMatchObject({ state: "waiting", status: "Best so far: 89%" });
    expect(castle([exam(17, 19)])).toMatchObject({ state: "waiting", status: "Best so far: 89%" });
    expect(castle([exam(895, 1000)])).toMatchObject({ state: "beaten", status: "Beaten! 90%" });
    expect(castle([exam(894, 1000)])).toMatchObject({ state: "waiting", status: "Best so far: 89%" });
  });

  it("shows the best score, and stays beaten after a worse exam", () => {
    expect(bestExamPercent(defaultState())).toBeNull();
    expect(castle([exam(30), exam(20)]).status).toBe("Best so far: 67%");
    expect(castle([exam(45), exam(20)])).toMatchObject({ state: "beaten", status: "Beaten! 100%" });
    expect(castle([exam(45)]).description).toBe("Castle Quibble, the mock exam, King Quibble beaten, best score 100%, take another practice exam any time");
  });

  it("says when an exam is in progress, but not for one that's finished", () => {
    expect(castle([exam(20)], true)).toMatchObject({ state: "exam", status: "Exam in progress" });
    expect(castle([exam(20)], true).description).toBe(
      "Castle Quibble, the mock exam, score 90% to beat King Quibble, best score 44%, exam in progress, pick up where you left off",
    );
    expect(castle([exam(45)], true)).toMatchObject({ state: "beaten", status: "Exam in progress" });
    const state = taking(defaultState());
    state.exam!.finished = "2026-12-29";
    expect(buildWorld(state, UNITS).castle.state).toBe("waiting");
  });
});

describe("mapView", () => {
  const home = (state: State, units = UNITS) => mapView(state, units, []);

  it("opens home wherever the hero is", () => {
    expect(home(defaultState())).toBe("A");
    expect(home(reached(8))).toBe("D");
    expect(home(reached(8, { status: "mastered" }))).toBe("D");
    expect(home(reached(8, { status: "review" }))).toBe("D");
    expect(home(finished())).toBe("castle");
    // Units that are hidden: the first one he can see.
    expect(home(defaultState(), UNITS.slice(4))).toBe("C");
  });

  it("reads map links, and shows the world for ones that lead nowhere", () => {
    const view = (place?: string, units = UNITS) => mapView(reached(8), units, place === undefined ? ["map"] : ["map", place]);
    expect(view()).toBe("world");
    expect(view("B")).toBe("B");
    expect(view("b")).toBe("B");
    expect(view("castle")).toBe("castle");
    expect(view("Castle")).toBe("castle");
    for (const bad of ["", "Z", "AB", "1", "world"]) expect(view(bad)).toBe("world");
    expect(view("B", UNITS.filter((u) => u.part !== "B"))).toBe("world");
  });
});

describe("viewPanel", () => {
  it("has the hero's bubble where he is, and the way back everywhere else", () => {
    const state = reached(8);
    expect(viewPanel(state, UNITS, "D")).toEqual({ bubble: buildWorld(state, UNITS).bubble, back: null });
    for (const view of ["A", "H", "world"] as const) expect(viewPanel(state, UNITS, view)).toEqual({ bubble: null, back: { name: "Back to Unit 8", to: "#/" } });
    expect(viewPanel(finished(), UNITS, "A").back).toEqual({ name: "Back to the castle", to: "#/" });
  });

  it("always invites the student into the castle, even with a review quiz waiting", () => {
    const state = reached(8);
    state.pendingReview = 7;
    expect(viewPanel(state, UNITS, "castle")).toEqual({
      bubble: {
        eyebrow: "Mock exam, open any time",
        title: "Can you beat King Quibble?",
        detail: "Score 90% on the mock exam to beat him.",
        button: { label: "Take the mock exam", to: "#/exam" },
      },
      back: { name: "Back to Unit 8", to: "#/" },
    });
    state.exams = [exam(45)];
    expect(viewPanel(taking(state), UNITS, "castle").bubble).toMatchObject({ title: "You beat King Quibble!", button: { label: "Keep going on your exam" } });
    // Once he's there, the review quiz comes first, and there's nowhere to go back to.
    const done = finished();
    done.pendingReview = 16;
    expect(viewPanel(done, UNITS, "castle")).toMatchObject({ bubble: { eyebrow: "Every unit mastered!", button: { to: "#/review/16" } }, back: null });
  });
});

describe("needsExamLink", () => {
  it("keeps the exam within reach when a review quiz is waiting at the castle", () => {
    const done = finished();
    expect(needsExamLink(viewPanel(done, UNITS, "castle").bubble)).toBe(false); // the button goes there
    done.pendingReview = 16; // as it is right after the last unit check
    expect(needsExamLink(viewPanel(done, UNITS, "castle").bubble)).toBe(true);
  });

  it("is true in a region, where the button is for the unit", () => {
    expect(needsExamLink(viewPanel(reached(8), UNITS, "D").bubble)).toBe(true);
    expect(needsExamLink(null)).toBe(true);
  });
});

describe("neighbors", () => {
  it("follows the route from the first region to the castle", () => {
    const world = buildWorld(defaultState(), UNITS);
    expect(neighbors(world, "A")).toEqual({ before: null, after: { name: "Balance Bluffs", to: "#/map/B" } });
    expect(neighbors(world, "D")).toEqual({ before: { name: "The Doublewood", to: "#/map/C" }, after: { name: "Maybe Marsh", to: "#/map/E" } });
    expect(neighbors(world, "H").after).toEqual({ name: "Castle Quibble", to: "#/map/castle" });
    expect(neighbors(world, "castle")).toEqual({ before: { name: "Scatterstar Summit", to: "#/map/H" }, after: null });
  });

  it("names a region with nothing to show, without a link", () => {
    const world = buildWorld(defaultState(), UNITS.filter((u) => u.part !== "B"));
    expect(neighbors(world, "A").after).toEqual({ name: "Balance Bluffs", to: null });
  });
});

describe("tile layout", () => {
  const inside = (b: Box) => b.x >= 0 && b.y >= 0 && b.x + b.w <= TILE && b.y + b.h <= TILE;
  const overlap = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const r = STOP_RADIUS;

  it("keeps 1 to 5 stops inside the tile, apart, in order along the road, and clear of the name", () => {
    for (const i of PART_IDS.keys())
      for (let units = 1; units <= 5; units++) {
        const layout = tileLayout(i, units);
        const stops = layout.stops.map((s) => ({ x: s.x - r, y: s.y - r, w: 2 * r, h: 2 * r }));
        expect(stops).toHaveLength(units);
        expect(inside(layout.label)).toBe(true);
        const xs = layout.stops.map((s) => s.x);
        const forward = ROUTE[i]!.row !== 1;
        expect(xs).toEqual([...xs].sort((a, b) => (forward ? a - b : b - a)));
        for (const [k, s] of stops.entries()) {
          expect(inside(s)).toBe(true);
          expect(overlap(s, layout.label)).toBe(false);
          for (const other of stops.slice(k + 1)) expect(overlap(s, other)).toBe(false);
        }
      }
  });

  it("keeps the hero inside his tile and off its name", () => {
    for (const [i, { id }] of ROUTE.entries())
      for (let units = 1; units <= 5; units++) {
        const layout = tileLayout(i, units);
        for (const stop of id === "castle" ? [null] : layout.stops.keys()) {
          const feet = tileHeroPoint(layout, stop);
          const hero = { x: feet.x - HERO.w / 2, y: feet.y - HERO.h, w: HERO.w, h: HERO.h };
          expect(inside(hero)).toBe(true);
          expect(overlap(hero, layout.label)).toBe(false);
        }
      }
  });
});
