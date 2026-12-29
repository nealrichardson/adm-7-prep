import { useEffect } from "preact/hooks";
import { availableUnits, shortCode, STANDARD_NAMES, UNIT_META, type Unit } from "../content/units";
import { play } from "../components/effects";
import { focusTitle } from "../components/focus";
import { ProblemView } from "../components/ProblemView";
import { QuizProgress, ResultList } from "../components/Quiz";
import {
  activeExam,
  addExamTime,
  answerExam,
  EXAM_CALC,
  EXAM_LENGTH,
  EXAM_MINUTES,
  EXAM_NO_CALC,
  examCoverage,
  examMessage,
  examPassed,
  examPercent,
  examProblems,
  examTotal,
  finishExam,
  goToQuestion,
  isExamAnswerRight,
  minutesLeft,
  startCalculatorPart,
  startExam,
  unitsToWorkOn,
  type ExamPart,
} from "../engine/exam";
import { localDay } from "../engine/dates";
import { resultEffects } from "../engine/effects";
import { makeRng, randomSeed } from "../engine/rng";
import type { StandardCode } from "../engine/types";
import type { ExamSession, State } from "../storage/schema";
import { getState, update } from "../storage/store";
import { href, navigate } from "../router";
import "../styles/exam.css";

/** Every unit with content, so an exam in progress keeps its questions whatever Settings says. */
const allUnits = availableUnits(true);

const PART_NAME: Record<ExamPart, string> = { 1: "Part 1: no calculator", 2: "Part 2: calculator allowed" };

/** The mock exam: #/exam (start page), #/exam/take and #/exam/report/<n>. */
export function Exam({ state, units, page, num }: { state: State; units: Unit[]; page?: string; num: number }) {
  const exam = activeExam(state);
  if (page === "take" && exam) return <ExamTake exam={exam} timer={state.settings.examTimer} />;
  if (page === "report" && state.exams[num - 1]) return <ExamReport state={state} units={units} num={num} />;
  return <ExamStart state={state} units={units} exam={exam} />;
}

/** Shown until every unit is released. */
function Coverage({ units }: { units: Unit[] }) {
  const { covered, total } = examCoverage(units.flatMap((u) => u.standards), UNIT_META);
  if (covered >= total) return null;
  return (
    <p class="banner warn">
      This exam doesn't cover the whole test yet. So far it has questions on {covered} of the {total} skills. The rest will be added as new units come
      out.
    </p>
  );
}

function ExamStart({ state, units, exam }: { state: State; units: Unit[]; exam: ExamSession | null }) {
  const start = () => {
    let started = false;
    update((s) => void (started = startExam(s, units, makeRng(randomSeed()), localDay())));
    if (started) navigate(href("exam", "take"));
  };

  return (
    <main class="screen">
      <a class="back" href={href()}>
        ← Home
      </a>
      <h1>Mock exam</h1>
      {exam ? (
        <section class="card">
          <h2>You have an exam going</h2>
          <p>
            You've answered {Object.keys(exam.answers).length} of {exam.parts[1].length + exam.parts[2].length} questions. Your answers are saved.
          </p>
          <div class="row">
            <a class="btn primary" href={href("exam", "take")}>
              Keep going
            </a>
            <button
              class="btn danger"
              onClick={() => {
                if (confirm("Throw this exam away and start a new one? Your answers will be lost.")) start();
              }}
            >
              Start over
            </button>
          </div>
        </section>
      ) : (
        <section class="card">
          <p>{EXAM_LENGTH} questions, set up like the real test:</p>
          <ul>
            <li>
              <strong>Part 1:</strong> {EXAM_NO_CALC} questions without a calculator
            </li>
            <li>
              <strong>Part 2:</strong> {EXAM_CALC} questions with a calculator (have your own ready)
            </li>
          </ul>
          <p>
            You'll see what you got right at the end, not before. Your answers are saved as you go, so you can take a break. Haven't learned something
            yet? Skip it. The exam shows you what to work on.
          </p>
          <Coverage units={units} />
          <label class="setting">
            <span>
              <strong>Use a timer</strong>
              <span class="muted">{EXAM_MINUTES / 60} hours. It stops when you take a break.</span>
            </span>
            <input
              type="checkbox"
              checked={state.settings.examTimer}
              onChange={(e) => update((s) => void (s.settings.examTimer = (e.target as HTMLInputElement).checked))}
            />
          </label>
          <button class="btn primary big" disabled={units.length === 0} onClick={start}>
            Start the exam
          </button>
        </section>
      )}

      {state.exams.length > 0 && (
        <>
          <h2>Your scores</h2>
          <ol class="unit-list">
            {state.exams
              .map((r, i) => (
                <li>
                  <a class="unit-row" href={href("exam", "report", i + 1)}>
                    <span class="unit-title">
                      <span>Exam {i + 1}</span>
                      <span class="codes">{r.date}</span>
                    </span>
                    <strong>
                      {r.score}/{examTotal(r)} ({examPercent(r)}%)
                    </strong>
                  </a>
                </li>
              ))
              .reverse()}
          </ol>
        </>
      )}
    </main>
  );
}

