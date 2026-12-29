import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIVITY_WEEKS, analyseLearner, assignmentState, weekStart } from "../src/lib/learner-analysis.ts";

const now = new Date("2026-12-30T12:00:00Z"); // a Wednesday
const daysAgo = (days) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
const base = (overrides = {}) => ({
  now,
  enrolled: true,
  modules: [],
  attempts: [],
  improvement: null,
  assignments: [],
  attendance: [],
  goals: [],
  openFlags: [],
  lastActiveAt: daysAgo(1),
  weekly: [],
  ...overrides,
});
const keys = (analysis) => analysis.signals.map((signal) => signal.key);

test("weeks start on Monday in UTC, like Postgres date_trunc('week')", () => {
  assert.equal(weekStart(new Date("2026-12-30T12:00:00Z")), "2026-12-28");
  assert.equal(weekStart(new Date("2027-01-03T23:59:00Z")), "2026-12-28", "Sunday belongs to the week before.");
  assert.equal(weekStart(new Date("2026-12-28T00:00:00Z")), "2026-12-28");
});

test("course progress sums module lessons with the reporting denominator", () => {
  const analysis = analyseLearner(base({
    modules: [
      { id: 1, title: "Identity", courseTitle: "Foundations", total: 4, completed: 4 },
      { id: 2, title: "Source", courseTitle: "Foundations", total: 6, completed: 2 },
      { id: 3, title: "Purpose", courseTitle: "Calling", total: 5, completed: 0 },
    ],
  }));
  assert.deepEqual(analysis.lessons, { total: 15, completed: 6, percent: 40 });
  assert.deepEqual(analysis.courses.map((course) => [course.title, course.completed, course.total, course.percent]), [["Foundations", 6, 10, 60], ["Calling", 0, 5, 0]]);
  assert.equal(analysis.courses[0].modules[1].percent, 33);
});

test("assessments are judged on their latest attempt, and a pass is never forgotten", () => {
  const attempt = (assessmentId, title, score, passed, days) => ({ assessmentId, title, score, passed, passMark: 70, at: daysAgo(days).toISOString() });
  const analysis = analyseLearner(base({
    // Out of order on purpose: the analysis sorts by time.
    attempts: [attempt(1, "Identity quiz", 82, true, 2), attempt(1, "Identity quiz", 60, false, 9), attempt(2, "Source quiz", 55, false, 3), attempt(3, "Level exam", 65, false, 1), attempt(3, "Level exam", 75, true, 5)],
  }));
  const byTitle = Object.fromEntries(analysis.assessments.items.map((item) => [item.title, item]));
  assert.deepEqual([byTitle["Identity quiz"].latest, byTitle["Identity quiz"].best, byTitle["Identity quiz"].attempts], [82, 82, 2]);
  assert.equal(byTitle["Level exam"].latestPassed, false);
  assert.equal(byTitle["Level exam"].passedEver, true, "A later failed retake does not undo a pass.");
  assert.deepEqual([analysis.assessments.taken, analysis.assessments.passed, analysis.assessments.averageLatest], [3, 2, 67]);
  const notPassed = analysis.signals.find((signal) => signal.key === "not-passed");
  assert.equal(notPassed.title, "1 assessment not yet passed");
  assert.equal(notPassed.detail, "Source quiz");
});

