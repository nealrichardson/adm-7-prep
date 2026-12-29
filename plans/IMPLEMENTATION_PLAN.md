# Implementation plan: ADM Advanced Math 7 prep app

Companion to [PLAN.md](PLAN.md). This file records the design decisions and how the work is broken down.

## Decisions made

| Topic | Decision |
|---|---|
| Scope | The 40 standards listed in PLAN.md, plus review units for the 7 grade-7 standards the list leaves out: 7.RP.1–3, 7.NS.1–3 and 7.G.4. The list probably omits them because Advanced Math 6 already covers them, but they made up 40% of the released Grade 7 test. 8.G.5 (angle sums, parallel lines) stays out: it's a Math 8 standard that isn't part of Advanced Math 7. That makes 47 standards in all. |
| Problems | Hybrid: 20 authored problems per standard (written by Claude, each one individually, and proofread by a separate agent), checked into the source, plus seeded random generators for topics that suit them, so practice never runs out. |
| Units | 30 units grouped by topic and ordered so earlier units build skills for later ones. Every problem is still tagged with its exact NC code. |
| Stack | Vite + TypeScript + Preact (about 3 KB) on a static site; GitHub Actions builds it and deploys to GitHub Pages. KaTeX renders math. Visuals are drawn by custom SVG components (no charting library). |
| State | One user per browser. All progress lives in `localStorage` under a versioned schema. |
| Resume code | Settings shows a code such as `14-K7XQ2MB`. Typing just `14` also works. |
| Gamification | Streak, XP with a daily goal, streak freezes, badges, and sounds and animations (can be muted). |
| Mock exam | Available any time, including as a day-one diagnostic. |

### Matching the style of the real test
North Carolina's released tests are a style reference only. No item is copied from them. The app matches these features:
- **Two answer formats.** Multiple choice (4 options, A–D) and *gridded response*: a typed number using only `0-9 . - /` and a space for mixed numbers (`1 3/4`).
- **Two sections.** The test is split into a calculator-inactive part (about 15 items) and a calculator-active part (about 30 items). Every problem carries a `calculator` flag so the mock exam can copy this split.
- **Depth of Knowledge (DOK) levels 1–3.** These are stored as `difficulty`.
- **Wording and distractors.** Problems use the test's plain wording and stock phrasings, and each distractor comes from a specific mistake. The stories, wording and numbers are our own. The patterns are listed in [AGENTS.md](../AGENTS.md).

## Unit map (teaching order)

**Why this order.** The standards fall into a few topic chains that run side by side, such as arithmetic → algebra → functions, ratios → scale → similarity, and roots → the Pythagorean theorem. Within each chain, a grade-8 topic always comes after the grade-7 topic it builds on. That's why the order zig-zags between grades. The dependencies that matter:
- Rational-number arithmetic (Unit 1) comes before multi-step problems with rational numbers (Unit 5).
- Ratios and proportional relationships (Units 2–3) come before scale drawings (Unit 12) and slope (Units 27–28). They also underlie most word problems.
- Writing and solving equations (Unit 6) comes before harder equations (Unit 11), which come before functions (Units 26–28) and systems of equations (Unit 29).
- Square roots and irrational numbers (Unit 8) come before the Pythagorean theorem (Unit 24).
- Exponents (Unit 7) come before scientific notation (Units 9–10).
- Scale drawings (Unit 12) come before dilations and similarity (Unit 23).
- Circles (Unit 15) come before area and volume (Unit 16) and before cylinders, cones and spheres (Unit 25).
- Slope and intercept (Units 27–28) come before scatter plots and lines of fit (Unit 30).

Two placements are judgment calls rather than dependencies:
- **Part E (grade-7 statistics and probability)** depends on nothing else. It sits in the middle to break up a long run of algebra and geometry, and could be moved anywhere.
- **Part C before Part D** is a convenience. Grade-7 geometry doesn't need exponents.

