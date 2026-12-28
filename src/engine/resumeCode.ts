/**
 * Resume codes: `<unit>-<7 characters>`, such as `14-K7XQ2MB`, carry progress to
 * another browser. The characters are Crockford base32 (no I, L, O or U). The
 * first 6 hold one "mastered" bit for each of the 30 units, and the last is a
 * checksum that also covers the unit number. A bare unit number works too.
 *
 * Entering a code only ever adds to the progress on this browser.
 */
import type { State } from "../storage/schema";
import type { Day } from "./dates";
import { ensureUnits, unitProgress } from "./progress";
import type { StandardCode } from "./types";

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const CODE_LENGTH = 7;
const MAX_UNIT = 30;

/** Starting mastery for a standard known only from a code: above REVIEW_THRESHOLD, but one miss in a review quiz drops it below. */
export const RESUME_EWMA = 0.7;

/** `mastered: null` for a bare unit number, which means every unit before it. */
export type ResumeCode = { unit: number; mastered: number[] | null };
export type ResumeError = "empty" | "length" | "unit" | "typo";
export type ResumeParse = { ok: true; code: ResumeCode } | { ok: false; error: ResumeError };

export const RESUME_ERRORS: Record<ResumeError, string> = {
  empty: "Type your code first.",
  length: "That code is too short or too long. A code looks like 14-K7XQ2MB, or it can be just your unit number.",
  unit: `Units go from 1 to ${MAX_UNIT}. Check your number.`,
  typo: "That code doesn't work. Check each letter and number, then try again.",
};

/**
 * Checksum: a weighted sum in GF(32), the field with 32 elements. Every symbol
 * has a different nonzero weight, so changing any one symbol, or swapping any
 * two different ones, always changes the sum.
 */
function checksum(symbols: number[]): number {
  let sum = 0;
  // Horner's rule: multiply by 2 (mod x^5 + x^2 + 1) after adding each symbol.
  for (const s of symbols) {
    sum = (sum ^ s) << 1;
    if (sum & 32) sum ^= 0b100101;
  }
  return sum;
}

/** Whether the student has mastered a unit, even if a review quiz has since flagged it. */
function finished(state: State, unitId: number): boolean {
  const status = state.units[unitId]?.status;
  return status === "mastered" || status === "review";
}

/** The code for this progress, with the student on `unitId` (1–30). */
export function resumeCode(state: State, unitId: number): string {
  const data = Array.from({ length: CODE_LENGTH - 1 }, () => 0);
  for (let id = 1; id <= MAX_UNIT; id++) {
    if (finished(state, id)) data[Math.floor((id - 1) / 5)]! |= 1 << (id - 1) % 5;
  }
  return `${unitId}-${[...data, checksum([unitId, ...data])].map((v) => ALPHABET[v]).join("")}`;
}

/** Read what the student typed. Case, spaces and look-alikes (O for 0, I or L for 1) don't matter, and the dash can be left out. */
export function parseResume(text: string): ResumeParse {
  const fail = (error: ResumeError): ResumeParse => ({ ok: false, error });
  const typed = text
    .normalize("NFKC")
    .toUpperCase()
    .replace(/\s/g, "")
    .replace(/[\p{Pd}\u2212]/gu, "-") // Phones may turn a hyphen into a longer dash.
    .replace(/O/g, "0")
    .replace(/[IL]/g, "1");
  if (!typed) return fail("empty");

  const dash = typed.indexOf("-");
  const cut = dash >= 0 ? dash : typed.length <= 2 ? typed.length : typed.length - CODE_LENGTH;
  const prefix = typed.slice(0, Math.max(cut, 0));
  const chars = typed.slice(Math.max(cut, 0)).replace(/-/g, "");
  if (prefix.length < 1 || prefix.length > 2 || (chars.length !== CODE_LENGTH && (chars.length > 0 || dash >= 0))) return fail("length");
  if (!/^[0-9]+$/.test(prefix)) return fail("typo");
  const unit = Number(prefix);
  if (unit < 1 || unit > MAX_UNIT) return fail("unit");
  if (!chars) return { ok: true, code: { unit, mastered: null } };

  const values = [...chars].map((c) => ALPHABET.indexOf(c));
  const data = values.slice(0, -1);
  if (values.includes(-1) || checksum([unit, ...data]) !== values.at(-1)) return fail("typo");
  const mastered = data.flatMap((v, i) => [0, 1, 2, 3, 4].filter((b) => v & (1 << b)).map((b) => i * 5 + b + 1));
  return { ok: true, code: { unit, mastered } };
}