test("assignment states: overdue work, late submissions and the average grade", () => {
  const item = (id, overrides) => ({ id, title: `Task ${id}`, dueAt: daysAgo(2), status: null, score: null, submittedAt: null, ...overrides });
  const assignments = [
    item(1, {}),
    item(2, { status: "draft" }),
    item(3, { status: "submitted", submittedAt: daysAgo(1) }),
    item(4, { status: "reviewed", score: 80, submittedAt: daysAgo(3) }),
    item(5, { status: "reviewed", score: 91, submittedAt: daysAgo(4) }),
    item(6, { dueAt: daysAgo(-5) }),
    item(7, { dueAt: null }),
  ];
  assert.equal(assignmentState(assignments[0], now), "overdue");
  assert.equal(assignmentState(assignments[1], now), "overdue", "A draft past its due date is overdue.");
  assert.equal(assignmentState(assignments[5], now), "not_started");
  const analysis = analyseLearner(base({ assignments }));
  assert.deepEqual(
    { total: analysis.assignments.total, submitted: analysis.assignments.submitted, reviewed: analysis.assignments.reviewed, overdue: analysis.assignments.overdue, late: analysis.assignments.late, average: analysis.assignments.averageScore },
    { total: 7, submitted: 3, reviewed: 2, overdue: 2, late: 1, average: 86 },
  );
  assert.equal(analysis.assignments.items[2].late, true);
  assert.equal(analysis.signals.find((signal) => signal.key === "overdue").detail, "Task 1, Task 2");
});

test("attendance leaves excused sessions out and warns only on enough sessions", () => {
  const rows = (...statuses) => statuses.map((status) => ({ status }));
  const low = analyseLearner(base({ attendance: rows("present", "absent", "absent", "late", "excused") }));
  assert.equal(low.attendance.rate, 50, "2 of 4 countable sessions.");
  assert.ok(keys(low).includes("attendance"));
  const few = analyseLearner(base({ attendance: rows("absent", "absent", "excused") }));
  assert.equal(few.attendance.rate, 0);
  assert.ok(!keys(few).includes("attendance"), "Two countable sessions are too few to judge.");
  const excusedOnly = analyseLearner(base({ attendance: rows("excused") }));
  assert.equal(excusedOnly.attendance.rate, null);
});

test("inactivity, enrolment and flags raise signals, the serious ones first", () => {
  assert.deepEqual(keys(analyseLearner(base({ lastActiveAt: daysAgo(13) }))), []);
  const quiet = analyseLearner(base({ lastActiveAt: daysAgo(20) }));
  assert.deepEqual(quiet.signals.map((signal) => [signal.key, signal.tone, signal.title]), [["inactive", "warning", "No activity for 20 days"]]);
  assert.equal(analyseLearner(base({ lastActiveAt: daysAgo(45) })).signals[0].tone, "serious");
  assert.deepEqual(keys(analyseLearner(base({ lastActiveAt: null }))), ["never-active"]);
  assert.deepEqual(keys(analyseLearner(base({ enrolled: false, lastActiveAt: null }))), ["not-enrolled"], "Without an enrolment there is nothing to be active in.");

  const flagged = analyseLearner(base({
    lastActiveAt: daysAgo(16),
    openFlags: [{ severity: "attention" }, { severity: "encouragement" }, { severity: "urgent" }],
    goals: [{ status: "active", dueAt: daysAgo(1) }, { status: "achieved", dueAt: daysAgo(10) }, { status: "active", dueAt: null }],
  }));
  assert.deepEqual(keys(flagged), ["flags-urgent", "inactive", "goals", "flags"]);
  assert.equal(flagged.signals.find((signal) => signal.key === "flags").title, "1 flag open for follow-up", "Encouragement is not a concern.");
  assert.deepEqual([flagged.goals.active, flagged.goals.achieved, flagged.goals.pastDue], [2, 1, 1]);
});

test("the activity run always has eight weeks ending this week, empty weeks included", () => {
  const analysis = analyseLearner(base({ weekly: [{ week: "2026-12-28", actions: 3 }, { week: "2026-12-14", actions: 5 }, { week: "2026-01-05", actions: 9 }] }));
  const { weeks } = analysis.activity;
  assert.equal(weeks.length, ACTIVITY_WEEKS);
  assert.equal(weeks.at(-1).week, "2026-12-28");
  assert.equal(weeks[0].week, "2026-11-09");
  assert.deepEqual(weeks.map((week) => week.actions), [0, 0, 0, 0, 0, 5, 0, 3]);
  assert.equal(analysis.activity.total, 8, "Weeks outside the run are not counted.");
  assert.equal(analysis.activity.daysSinceActive, 1);
});
