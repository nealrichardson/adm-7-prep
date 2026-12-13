import katex from "katex";
import { KATEX_MACROS } from "../content/helpers";

export type Segment =
  | { kind: "text"; value: string }
  | { kind: "math"; value: string; display: boolean };

const MATH = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;

/** Split content text into plain-text and math segments (\( … \) inline, \[ … \] display). */
export function splitMath(text: string): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  for (const m of text.matchAll(MATH)) {
    if (m.index > last) out.push({ kind: "text", value: text.slice(last, m.index) });
    out.push({ kind: "math", value: (m[1] ?? m[2])!, display: m[1] !== undefined });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ kind: "text", value: text.slice(last) });
  return out;
}

export function renderTex(tex: string, display: boolean, strict = false): string {
  return katex.renderToString(tex, {
    displayMode: display,
    throwOnError: strict,
    macros: { ...KATEX_MACROS },
    output: "htmlAndMathml",
  });
}
