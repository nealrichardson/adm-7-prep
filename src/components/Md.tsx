import { renderContent } from "../render/markdown";

/** Render content Markdown + KaTeX. `inline` avoids wrapping <p> tags. */
export function Md({ text, inline = false, class: cls }: { text: string; inline?: boolean; class?: string }) {
  const html = renderContent(text, inline);
  return inline ? (
    <span class={cls} dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <div class={`md ${cls ?? ""}`} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
