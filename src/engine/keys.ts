/** What has keyboard focus: a text field, an answer choice, another button or link, or nothing in particular. */
export type KeyFocus = "typing" | "choice" | "control" | "page";

export type KeyAction = { do: "pick"; index: number } | { do: "submit" } | null;

/**
 * What a key press does on a question. Null leaves the key to the browser, so Enter still
 * follows a link or presses a button, and letters still type.
 *
 * - A–D or 1–4 picks a choice.
 * - Arrow keys move between the choices, as in any set of radio buttons.
 * - Enter checks the answer, or continues once it's been checked.
 */
export function problemKey(
  key: string,
  q: {
    focus: KeyFocus;
    /** Number of answer choices; 0 for a typed answer. */
    choices: number;
    /** Index of the choice with keyboard focus, or -1. */
    at: number;
    /** Something is picked or typed. */
    hasAnswer: boolean;
    /** The answer has been checked. */
    answered: boolean;
  },
): KeyAction {
  if (q.focus === "typing") return null;
  if (key === "Enter") return q.focus !== "control" && (q.hasAnswer || q.answered) ? { do: "submit" } : null;
  if (q.answered || q.choices === 0) return null;

  if (q.focus === "choice" && q.at >= 0) {
    const step = key === "ArrowDown" || key === "ArrowRight" ? 1 : key === "ArrowUp" || key === "ArrowLeft" ? -1 : 0;
    if (step !== 0) return { do: "pick", index: (q.at + step + q.choices) % q.choices };
  }
  if (key.length !== 1) return null;
  const index = Math.max("ABCD".indexOf(key.toUpperCase()), "1234".indexOf(key));
  return index >= 0 && index < q.choices ? { do: "pick", index } : null;
}

/** The one choice Tab stops at: the picked one, or the first. */
export const tabStop = (picked: number): number => Math.max(picked, 0);
