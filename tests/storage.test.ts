import { describe, expect, it } from "vitest";
import { migrate } from "../src/storage/migrations";
import { defaultState, resetProgress } from "../src/storage/schema";

describe("migrate", () => {
  it("returns a fresh state for missing or corrupt data", () => {
    expect(migrate(null)).toEqual(defaultState());
    expect(migrate("garbage")).toEqual(defaultState());
    expect(migrate({ schema: 99 })).toEqual(defaultState());
  });
  it("fills fields added later and keeps existing progress", () => {
    const old = { schema: 1, currentUnit: 5, units: { 4: { status: "mastered" } }, settings: { sound: false } };
    const s = migrate(old);
    expect(s.currentUnit).toBe(5);
    expect(s.units[4]).toEqual({
      status: "mastered",
      lessonSeen: false,
      recent: [],
      lessons: {},
      sinceQuiz: 0,
      quizPassed: false,
    });
    expect(s.settings.sound).toBe(false);
    expect(s.settings.dailyGoal).toBe(50);
    expect(s.streak).toEqual(defaultState().streak);
  });
  it("keeps saved lesson progress", () => {
    const s = defaultState();
    s.units[4] = {
      status: "open",
      lessonSeen: false,
      recent: [],
      lessons: { "like-terms": { asked: 4, run: 3, passed: true }, factoring: { asked: 2, run: 2, passed: false } },
      sinceQuiz: 6,
      quizPassed: false,
    };
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it("adds an empty report list to older saves and keeps saved reports", () => {
    expect(migrate({ schema: 1, currentUnit: 4 }).reports).toEqual([]);
    const s = defaultState();
    s.reports = [{ problemId: "7.EE.1-01", day: "2026-12-28", answer: "B", note: "typo", prompt: "p" }];
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it("round-trips through JSON", () => {
    const s = defaultState();
    s.xp.total = 120;
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
});

describe("resetProgress", () => {
  it("clears progress but keeps settings and unread reports", () => {
    const s = defaultState();
    s.xp.total = 120;
    s.currentUnit = 7;
    s.settings.dailyGoal = 80;
    s.reports = [{ problemId: "7.EE.1-01", day: "2026-12-28", answer: "", note: "", prompt: "p" }];
    expect(resetProgress(s)).toEqual({ ...defaultState(), settings: s.settings, reports: s.reports });
  });
});
