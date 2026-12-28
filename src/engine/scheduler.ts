/**
 * Chooses problems for practice, unit checks, and mixed review quizzes.
 * Authored problems are preferred while unseen; generators fill in so practice
 * never runs out and unit checks can always be made of never-seen problems.
 */
import type { State } from "../storage/schema";
import type { Difficulty, Generator, LessonCard, Problem, Rng, StandardCode, UnitContent } from "./types";
import { makeRng } from "./rng";
import { CHECK_LENGTH, PRACTICE_LENGTH, REVIEW_LENGTH, targetDifficulty, unitProgress } from "./progress";
import { daysBetween, type Day } from "./dates";

export type SchedUnit = { id: number; standards: StandardCode[]; content: UnitContent };

/** Share of practice problems drawn from generators, to save unseen authored problems for checks. */
export const PRACTICE_GENERATOR_SHARE = 0.35;

export function generatedId(gen: Generator, seed: number): string {
  return `gen:${gen.id}:${seed}`;
}

export function makeGenerated(gen: Generator, seed: number): Problem {
  return { ...gen.make(makeRng(seed)), id: generatedId(gen, seed) };
}

/** Rebuild any problem from its id (authored or generated). */
export function problemById(units: SchedUnit[], id: string): Problem | null {
  if (id.startsWith("gen:")) {
    const rest = id.slice(4);
    const cut = rest.lastIndexOf(":");
    const genId = rest.slice(0, cut);
    const seed = Number(rest.slice(cut + 1));
    for (const u of units) {
      const g = u.content.generators.find((x) => x.id === genId);
      if (g) return makeGenerated(g, seed);
    }
    return null;
  }
  for (const u of units) {
    const p = u.content.problems.find((x) => x.id === id);
    if (p) return p;
  }
  return null;
}

const seenCount = (state: State, id: string) => state.problems[id]?.seen ?? 0;

function weightedPick<T>(rng: Rng, items: T[], weight: (t: T) => number): T {
  const ws = items.map((t) => Math.max(weight(t), 1e-6));
  let r = rng.next() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < items.length; i++) {
    r -= ws[i]!;
    if (r <= 0) return items[i]!;
  }
  return items[items.length - 1]!;
}

export function freshGenerated(rng: Rng, gens: Generator[], difficulty?: Difficulty): Problem | null {
  if (gens.length === 0) return null;
  const gen = rng.pick(gens);
  // Try a few seeds to land on the wanted difficulty (generators may vary it).
  let p = makeGenerated(gen, rng.int(1, 2 ** 31 - 1));
  for (let i = 0; i < 8 && difficulty && p.difficulty !== difficulty; i++) {
    p = makeGenerated(gen, rng.int(1, 2 ** 31 - 1));
  }
  return p;
}

/** Closest difficulty first, then least seen, then random. */
export function rankAuthored(state: State, rng: Rng, pool: Problem[], difficulty: Difficulty): Problem[] {
  return rng
    .shuffle(pool)
    .sort(
      (a, b) =>
        Math.abs(a.difficulty - difficulty) - Math.abs(b.difficulty - difficulty) ||
        seenCount(state, a.id) - seenCount(state, b.id),
    );
}

export function pickPractice(
  state: State,
  unit: SchedUnit,
  rng: Rng,
  opts: { avoidIds?: string[]; focus?: StandardCode[] } = {},
): Problem {
  const up = unitProgress(state, unit.id);
  const standards = opts.focus?.length ? opts.focus : unit.standards;
  const standard = weightedPick(rng, standards, (s) => 1.15 - (state.standards[s]?.ewma ?? 0.5));
  const difficulty = targetDifficulty(up);
  const avoid = new Set([...(opts.avoidIds ?? []), ...up.recent.map((a) => a.pid)]);

  const gens = unit.content.generators.filter((g) => g.standard === standard);
  const authored = unit.content.problems.filter((p) => p.standard === standard && !avoid.has(p.id));
  const unseenAtLevel = authored.filter((p) => seenCount(state, p.id) === 0 && p.difficulty === difficulty);

  const useGenerator = gens.length > 0 && (unseenAtLevel.length === 0 || rng.next() < PRACTICE_GENERATOR_SHARE);
  if (useGenerator) {
    const g = freshGenerated(rng, gens, difficulty);
    if (g && (g.difficulty === difficulty || unseenAtLevel.length === 0)) return g;
  }
  const ranked = rankAuthored(state, rng, authored, difficulty);
  if (ranked.length > 0) return ranked[0]!;
  // Every authored problem for this standard is in the avoid list: fall back to anything.
  return freshGenerated(rng, gens) ?? rng.pick(unit.content.problems);
}

/** Difficulty mix for a 10-question lesson quiz: easier than the unit check. */
const QUIZ_DOK: Difficulty[] = [1, 2, 1, 2, 1, 2, 1, 2, 2, 2];