**Review units (Part A, and Unit 15)** cover the grade-7 standards that Advanced Math 6 has probably already taught. They have 1–3 lesson cards instead of 2–5, and they offer **"Test out"**: the student can take the unit check right away and, by passing it, skip the practice. For a student who already knows the material, that makes the start quick and doubles as a placement check. If they don't pass, they get the normal lesson-and-practice path. Review units still have 20 authored problems per standard, so they appear in review quizzes and the mock exam like any other unit.

| # | Unit | Standards |
|---|---|---|
| **Part A: Number & ratio review** (review units) |||
| 1 | Operations with rational numbers (adding, subtracting, multiplying and dividing with negatives, fractions and decimals) | 7.NS.1, 7.NS.2, 7.NS.3 |
| 2 | Ratios, unit rates, and proportional relationships (tables, graphs, equations y = kx) | 7.RP.1, 7.RP.2 |
| 3 | Percents and multi-step ratio problems (tax, tip, discount, markup, percent change) | 7.RP.3 |
| **Part B: Expressions & equations** |||
| 4 | Linear expressions: combine, expand, factor | 7.EE.1, 7.EE.2 |
| 5 | Multi-step problems with rational numbers | 7.EE.3 |
| 6 | Writing & solving equations and inequalities from words; graphing solutions | 7.EE.4 |
| **Part C: Numbers & exponents** |||
| 7 | Integer exponent rules | 8.EE.1 |
| 8 | Square roots, cube roots, and irrational numbers | 8.EE.2, 8.NS.1, 8.NS.2 |
| 9 | Scientific notation: estimating and comparing | 8.EE.3 |
| 10 | Scientific notation: operations | 8.EE.4 |
| 11 | Solving linear equations & inequalities (variables on both sides, distribution, one/none/infinitely many solutions) | 8.EE.7 |
| **Part D: Geometry (grade 7)** |||
| 12 | Scale drawings | 7.G.1 |
| 13 | Building triangles (triangle inequality, unique / many / no triangle) | 7.G.2 |
| 14 | Angle relationships: supplementary, complementary, vertical, adjacent | 7.G.5 |
| 15 | Circles: circumference and area (review unit) | 7.G.4 |
| 16 | Area, surface area, and volume | 7.G.6 |
| **Part E: Statistics & probability (grade 7)** |||
| 17 | Sampling and inference | 7.SP.1, 7.SP.2 |
| 18 | Comparing populations (mean/MAD, median/IQR, box & dot plots) | 7.SP.3, 7.SP.4 |
| 19 | Probability and relative frequency | 7.SP.5, 7.SP.6 |
| 20 | Probability models | 7.SP.7 |
| 21 | Compound events (lists, tables, tree diagrams, simulations) | 7.SP.8 |
| **Part F: Geometry (grade 8)** |||
| 22 | Rigid transformations & congruence | 8.G.2, 8.G.3 |
| 23 | Dilations & similarity | 8.G.3, 8.G.4 |
| 24 | Pythagorean theorem: why it works, converse, applications, distance on the coordinate plane | 8.G.6, 8.G.7, 8.G.8 |
| 25 | Volume of cylinders, cones, and spheres | 8.G.9 |
| **Part G: Functions & systems** |||
| 26 | What is a function? | 8.F.1 |
| 27 | Linear functions in tables, graphs, and equations; comparing them | 8.F.2, 8.F.3 |
| 28 | Modeling with linear functions; qualitative graphs | 8.F.4, 8.F.5 |
| 29 | Systems of equations by graphing | 8.EE.8 |
| **Part H: Bivariate data** |||
| 30 | Scatter plots, lines of fit, two-way tables | 8.SP.1–8.SP.4 |

Units with several standards still need 20 authored problems *per standard*.

## Learning loop