/** How often the timer saves the time spent. */
const TICK_SECONDS = 10;

function ExamTake({ exam, timer }: { exam: ExamSession; timer: boolean }) {
  const problems = examProblems(exam, allUnits, exam.part);
  const at = Math.min(exam.at, problems.length);
  const p = problems[at];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!p) focusTitle(); // The list of questions. A question takes focus itself.
  }, [exam.part, at]);

  useEffect(() => {
    if (!timer) return;
    const id = setInterval(() => {
      if (!document.hidden) update((s) => addExamTime(s, TICK_SECONDS));
    }, TICK_SECONDS * 1000);
    return () => clearInterval(id);
  }, [timer]);

  const go = (to: number) => update((s) => goToQuestion(s, to));
  const left = minutesLeft(exam);

  return (
    <main class="screen">
      <div class="practice-head">
        <a class="back" href={href("exam")}>
          ← Take a break
        </a>
        {timer && <span class="exam-timer">{left > 0 ? `⏱ ${left} min left` : "⏱ Time's up"}</span>}
      </div>
      <div class={`calc-badge ${exam.part === 2 ? "yes" : "no"}`}>
        {exam.part === 2 ? "🧮" : "✏️"} {PART_NAME[exam.part]}
      </div>
      {timer && left === 0 && <p class="banner warn">Time's up! On the real test you'd stop here. You can still finish this one.</p>}
      {p ? (
        <>
          <h1 class="sr-only">Mock exam, part {exam.part}</h1>
          <QuizProgress index={at} total={problems.length} />
          <section class="card">
            <ProblemView
              key={p.id}
              problem={p}
              feedback={false}
              initialInput={exam.answers[p.id]}
              onInput={(input) => {
                // Saved as it's entered, so leaving or reloading never loses it.
                if (input !== (exam.answers[p.id] ?? "")) update((s) => answerExam(s, p, input));
              }}
              onContinue={() => go(at + 1)}
            />
          </section>
          <div class="row nav">
            <button class="btn" disabled={at === 0} onClick={() => go(at - 1)}>
              ← Back
            </button>
            <button class="btn" onClick={() => go(problems.length)}>
              All questions
            </button>
            <button class="btn" onClick={() => go(at + 1)}>
              {exam.answers[p.id] === undefined ? "Skip" : "Next"} →
            </button>
          </div>
        </>
      ) : (
        <Overview exam={exam} ids={problems.map((q) => q.id)} go={go} />
      )}
    </main>
  );
}

