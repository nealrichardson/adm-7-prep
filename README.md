# ADM Advanced Math 7 prep

A free study app for the Chapel Hill-Carrboro City Schools (CHCCS) "demonstrating mastery" exam for Advanced Math 7. It runs entirely in the browser, with no account. Progress is saved in that browser's `localStorage` and isn't sent anywhere.

## What's in it

- **30 units covering 47 North Carolina standards.** They include the grade 7 and grade 8 standards in Advanced Math 7, plus review units on grade 7 topics that Advanced Math 6 usually covers.
- **Short lessons with practice.** Three right in a row passes a lesson. A wrong answer shows the correct one and explains why.
- **Unit checks and mixed reviews.** Scoring 9 out of 10 on a check masters the unit. Review quizzes bring back earlier topics, especially weak ones.
- **960 written problems**, 20 for each standard in each unit, plus generated ones so practice doesn't run out.
- **A 45-question mock exam** with no-calculator and calculator parts, an optional timer, and a report on each standard.
- **Reasons to come back:** XP, a daily goal, streaks, badges, and sounds that can be muted.
- **A resume code** on the home screen, for picking up at the same place in another browser.

The problems follow the style of North Carolina's released tests, but none are copied from them. Claude, an AI model, wrote the lessons and problems, and a separate AI agent proofread each unit by solving its questions without seeing the answers. If a question looks wrong, use **Report a problem**. Reports stay in that browser, under **Settings → Reported problems**, where you can copy them.

## Run it locally

Requires Node 22.13 or later (the deploy workflow uses Node 26).

```sh
npm install
npm run dev     # then open the printed URL
```

## Development

```sh
npm run check   # typecheck, lint, tests, content validator
npm run build   # static site in dist/
```

It's built with Vite, TypeScript and Preact, with KaTeX for math and figures drawn as SVG.

- `src/content/`: the units, with one folder each for lessons, problems and generators
- `src/engine/`: answer checking, mastery, scheduling and the mock exam, with no UI code
- `src/screens/`, `src/components/`, `src/visuals/`: the interface and figures
- `tests/`: automated tests, including independent checks of the generators' answers

[AGENTS.md](AGENTS.md) has the rules for changing code and writing content. The original goals are in [plans/PLAN.md](plans/PLAN.md), and the design decisions are in [plans/IMPLEMENTATION_PLAN.md](plans/IMPLEMENTATION_PLAN.md).

### Reviewing content

To see every lesson and problem with its answer, explanation and the reasoning behind each wrong choice, open **Settings → Review content**.

New units start out marked as unreviewed and are hidden in production builds. The `proofread-unit` skill for Claude Code (`/proofread-unit 4`) checks a unit and turns it on. To see unreviewed units in a production build, turn on **Settings → Show unreviewed units**.

### Deploying

`.github/workflows/deploy.yml` runs the checks and deploys `dist/` to GitHub Pages on every push to `main`. This needs one setting in the GitHub repo: **Settings → Pages → Source → GitHub Actions**.

## License

[MIT](LICENSE)
