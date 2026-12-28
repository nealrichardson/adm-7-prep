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
      recent: [],
      lessons: { "like-terms": { asked: 4, run: 3, passed: true }, factoring: { asked: 2, run: 2, passed: false } },
      sinceQuiz: 6,
      quizPassed: false,
    };
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it("drops lessonSeen from older saves without losing anything else in the unit", () => {
    const unit = {
      status: "review" as const,
      bestCheck: 9,
      recent: [{ pid: "7.EE.1-01", standard: "NC.7.EE.1" as const, correct: true, difficulty: 2 as const }],
      lessons: { "like-terms": { asked: 4, run: 3, passed: true } },
      sinceQuiz: 4,
      quizPassed: true,
    };
    const s = { ...defaultState(), currentUnit: 4 };
    for (const lessonSeen of [true, false])
      expect(migrate({ ...s, units: { 4: { ...unit, lessonSeen } } })).toEqual({ ...s, units: { 4: unit } });
  });
  it("adds an empty report list to older saves and keeps saved reports", () => {
    expect(migrate({ schema: 1, currentUnit: 4 }).reports).toEqual([]);
    const s = defaultState();
    s.reports = [{ problemId: "7.EE.1-01", day: "2026-12-28", answer: "B", note: "typo", prompt: "p" }];
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it("gives saves from before badges and freezes what they had already earned", () => {
    const old = (streak: number, unit: object) =>
      migrate({ schema: 1, streak: { current: streak, longest: 20, lastDay: "2026-12-27" }, units: { 4: { status: "mastered", ...unit } } }, "2026-12-28");
    const s = old(8, {});
    expect(s.streak).toEqual({ current: 8, longest: 20, lastDay: "2026-12-27", freezes: 1 });
    expect(s).toMatchObject({ badges: {}, comebacks: 0, news: { badges: [], freeze: null }, answerRun: { current: 0, best: 0 } });
    expect([0, 6, 7, 14, 30].map((n) => old(n, {}).streak.freezes)).toEqual([0, 0, 1, 2, 2]);

    const recent = (right: number, n: number) => Array.from({ length: n }, (_, i) => ({ correct: i < right }));
    expect(old(0, { bestCheck: 10 }).answerRun.best).toBe(10);
    expect(old(0, { bestCheck: 9 }).answerRun.best).toBe(0);
    expect(old(0, { recent: recent(10, 10) }).answerRun.best).toBe(10);
    expect(old(0, { recent: recent(9, 10) }).answerRun.best).toBe(0);
    expect(old(0, { recent: recent(9, 9) }).answerRun.best).toBe(0);
  });
  it("gives no freezes for an old streak that had already ended", () => {
    const freezes = (today: string) => migrate({ schema: 1, streak: { current: 14, longest: 14, lastDay: "2026-12-20" } }, today).streak.freezes;
    expect(["2026-12-20", "2026-12-21", "2026-12-22", "2026-12-28"].map(freezes)).toEqual([2, 2, 0, 0]);
  });
  it("keeps saved badges, freezes and unread news", () => {
    const s = defaultState();
    s.streak = { current: 14, longest: 14, lastDay: "2026-12-27", freezes: 0 };
    s.badges = { "unit-4": "2026-12-20" };
    s.answerRun = { current: 3, best: 8 };
    s.comebacks = 2;
    s.news = { badges: ["unit-4"], freeze: { days: ["2026-12-26"], saved: true } };
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
  it("adds an empty exam to older saves and keeps their exam scores", () => {
    const exams = [{ date: "2026-12-28", score: 1, byStandard: { "NC.7.EE.1": [1, 2] } }];
    const s = migrate({ schema: 1, currentUnit: 4, exams });
    expect(s.exam).toBeNull();
    expect(s.exams).toEqual(exams);
    expect(migrate({ schema: 1, currentUnit: 4 }).exams).toEqual([]);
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
