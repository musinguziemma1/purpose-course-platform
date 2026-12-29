/*
 * Turns one learner's raw records into the figures and warnings on the
 * learner record page. Pure: no database, no clock (the caller passes `now`),
 * so every rule here is covered by tests/learner-analysis.test.mjs.
 */

/** No learning action for this many days is worth a mentor's attention. */
export const INACTIVE_DAYS = 14;
/** ...and this many is serious. */
export const LONG_INACTIVE_DAYS = 30;
/** Attendance below this share of marked sessions (excused ones left out) is a concern. */
export const ATTENDANCE_CONCERN = 75;
/** A rate from fewer sessions than this says too little to warn about. */
export const MIN_SESSIONS_FOR_RATE = 3;
/** Weeks shown in the activity chart, the current week included. */
export const ACTIVITY_WEEKS = 8;

const DAY_MS = 24 * 60 * 60 * 1000;

export type AttemptInput = { assessmentId: number; title: string; score: number; passed: boolean; passMark: number; at: string | Date };
export type ModuleInput = { id: number; title: string; courseTitle: string; total: number; completed: number };
export type SubmissionStatus = "draft" | "submitted" | "reviewed";
export type AssignmentInput = {
  id: number;
  title: string;
  dueAt: Date | null;
  status: SubmissionStatus | null;
  score: number | null;
  submittedAt: Date | null;
};
export type AttendanceInput = { status: string };
export type GoalInput = { status: string; dueAt: Date | null };
export type FlagInput = { severity: string };

export type LearnerAnalysisInput<A extends AssignmentInput = AssignmentInput> = {
  now: Date;
  enrolled: boolean;
  modules: ModuleInput[];
  attempts: AttemptInput[];
  improvement: number | null;
  /** Extra fields on each assignment are passed through to the result. */
  assignments: A[];
  attendance: AttendanceInput[];
  goals: GoalInput[];
  openFlags: FlagInput[];
  lastActiveAt: Date | null;
  /** Learning actions per week, keyed by the week's Monday as YYYY-MM-DD (UTC). */
  weekly: { week: string; actions: number }[];
};

export type AssignmentState = "reviewed" | "submitted" | "draft" | "overdue" | "not_started";
export type SignalTone = "warning" | "serious";
export type Signal = { key: string; tone: SignalTone; title: string; detail?: string };

const percent = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0);
const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
const listOf = (titles: string[], limit = 3) =>
  titles.length > limit ? `${titles.slice(0, limit).join(", ")} and ${titles.length - limit} more` : titles.join(", ");

/** Monday 00:00 UTC of the week containing `date`, as YYYY-MM-DD (matches Postgres date_trunc('week')). */
export function weekStart(date: Date) {
  const day = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
  return day.toISOString().slice(0, 10);
}

export function assignmentState(assignment: AssignmentInput, now: Date): AssignmentState {
  if (assignment.status === "reviewed") return "reviewed";
  if (assignment.status === "submitted") return "submitted";
  if (assignment.dueAt && assignment.dueAt.getTime() < now.getTime()) return "overdue";
  return assignment.status === "draft" ? "draft" : "not_started";
}

