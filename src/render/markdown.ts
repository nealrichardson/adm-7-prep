import { marked } from "marked";
import { renderTex, splitMath } from "./math";

const cache = new Map<string, string>();

/**
 * Content Markdown + KaTeX → HTML. Math is rendered first and swapped back in
 * after Markdown, so Markdown never sees (or mangles) TeX.
 * Content is authored in this repo, so the HTML is trusted.
 */
export function renderContent(text: string, inline = false): string {
  const key = (inline ? "i:" : "b:") + text;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;

  const rendered: string[] = [];
  const withTokens = splitMath(text)
    .map((seg) => {
      if (seg.kind === "text") return seg.value;
      rendered.push(renderTex(seg.value, seg.display));
      return `@@M${rendered.length - 1}@@`;
    })
    .join("");
  const html = (
    inline ? marked.parseInline(withTokens, { async: false }) : marked.parse(withTokens, { async: false })
  ).replace(/@@M(\d+)@@/g, (_, i: string) => rendered[Number(i)]!);
  cache.set(key, html);
  return html;
}
