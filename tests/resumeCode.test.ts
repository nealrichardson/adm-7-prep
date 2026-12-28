import { describe, expect, it } from "vitest";
import { ensureUnits, finishCheck, REVIEW_THRESHOLD, unitProgress } from "../src/engine/progress";
import { applyResume, changesAnything, describePlan, parseResume, planResume, RESUME_ERRORS, RESUME_EWMA, resumeCode, type ResumeCode } from "../src/engine/resumeCode";
import { makeRng } from "../src/engine/rng";
import type { StandardCode } from "../src/engine/types";
import { UNIT_META } from "../src/content/units";
import { migrate } from "../src/storage/migrations";
import { defaultState, type State } from "../src/storage/schema";

const today = "2026-12-28";
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const ALL = Array.from({ length: 30 }, (_, i) => i + 1);
/** Like the real app: some units aren't written yet. */
const AVAILABLE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 17, 19, 20, 21];

function withMastered(ids: number[], currentUnit = 1): State {
  const s = defaultState();
  s.currentUnit = currentUnit;
  for (const id of ids) unitProgress(s, id).status = "mastered";
  return s;
}
const masteredIn = (s: State) => ALL.filter((id) => s.units[id]?.status === "mastered");
function fresh(available = AVAILABLE): State {
  const s = defaultState();
  ensureUnits(s, available);
  return s;
}
function parsed(text: string): ResumeCode {
  const r = parseResume(text);
  if (!r.ok) throw new Error(`${text}: ${r.error}`);
  return r.code;
}
const apply = (s: State, code: ResumeCode, available = AVAILABLE) => applyResume(s, code, UNIT_META, available, today);

/** 300 varied (unit, mastered set) pairs, plus the extremes. */
function samples(): { unit: number; ids: number[]; code: string }[] {
  const rng = makeRng(25);
  const sets = [[], ALL, ...ALL.map((id) => [id]), ...Array.from({ length: 270 }, () => ALL.filter(() => rng.next() < 0.5))];
  return sets.map((ids, i) => {
    const unit = (i % 30) + 1;
    return { unit, ids, code: resumeCode(withMastered(ids), unit) };
  });
}