/** 10 different problems spread evenly across the given lessons, unseen ones first. */
export function pickQuiz(state: State, unit: SchedUnit, cards: LessonCard[], rng: Rng): Problem[] {
  const chosen: Problem[] = [];
  const prompts = new Set<string>();
  const order = rng.shuffle(cards);
  for (let i = 0; i < PRACTICE_LENGTH; i++) {
    const practice = order[i % order.length]!.practice;
    const difficulty = QUIZ_DOK[i]!;
    const authored = unit.content.problems.filter((p) => practice.quiz.includes(p.id) && !prompts.has(p.prompt));
    const unseen = authored.filter((p) => seenCount(state, p.id) === 0);
    const generated = () => {
      for (let tries = 0; tries < 20; tries++) {
        const g = freshGenerated(rng, practice.generators, difficulty);
        if (g && !prompts.has(g.prompt)) return g;
      }
      return null;
    };
    // Half from generators where there are any, to save unseen problems for the unit check.
    const preferGenerated = unseen.length === 0 || rng.next() < 0.5;
    const p =
      (preferGenerated ? generated() : null) ??
      rankAuthored(state, rng, unseen.length ? unseen : authored, difficulty)[0] ??
      generated() ??
      rng.pick(unit.content.problems);
    prompts.add(p.prompt);
    chosen.push(p);
  }
  return rng.shuffle(chosen);
}

/** DOK mix for a 10-question check: 3 × DOK1, 6 × DOK2, 1 × DOK3. */
const CHECK_DOK: Difficulty[] = [1, 2, 2, 1, 2, 3, 2, 2, 1, 2];

/** 10 never-seen problems spread evenly across the unit's standards. */
export function pickCheck(state: State, unit: SchedUnit, rng: Rng): Problem[] {
  const chosen: Problem[] = [];
  const used = new Set<string>();
  const order = rng.shuffle(unit.standards);
  for (let i = 0; i < CHECK_LENGTH; i++) {
    const standard = order[i % order.length]!;
    const difficulty = CHECK_DOK[i]!;
    const authored = unit.content.problems.filter((p) => p.standard === standard && !used.has(p.id));
    const unseen = authored.filter((p) => seenCount(state, p.id) === 0);
    const exact = unseen.filter((p) => p.difficulty === difficulty);
    const gens = unit.content.generators.filter((g) => g.standard === standard);
    const p =
      (exact.length ? rng.pick(exact) : null) ??
      (unseen.length ? rankAuthored(state, rng, unseen, difficulty)[0]! : null) ??
      freshGenerated(rng, gens, difficulty) ??
      rankAuthored(state, rng, authored, difficulty)[0] ??
      rng.pick(unit.content.problems);
    used.add(p.id);
    chosen.push(p);
  }
  return rng.shuffle(chosen);
}

/**
 * Mixed review: ~40% from `current`, ~60% from earlier units (weighted toward weak
 * and long-unseen standards). With no earlier units, all from `current`.
 */
export function pickReview(
  state: State,
  current: SchedUnit,
  earlier: SchedUnit[],
  rng: Rng,
  today: Day,
): Problem[] {
  const nEarlier = earlier.length ? Math.round(REVIEW_LENGTH * 0.6) : 0;
  const slots: SchedUnit[] = [
    ...Array<SchedUnit>(REVIEW_LENGTH - nEarlier).fill(current),
    ...Array.from({ length: nEarlier }, () => {
      const pairs = earlier.flatMap((u) => u.standards.map((s) => ({ u, s })));
      return weightedPick(rng, pairs, ({ s }) => standardPriority(state, s, today)).u;
    }),
  ];

  const chosen: Problem[] = [];
  const used = new Set<string>();
  for (const unit of slots) {
    const standard = weightedPick(rng, unit.standards, (s) => standardPriority(state, s, today));
    const authored = unit.content.problems.filter((p) => p.standard === standard && !used.has(p.id));
    const gens = unit.content.generators.filter((g) => g.standard === standard);
    // Least-recently-seen authored problem, or a fresh generated one.
    const ranked = rng
      .shuffle(authored)
      .sort((a, b) => (state.problems[a.id]?.lastSeen ?? "").localeCompare(state.problems[b.id]?.lastSeen ?? ""));
    const p =
      gens.length && rng.next() < 0.3 ? freshGenerated(rng, gens) : (ranked[0] ?? freshGenerated(rng, gens));
    const pick = p ?? rng.pick(unit.content.problems);
    used.add(pick.id);
    chosen.push(pick);
  }
  return rng.shuffle(chosen);
}

/** Leitner-style weight: weaker and longer-unseen standards come up more. */
export function standardPriority(state: State, s: StandardCode, today: Day): number {
  const sp = state.standards[s];
  if (!sp) return 1;
  const days = Math.max(0, daysBetween(sp.lastSeen, today));
  return 0.2 + (1 - sp.ewma) + Math.min(days, 14) * 0.05;
}