**Changed after the first beta test (December 2026).** Every unit is now taught lesson by lesson.
- Each lesson card is followed by questions. Three right in a row passes the lesson and opens the next one.
- After 10 lesson questions, or once every lesson is passed, comes a 10-question quiz on all the lessons seen so far in the unit. If question 10 is right but doesn't finish the lesson, the student keeps going (at most 2 more questions) until a miss or a pass, like the 10th frame in bowling.
- Passing every lesson and then scoring at least 9 of 10 on a quiz unlocks the unit check, which works as before.
- Every correct answer earns XP, including in lessons and when repeating a passed lesson.
- Every practice session or quiz is 10 questions and ends with a summary page.
- Missing the unit check leads to focused practice on the standards that were missed. A unit that slips to *needs review* is mastered again after 9 of the last 10 practice problems, or by passing the unit check.
- In a review unit the student has reached but not yet mastered, "Test out" opens the unit check right away. Failing it leads to the lessons, with progress kept, and the student can try again at any time.

The original flow, since removed from the app:

```
Unit map ─▶ Lesson cards ─▶ Practice (adaptive) ─▶ Unit check ─▶ Mixed review quiz ─▶ next unit
                  ▲                │ wrong answer ⇒ show correct answer + explanation
                  └── revisit any time (unit map shows every unit, even mastered ones)
```

