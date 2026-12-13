import { describe, expect, it } from "vitest";
import { addDays, daysBetween, localDay } from "../src/engine/dates";

describe("dates", () => {
  it("uses the local calendar day, not UTC", () => {
    // 11:30 pm local on Mar 9 is still Mar 9 locally whatever the UTC date is.
    expect(localDay(new Date(2026, 2, 9, 23, 30))).toBe("2026-03-09");
    expect(localDay(new Date(2026, 2, 10, 0, 5))).toBe("2026-03-10");
  });
  it("adds days across month/year boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
    expect(addDays("2026-03-08", 1)).toBe("2026-03-09"); // US DST change
  });
  it("counts days between", () => {
    expect(daysBetween("2026-12-30", "2027-01-02")).toBe(3);
  });
});
