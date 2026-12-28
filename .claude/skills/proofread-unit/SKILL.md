---
name: proofread-unit
description: Proofread a unit of study content (lessons, lesson questions, authored problems and generator output) by solving every question without seeing the answer key, comparing, then checking wording and explanations, fixing what's wrong, and marking the unit reviewed. Use when asked to proofread, check or review a unit's questions or content, or before a unit is released.
argument-hint: "[unit numbers; default: every unit with reviewed: false]"
---

# Proofread a unit

This check stands in for an adult reading every question, so a wrong answer you miss is one a student gets taught. Solve first, look at the key second.

**Who does it.** The proofreader must not have written the unit or already seen its answers. If you have, or if there are several units, give each unit to its own fresh subagent and have it follow this file from step 1. Several units at once need separate git worktrees; tell each subagent not to commit, and commit the results yourself.

## 1. Export the questions without answers

Pick a scratch directory outside the repo. For unit N:

```sh
npx tsx scripts/proofread.ts N questions > <scratch>/uN-questions.md
```

This lists every lesson question, authored problem, and several samples from each generator, with no answers, explanations or notes. **Don't open the unit's content files or `#/content-review` until step 3.**

## 2. Solve every question

Work through each one from the text alone, as a careful student would. Don't sample or skip. Use a script for arithmetic if it helps, but set up each problem yourself. Write `<scratch>/uN-answers.json`:

```json
{
  "7.EE.1-01": "B",
  "like-terms/2": "6",
  "7.EE.2-11": { "answer": "C", "note": "\"rest\" could mean two things" }
}
```

- Multiple choice: test **all four** choices and give every one that is defensible, such as `"BC"`. Use `"none"` if none is.
- Numeric: a value the app accepts, such as `-3.5`, `3/4` or `1 3/4`. If more than one answer is reasonable, say so in the note.
- Add a note for anything that made you stop: unclear wording, missing information, odd numbers, an unrealistic situation, a clumsy sentence.

Then compare:

```sh
npx tsx scripts/proofread.ts N compare <scratch>/uN-answers.json
```

For each mismatch, solve it again before deciding who is wrong. Never change your answer just to match the key. If you made a slip, ask whether the wording invited it.

## 3. Read the unit with the key

Now read `lesson.ts`, `lesson-questions.ts`, `problems.ts` and `generators.ts`. Imagine a strong 6th or 7th grader working alone.

- **Lesson:** true, clear, in a sensible order, and enough to answer that lesson's questions. Rework every example.
- **Wording:** short and natural; one possible reading; no awkward phrases; realistic people, prices and amounts. Read each question aloud in your head. ("Which expression shows that each notebook-and-folder pair costs $3?" is the kind of sentence to catch.)
- **Explanation:** every step valid, and it ends at the keyed answer.
- **Distractor notes:** do the mistake the note describes and confirm it gives that choice.
- **Figures:** run `npx tsx scripts/figures.ts N <scratch>/uN-figures` and look at every image. Each must match the text and its data, be easy to read, and not give the answer away. `alt` must give enough to answer without the picture, but not the answer.
- **Settings:** `calculator` follows the rule in AGENTS.md, difficulty is plausible, units are right, and the unit problem sits in the right lesson's `practice.quiz`.
- **Variety:** no two questions nearly the same; correct letters spread over A–D.
- **Released items:** if `resources/question-style-reference.md` exists, confirm nothing copies an item, reuses its numbers or lightly rewords it. Sharing a question type is fine. Never quote it.

## 4. Fix

Fix what you find, keeping each problem's id, standard and purpose. Solve anything you change again from scratch, and recheck its choices, notes and explanation. A generator fix needs a regression test. If a fix needs a decision from the user, file a kata issue with the problem's id.

Run `npm run check`.

## 5. Finish

Set `reviewed: true` in the unit's `index.ts` only if every question was solved, every mismatch and note is settled, and the checks pass. Otherwise leave it `false` and say what's left. This skill is the only way an agent may set the flag.

Commit the fixes and the flag together, with a message that starts `Proofread Unit N` and gives the number of questions solved, mismatches and fixes. Then follow the roborev steps in AGENTS.md.

Report briefly: questions solved, mismatches and who was wrong, what you changed (ids), and anything left open.