- **Lesson cards.** Each unit has 2–5 short cards in the style of Brilliant: a concept, a worked example, and an inline "quick check" question. Lessons are stored as Markdown with KaTeX math and visual directives.
- **Practice.** Problems come from the unit's authored pool plus its generators. Every answer gives immediate feedback. A wrong answer shows the correct answer, a step-by-step explanation and, for multiple choice, *why the chosen distractor is tempting but wrong* (`distractorNotes`).
- **Readiness and auto-advance.** The student is *ready* when they get at least 9 of the last 10 practice problems right, including at least one DOK-2 or harder. The app then offers the **unit check** (10 problems, never seen before, across all the unit's standards). Scoring at least 90% (9 of 10) marks the unit **mastered** and moves the student on automatically. Below 90%, the app shows which standards were missed and sends them to targeted practice.
- **Mixed review quiz after each unit.** 10 questions: about 40% from the unit just finished and about 60% from earlier units. Earlier units are chosen by weakness and by time since last seen (a simple Leitner-style weighting). A low score on an old standard sends that unit back to *needs review* on the map.
- **Mastery per standard.** Each standard keeps an exponentially weighted accuracy (α≈0.3) and a last-seen date. The unit map, review sampling and exam report all read from this.

## Mock exam
- 45 questions: a calculator-inactive section of 15, then a calculator-active section of 30, with questions spread across all standards.
- Optional timer. No feedback until the end. The report breaks the score down by standard and links straight to each weak unit.
- The app does not include a calculator. The calculator-active section just shows a banner saying a calculator is allowed.
- Until every unit is written, the 45 questions are spread over the standards that have content, and the start page and report say how many of the test's standards are covered. The unit map holds 47 distinct standards, so even the finished app leaves two out of each exam, chosen at random.
- The no-calculator part uses only `calculator: false` problems. The calculator part prefers `calculator: true` ones but fills in with others, because some standards have only a few.
- The exam in progress is saved in `State.exam`, so it survives a reload. Students can skip questions and go back within a part, but can't return to the no-calculator part once they leave it.
- The timer is 120 minutes and only counts while the exam is on screen. Running out shows a message but doesn't end the exam.
- Finishing earns XP (10 per right answer, plus 100 if at least half are answered) and updates each standard's mastery score; a skipped question counts as wrong. It never changes a unit's status, readiness, lessons or unit check. Exam questions count as seen from the start, so unit checks avoid them.

## Gamification
- **XP:** 10 per correct answer, plus a bonus for a correct first try, finishing a unit check, and finishing the exam.
- **Daily goal:** 50 XP by default (can be changed). Meeting it extends the **streak**.
- **Streak freeze:** earn one per 7-day streak, hold at most 2. A freeze is used automatically on a missed day.
- **Badges:** unit mastered, part complete (A–H), 3/7/30-day streaks, a 10-question perfect run, mock exam ≥ 90%, and comebacks (fixing a standard that had slipped to *needs review*).
- **Sounds and animations:** correct/incorrect sounds, confetti when a unit is mastered, a streak flame animation when the daily goal is met. `src/engine/effects.ts` decides what plays and when. Unit checks and the mock exam stay silent until the results. The sounds are made in the browser, with no audio files. A mute toggle is stored in settings and sits on question cards; it doesn't affect the animations, which follow the device's reduced-motion setting.
- **Dates** use the browser's local calendar day (`YYYY-MM-DD`, not UTC), so the streak doesn't break at 7 pm in the evening.

## Adventure map
The app has a made-up world of 3 by 3 regions, one per part of the unit map plus a castle. The way leads up and to the right: Parts A, B, C along the bottom, up to D, left through E and F, up to G, right to H, and then the castle in the top right corner. **The home screen shows only the region the hero is in**, so a new student sees just Evenshare Meadows. "Whole map" zooms out to all nine at `#/map`, where each tile opens its region.
- **Tiles.** Each Part is a region, with one stop on the road per unit. A stop is small and gray when it's not reached, ringed when in progress, a check when mastered, and a diamond with "!" when it needs review. A region is misty until the student gets there and lit up, with a star, once all its units are mastered. Parts with no units to show keep their place but aren't links.
- **What the hero says** is a panel with the unit's number and title, the lessons passed and the button for the next step. Nothing else on the page repeats it. It's under the map on a phone and beside it on a big screen, and it only appears in the hero's own region and at the castle. Anywhere else there is a "Back to Unit 7" button instead.
- **The castle** (`#/map/castle`) is the mock exam, open at any time and linked under the map on the home screen. King Quibble, the boss, is beaten by a finished exam that passes (`examPassed`), and stays beaten. Until then the castle shows the best score so far. When every unit the hero can see is mastered, the castle is his home screen.
- **Close up.** `#/map/<part letter>` shows any region, with the same component as the home screen. Each unit is a place, each lesson a stone on the road to it, and the creature at the end of the road is the unit check. It's never fought: passing the check makes it a friend. Labels always give the unit's number, status and `mapTitle`, a short title that fits; screen readers get the full one. A finished unit counts all its lessons as done, even if it was mastered by testing out. `#/map` with a letter that doesn't exist shows the whole map.
- **The roads join up.** In a close-up the road comes in and goes out on the same sides as on the whole map (C comes in on the left and leaves by the top, for example), so the nine close-ups fit together edge to edge. Signposts there lead to the regions before and after. `regionLayout` takes these points from `tileLayout`, and works for 1 to 5 units of 1 to 5 lessons.
- The list of all units is at `#/units`.
- Nothing extra is saved. `src/engine/worldMap.ts` (the whole map, and which view and panel to show), `map.ts` (the units of a region) and `regionLayout.ts` (where everything goes in a close-up) work it all out from `State`. `src/components/mapArt.tsx` and `castleArt.tsx` hold only drawings.
- The names, characters and art are original. Keep it that way, and don't borrow from an existing game.

## Data model

### Problems (TypeScript, validated at build time)
```ts
type Problem = {
  id: string;                    // "7.EE.1-03" or "gen:8.G.7:pyth-ladder:<seed>"
  standard: StandardCode;        // "NC.7.EE.1"
  type: "mc" | "numeric";
  calculator: boolean;
  difficulty: 1 | 2 | 3;         // DOK
  prompt: string;                // Markdown + KaTeX
  choices?: string[];            // mc only, 4 options
  answer: string;                // mc: "B"; numeric: canonical value, e.g. "7/4"
  explanation: string;
  distractorNotes?: Partial<Record<"A"|"B"|"C"|"D", string>>;
};
type Generator = { id: string; standard: StandardCode; make(rng: Rng): Problem };
```
- **Generators** use a seeded RNG, so any problem instance can be reproduced from its ID (useful for "report a problem").
- **Numeric answer checking** parses integers, decimals, fractions and mixed numbers into exact rationals and accepts any equivalent form (`1/4` = `0.25` = `2/8`). A problem may set a tolerance or rounding rule when the answer has to be rounded (for example π problems).

### Visuals (`FigureSpec` → SVG)
Figures are typed data placed in content text with `fig({...})`, so prompts, choices, lessons and explanations can all have them. Types and options are in `src/visuals/types.ts`. Two-way tables are Markdown tables. The original list of kinds:

Coordinate plane (points, lines, segments, polygons, shading), number line (inequality graphs with open/closed dots), dot plot, box plot, histogram, scatter plot with optional fit line, triangle/angle diagrams with labeled measures, 3D solids (prism, pyramid, cylinder, cone, sphere), transformation on a grid (pre-image and image), tree diagram, two-way table, scale drawing with ruler. A gallery page (`#/figures`) shows every type, and `scripts/figures.ts` draws a unit's figures to images.

### `localStorage` (key `adm7:v1`, with migrations)
```ts
{
  schema: 1,
  currentUnit: number,
  units: Record<UnitId, { status: "locked"|"open"|"mastered"|"review"; bestCheck?: number; recent; lessons; sinceQuiz; quizPassed }>,
  standards: Record<StandardCode, { ewma: number; attempts: number; correct: number; lastSeen: string }>,
  problems: Record<ProblemId, { seen: number; correct: number; lastSeen: string }>,  // capped, LRU-pruned
  xp: { total: number; byDay: Record<string, number> },
  streak: { current: number; longest: number; lastDay: string; freezes: number },
  badges: Record<BadgeId, string /* date earned */>,
  exams: { date: string; score: number; byStandard: Record<StandardCode, [number, number]> }[],
  settings: { sound: boolean; dailyGoal: number; examTimer: boolean },
}
```

### Resume code
The code looks like `<unit>-<7 chars>`. The 7 characters are Crockford base32 (no I/L/O/U, so it's easy to read aloud). They pack the 30 "mastered" bits plus a 5-bit checksum (35 bits in all). The checksum also covers the unit number. It catches every single-character typo and every swap of two characters among the 7, and about 31 of 32 other mistakes.

Entering a code marks the listed units mastered and gives their standards a moderate starting mastery score. A bare number `N` marks the units before `N` mastered, but only those in the app now: a unit released later still has to be taught. A unit flagged for review counts as mastered in the code. Streak and XP are not restored, because the code is only for progress.

A code only adds to the progress already on the browser. It never moves the student back, lowers a score, or clears a "needs review" flag. The student sees what will change and confirms it first.

## Project layout
```
index.html
vite.config.ts                 # base: "/<repo>/" for Pages
src/
  main.tsx, router.ts          # hash router (#/unit/12/practice), so Pages needs no rewrite rules
  screens/                     # Home, UnitMap, Lesson, Practice, UnitCheck, Review, Exam, Report, Badges, Settings
  components/                  # ProblemView, ChoiceList, NumericInput, Feedback, StreakFlame, XPBar, Confetti
  engine/                      # checker, rational, rng, mastery, scheduler, streak, xp, badges, resumeCode
  storage/                     # schema, store, migrations
  visuals/                     # one file per VisualSpec kind
  content/
    units.ts                   # ordered unit list → standards
    u04-linear-expressions/
      lesson.md
      problems.ts              # 20 authored per standard
      generators.ts
    ...
scripts/validate-content.ts    # also runs in CI
tests/                         # vitest
.github/workflows/deploy.yml
```

## Content quality checks
Writing 960 authored problems (47 standards × 20, plus 20 more because Units 22 and 23 share 8.G.3), and the generators, is the biggest and riskiest part of the work. Checks:
1. **Automated validator** (runs in CI and blocks deploy):
   - exactly 20 authored problems per standard; unique IDs;
   - every multiple-choice problem has 4 distinct choices and its answer is one of them;
   - every numeric answer parses;
   - every problem has an explanation and a valid visual spec;
   - every generator is run with 1,000 seeds and must produce valid, non-duplicate-choice, and checkable problems;
   - the share of calculator-inactive problems is reasonable in each unit.
2. **Style check.** Each unit's problems are compared against the style patterns in [AGENTS.md](../AGENTS.md): bulleted givens, the stock question phrasings, the mix of difficulty levels, and distractors that each come from a specific, nameable mistake.
3. **Double-solve.** While writing, every authored problem is solved a second time on its own, separately from the stated answer, and any disagreement is flagged.
4. **Proofreading pass** of each unit's lesson and problems by the `proofread-unit` skill, which solves every question without seeing the key, before it unlocks in production (a `reviewed: true` flag on each unit; unreviewed units appear only in dev builds).
5. **"Report a problem" button** on every problem. It saves the problem ID or seed, the student's answer and a note in `localStorage`, and a Settings screen lets an adult see and copy them.

## MVP: test the whole idea on Units 4–5

Before building the full system, ship a thin end-to-end version to GitHub Pages and have the student use it for a few days. The MVP covers **Unit 4 (7.EE.1, 7.EE.2) and Unit 5 (7.EE.3)**. In the MVP build these are the only two units, so the student starts at Unit 4. Two units are the minimum needed to test moving on to the next unit and a review quiz that pulls in earlier material. Neither unit needs diagrams, so the visual library can wait. The review units in Part A come later; their "Test out" path reuses the unit check, so it adds little extra work.

**Included in the MVP:**
- Vite + TS + Preact scaffold, deployed to Pages by GitHub Actions.
- Lesson cards for both units.
- 60 authored problems (20 each for 7.EE.1, 7.EE.2 and 7.EE.3), plus one or two generators (for example, combining like terms).
- Multiple-choice and numeric input with the rational-number answer checker. A wrong answer shows the correct answer and an explanation.
- The full mastery loop: practice → readiness (at least 9 of the last 10) → unit check (at least 9 of 10) → auto-advance → mixed review quiz.
- `localStorage` persistence, XP, a daily goal and a streak.
- A minimal content validator in CI.

**Left out of the MVP** (since built: visuals, mock exam, badges, streak freezes, resume code, "report a problem", sounds and animations).

**What the MVP should answer:**
- Is the lesson and practice length right?
- Does the student actually come back the next day?
- Do the explanations land?
- Does 90% feel achievable or punishing?
- Does the review quiz feel useful?

The answers may change the milestones below.

## Milestones (after the MVP)
**Order changed December 2026.** Next come units that need few or no diagrams, so the student gets new material sooner: Units 1 and 3 with "Test out", then Units 7, 9, 10 and 11. The visual library and Unit 24 come after that. The live order of work is in kata.

The MVP delivers milestones 1–2 and the core of milestones 4 and 6. Pilot content (milestone 5) then reduces to Unit 24, the first unit with many diagrams.

1. **Scaffold:** Vite + TS + Preact, vitest, ESLint, GitHub Actions Pages deploy, hash router, an empty home screen live on Pages.
2. **Core engine:** problem schema, rational-number answer checker, MC and numeric input (mimicking gridded response), KaTeX, feedback and explanation view, storage layer and migrations. Unit tests for the checker and storage.
3. **Visual library:** all `VisualSpec` renderers and the `/dev/visuals` gallery.
4. **Learning loop:** unit map, lesson cards, adaptive practice, unit check, mastery and auto-advance, "Test out" for review units, mixed review quiz with weakness-weighted sampling. Unit tests for the mastery and scheduling logic.
5. **Pilot content:** fully write units 4 (algebra) and 24 (Pythagorean, visual-heavy), then **have the student try them** and adjust lesson length, difficulty and feel before writing everything else.
6. **Gamification:** XP, daily goal, streak and freezes (tested across local midnight and missed days), badges, sounds and animations, mute.
7. **Remaining content:** in batches of Parts A–H. Each batch goes through the validator, the double-solve and the proofread-unit skill. (Done.)
8. **Mock exam and report.**
9. **Resume code, settings, polish:** mobile and tablet layout, keyboard navigation, accessible color contrast, alt text and descriptions for every visual.

## Defaults chosen (easy to change)
- Readiness = at least 9 of the last 10; unit check pass = 90% (9 of 10); review quiz = 10 questions split 40/60.
- Daily goal = 50 XP; at most 2 freezes.
- No built-in calculator.
- Lessons and problems are written by Claude and proofread by a separate agent before release.