export type ResumePlan = {
  /** Units that would become mastered. */
  mastered: number[];
  /** Unit the student would be on afterwards, and whether that's a move. */
  unit: number;
  moves: boolean;
  /** Set if the code's own unit isn't in the app yet, so the student goes to a different one. */
  notReady: number | null;
};

/** What a code would change here. `available` lists the ids of the units the student can open, in order. */
export function planResume(state: State, code: ResumeCode, available: number[]): ResumePlan {
  // A code can name a unit this browser doesn't show yet. It was really mastered,
  // so keep it for when the unit arrives. A bare number says nothing about units
  // that aren't there, and those must still be taught when they're released.
  const listed = code.mastered ?? available.filter((id) => id < code.unit);
  const mastered = listed.filter((id) => !finished(state, id));

  // Never move back, unless everything from the student's unit onward is finished.
  const target = Math.max(state.currentUnit, code.unit);
  const todo = available.filter((id) => !finished(state, id) && !mastered.includes(id));
  const stay = target === state.currentUnit && available.includes(target) && !mastered.includes(target);
  const unit = stay
    ? target
    : (todo.find((id) => id >= target) ?? todo.find((id) => id >= state.currentUnit) ?? todo[0] ?? available.at(-1) ?? state.currentUnit);
  return {
    mastered,
    unit,
    moves: unit !== state.currentUnit,
    notReady: target === code.unit && !available.includes(target) ? target : null,
  };
}

export function changesAnything(plan: ResumePlan): boolean {
  return plan.mastered.length > 0 || plan.moves;
}

/** Add a code's progress to what's here. Nothing already recorded is removed or lowered; XP and streak don't change. */
export function applyResume(
  state: State,
  code: ResumeCode,
  units: { id: number; standards: StandardCode[] }[],
  available: number[],
  today: Day,
): void {
  const plan = planResume(state, code, available);
  if (!changesAnything(plan)) return;
  const open = (id: number | undefined) => {
    if (id !== undefined && unitProgress(state, id).status === "locked") unitProgress(state, id).status = "open";
  };
  for (const id of plan.mastered) {
    const up = unitProgress(state, id);
    up.status = "mastered";
    up.lessonSeen = true;
    for (const s of units.find((u) => u.id === id)?.standards ?? []) {
      state.standards[s] ??= { ewma: RESUME_EWMA, attempts: 0, correct: 0, lastSeen: today };
    }
    open(available.find((a) => a > id)); // As passing its unit check would.
  }
  state.currentUnit = plan.unit;
  if (available.includes(plan.unit)) open(plan.unit);
  ensureUnits(state, available);
}

/** [1, 2, 3, 9] → "Units 1–3 and 9" */
function unitList(ids: number[]): string {
  const runs: [number, number][] = [];
  for (const id of ids) {
    const last = runs.at(-1);
    if (last && last[1] === id - 1) last[1] = id;
    else runs.push([id, id]);
  }
  const names = runs.flatMap(([a, b]) => (a === b ? [`${a}`] : b === a + 1 ? [`${a}`, `${b}`] : [`${a}–${b}`]));
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];
  return `Unit${ids.length > 1 ? "s" : ""} ${list}`;
}

/** What the student reads before saying yes. */
export function describePlan(plan: ResumePlan): string[] {
  if (!changesAnything(plan)) return ["You already have everything in this code, so there's nothing to add."];
  const lines: string[] = [];
  if (plan.mastered.length) lines.push(`${unitList(plan.mastered)} will be marked as mastered.`);
  const notReady = plan.notReady !== null ? `Unit ${plan.notReady} isn't ready yet, so you'll` : "You'll";
  lines.push(`${notReady} ${plan.moves ? "go to" : "stay on"} Unit ${plan.unit}.`);
  return lines;
}
