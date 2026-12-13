import { describe, expect, it } from "vitest";
import { parseRational, rat, eq, formatRational } from "../src/engine/rational";

const p = (s: string) => {
  const r = parseRational(s);
  return r ? formatRational(r) : null;
};

describe("parseRational", () => {
  it.each([
    ["7", "7"],
    ["-7", "-7"],
    ["⁻7", "-7"],
    ["−7", "-7"],
    ["2.5", "5/2"],
    [".25", "1/4"],
    ["-0.75", "-3/4"],
    ["3/4", "3/4"],
    ["6/8", "3/4"],
    ["-3/4", "-3/4"],
    ["1 3/4", "7/4"],
    ["-1 3/4", "-7/4"],
    ["  2  1/2 ", "5/2"],
    ["1,200", "1200"],
    ["234.60", "1173/5"],
    ["0", "0"],
    ["1.5/3", "1/2"],
  ])("%s → %s", (input, expected) => {
    expect(p(input)).toBe(expected);
  });

  it.each(["", "abc", "1/0", "1 3/0", "--2", "2-3", "1/2/3", "3 x", ".", "1 2"])("rejects %j", (input) => {
    expect(parseRational(input)).toBeNull();
  });

  it("treats equivalent forms as equal", () => {
    expect(eq(parseRational("1/4")!, parseRational("0.25")!)).toBe(true);
    expect(eq(parseRational("2/8")!, rat(1, 4))).toBe(true);
    expect(eq(parseRational("1 1/2")!, parseRational("3/2")!)).toBe(true);
  });
});
