/** NC standard code, e.g. "NC.7.EE.1". */
export type StandardCode = `NC.${7 | 8}.${string}`;

export type Letter = "A" | "B" | "C" | "D";
export const LETTERS: readonly Letter[] = ["A", "B", "C", "D"];

export type Difficulty = 1 | 2 | 3;

/**
 * One practice/test item. Text fields are Markdown with math in \( … \) or \[ … \]
 * (KaTeX). `$` is NOT a math delimiter, so money like $4.50 is written plainly.
 */
export type Problem = {
  /** Authored: "7.EE.1-03". Generated: "gen:<generatorId>:<seed>". */
  id: string;
  standard: StandardCode;
  type: "mc" | "numeric";
  /** true = calculator-active section; false = calculator-inactive. */
  calculator: boolean;
  /** Depth of Knowledge level. */
  difficulty: Difficulty;
  prompt: string;
  /** mc only: exactly 4 options, displayed as A–D. */
  choices?: string[];
  /** mc: "A"–"D". numeric: canonical value such as "7/4", "-3", "2.5", "1 3/4". */
  answer: string;
  /** numeric only: accept answers within this absolute distance (for rounded answers). */
  tolerance?: number;
  /** numeric only: unit shown after the input box, e.g. "dollars". */
  unit?: string;
  explanation: string;
  /** mc only: why each wrong choice is tempting, keyed by letter. */
  distractorNotes?: Partial<Record<Letter, string>>;
};

export type Rng = {
  /** float in [0, 1) */
  next(): number;
  /** integer in [lo, hi], inclusive */
  int(lo: number, hi: number): number;
  pick<T>(items: readonly T[]): T;
  shuffle<T>(items: readonly T[]): T[];
};

export type Generator = {
  /** Unique, kebab-case, e.g. "7.EE.1:combine-like-terms". */
  id: string;
  standard: StandardCode;
  make(rng: Rng): Omit<Problem, "id">;
};

/** A question inside a lesson. Earns XP but isn't scored for mastery. */
export type LessonQuestion = Omit<Problem, "id" | "standard" | "calculator" | "difficulty">;

export type LessonCard = {
  /** Stable, kebab-case, unique in the unit. Saved progress refers to it, so don't change it. */
  id: string;
  title: string;
  /** Markdown + KaTeX. */
  body: string;
  /** Optional inline check, and the first question of a lesson with `practice`. */
  check?: LessonQuestion;
  /**
   * What the student works through to pass the lesson. Either every card in a
   * unit has this (the unit is taught lesson by lesson) or none does.
   */
  practice?: {
    /** Easy, single-skill questions asked after `check`, separate from the unit's problems. */
    questions: LessonQuestion[];
    /** Unlimited extra questions, also used in quizzes. Must be in the unit's `generators` too. */
    generators: Generator[];
    /** Ids of the unit problems a student can do after this lesson and the ones before it. Used in quizzes. */
    quiz: string[];
  };
};

export type UnitContent = {
  cards: LessonCard[];
  problems: Problem[];
  generators: Generator[];
  /** Set only by the proofread-unit skill, once every question has been checked. */
  reviewed: boolean;
};
