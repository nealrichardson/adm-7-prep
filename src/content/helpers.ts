/**
 * Authoring helpers. Content text is Markdown; math goes in \( … \) (inline) or
 * \[ … \] (display). Use the `md` tag (String.raw) so backslashes need no escaping:
 *
 *   prompt: md`Which expression is equivalent to \(\ng 3(x + 7) - 5x\)?`
 *
 * `\ng` is a KaTeX macro for the raised minus the NC test prints on negative
 * numbers (⁻5). In plain text, use the character ⁻ directly. `$` is not a math
 * delimiter: write money as $4.50.
 */
import { LETTERS, type Letter, type Problem } from "../engine/types";

export const md = String.raw;

/** KaTeX macros shared by the app and the validator. */
export const KATEX_MACROS = { "\\ng": "{}^{-}" } as const;

/** Integer as LaTeX, raised minus for negatives. */
export function num(n: number): string {
  return n < 0 ? `\\ng ${Math.abs(n)}` : `${n}`;
}

/** a·v + b as LaTeX, e.g. (-3, 4, "x") → "\ng 3x + 4"; (1, -2) → "x - 2". */
export function linear(a: number, b: number, v = "x"): string {
  let s = "";
  if (a !== 0) {
    const mag = Math.abs(a) === 1 ? "" : `${Math.abs(a)}`;
    s = `${a < 0 ? "\\ng " : ""}${mag}${v}`;
  }
  if (b !== 0) {
    if (s === "") s = num(b);
    else s += b < 0 ? ` - ${Math.abs(b)}` : ` + ${b}`;
  }
  return s === "" ? "0" : s;
}

export type Option = { text: string; note?: string; key: number };

/**
 * Build the mc fields from a correct option and three distractors. Options are
 * ordered by `key` (ascending), the convention on the real test.
 * Throws if any two option texts are equal.
 */
export function mcFields(
  correct: Omit<Option, "note">,
  distractors: Option[],
): Pick<Problem, "choices" | "answer" | "distractorNotes"> {
  if (distractors.length !== 3) throw new Error("need exactly 3 distractors");
  const all = [{ ...correct, isCorrect: true }, ...distractors.map((d) => ({ ...d, isCorrect: false }))];
  if (new Set(all.map((o) => o.text)).size !== 4) throw new Error("duplicate choices");
  all.sort((a, b) => a.key - b.key);
  const notes: Partial<Record<Letter, string>> = {};
  let answer: Letter = "A";
  all.forEach((o, i) => {
    const letter = LETTERS[i]!;
    if (o.isCorrect) answer = letter;
    else if ("note" in o && o.note) notes[letter] = o.note;
  });
  return { choices: all.map((o) => o.text), answer, distractorNotes: notes };
}