describe("resume code format", () => {
  it("round-trips every unit number and many mastered sets", () => {
    for (const { unit, ids, code } of samples()) {
      expect(code).toMatch(/^([1-9]|[12]\d|30)-[0-9A-HJKMNP-TV-Z]{7}$/);
      expect(parsed(code)).toEqual({ unit, mastered: ids });
    }
  });

  it("keeps reading codes that students have already written down", () => {
    // Computed separately, with a different GF(32) multiplication.
    const written: [string, number, number[]][] = [
      ["1-000000M", 1, []],
      ["14-ZZ7000D", 14, ALL.slice(0, 13)],
      ["21-78020G2", 21, [1, 2, 3, 9, 17, 30]],
    ];
    for (const [code, unit, mastered] of written) {
      expect(resumeCode(withMastered(mastered), unit)).toBe(code);
      expect(parsed(code)).toEqual({ unit, mastered });
    }
  });

  it("counts a unit flagged for review as mastered, but not open or locked ones", () => {
    const s = withMastered([1]);
    unitProgress(s, 2).status = "review";
    unitProgress(s, 3).status = "open";
    unitProgress(s, 4);
    expect(parsed(resumeCode(s, 3)).mastered).toEqual([1, 2]);
  });

  it("catches 100% of single-character typos, in the 7 characters and in the unit number", () => {
    let tried = 0;
    let missed = 0;
    for (const { unit, code } of samples()) {
      const chars = code.split("-")[1]!;
      for (let i = 0; i < 7; i++) {
        for (const c of ALPHABET) {
          if (c === chars[i]) continue;
          tried++;
          if (parseResume(`${unit}-${chars.slice(0, i)}${c}${chars.slice(i + 1)}`).ok) missed++;
        }
      }
      for (let other = 0; other <= 99; other++) {
        if (other === unit) continue;
        tried++;
        if (parseResume(`${other}-${chars}`).ok) missed++;
      }
    }
    expect(tried).toBeGreaterThan(90_000);
    expect(missed).toBe(0);
  });

  it("catches 100% of swapped neighbors within the 7 characters and within the unit number", () => {
    let tried = 0;
    for (const { unit, code } of samples()) {
      const chars = code.split("-")[1]!;
      for (let i = 0; i < 6; i++) {
        if (chars[i] === chars[i + 1]) continue;
        tried++;
        expect(parseResume(`${unit}-${chars.slice(0, i)}${chars[i + 1]}${chars[i]}${chars.slice(i + 2)}`).ok).toBe(false);
      }
      const [a, b] = String(unit);
      if (b && a !== b) expect(parseResume(`${b}${a}-${chars}`).ok).toBe(false);
    }
    expect(tried).toBeGreaterThan(1000);
  });

  it("lets through only about 1 in 32 random codes", () => {
    const rng = makeRng(7);
    const n = 20_000;
    let ok = 0;
    for (let i = 0; i < n; i++) ok += parseResume(`${rng.int(1, 30)}-${Array.from({ length: 7 }, () => rng.pick([...ALPHABET])).join("")}`).ok ? 1 : 0;
    expect(ok / n).toBeGreaterThan(0.025);
    expect(ok / n).toBeLessThan(0.038);
  });

  it("ignores case, spaces, dash style and a missing dash", () => {
    for (const { unit, ids, code } of samples()) {
      const chars = code.split("-")[1]!;
      const want = { unit, mastered: ids };
      for (const typed of [
        code.toLowerCase(),
        `  ${unit} - ${chars.slice(0, 3)} ${chars.slice(3)}\n`,
        `${unit}–${chars}`,
        `${unit}—${chars}`,
        `${unit}−${chars}`,
        `${unit}${chars}`,
        `${unit} ${chars}`,
        `${unit}-${chars.slice(0, 3)}-${chars.slice(3)}`,
      ]) {
        expect(parsed(typed)).toEqual(want);
      }
    }
  });

  it("reads look-alike letters as the digits they resemble", () => {
    let zeros = 0;
    let ones = 0;
    for (const { unit, ids, code } of samples()) {
      zeros += code.includes("0") ? 1 : 0;
      ones += code.includes("1") ? 1 : 0;
      for (const [o, i] of [["O", "I"], ["o", "l"], ["O", "L"], ["o", "i"]] as const) {
        expect(parsed(code.replace(/0/g, o).replace(/1/g, i))).toEqual({ unit, mastered: ids });
      }
    }
    expect(Math.min(zeros, ones)).toBeGreaterThan(20);
    expect(parsed("lO")).toEqual({ unit: 10, mastered: null });
  });

  it("reads a bare unit number", () => {
    for (const id of ALL) expect(parsed(` ${id} `)).toEqual({ unit: id, mastered: null });
    expect(parsed("04")).toEqual({ unit: 4, mastered: null });
  });

  it("rejects anything else with a reason", () => {
    const good = resumeCode(withMastered([1, 2, 3]), 14);
    const cases: [string, string][] = [
      ["", "empty"],
      ["   ", "empty"],
      ["0", "unit"],
      ["31", "unit"],
      ["99", "unit"],
      [good.replace("14-", "31-"), "unit"],
      ["100", "length"],
      ["-5", "length"],
      ["14-", "length"],
      ["14-K7", "length"],
      [good.slice(3), "length"], // no unit number
      [good.slice(0, -1), "length"],
      [`${good}0`, "length"],
      ["K", "typo"],
      ["1.5", "length"],
      ["1K-0000000", "typo"],
      [good.slice(0, -1) + "U", "typo"],
      [good.slice(0, -1) + "*", "typo"],
      ["hello", "length"],
    ];
    for (const [text, error] of cases) expect([text, parseResume(text)]).toEqual([text, { ok: false, error }]);
  });

  it("shows an example that isn't itself a working code", () => {
    const example = RESUME_ERRORS.length.match(/14-\w{7}/)![0];
    expect(parseResume(example).ok).toBe(false);
  });
});

