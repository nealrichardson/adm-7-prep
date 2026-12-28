# ADM Advanced Math 7 prep

A study app for the CHCCS "demonstrating mastery" exam for Advanced Math 7. It has short lessons, adaptive practice, unit checks, mixed review quizzes, and an XP-and-streak system to keep a student coming back. It runs entirely in the browser: progress is saved in `localStorage`, and nothing is sent anywhere.

The MVP covers **Unit 4** (linear expressions: NC.7.EE.1 and NC.7.EE.2) and **Unit 5** (multi-step problems with rational numbers: NC.7.EE.3). See [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) for the full plan.

## Run it locally

Requires Node 20 or later.

```sh
npm install
npm run dev     # then open the printed URL
```

## Reviewing content before release

New units are marked "not reviewed" and are hidden in production builds. The `proofread-unit` skill checks them and turns them on (`/proofread-unit 4` in Claude Code). To review one yourself:

1. Open **Settings → Review content** (`#/content-review`) to see every lesson card and problem, with its answer, explanation, and the reasoning behind each wrong choice.
2. Fix what you find, then run the skill to turn the unit on. It's the only thing that sets `reviewed: true`.

Students can flag a question with **Report a problem**. The reports are saved in that browser, under **Settings → Reported problems**, where you can copy them.

To try unreviewed units on a production build, turn on **Settings → Show unreviewed units**.

## Development

```sh
npm run check   # typecheck, lint, unit tests, content validator
npm run build   # static site in dist/
```

`.github/workflows/deploy.yml` runs the same checks and deploys `dist/` to GitHub Pages on every push to `main`. In the repo settings, set **Pages → Source** to **GitHub Actions**.
