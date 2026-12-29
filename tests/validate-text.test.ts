import { describe, expect, it } from "vitest";
import { checkText } from "../src/content/validate";

const check = (where: string, text: string) => checkText({ where, text });

// Results are remembered per snippet, so a second look must say the same as the first.
describe("math in content text", () => {
  it("reports a broken snippet everywhere it appears", () => {
    const bad = String.raw`\(\frac{1}{2\)`;
    const [first] = check("a", bad);
    expect(first).toMatch(/^a: KaTeX error in /);
    expect(check("b", bad)).toEqual([first!.replace("a:", "b:")]);
    expect(check("c", `${bad} and ${bad}`)).toHaveLength(2);
  });

  it("accepts a good snippet every time", () => {
    for (let i = 0; i < 2; i++) expect(check("a", String.raw`\(\tfrac{1}{2}x\)`)).toEqual([]);
  });

  it("doesn't mix up inline and display math", () => {
    // \tag is only allowed in display math.
    const tagged = String.raw`x = 1 \tag{1}`;
    expect(check("a", `\\[${tagged}\\]`)).toEqual([]);
    expect(check("a", `\\(${tagged}\\)`).join()).toMatch(/KaTeX error/);
    expect(check("a", `\\[${tagged}\\]`)).toEqual([]);
  });

  it("still checks how negatives are written in a repeated snippet", () => {
    for (let i = 0; i < 2; i++) expect(check("a", String.raw`\(x = -5\)`).join()).toMatch(/raised minus/);
  });
});