/** Which questions in this part are answered, and the way on to the next part. */
function Overview({ exam, ids, go }: { exam: ExamSession; ids: string[]; go: (at: number) => void }) {
  const blank = ids.filter((id) => exam.answers[id] === undefined).length;
  const last = exam.part === 2;
  const warning = blank > 0 ? `You skipped ${blank} question${blank > 1 ? "s" : ""}. ` : "";
  return (
    <section class="card">
      <h1>Part {exam.part} questions</h1>
      <p>{blank > 0 ? `${blank} still blank. A blank counts as wrong.` : "You answered every question."} Tap a number to go to that question.</p>
      <div class="exam-grid">
        {ids.map((id, i) => {
          const done = exam.answers[id] !== undefined;
          return (
            <button class={`btn ${done ? "done" : ""}`} aria-label={`Question ${i + 1}, ${done ? "answered" : "blank"}`} onClick={() => go(i)}>
              {i + 1}
            </button>
          );
        })}
      </div>
      {last ? (
        <button
          class="btn primary wide"
          onClick={() => {
            if (!confirm(`${warning}Finish the exam and see your score?`)) return;
            const before = getState();
            const after = update((s) => void finishExam(s, allUnits, localDay()));
            play(resultEffects(before, after, null, localDay()));
            navigate(href("exam", "report", getState().exams.length));
          }}
        >
          Finish the exam
        </button>
      ) : (
        <button
          class="btn primary wide"
          onClick={() => {
            if (confirm(`${warning}Go on to Part 2? You can't come back to Part 1.`)) update(startCalculatorPart);
          }}
        >
          Go on to Part 2
        </button>
      )}
    </section>
  );
}

function ExamReport({ state, units, num }: { state: State; units: Unit[]; num: number }) {
  const record = state.exams[num - 1]!;
  const work = unitsToWorkOn(record, units);
  const standards = Object.keys(record.byStandard) as StandardCode[];
  // Only the last exam's questions are kept, and only until the next one starts.
  const session = num === state.exams.length && state.exam?.finished ? state.exam : null;
  const coverage = examCoverage(standards, UNIT_META);
  const order = UNIT_META.flatMap((u) => u.standards);

  return (
    <main class="screen">
      <a class="back" href={href("exam")}>
        ← Mock exam
      </a>
      <section class={`card result ${examPassed(record) ? "pass" : ""}`}>
        <div class="big-score" id="score">
          {record.score}/{examTotal(record)}
        </div>
        <h1 aria-describedby="score">
          Exam {num}: {examPercent(record)}%
        </h1>
        <p>{examMessage(record)}</p>
        <p class="muted">
          {record.date} · This exam had questions on {coverage.covered} of the {coverage.total} skills on the test.
        </p>
      </section>

      {work.length > 0 && (
        <>
          <h2>What to work on</h2>
          <ol class="unit-list">
            {work.map(({ unit, right, total }) => (
              <li>
                <a class="unit-row" href={href("unit", unit.id)}>
                  <span class="unit-num">{unit.id}</span>
                  <span class="unit-title">{unit.title}</span>
                  <span class="chip">
                    {right}/{total} right
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </>
      )}

      <section class="card">
        <h2>Score by standard</h2>
        <ul class="standards">
          {[...standards]
            .sort((a, b) => order.indexOf(a) - order.indexOf(b))
            .map((s) => {
              const [right, total] = record.byStandard[s]!;
              return (
                <li class="exam-standard">
                  <span>
                    <strong>{shortCode(s)}</strong> {STANDARD_NAMES[s] ?? ""}
                  </span>
                  <strong class={right === total ? "all" : ""}>
                    {right}/{total}
                  </strong>
                </li>
              );
            })}
        </ul>
      </section>

      {session &&
        ([1, 2] as const).map((part) => {
          const results = examProblems(session, allUnits, part).map((problem) => ({
            problem,
            correct: isExamAnswerRight(session, problem),
            input: session.answers[problem.id] ?? "",
          }));
          return (
            <>
              <h2>
                {PART_NAME[part]} ({results.filter((r) => r.correct).length}/{results.length})
              </h2>
              <ResultList results={results} />
            </>
          );
        })}
    </main>
  );
}
