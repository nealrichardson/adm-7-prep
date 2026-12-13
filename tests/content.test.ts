import { describe, expect, it } from "vitest";
import { UNIT_CONTENT, UNIT_META } from "../src/content/units";
import { validateContent } from "../src/content/validate";

describe("content", () => {
  it("passes the validator", () => {
    const units = UNIT_META.flatMap((meta) => {
      const content = UNIT_CONTENT[meta.id];
      return content ? [{ meta, content }] : [];
    });
    expect(validateContent(units)).toEqual([]);
  });
});
