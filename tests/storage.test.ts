import { describe, expect, it } from "vitest";
import { migrate } from "../src/storage/migrations";
import { defaultState } from "../src/storage/schema";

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
    expect(s.units[4]).toEqual({ status: "mastered", lessonSeen: false, recent: [] });
    expect(s.settings.sound).toBe(false);
    expect(s.settings.dailyGoal).toBe(50);
    expect(s.streak).toEqual(defaultState().streak);
  });
  it("round-trips through JSON", () => {
    const s = defaultState();
    s.xp.total = 120;
    expect(migrate(JSON.parse(JSON.stringify(s)))).toEqual(s);
  });
});
