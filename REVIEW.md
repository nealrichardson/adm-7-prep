# Review guidelines

This is a study app for a grade 7 math exam: a static Preact site with no backend and all state in `localStorage`. The user is one student. The most harmful bugs are teaching wrong math, marking a right answer wrong, and losing saved progress. `AGENTS.md` has the full project rules.

## Always check

**Tests.** Missing tests are a finding, not a suggestion. Report at least medium severity when:

- behavior changes in `src/engine/`, `src/storage/`, `src/render/`, `src/content/helpers.ts` or `src/content/validate.ts` without tests in the same commit;
- a bug fix has no regression test that would fail without the fix;
- tests cover only the normal path and skip edge cases that matter, such as thresholds, empty state, day boundaries, or negative and fractional answers;
- a new validator rule has no test showing that it rejects bad content;
- a new generator has no test that recomputes its answers independently;
- a test is deleted, skipped, or weakened without a stated reason;
- testable logic is added to a screen or component instead of the engine.

Name the untested behavior and the case that should be tested.

**Math.** Solve every new or changed problem yourself. The validator checks format, not correctness. Confirm that:

- the answer is right and the explanation reaches it by valid steps;
- exactly one multiple-choice option is correct, with no other option equivalent to it;
- each distractor note describes a mistake that really produces that choice;
- generators hold up at the ends of their ranges, including zero, one, and negative values.

**Saved progress.** A change to `State` needs matching updates to `defaultState()` and `migrate()`, plus a storage test. Existing progress must survive.

**Engine purity.** Engine functions take an explicit `today` (a local date, never UTC). They don't touch the DOM or storage, or read the clock. Generators must be deterministic for a given seed.

**Released test items.** Nothing from `resources/` may be committed, copied, lightly reworded, or reused with the same numbers. Don't quote that material in a finding; point to the problem's `id` instead. Matching a released item's question type and solution steps is fine.

## Don't report

- `reviewed: false` on a unit. An adult flips it after checking the content. An agent setting it to `true` *is* a finding.
- Raised minus signs (`⁻5`, `\ng 5`), `\( … \)` math delimiters, or a plain `$` for money. These are deliberate.
- Unit 5 using the older card flow without `practice` blocks, or features listed as "Deferred" in `IMPLEMENTATION_PLAN.md`.
- Missing component or browser tests for changes that affect only markup or styling.
- Missing tests for individual authored problems. The validator covers their format; check their math as described above.
- Risks that need a server, multiple users, or an attacker. Students can edit their own `localStorage`, and that's fine.
- Style that ESLint and TypeScript already accept, or abstractions for needs that don't exist yet.