export function analyseLearner<A extends AssignmentInput>(input: LearnerAnalysisInput<A>) {
  const { now } = input;

  // Courses and lessons: the same denominator as platform reporting (getLearnerMetrics).
  const courseMap = new Map<string, { title: string; total: number; completed: number; modules: (ModuleInput & { percent: number })[] }>();
  for (const row of input.modules) {
    const course = courseMap.get(row.courseTitle) ?? { title: row.courseTitle, total: 0, completed: 0, modules: [] };
    course.total += row.total;
    course.completed += row.completed;
    course.modules.push({ ...row, percent: percent(row.completed, row.total) });
    courseMap.set(row.courseTitle, course);
  }
  const courses = [...courseMap.values()].map((course) => ({ ...course, percent: percent(course.completed, course.total) }));
  const lessonsTotal = courses.reduce((sum, course) => sum + course.total, 0);
  const lessonsCompleted = courses.reduce((sum, course) => sum + course.completed, 0);

  // Assessments: one row per assessment, attempts in the order they were taken.
  const byAssessment = new Map<number, AttemptInput[]>();
  for (const attempt of [...input.attempts].sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime())) {
    byAssessment.set(attempt.assessmentId, [...(byAssessment.get(attempt.assessmentId) ?? []), attempt]);
  }
  const assessmentItems = [...byAssessment.values()].map((attempts) => {
    const latest = attempts[attempts.length - 1];
    return {
      assessmentId: latest.assessmentId,
      title: latest.title,
      attempts: attempts.length,
      best: Math.max(...attempts.map((attempt) => Number(attempt.score))),
      latest: Number(latest.score),
      latestPassed: latest.passed,
      passedEver: attempts.some((attempt) => attempt.passed),
      passMark: latest.passMark,
      lastAt: new Date(latest.at),
    };
  });
  assessmentItems.sort((a, b) => b.lastAt.getTime() - a.lastAt.getTime());
  const notPassed = assessmentItems.filter((item) => !item.passedEver);

  // Assignments.
  const assignmentItems = input.assignments.map((assignment) => ({
    ...assignment,
    state: assignmentState(assignment, now),
    late: Boolean(assignment.submittedAt && assignment.dueAt && assignment.submittedAt.getTime() > assignment.dueAt.getTime()),
  }));
  const reviewedScores = assignmentItems.filter((item) => item.state === "reviewed" && item.score !== null).map((item) => Number(item.score));
  const overdue = assignmentItems.filter((item) => item.state === "overdue");

  // Attendance: excused absences are left out of the rate.
  const tally = (status: string) => input.attendance.filter((row) => row.status === status).length;
  const attendance = { marked: input.attendance.length, present: tally("present"), late: tally("late"), absent: tally("absent"), excused: tally("excused") };
  const countable = attendance.marked - attendance.excused;
  const attendanceRate = countable > 0 ? percent(attendance.present + attendance.late, countable) : null;

  // Goals.
  const activeGoals = input.goals.filter((goal) => goal.status === "active");
  const goalsPastDue = activeGoals.filter((goal) => goal.dueAt && goal.dueAt.getTime() < now.getTime());

  // Activity: a fixed run of weeks ending this week, empty weeks included.
  const counts = new Map(input.weekly.map((row) => [row.week, Number(row.actions)]));
  const current = new Date(`${weekStart(now)}T00:00:00Z`);
  const weeks = Array.from({ length: ACTIVITY_WEEKS }, (_, index) => {
    const start = new Date(current.getTime() - (ACTIVITY_WEEKS - 1 - index) * 7 * DAY_MS);
    const week = start.toISOString().slice(0, 10);
    return { week, start, actions: counts.get(week) ?? 0 };
  });
  const daysSinceActive = input.lastActiveAt ? Math.max(0, Math.floor((now.getTime() - input.lastActiveAt.getTime()) / DAY_MS)) : null;

  // What needs attention, most serious first.
  const signals: Signal[] = [];
  const urgentFlags = input.openFlags.filter((flag) => flag.severity === "urgent").length;
  const attentionFlags = input.openFlags.filter((flag) => flag.severity !== "urgent" && flag.severity !== "encouragement").length;
  if (urgentFlags) signals.push({ key: "flags-urgent", tone: "serious", title: `${plural(urgentFlags, "urgent flag")} open` });
  if (!input.enrolled) {
    signals.push({ key: "not-enrolled", tone: "warning", title: "No active enrolment", detail: "Lessons, assessments and assignments open only once an enrolment is active." });
  }
  if (daysSinceActive === null) {
    if (input.enrolled) signals.push({ key: "never-active", tone: "warning", title: "No learning activity yet" });
  } else if (daysSinceActive >= INACTIVE_DAYS) {
    signals.push({ key: "inactive", tone: daysSinceActive >= LONG_INACTIVE_DAYS ? "serious" : "warning", title: `No activity for ${daysSinceActive} days` });
  }
  if (overdue.length) signals.push({ key: "overdue", tone: "warning", title: `${plural(overdue.length, "assignment")} overdue`, detail: listOf(overdue.map((item) => item.title)) });
  if (notPassed.length) signals.push({ key: "not-passed", tone: "warning", title: `${plural(notPassed.length, "assessment")} not yet passed`, detail: listOf(notPassed.map((item) => item.title)) });
  if (attendanceRate !== null && countable >= MIN_SESSIONS_FOR_RATE && attendanceRate < ATTENDANCE_CONCERN) {
    signals.push({ key: "attendance", tone: "warning", title: `Attendance at ${attendanceRate}%`, detail: `Present or late at ${attendance.present + attendance.late} of ${countable} live sessions.` });
  }
  if (goalsPastDue.length) signals.push({ key: "goals", tone: "warning", title: `${plural(goalsPastDue.length, "goal")} past due` });
  if (attentionFlags) signals.push({ key: "flags", tone: "warning", title: `${plural(attentionFlags, "flag")} open for follow-up` });
  signals.sort((a, b) => (a.tone === b.tone ? 0 : a.tone === "serious" ? -1 : 1));

  return {
    lessons: { total: lessonsTotal, completed: lessonsCompleted, percent: percent(lessonsCompleted, lessonsTotal) },
    courses,
    assessments: {
      items: assessmentItems,
      attempts: input.attempts.length,
      taken: assessmentItems.length,
      passed: assessmentItems.filter((item) => item.passedEver).length,
      averageLatest: assessmentItems.length ? Math.round(assessmentItems.reduce((sum, item) => sum + item.latest, 0) / assessmentItems.length) : null,
      improvement: input.improvement,
    },
    assignments: {
      items: assignmentItems,
      total: assignmentItems.length,
      submitted: assignmentItems.filter((item) => item.state === "submitted" || item.state === "reviewed").length,
      reviewed: assignmentItems.filter((item) => item.state === "reviewed").length,
      overdue: overdue.length,
      late: assignmentItems.filter((item) => item.late).length,
      averageScore: reviewedScores.length ? Math.round(reviewedScores.reduce((sum, score) => sum + score, 0) / reviewedScores.length) : null,
    },
    attendance: { ...attendance, rate: attendanceRate },
    goals: { active: activeGoals.length, achieved: input.goals.filter((goal) => goal.status === "achieved").length, pastDue: goalsPastDue.length },
    activity: { lastActiveAt: input.lastActiveAt, daysSinceActive, weeks, total: weeks.reduce((sum, week) => sum + week.actions, 0) },
    signals,
  };
}

export type LearnerAnalysis = ReturnType<typeof analyseLearner<AssignmentInput>>;
