# AGENTS.md

Study app for the CHCCS Advanced Math 7 "demonstrating mastery" exam. A static Vite + TypeScript + Preact site with all state in `localStorage`, deployed to GitHub Pages. Read [PLAN.md](PLAN.md) for the goals and [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) for the design decisions, unit map, and milestones. Status: all 30 units are written and proofread, and the features in the plan are built except sounds and animations, final layout and accessibility polish, and publishing.

## Commands

```sh
npm run dev        # dev server; unreviewed units are visible in dev builds
npm run check      # typecheck + lint + tests + content validator (run before committing)
npm run validate   # content validator only (also runs in CI and blocks deploy)
npm run build      # production build to dist/
```

## Layout

- `src/engine/`: pure logic, no DOM. `rational.ts` + `checker.ts` (exact answer checking), `progress.ts` (mastery EWMA, readiness, XP, streak, unit status), `lessons.ts` (units taught lesson by lesson: three in a row to pass, the 10-question cap, quizzes), `scheduler.ts` (picks practice / unit check / review problems), `rng.ts`, `dates.ts`.
- `src/storage/`: `schema.ts` (the `State` type, key `adm7:v1`), `migrations.ts`, `store.ts` (tiny global store + `useAppState`).
- `src/content/`: `units.ts` (all 30 units' metadata + `UNIT_CONTENT` registry), `helpers.ts` (authoring helpers), `validate.ts`, one folder per unit (`uNN-slug/` with `lesson.ts`, `problems.ts`, `generators.ts`, `index.ts`).
- `src/screens/`, `src/components/`: Preact UI. `src/render/`: Markdown + KaTeX rendering.
- `src/visuals/`: figures as plain data (`types.ts`) drawn as SVG. `examples.ts` has every kind, shown at `#/figures`.
- `tests/`: vitest. `tests/content.test.ts` runs the validator.

## Rules

- **Never copy released test items.** `resources/` holds NCDPI released forms and a transcription (`question-style-reference.md`). It is a style reference only, is gitignored, and must never be committed, shipped, or quoted in content. Matching a released item's question type and solution steps is encouraged: that is what the student needs to practice. The story, wording and numbers must be our own, so don't reuse an item's numbers or lightly reword it.
- **Engine functions stay pure.** They take `State` plus an explicit `today` (local `YYYY-MM-DD` from `localDay()`, never UTC) and mutate the state they are given. The UI calls them inside `update(...)`.
- **Schema changes need a migration.** If you change `State`, update `defaultState()` and `migrate()`, and add a storage test.
- **Tests are required, not optional.** Every behavior change in `src/engine/`, `src/storage/`, `src/render/`, or `src/content/helpers.ts` and `validate.ts` ships with tests in the same commit, covering edge cases and failure paths as well as the normal path. Every bug fix comes with a regression test that fails without the fix. Each new validator rule needs a test showing that it rejects bad content. Each new generator needs a test that recomputes its answers independently (see `tests/u04-generators.test.ts`); the validator can't tell whether the math is right.
- **Keep logic out of the UI.** Screens and components have no automated tests, so put decisions and calculations in the engine, where they can be tested.
- Never delete, skip, or weaken a test to make the suite pass. If you can't test something, say so and explain why.

## Reviews

roborev reviews every commit in the background, using the guidance in [REVIEW.md](REVIEW.md). After committing:

1. Run `roborev job wait <sha>` as a background task and carry on; don't block on it. It exits 1 for a failed review as well as for an error, so read the output either way.
2. Read the findings with `roborev job show <sha>`.
3. Check each finding against the code before acting on it. Fix the real ones, with tests. Don't dismiss a missing-test finding without a specific reason.
4. Record what you did with `roborev job comment <job-id> -m "..."`, including why you rejected any finding, then run `roborev job close <job-id>`.

At the start of a session, run `roborev job list --open` and tell the user about any reviews left over from earlier work.

## Writing content

Each standard needs exactly **20 authored problems** (`id` like `7.EE.1-07`). Each unit also has 2–5 lesson cards (1–3 for review units) and, optionally, generators. The validator enforces the mechanics; you are responsible for the math.

- **Lessons.** Give every card a stable `id` and a `practice` block (see Units 4 and 5). A lesson needs `check` plus at least 3 easy, single-skill `questions` if it has a generator, or at least 9 if it doesn't. These are separate from the 20 per standard. `practice.quiz` lists the unit problems a student can do after that lesson, and each unit problem belongs to exactly one lesson.
- Text is Markdown. Math goes in `\( … \)` or `\[ … \]`; `$` is **not** a math delimiter (write money as `$4.50`). Use the `md` tag (`String.raw`) so backslashes need no escaping.
- **Figures.** Put `${fig({ kind: "plane", alt: "…", … })}` on its own line in a prompt, lesson or explanation, or as a whole choice. The kinds and their options are in `src/visuals/types.ts`; copy from `src/visuals/examples.ts`.
  - `alt` says what a student needs to know to answer without seeing the figure. It must not give the answer away.
  - Figure text is plain: `⁻5`, `x²`, `(3x + 10)°`, no TeX. Lone lowercase letters become italic.
  - Geometry is drawn to scale from real coordinates. Set `notToScale` only when the question needs it.
  - The validator catches overlapping labels, wrong angles and things off the grid, but not everything. Draw the unit with `npx tsx scripts/figures.ts <unit> <dir>` and **look at every image**.
- Negative numbers use the test's **raised minus**: `\ng 5` inside math, `⁻5` in plain text. The validator rejects `-5`.
- Follow the style patterns in `resources/question-style-reference.md`:
  - bulleted givens;
  - stock phrasings ("Which expression is equivalent to…?");
  - emphasis in `***bold italic***`;
  - units in every multiple-choice choice;
  - numeric choices in numeric order (generators whose choices are expressions shuffle them instead).
- Mix of difficulty: about 30% DOK 1, 60% DOK 2, 10% DOK 3.
- Set `calculator: true` only where a calculator genuinely helps: money to the cent, awkward percents or decimals, or rounded answers. Simplifying with easy numbers, writing an expression, and arithmetic with friendly numbers are `calculator: false`. If a unit needs more calculator problems, make the numbers awkward instead of just setting the flag.
- Every multiple-choice distractor must come from a specific, nameable mistake, and its `distractorNotes` entry says what the mistake is. Every problem has a step-by-step `explanation`.
- Numeric answers must fit the 10-character gridded box (`0-9 . - /`, space for mixed numbers). Any equivalent form is accepted.
- **Double-solve** every problem before committing. Recompute each answer independently (a throwaway script that recomputes the values is good) and confirm that exactly one choice is correct.
- New units start with `reviewed: false`. They are hidden in production until they have been proofread. Only the `proofread-unit` skill (`.claude/skills/proofread-unit/SKILL.md`) may set `reviewed: true`, and only when it finishes with nothing unresolved. The proofreader must not be the author. Students catch the rest with "Report a problem".
- Generators (`Generator.make(rng)`) must be deterministic for a seed. The validator runs each one on 1,000 seeds.
- To add a unit, create its folder and register it in `UNIT_CONTENT` in `src/content/units.ts`. Add standard names to `STANDARD_NAMES`.
