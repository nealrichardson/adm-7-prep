import type { KeyFocus } from "../engine/keys";

/**
 * Move keyboard focus to something that isn't a control, like a heading. Used when what had
 * focus is gone, so Tab carries on from the new content and a screen reader reads it.
 */
export function focusOn(el: HTMLElement | null, options?: FocusOptions): void {
  if (!el) return;
  el.tabIndex = -1;
  el.focus(options);
}

/** Go to the top of a new screen, with focus on its title. */
export function focusTitle(): void {
  window.scrollTo(0, 0);
  focusOn(document.querySelector("main h1"), { preventScroll: true });
}

/** What kind of thing a key press landed on. */
export function focusKind(target: EventTarget | null): KeyFocus {
  if (!(target instanceof Element)) return "page";
  if (target.closest("input, textarea, select")) return "typing";
  if (target.closest(".choice")) return "choice";
  return target.closest("a, button, summary") ? "control" : "page";
}
