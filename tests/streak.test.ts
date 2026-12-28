import { describe, expect, it } from "vitest";
import { addDays, localDay, type Day } from "../src/engine/dates";
import { addXp } from "../src/engine/progress";
import { displayStreak, freezeMessage, settleStreak } from "../src/engine/streak";
import { defaultState, type State } from "../src/storage/schema";

/** Meet the daily goal `n` days in a row, starting on `from`. */
function study(s: State, from: Day, n: number): void {
  for (let i = 0; i < n; i++) addXp(s, 50, addDays(from, i));
}

/** A streak that ended (so far) on Dec 14 with this many freezes. */
function withFreezes(freezes: number): State {
  const s = defaultState();
  study(s, "2026-12-08", 7);
  s.streak.freezes = freezes;
  return s;
}

describe("earning freezes", () => {
  it("earns one on every 7th day, and holds at most 2", () => {
    const s = defaultState();
    study(s, "2026-11-01", 6);
    expect(s.streak.freezes).toBe(0);
    study(s, "2026-11-07", 1);
    expect(s.streak.freezes).toBe(1);
    addXp(s, 50, "2026-11-07"); // more XP the same day earns no second one
    expect(s.streak.freezes).toBe(1);
    study(s, "2026-11-08", 7);
    expect(s.streak.freezes).toBe(2);
    study(s, "2026-11-15", 7);
    expect(s.streak).toEqual({ current: 21, longest: 21, lastDay: "2026-11-21", freezes: 2 });
  });

  it("can earn one back after using one", () => {
    const s = withFreezes(2);
    study(s, "2026-12-16", 7); // missed the 15th
    expect(s.streak).toMatchObject({ current: 14, freezes: 2 });
  });
});

describe("missed days", () => {
  it("covers one missed day without adding to the streak", () => {
    const s = withFreezes(1);
    addXp(s, 50, "2026-12-16");
    expect(s.streak).toEqual({ current: 8, longest: 8, lastDay: "2026-12-16", freezes: 0 });
    expect(s.news.freeze).toEqual({ days: ["2026-12-15"], saved: true });
  });

  it("covers a day the student practiced but didn't reach the goal", () => {
    const s = withFreezes(1);
    addXp(s, 40, "2026-12-15");
    addXp(s, 50, "2026-12-16");
    expect(s.streak).toMatchObject({ current: 8, freezes: 0 });
  });

  it("covers two in a row with two freezes", () => {
    const s = withFreezes(2);
    settleStreak(s, "2026-12-17");
    expect(s.streak).toEqual({ current: 7, longest: 7, lastDay: "2026-12-16", freezes: 0 });
    expect(displayStreak(s, "2026-12-17")).toBe(7);
  });

  it("ends the streak on a missed day with no freeze left", () => {
    const s = withFreezes(0);
    addXp(s, 50, "2026-12-16");
    expect(s.streak).toMatchObject({ current: 1, longest: 7, freezes: 0 });
    expect(s.news.freeze).toBeNull();
  });

  it("uses up the freezes in a longer gap, then ends the streak", () => {
    const s = withFreezes(2);
    settleStreak(s, "2026-12-18");
    expect(s.streak).toMatchObject({ current: 0, longest: 7, freezes: 0 });
    expect(s.news.freeze).toEqual({ days: ["2026-12-15", "2026-12-16"], saved: false });
    addXp(s, 50, "2026-12-18");
    expect(s.streak.current).toBe(1);
  });

  it("comes out the same whether or not the app was opened during the gap", () => {
    for (const freezes of [0, 1, 2])
      for (let gap = 1; gap <= 5; gap++) {
        const daily = withFreezes(freezes);
        const once = withFreezes(freezes);
        const back = addDays("2026-12-14", gap + 1);
        for (let i = 1; i <= gap + 1; i++) settleStreak(daily, addDays("2026-12-14", i));
        settleStreak(once, back);
        expect(daily, `${freezes} freezes, ${gap} missed`).toEqual(once);
        expect(daily.streak.current).toBe(gap <= freezes ? 7 : 0);
      }
  });

  it("does nothing twice, today, before any streak, or after the streak has ended", () => {
    const s = withFreezes(2);
    settleStreak(s, "2026-12-16");
    const settled = structuredClone(s);
    settleStreak(s, "2026-12-16");
    expect(s).toEqual(settled);

    const fresh = defaultState();
    settleStreak(fresh, "2026-12-16");
    expect(fresh).toEqual(defaultState());

    const ended = withFreezes(0);
    settleStreak(ended, "2026-12-16");
    ended.streak.freezes = 1;
    settleStreak(ended, "2026-12-20");
    expect(ended.streak.freezes).toBe(1);
  });

  it("shows the right streak even before the missed day is settled", () => {
    const s = withFreezes(1);
    expect(displayStreak(s, "2026-12-15")).toBe(7);
    expect(displayStreak(s, "2026-12-16")).toBe(7);
    expect(displayStreak(s, "2026-12-17")).toBe(0);
    expect(displayStreak(defaultState(), "2026-12-17")).toBe(0);
  });
});