describe("entering a code on a new browser", () => {
  it("restores the units, opens the current one, and gives a new code that matches", () => {
    const s = fresh();
    const text = resumeCode(withMastered([1, 2, 3, 5]), 6);
    apply(s, parsed(text));
    expect(masteredIn(s)).toEqual([1, 2, 3, 5]);
    expect(s.currentUnit).toBe(6);
    expect(s.units[6]!.status).toBe("open");
    expect(s.units[4]!.status).toBe("open"); // passed over, so it's open rather than stuck
    expect(s.units[7]!.status).toBe("locked");
    expect(resumeCode(s, s.currentUnit)).toBe(text);
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });

  it("gives the standards a moderate score and no XP or streak", () => {
    const s = fresh();
    apply(s, parsed("3"));
    const expected = ["NC.7.NS.1", "NC.7.NS.2", "NC.7.NS.3", "NC.7.RP.1", "NC.7.RP.2"];
    expect(Object.keys(s.standards).sort()).toEqual(expected);
    for (const c of expected) expect(s.standards[c as StandardCode]).toEqual({ ewma: RESUME_EWMA, attempts: 0, correct: 0, lastSeen: today });
    expect(RESUME_EWMA).toBeGreaterThan(REVIEW_THRESHOLD);
    expect(RESUME_EWMA * 0.7).toBeLessThan(REVIEW_THRESHOLD); // one miss sends the unit to review
    expect(s.xp).toEqual(defaultState().xp);
    expect(s.streak).toEqual(defaultState().streak);
  });

  it("opens the unit after each mastered one, as passing its check would", () => {
    const s = fresh();
    apply(s, { unit: 4, mastered: [1, 2, 3, 11] });
    expect(s.currentUnit).toBe(4);
    expect(s.units[17]!.status).toBe("open");
    expect(s.units[19]!.status).toBe("locked");
  });

  it("moves on if the code's own unit is mastered", () => {
    const s = fresh();
    apply(s, { unit: 3, mastered: [1, 2, 3] });
    expect(s.currentUnit).toBe(4);
    const done = fresh();
    apply(done, { unit: 21, mastered: AVAILABLE });
    expect(done.currentUnit).toBe(21); // everything is finished
    const gap = fresh();
    apply(gap, { unit: 21, mastered: AVAILABLE.filter((id) => id !== 9) });
    expect(gap.currentUnit).toBe(9);
  });

  it("does nothing for unit 1", () => {
    const s = fresh();
    const before = structuredClone(s);
    expect(changesAnything(planResume(s, parsed("1"), AVAILABLE))).toBe(false);
    apply(s, parsed("1"));
    expect(s).toEqual(before);
  });
});

describe("units that aren't in the app yet", () => {
  it("a bare number skips them, so they can still be taught when they're released", () => {
    const s = fresh();
    const plan = planResume(s, parsed("14"), AVAILABLE);
    expect(plan).toEqual({ mastered: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], unit: 17, moves: true, notReady: 14 });
    apply(s, parsed("14"));
    expect(s.currentUnit).toBe(17);
    expect(s.units[17]!.status).toBe("open");
    expect(s.units[12]).toBeUndefined();
    expect(s.standards["NC.7.G.1"]).toBeUndefined();
    ensureUnits(s, [...AVAILABLE, 12].sort((a, b) => a - b));
    expect(s.units[12]!.status).toBe("open");
  });

  it("a full code keeps them for later", () => {
    const s = fresh();
    const text = resumeCode(withMastered([1, 12]), 2);
    apply(s, parsed(text));
    expect(s.units[12]!.status).toBe("mastered");
    expect(resumeCode(s, s.currentUnit)).toBe(text);
    ensureUnits(s, [...AVAILABLE, 12].sort((a, b) => a - b));
    expect(s.units[12]!.status).toBe("mastered");
  });

  it("a number past the last unit lands on the last one", () => {
    const s = fresh();
    apply(s, parsed("30"));
    expect(masteredIn(s)).toEqual(AVAILABLE);
    expect(s.currentUnit).toBe(21);
  });

  it("works with no units at all", () => {
    const s = defaultState();
    apply(s, parsed("5"), []);
    expect(s).toEqual(defaultState());
  });
});

