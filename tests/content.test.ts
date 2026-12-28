import { describe, expect, it } from "vitest";
import { UNIT_CONTENT, UNIT_META } from "../src/content/units";
import { validateContent } from "../src/content/validate";

const units = UNIT_META.flatMap((meta) => {
  const content = UNIT_CONTENT[meta.id];
  return content ? [{ meta, content }] : [];
});

describe("content", () => {
  // 1,000 seeds per generator takes about a second a unit, more on a busy machine.
  it.each(units.map((u) => [u.meta.id, u] as const))("unit %i passes the validator", { timeout: 30_000 }, (_, unit) => {
    expect(validateContent([unit])).toEqual([]);
  });
  it("has no problem id in two units", () => {
    const ids = units.flatMap((u) => u.content.problems.map((p) => p.id));
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });
});
