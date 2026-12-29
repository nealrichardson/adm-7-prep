import { describe, expect, it } from "vitest";
import { pageTitle } from "../src/engine/pageTitle";

describe("pageTitle", () => {
  it("names each screen", () => {
    const title = (path: string, unit?: string) => pageTitle(path.split("/").filter(Boolean), unit);
    expect(title("")).toBe("Math 7 Prep");
    expect(title("unit/4", "Linear expressions")).toBe("Unit 4: Linear expressions · Math 7 Prep");
    expect(title("unit/4/lesson/2", "x")).toBe("Lesson 2, Unit 4 · Math 7 Prep");
    expect(title("unit/4/lesson", "x")).toBe("Lesson 1, Unit 4 · Math 7 Prep");
    expect(title("unit/4/practice", "x")).toBe("Unit 4 practice · Math 7 Prep");
    expect(title("unit/4/check", "x")).toBe("Unit 4 check · Math 7 Prep");
    expect(title("review")).toBe("Mixed review · Math 7 Prep");
    expect(title("review/4")).toBe("Review quiz: after Unit 4 · Math 7 Prep");
    expect(title("exam")).toBe("Mock exam · Math 7 Prep");
    expect(title("exam/take")).toBe("Mock exam · Math 7 Prep");
    expect(title("exam/report/2")).toBe("Mock exam 2 results · Math 7 Prep");
    expect(title("map/B")).toBe("Part B: Balance Bluffs · Math 7 Prep");
    expect(title("map/world")).toBe("World map · Math 7 Prep");
    expect(title("map/castle")).toBe("Castle Quibble · Math 7 Prep");
    expect(title("units")).toBe("All units · Math 7 Prep");
    expect(title("badges")).toBe("Badges · Math 7 Prep");
    expect(title("settings")).toBe("Settings · Math 7 Prep");
    expect(title("content-review/4")).toBe("Content review · Math 7 Prep");
    expect(title("figures")).toBe("Figures · Math 7 Prep");
  });

  it("says when there's no such page or unit", () => {
    expect(pageTitle(["nope"])).toBe("Page not found · Math 7 Prep");
    expect(pageTitle(["unit", "99", "check"])).toBe("Page not found · Math 7 Prep");
  });
});