describe("entering a code on a browser that already has progress", () => {
  /** On Unit 6, with Unit 2 flagged for review and Unit 4 half done. */
  function busy(): State {
    const s = withMastered([1, 3, 5], 6);
    ensureUnits(s, AVAILABLE);
    s.units[1]!.bestCheck = 10;
    s.units[2]!.status = "review";
    const attempt = { pid: "7.EE.1-01", standard: "NC.7.EE.1", correct: true, difficulty: 2 } as const;
    s.units[4] = { status: "open", lessonSeen: false, recent: [attempt], lessons: { x: { asked: 4, run: 3, passed: true } }, sinceQuiz: 4, quizPassed: false };
    s.units[6]!.status = "open";
    s.standards["NC.7.EE.1"] = { ewma: 0.4, attempts: 9, correct: 3, lastSeen: "2026-12-01" };
    s.problems["7.EE.1-01"] = { seen: 1, correct: 1, lastSeen: "2026-12-01" };
    s.xp = { total: 500, byDay: { [today]: 60 } };
    s.streak = { current: 4, longest: 9, lastDay: today };
    s.pendingReview = 5;
    s.badges = { first: today };
    s.exams = [{ date: today, score: 30, byStandard: {} }];
    s.reports = [{ problemId: "7.EE.1-01", day: today, answer: "B", note: "typo", prompt: "p" }];
    s.settings.dailyGoal = 80;
    return s;
  }

  it("adds units and keeps everything else", () => {
    const s = busy();
    const before = structuredClone(s);
    apply(s, { unit: 9, mastered: [2, 4, 7] });
    expect(s.currentUnit).toBe(9);
    expect(masteredIn(s)).toEqual([1, 3, 4, 5, 7]);
    expect(s.units[1]).toEqual(before.units[1]);
    expect(s.units[2]).toEqual(before.units[2]); // still flagged for review
    expect(s.units[4]).toEqual({ ...before.units[4], status: "mastered", lessonSeen: true });
    expect(s.standards["NC.7.EE.1"]).toEqual(before.standards["NC.7.EE.1"]); // real answers beat the starting score
    expect(s.standards["NC.7.EE.2"]!.ewma).toBe(RESUME_EWMA);
    for (const k of ["problems", "xp", "streak", "pendingReview", "badges", "exams", "reports", "settings"] as const) expect(s[k]).toEqual(before[k]);
  });

  it("never moves the student back", () => {
    const s = busy();
    apply(s, { unit: 2, mastered: [4] });
    expect(s.currentUnit).toBe(6);
    expect(s.units[4]!.status).toBe("mastered");
  });

  it("stays on the student's unit when the code's unit is finished and so is everything after it", () => {
    const s = busy();
    apply(s, { unit: 21, mastered: AVAILABLE.filter((id) => id > 9) });
    expect(s.currentUnit).toBe(6); // not back to Unit 4, which is also unfinished
  });

  it("moves on if the student's own unit gets mastered", () => {
    const s = busy();
    apply(s, { unit: 4, mastered: [6] });
    expect(s.currentUnit).toBe(7);
  });

  it("changes nothing for a code with less progress, or the browser's own code", () => {
    for (const text of ["1", resumeCode(withMastered([1, 3]), 4), resumeCode(busy(), 6)]) {
      const s = busy();
      expect(changesAnything(planResume(s, parsed(text), AVAILABLE))).toBe(false);
      apply(s, parsed(text));
      expect(s).toEqual(busy());
    }
  });

  it("never loses a mastered or flagged unit or lowers a score, whatever the code, and is the same twice", () => {
    for (const { code } of samples()) {
      for (const text of [code, code.split("-")[0]!]) {
        const s = busy();
        const plan = planResume(s, parsed(text), AVAILABLE);
        apply(s, parsed(text));
        const b = busy();
        expect(s.currentUnit).toBe(plan.unit);
        expect(AVAILABLE).toContain(s.currentUnit);
        expect(s.units[s.currentUnit]!.status).not.toBe("locked");
        for (const id of ALL) {
          const was = b.units[id];
          if (was?.status === "mastered" || was?.status === "review") expect(s.units[id]).toEqual(was);
          if (was?.status === "open") expect(s.units[id]!.status).not.toBe("locked");
        }
        expect(s.standards).toMatchObject(b.standards);
        const once = structuredClone(s);
        apply(s, parsed(text));
        expect(s).toEqual(once);
      }
    }
  });

  it("carries on normally afterwards", () => {
    const s = busy();
    apply(s, parsed("8"));
    expect(finishCheck(s, 8, 9, AVAILABLE, today)).toEqual({ passed: true, nextUnit: 9 });
    expect(s.currentUnit).toBe(9);
  });
});

describe("the message before confirming", () => {
  const say = (code: ResumeCode, s = fresh()) => describePlan(planResume(s, code, AVAILABLE));
  it("names the units and where the student will be", () => {
    expect(say({ unit: 4, mastered: [1, 2, 3, 9] })).toEqual(["Units 1–3 and 9 will be marked as mastered.", "You'll go to Unit 4."]);
    expect(say({ unit: 3, mastered: [1, 2] })[0]).toBe("Units 1 and 2 will be marked as mastered.");
    expect(say({ unit: 2, mastered: null })[0]).toBe("Unit 1 will be marked as mastered.");
    expect(say({ unit: 5, mastered: [] })).toEqual(["You'll go to Unit 5."]);
  });
  it("says when the student stays put, when a unit isn't ready, and when nothing changes", () => {
    expect(say({ unit: 2, mastered: [1] }, withMastered([], 6))).toEqual(["Unit 1 will be marked as mastered.", "You'll stay on Unit 6."]);
    expect(say({ unit: 12, mastered: [1] })[1]).toBe("Unit 12 isn't ready yet, so you'll go to Unit 17.");
    expect(say({ unit: 1, mastered: [] })).toEqual(["You already have everything in this code, so there's nothing to add."]);
  });
});
