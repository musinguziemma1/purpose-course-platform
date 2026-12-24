/** A key learning area from a workbook's Section D: "Title: description". */
export type WorkbookArea = { title: string; description: string };

/** One module as written in its workbook (Sections A–G), verbatim. */
export type WorkbookModule = {
  number: number;
  code: string | null;
  title: string;
  levelIntroduction: string;
  introduction: string;
  objectives: string[];
  keyAreas: WorkbookArea[];
  reflections: string[];
  assessmentQuestions: string[];
  nextModule: string;
};

export type WorkbookLevel = { source: string; overview: string; modules: WorkbookModule[] };

/** programme slug → level number → workbook level. */
export type WorkbookLibrary = Record<string, Record<string, WorkbookLevel>>;

/**
 * What moves a lesson from understanding to practice: three real-life examples
 * of the idea at work and an exercise to do before the next lesson. The
 * teaching itself is the lesson's LessonCore.
 */
export type LessonContent = {
  inPractice: string[];
  practice: string;
};

/** One strand of a lesson's topic, taught under its own heading. */
export type LessonSection = { heading: string; body: string };

/**
 * The core teaching of a lesson, built on the direction its topic sets: what
 * learners will be able to do, an opening, one section for each strand the
 * topic names, questions to check understanding and the one truth to keep.
 */
export type LessonCore = {
  objectives: string[];
  hook: string;
  sections: LessonSection[];
  check: string[];
  insight: string;
};

/**
 * What takes a lesson beyond its core teaching into lived practice, written in the voice and
 * session format of its programme: adults' group dialogue, a school peer
 * circle, a YouLead! roundtable or a Purpose-to-Peace dialogue circle.
 */
export type LessonDepth = {
  /** A short story or case with named people in a familiar setting, ending on a question. */
  story: string;
  /** A named, practical tool: three to five steps learners can follow. */
  tool: { name: string; steps: string[] };
  /** Common mistakes or misreadings of the idea, each with its correction. */
  pitfalls: string[];
  /** Questions for the programme's group session. */
  discussion: string[];
};

/** A scored multiple-choice item: four options, one correct, with the reason. */
export type AssessmentItem = {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
};

/** Authored teaching content for one module, as written in content/<programme>-l<level>.ts. */
export type AuthoredModule = {
  lessons: LessonContent[];
  quiz: AssessmentItem[];
  exam: AssessmentItem[];
};

/** A module's full teaching content: its authored lessons, one core and one depth layer per lesson. */
export type ModuleContent = AuthoredModule & { core: LessonCore[]; depth: LessonDepth[] };
