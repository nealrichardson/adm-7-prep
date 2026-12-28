import type { Day } from "../engine/dates";
import type { ProblemReport } from "../engine/reports";
import type { Difficulty, StandardCode } from "../engine/types";

export const STORAGE_KEY = "adm7:v1";
export const SCHEMA_VERSION = 1;

export type UnitStatus = "locked" | "open" | "mastered" | "review";

export type PracticeAttempt = {
  pid: string;
  standard: StandardCode;
  correct: boolean;
  difficulty: Difficulty;
};

export type LessonProgress = {
  /** Questions answered in this lesson. */
  asked: number;
  /** Current run of right answers. */
  run: number;
  passed: boolean;
};

export type UnitProgress = {
  status: UnitStatus;
  bestCheck?: number;
  /** Last 10 practice attempts in this unit (oldest first); decides when a unit that needs review is mastered again. */
  recent: PracticeAttempt[];
  /** By LessonCard id, for lessons the student has worked on. */
  lessons: Record<string, LessonProgress>;
  /** Lesson questions answered since the last quiz. */
  sinceQuiz: number;
  /** Passed a quiz after passing every lesson, which unlocks the unit check. */
  quizPassed: boolean;
};

export type StandardProgress = {
  /** Exponentially weighted accuracy, 0–1 (starts at 0.5). */
  ewma: number;
  attempts: number;
  correct: number;
  lastSeen: Day;
};

export type ProblemProgress = { seen: number; correct: number; lastSeen: Day };

export type State = {
  schema: 1;
  currentUnit: number;
  units: Record<number, UnitProgress>;
  standards: Partial<Record<StandardCode, StandardProgress>>;
  problems: Record<string, ProblemProgress>;
  xp: { total: number; byDay: Record<Day, number> };
  /** `lastDay` is the last day the goal was met or a freeze covered. */
  streak: { current: number; longest: number; lastDay: Day | null; freezes: number };
  /** Unit whose post-mastery review quiz hasn't been taken yet. */
  pendingReview: number | null;
  /** Badge id → day earned. */
  badges: Record<string, Day>;
  /** Right answers in a row, not counting lesson questions. */
  answerRun: { current: number; best: number };
  /** Times a unit that needed review was mastered again. */
  comebacks: number;
  /** What the student hasn't been told yet: new badge ids, and days covered by streak freezes. */
  news: { badges: string[]; freeze: { days: Day[]; saved: boolean } | null };
  exams: { date: Day; score: number; byStandard: Partial<Record<StandardCode, [number, number]>> }[];
  /** Questions the student flagged with "Report a problem", oldest first. */
  reports: ProblemReport[];
  settings: {
    sound: boolean;
    dailyGoal: number;
    examTimer: boolean;
    /** Show units not yet marked reviewed (for the adult reviewing content). */
    showUnreviewed: boolean;
  };
};

export function defaultState(): State {
  return {
    schema: 1,
    currentUnit: 0,
    units: {},
    standards: {},
    problems: {},
    xp: { total: 0, byDay: {} },
    streak: { current: 0, longest: 0, lastDay: null, freezes: 0 },
    pendingReview: null,
    badges: {},
    answerRun: { current: 0, best: 0 },
    comebacks: 0,
    news: { badges: [], freeze: null },
    exams: [],
    reports: [],
    settings: { sound: true, dailyGoal: 50, examTimer: false, showUnreviewed: false },
  };
}

/** "Reset all progress": keeps the settings, and the reports an adult may not have read yet. */
export function resetProgress(state: State): State {
  return { ...defaultState(), settings: state.settings, reports: state.reports };
}