describe("local midnight", () => {
  it("a day isn't missed until local midnight ends it", () => {
    const s = withFreezes(1);
    settleStreak(s, localDay(new Date(2026, 11, 15, 23, 59, 59)));
    expect(s.streak.freezes).toBe(1);
    settleStreak(s, localDay(new Date(2026, 11, 16, 0, 0, 0)));
    expect(s.streak.freezes).toBe(0);
    expect(s.news.freeze?.days).toEqual(["2026-12-15"]);
  });

  it("answers just before and just after midnight are two days in a row", () => {
    const s = defaultState();
    addXp(s, 50, localDay(new Date(2026, 11, 14, 23, 59)));
    addXp(s, 50, localDay(new Date(2026, 11, 15, 0, 1)));
    expect(s.streak.current).toBe(2);
  });

  it("counts missed days across clock changes and the new year", () => {
    for (const [last, missed, back] of [
      ["2026-03-07", "2026-03-08", "2026-03-09"],
      ["2026-10-31", "2026-11-01", "2026-11-02"],
      ["2026-12-30", "2026-12-31", "2027-01-01"],
    ] as const) {
      const s = defaultState();
      s.streak = { current: 7, longest: 7, lastDay: last, freezes: 1 };
      addXp(s, 50, back);
      expect(s.streak.current).toBe(8);
      expect(s.news.freeze?.days).toEqual([missed]);
    }
  });
});

describe("freeze message", () => {
  it("names the day covered", () => {
    const s = withFreezes(1);
    expect(freezeMessage(s)).toBeNull();
    settleStreak(s, "2026-12-16");
    expect(freezeMessage(s)).toBe("A streak freeze covered Tuesday, Dec 15. Your streak is safe!");
  });

  it("names both days, and says when the streak ended anyway", () => {
    const s = withFreezes(2);
    settleStreak(s, "2026-12-18");
    expect(freezeMessage(s)).toMatch(/^Streak freezes covered Tuesday, Dec 15 and Wednesday, Dec 16\. .*starts over/);
  });

  it("no longer says the streak is safe if it ends before the student reads it", () => {
    const s = withFreezes(1);
    settleStreak(s, "2026-12-16");
    settleStreak(s, "2026-12-17");
    expect(s.news.freeze).toEqual({ days: ["2026-12-15"], saved: false });
  });

  it("drops an unread message about an old streak when a new one uses a freeze", () => {
    const s = withFreezes(1);
    settleStreak(s, "2026-12-17"); // ended
    study(s, "2026-12-17", 7);
    settleStreak(s, "2026-12-25"); // missed the 24th
    expect(s.news.freeze).toEqual({ days: ["2026-12-24"], saved: true });
  });
});
