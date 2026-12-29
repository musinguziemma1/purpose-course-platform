import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import {
  AlertOctagon,
  AlertTriangle,
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  History,
  Lock,
  NotebookPen,
  PenLine,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { PRINCIPLE_INFO } from "@/lib/purpose-journey";
import { JourneyStages, OverallDevelopment, PrincipleProgress } from "@/components/learn/purpose-journey-view";
import type { LearnerRecord, LearningActionKind } from "@/db/learner-record";
import type { AssignmentState, Signal } from "@/lib/learner-analysis";

/*
 * The learner record, shared by the mentor desk and the admin console. Each
 * workspace supplies its own section frame, stat tile and profile card, so the
 * record wears that workspace's look; everything inside a frame is neutral.
 * Server component: the only interaction is native <details> and CSS hover.
 */

export type RecordTone = "navy" | "teal" | "gold" | "green" | "plum" | "rose";
export type RecordFrameProps = { id: string; title: string; eyebrow?: string; icon: LucideIcon; tone?: RecordTone; count?: number; children: ReactNode; className?: string };
export type RecordStatProps = { label: string; value: string; hint?: string; icon: LucideIcon; tone: RecordTone; index: number };
export type RecordCardProps = { color: string; index: number; children: ReactNode };

export const RECORD_SECTIONS = [
  ["record-attention", "Needs attention"],
  ["record-activity", "Activity"],
  ["record-courses", "Courses"],
  ["record-assessments", "Assessments"],
  ["record-assignments", "Assignments"],
  ["record-attendance", "Attendance"],
  ["record-mentoring", "Mentoring"],
  ["record-journey", "Purpose Journey"],
  ["record-reflections", "Reflections"],
  ["record-achievements", "Certificates"],
  ["record-enrolment", "Enrolment & account"],
] as const;

const WEEK_LABEL = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
const capitalise = (text: string) => (text ? text[0].toUpperCase() + text.slice(1).replaceAll("_", " ") : text);

/** "Today", "Yesterday", "5 days ago" or "Never". */
export function lastActiveLabel(days: number | null) {
  if (days === null) return "Never";
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

/* ------------------------------------------------------------------ *
 * Small neutral parts
 * ------------------------------------------------------------------ */

type PillTone = "good" | "warning" | "serious" | "neutral" | "info";
const PILL: Record<PillTone, string> = {
  good: "bg-emerald-50 text-emerald-800 ring-emerald-700/25",
  warning: "bg-amber-50 text-amber-900 ring-amber-700/30",
  serious: "bg-rose-50 text-rose-800 ring-rose-700/25",
  neutral: "bg-stone-100 text-stone-700 ring-stone-500/25",
  info: "bg-navy/[0.06] text-navy ring-navy/20",
};
const PILL_ICON: Partial<Record<PillTone, LucideIcon>> = { good: CheckCircle2, warning: AlertTriangle, serious: AlertOctagon };

function Pill({ tone, children }: { tone: PillTone; children: ReactNode }) {
  const Icon = PILL_ICON[tone];
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[12px] font-semibold ring-1 ring-inset", PILL[tone])}>
      {Icon ? <Icon aria-hidden className="h-3.5 w-3.5" /> : null}
      {children}
    </span>
  );
}

/** One ratio against its whole: a navy fill on a lighter navy track. */
function Meter({ value, label, size = "md" }: { value: number; label: string; size?: "sm" | "md" }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <span
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("block w-full overflow-hidden rounded-full bg-navy/[0.12]", size === "sm" ? "h-1.5" : "h-2")}
    >
      <span className="block h-full rounded-full bg-navy" style={{ width: `${clamped}%` }} />
    </span>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="text-[14px] italic leading-relaxed text-stone-600">{children}</p>;
}

function Note({ icon: Icon = Lock, children }: { icon?: LucideIcon; children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-lg bg-navy/[0.04] px-3.5 py-3 text-[13.5px] leading-relaxed text-stone-700">
      <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-navy" />
      <span>{children}</span>
    </p>
  );
}

function SubHead({ children }: { children: ReactNode }) {
  return <h3 className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-stone-600">{children}</h3>;
}

function Row({ title, meta, aside }: { title: ReactNode; meta?: ReactNode; aside?: ReactNode }) {
  return (
    <li className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1.5 py-3 first:pt-0 last:pb-0">
      <div className="min-w-0 flex-1">
        <p className="text-[14.5px] font-semibold leading-snug text-navy [overflow-wrap:anywhere]">{title}</p>
        {meta ? <p className="mt-0.5 text-[13px] leading-snug text-stone-600">{meta}</p> : null}
      </div>
      {aside ? <div className="flex shrink-0 flex-wrap items-center gap-2">{aside}</div> : null}
    </li>
  );
}

function Rows({ children }: { children: ReactNode }) {
  return <ul className="divide-y divide-navy/10">{children}</ul>;
}

/* ------------------------------------------------------------------ *
 * Sections
 * ------------------------------------------------------------------ */

function SignalItem({ signal }: { signal: Signal }) {
  const serious = signal.tone === "serious";
  const Icon = serious ? AlertOctagon : AlertTriangle;
  return (
    <li className={cn("flex items-start gap-3 rounded-lg px-3.5 py-3 ring-1 ring-inset", serious ? "bg-rose-50 ring-rose-700/20" : "bg-amber-50 ring-amber-700/25")}>
      <Icon aria-hidden className={cn("mt-0.5 h-4.5 w-4.5 shrink-0", serious ? "text-rose-700" : "text-amber-800")} />
      <div className="min-w-0">
        <p className={cn("text-[14.5px] font-semibold leading-snug", serious ? "text-rose-900" : "text-amber-950")}>
          <span className="sr-only">{serious ? "Urgent: " : "Needs attention: "}</span>
          {signal.title}
        </p>
        {signal.detail ? <p className="mt-0.5 text-[13px] leading-snug text-stone-700 [overflow-wrap:anywhere]">{signal.detail}</p> : null}
      </div>
    </li>
  );
}

const SEVERITY: Record<string, PillTone> = { urgent: "serious", attention: "warning", encouragement: "good" };

function Attention({ record }: { record: LearnerRecord }) {
  const { signals } = record.analysis;
  return (
    <div className="space-y-5">
      {signals.length ? (
        <ul className="grid gap-2.5 md:grid-cols-2">
          {signals.map((signal) => (
            <SignalItem key={signal.key} signal={signal} />
          ))}
        </ul>
      ) : (
        <p className="flex items-center gap-2 text-[14.5px] font-medium text-emerald-800">
          <CheckCircle2 aria-hidden className="h-4.5 w-4.5" /> Nothing needs attention right now.
        </p>
      )}
      {record.flags.length ? (
        <div>
          <SubHead>Open flags</SubHead>
          <Rows>
            {record.flags.map((flag) => (
              <Row
                key={flag.id}
                title={flag.reason}
                meta={`Raised ${flag.raisedBy ? `by ${flag.raisedBy} ` : ""}on ${formatDate(flag.createdAt, "short")}`}
                aside={<Pill tone={SEVERITY[flag.severity] ?? "neutral"}>{capitalise(flag.severity)}</Pill>}
              />
            ))}
          </Rows>
        </div>
      ) : null}
    </div>
  );
}

function ActivityChart({ weeks }: { weeks: LearnerRecord["analysis"]["activity"]["weeks"] }) {
  const peak = Math.max(...weeks.map((week) => week.actions));
  const peakIndex = peak > 0 ? weeks.findIndex((week) => week.actions === peak) : -1;
  return (
    <figure>
      <div role="list" aria-label="Learning actions per week" className="flex h-40 items-end gap-0.5 border-b border-navy/25">
        {weeks.map((week, index) => {
          const label = WEEK_LABEL.format(week.start);
          const ratio = peak > 0 ? week.actions / peak : 0;
          const showValue = week.actions > 0 && (index === weeks.length - 1 || index === peakIndex);
          return (
            <div
              key={week.week}
              role="listitem"
              tabIndex={0}
              aria-label={`Week of ${label}: ${plural(week.actions, "learning action")}`}
              className="group relative flex h-full min-w-0 flex-1 cursor-default flex-col items-center justify-end rounded-t outline-offset-2 hover:bg-navy/[0.04] focus-visible:bg-navy/[0.04]"
            >
              {showValue ? <span className="mb-1 text-[12px] font-semibold tabular-nums text-navy">{week.actions}</span> : null}
              {week.actions > 0 ? (
                <span
                  className="block w-full max-w-6 rounded-t-[4px] bg-navy transition-colors group-hover:bg-navy-700 group-focus-visible:bg-navy-700"
                  style={{ height: `calc((100% - 1.5rem) * ${ratio.toFixed(3)})`, minHeight: "4px" }}
                />
              ) : null}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute bottom-full z-10 mb-1.5 hidden whitespace-nowrap rounded-md bg-navy px-2.5 py-1.5 text-[12px] text-paper shadow-lg group-hover:block group-focus-visible:block",
                  index === 0 ? "left-0" : index === weeks.length - 1 ? "right-0" : "left-1/2 -translate-x-1/2",
                )}
              >
                <strong className="font-semibold tabular-nums">{plural(week.actions, "action")}</strong> <span className="text-paper/80">· week of {label}</span>
              </span>
            </div>
          );
        })}
      </div>
      <div aria-hidden className="mt-1.5 flex gap-0.5">
        {weeks.map((week, index) => (
          <span key={week.week} className={cn("min-w-0 flex-1 text-center text-[11px] text-stone-600", index % 2 === 1 && index !== weeks.length - 1 && "max-sm:invisible")}>
            {WEEK_LABEL.format(week.start)}
          </span>
        ))}
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-stone-600">
        Learning actions per week: lessons completed, assessments and assignments submitted, reflections written and certificates earned.
      </figcaption>
      <details className="mt-2">
        <summary className="inline-flex min-h-11 cursor-pointer items-center text-[13px] font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
          Show the numbers
        </summary>
        <table className="mt-1 w-full max-w-sm text-left text-[13px]">
          <thead className="text-stone-600">
            <tr>
              <th scope="col" className="py-1 font-semibold">Week of</th>
              <th scope="col" className="py-1 text-right font-semibold">Learning actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10 text-navy">
            {weeks.map((week) => (
              <tr key={week.week}>
                <td className="py-1">{WEEK_LABEL.format(week.start)}</td>
                <td className="py-1 text-right tabular-nums">{week.actions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

const ACTION: Record<LearningActionKind, { icon: LucideIcon; label: string }> = {
  lesson_completed: { icon: BookOpen, label: "Completed a lesson" },
  assessment_submitted: { icon: ClipboardList, label: "Submitted an assessment" },
  certificate_earned: { icon: Award, label: "Earned a certificate" },
  reflection_written: { icon: PenLine, label: "Wrote a reflection" },
  assignment_submitted: { icon: FileCheck2, label: "Submitted an assignment" },
};

function Activity({ record }: { record: LearnerRecord }) {
  const { activity } = record.analysis;
  return (
    <div className="grid gap-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div>
        <SubHead>Last {activity.weeks.length} weeks</SubHead>
        <p className="mb-4 mt-1 text-[13.5px] text-stone-600">
          {plural(activity.total, "learning action")}. Last active {lastActiveLabel(activity.daysSinceActive).toLowerCase()}
          {activity.lastActiveAt ? ` (${formatDate(activity.lastActiveAt, "short")})` : ""}.
        </p>
        <ActivityChart weeks={activity.weeks} />
      </div>
      <div>
        <SubHead>Recent activity</SubHead>
        {record.recent.length ? (
          <ol className="mt-3 space-y-3">
            {record.recent.map((item, index) => {
              const action = ACTION[item.kind] ?? { icon: History, label: item.kind };
              return (
                <li key={`${item.kind}-${index}`} className="flex items-start gap-3">
                  <span aria-hidden className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy/[0.07] text-navy">
                    <action.icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] leading-snug text-navy">
                      <span className="font-semibold">{action.label}</span>
                      {item.title ? <span className="[overflow-wrap:anywhere]">: {item.title}</span> : null}
                      {item.score !== null && item.score !== undefined ? <span className="tabular-nums"> · {item.score}%</span> : null}
                    </p>
                    <p className="text-[12.5px] text-stone-600">{formatDate(item.at, "short")}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="mt-3">
            <Empty>No learning actions recorded yet.</Empty>
          </div>
        )}
      </div>
    </div>
  );
}

function Courses({ record }: { record: LearnerRecord }) {
  const { courses, lessons } = record.analysis;
  if (!courses.length) {
    return (
      <Empty>
        {record.learner.roleSlug !== "student" || !record.learner.isActive
          ? "Course progress is counted for active student accounts."
          : "No published courses in their enrolled levels yet."}
      </Empty>
    );
  }
  return (
    <div>
      <p className="mb-4 text-[13.5px] text-stone-600">
        {lessons.completed} of {plural(lessons.total, "lesson")} completed across {plural(courses.length, "course")}
        {record.levelName ? ` in ${record.levelName}` : ""}. Open a course to see its modules.
      </p>
      <ul className="divide-y divide-navy/10">
        {courses.map((course) => (
          <li key={course.title}>
            <details className="group py-2.5">
              <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden">
                <span className="flex min-w-0 items-center gap-1.5 text-[14.5px] font-semibold text-navy">
                  <ChevronDown aria-hidden className="h-4 w-4 shrink-0 text-stone-500 transition-transform group-open:rotate-180" />
                  <span className="truncate" title={course.title}>{course.title}</span>
                </span>
                <span className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">
                  <Meter value={course.percent} label={`${course.title}: ${course.percent}% of lessons completed`} />
                </span>
                <span className="col-start-2 row-start-1 text-right text-[13px] tabular-nums text-stone-700 sm:col-start-auto sm:row-start-auto">
                  {course.completed}/{course.total} · <span className="font-semibold text-navy">{course.percent}%</span>
                </span>
              </summary>
              <ul className="mb-1 ml-6 mt-3 space-y-2.5">
                {course.modules.map((module) => (
                  <li key={module.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)_auto]">
                    <span className="truncate text-[13.5px] text-stone-700" title={module.title}>{module.title}</span>
                    <span className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">
                      <Meter size="sm" value={module.percent} label={`${module.title}: ${module.percent}% of lessons completed`} />
                    </span>
                    <span className="col-start-2 row-start-1 text-right text-[12.5px] tabular-nums text-stone-600 sm:col-start-auto sm:row-start-auto">
                      {module.completed}/{module.total}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Assessments({ record }: { record: LearnerRecord }) {
  const { assessments } = record.analysis;
  if (!assessments.items.length) return <Empty>No assessments taken yet.</Empty>;
  return (
    <div>
      <p className="mb-4 text-[13.5px] text-stone-600">
        {assessments.passed} of {plural(assessments.taken, "assessment")} passed over {plural(assessments.attempts, "attempt")}.
        {assessments.improvement !== null
          ? ` On retaken assessments their score changed by ${assessments.improvement > 0 ? "+" : ""}${assessments.improvement} points on average.`
          : ""}
      </p>
      <Rows>
        {assessments.items.map((item) => (
          <Row
            key={item.assessmentId}
            title={item.title}
            meta={`${plural(item.attempts, "attempt")} · best ${item.best}% · pass mark ${item.passMark}% · last taken ${formatDate(item.lastAt, "short")}`}
            aside={
              <>
                <span className="text-[15px] font-semibold tabular-nums text-navy">
                  {item.latest}%<span className="sr-only"> on the latest attempt</span>
                </span>
                <Pill tone={item.latestPassed ? "good" : item.passedEver ? "info" : "warning"}>
                  {item.latestPassed ? "Passed" : item.passedEver ? "Passed earlier" : "Not yet passed"}
                </Pill>
              </>
            }
          />
        ))}
      </Rows>
    </div>
  );
}

const STATE: Record<AssignmentState, { tone: PillTone; label: string }> = {
  reviewed: { tone: "good", label: "Reviewed" },
  submitted: { tone: "info", label: "Awaiting review" },
  draft: { tone: "neutral", label: "Draft" },
  overdue: { tone: "warning", label: "Overdue" },
  not_started: { tone: "neutral", label: "Not started" },
};

/** What staff should look at first: overdue work, then work waiting for a grade, then what is due next. */
function assignmentRank(item: { state: AssignmentState; dueAt: Date | null }) {
  if (item.state === "overdue") return 0;
  if (item.state === "submitted") return 1;
  if (item.state === "draft") return 2;
  if (item.state === "not_started" && item.dueAt) return 3;
  if (item.state === "reviewed") return 4;
  return 5;
}

const ASSIGNMENTS_SHOWN = 6;

function Assignments({ record }: { record: LearnerRecord }) {
  const { assignments } = record.analysis;
  if (!assignments.items.length) return <Empty>No assignments set for their levels yet.</Empty>;
  // A stable sort keeps the due-date order within each group.
  const ordered = assignments.items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => assignmentRank(a.item) - assignmentRank(b.item) || a.index - b.index)
    .map(({ item }) => item);
  const shown = ordered.slice(0, ASSIGNMENTS_SHOWN);
  const rest = ordered.slice(ASSIGNMENTS_SHOWN);
  const row = (item: (typeof ordered)[number]) => (
    <Row
      key={item.id}
      title={item.title}
      meta={[
        item.dueAt ? `Due ${formatDate(item.dueAt, "short")}` : "No due date",
        item.submittedAt ? `submitted ${formatDate(item.submittedAt, "short")}${item.late ? " (late)" : ""}` : null,
        item.personal ? "set for them" : null,
      ]
        .filter(Boolean)
        .join(" · ")}
      aside={
        <>
          {item.state === "reviewed" && item.score !== null ? <span className="text-[15px] font-semibold tabular-nums text-navy">{item.score}%</span> : null}
          <Pill tone={STATE[item.state].tone}>{STATE[item.state].label}</Pill>
        </>
      }
    />
  );
  return (
    <div>
      <p className="mb-4 text-[13.5px] text-stone-600">
        {assignments.submitted} of {plural(assignments.total, "assignment")} submitted, {assignments.reviewed} reviewed
        {assignments.late ? `, ${assignments.late} late` : ""}.
        {assignments.averageScore !== null ? ` Average grade ${assignments.averageScore}%.` : ""}
        {rest.length ? " Overdue and ungraded work is listed first." : ""}
      </p>
      <Rows>{shown.map(row)}</Rows>
      {rest.length ? (
        <details className="group mt-3 border-t border-navy/10 pt-1">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[13.5px] font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy [&::-webkit-details-marker]:hidden">
            <ChevronDown aria-hidden className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
            <span className="group-open:hidden">Show {plural(rest.length, "more assignment")}</span>
            <span className="hidden group-open:inline">Hide {plural(rest.length, "assignment")}</span>
          </summary>
          <div className="mt-2">
            <Rows>{rest.map(row)}</Rows>
          </div>
        </details>
      ) : null}
    </div>
  );
}

const ATTENDANCE: Record<string, { tone: PillTone; label: string }> = {
  present: { tone: "good", label: "Present" },
  late: { tone: "info", label: "Late" },
  absent: { tone: "warning", label: "Absent" },
  excused: { tone: "neutral", label: "Excused" },
};

function Attendance({ record }: { record: LearnerRecord }) {
  const { attendance } = record.analysis;
  if (!attendance.marked) return <Empty>No live-session attendance marked yet.</Empty>;
  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[13.5px] text-stone-600">
            Present or late at {attendance.present + attendance.late} of {plural(attendance.marked - attendance.excused, "session")}
            {attendance.excused ? ` (${attendance.excused} excused)` : ""}.
          </p>
          {attendance.rate !== null ? <p className="text-[15px] font-semibold tabular-nums text-navy">{attendance.rate}%</p> : null}
        </div>
        {attendance.rate !== null ? (
          <div className="mt-2">
            <Meter value={attendance.rate} label={`Attendance: ${attendance.rate}%`} />
          </div>
        ) : null}
        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-stone-700">
          {(["present", "late", "absent", "excused"] as const).map((status) => (
            <div key={status} className="flex gap-1.5">
              <dt>{ATTENDANCE[status].label}</dt>
              <dd className="font-semibold tabular-nums text-navy">{attendance[status]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <SubHead>Latest sessions</SubHead>
        <div className="mt-2">
          <Rows>
            {record.attendance.slice(0, 8).map((row) => {
              const status = ATTENDANCE[row.status] ?? { tone: "neutral" as const, label: row.status };
              return <Row key={row.id} title={row.title} meta={formatDate(row.startsAt, "short")} aside={<Pill tone={status.tone}>{status.label}</Pill>} />;
            })}
          </Rows>
        </div>
      </div>
    </div>
  );
}

const COACHING: Record<string, PillTone> = { completed: "good", scheduled: "info", requested: "neutral", cancelled: "neutral" };

function Mentoring({ record }: { record: LearnerRecord }) {
  return (
    <div className="grid gap-7 lg:grid-cols-2">
      <div className="space-y-6">
        <div>
          <SubHead>Mentors</SubHead>
          {record.mentors.length ? (
            <ul className="mt-2 space-y-1.5">
              {record.mentors.map((mentor) => (
                <li key={mentor.id} className="flex items-start gap-2 text-[14px] text-navy">
                  <UserRound aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-stone-500" />
                  <span>
                    <span className="font-semibold">{mentor.name}</span>
                    <span className="text-stone-600"> · since {formatDate(mentor.since, "short")}{mentor.focus ? ` · ${mentor.focus}` : ""}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-2">
              <Empty>No mentor assigned.</Empty>
            </div>
          )}
        </div>
        <div>
          <SubHead>Goals</SubHead>
          {record.goals.length ? (
            <ul className="mt-3 space-y-3.5">
              {record.goals.map((goal) => (
                <li key={goal.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="min-w-0 text-[14px] font-semibold leading-snug text-navy [overflow-wrap:anywhere]">{goal.title}</p>
                    <span className="shrink-0 text-[13px] font-semibold tabular-nums text-navy">{goal.progress}%</span>
                  </div>
                  <div className="mt-1.5">
                    <Meter size="sm" value={goal.progress} label={`${goal.title}: ${goal.progress}%`} />
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12.5px] text-stone-600">
                    <span>
                      {capitalise(goal.status)}
                      {goal.dueAt ? ` · due ${formatDate(goal.dueAt, "short")}` : ""}
                      {goal.mentorName ? ` · set by ${goal.mentorName}` : ""}
                    </span>
                    {goal.pastDue ? <Pill tone="warning">Past due</Pill> : null}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-2">
              <Empty>No goals set yet.</Empty>
            </div>
          )}
        </div>
        <div>
          <SubHead>Coaching sessions</SubHead>
          {record.coaching.length ? (
            <div className="mt-2">
              <Rows>
                {record.coaching.map((session) => (
                  <Row
                    key={session.id}
                    title={session.title}
                    meta={`${formatDate(session.scheduledAt, "short")} · ${session.durationMinutes} min${session.mentorName ? ` · with ${session.mentorName}` : ""}`}
                    aside={<Pill tone={COACHING[session.status] ?? "neutral"}>{capitalise(session.status)}</Pill>}
                  />
                ))}
              </Rows>
            </div>
          ) : (
            <div className="mt-2">
              <Empty>No coaching sessions you can see.</Empty>
            </div>
          )}
        </div>
      </div>
      <div>
        <SubHead>Mentoring notes</SubHead>
        <p className="mt-1 text-[12.5px] text-stone-600">Shared notes, and any private notes you wrote yourself.</p>
        {record.notes.length ? (
          <ul className="mt-3 space-y-3">
            {record.notes.map((note) => (
              <li key={note.id} className="rounded-lg border border-navy/10 bg-white/50 px-4 py-3">
                <p className="whitespace-pre-line text-[14px] leading-relaxed text-stone-800 [overflow-wrap:anywhere]">{note.body}</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px] text-stone-600">
                  {note.author} · {formatDate(note.createdAt, "short")}
                  {note.visibility !== "shared" && note.mine ? <Pill tone="neutral">Only you can see this</Pill> : null}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-3">
            <Empty>No mentoring notes yet.</Empty>
          </div>
        )}
      </div>
    </div>
  );
}

const PROFILE_GROUPS = (profile: NonNullable<LearnerRecord["sharedProfile"]["profile"]>) =>
  [
    ["identity", [["Identity statement", profile.identityStatement], ["Core values", profile.coreValues], ["Strengths", profile.strengths], ["Interests", profile.interests]]],
    ["source", [["Story", profile.story], ["Influences", profile.influences]]],
    ["purpose", [["Purpose statement", profile.purposeStatement], ["Contribution", profile.contribution]]],
    ["potential", [["Skills", profile.skills], ["Areas for development", profile.developmentAreas], ["Development objectives", profile.developmentObjectives]]],
    ["destiny", [["Vision", profile.vision], ["Career or life direction", profile.careerDirection], ["Impact aspirations", profile.impactAspirations]]],
  ] as const;

function ProfileItem({ label, value }: { label: string; value: string | readonly string[] | null }) {
  const text = Array.isArray(value) ? value.join(", ") : (value as string | null);
  return (
    <div>
      <dt className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-stone-600">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-line text-[14px] leading-relaxed text-navy [overflow-wrap:anywhere]">
        {text || <span className="italic text-stone-600">Not written yet</span>}
      </dd>
    </div>
  );
}

function Journey({ record, ProfileCard }: { record: LearnerRecord; ProfileCard: ComponentType<RecordCardProps> }) {
  const { journey, sharedProfile } = record;
  const profile = sharedProfile.profile;
  return (
    <div className="space-y-7">
      {journey ? (
        <>
          <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_18rem]">
            <div>
              <p className="mb-4 text-[13.5px] text-stone-600">Progress across the five principles from learning, assessments, reflections and the Purpose Profile.</p>
              <PrincipleProgress principles={journey.principles} detailed />
            </div>
            <OverallDevelopment value={journey.overall} whose="their" />
          </div>
          <div>
            <SubHead>From vision to impact</SubHead>
            <div className="mt-3">
              <JourneyStages stages={journey.stages} />
            </div>
          </div>
        </>
      ) : (
        <Empty>The Purpose Journey isn&rsquo;t available yet.</Empty>
      )}
      <div>
        <SubHead>
          Purpose Profile{journey?.profileUpdatedAt ? ` · updated ${formatDate(journey.profileUpdatedAt, "short")}` : ""}
        </SubHead>
        <div className="mt-3">
          {profile ? (
            <div className="grid gap-5 lg:grid-cols-2">
              {PROFILE_GROUPS(profile).map(([key, items], index) => (
                <ProfileCard key={key} color={PRINCIPLE_INFO[key].color} index={index}>
                  <h4 className="flex items-center gap-2 font-serif text-lg text-navy">
                    <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PRINCIPLE_INFO[key].color }} /> {PRINCIPLE_INFO[key].name}
                  </h4>
                  <dl className="mt-3 space-y-3">
                    {items.map(([label, value]) => (
                      <ProfileItem key={label} label={label} value={value} />
                    ))}
                  </dl>
                </ProfileCard>
              ))}
            </div>
          ) : (
            <Note>
              {sharedProfile.reason === "not-shared"
                ? "This learner hasn't shared their written Purpose Profile. Their progress above is always visible; invite them to share the profile if it would help."
                : "The written Purpose Profile isn't available."}
            </Note>
          )}
        </div>
      </div>
    </div>
  );
}

function Reflections({ record }: { record: LearnerRecord }) {
  const { reflections } = record;
  return (
    <div className="space-y-4">
      <p className="text-[13.5px] text-stone-600">
        {plural(reflections.total, "reflection")} written, {reflections.total - reflections.privateCount} shared with mentors or their cohort.
      </p>
      {reflections.privateCount ? (
        <Note>
          {plural(reflections.privateCount, "private reflection")}, the latest on {formatDate(reflections.privateLatest, "short")}. Private reflections stay private:
          you can see that they exist, not what they say.
        </Note>
      ) : null}
      {reflections.shared.length ? (
        <ul className="space-y-3">
          {reflections.shared.map((reflection) => (
            <li key={reflection.id} className="rounded-lg border border-navy/10 bg-white/50 px-4 py-3">
              <p className="text-[13px] font-semibold leading-snug text-navy [overflow-wrap:anywhere]">{reflection.prompt}</p>
              <p className="mt-1.5 line-clamp-5 whitespace-pre-line text-[14px] leading-relaxed text-stone-800 [overflow-wrap:anywhere]">{reflection.body}</p>
              <p className="mt-2 text-[12.5px] text-stone-600">
                {formatDate(reflection.createdAt, "short")} · {reflection.visibility === "cohort" ? "Shared with their cohort" : "Shared with mentors"}
              </p>
            </li>
          ))}
        </ul>
      ) : reflections.total === 0 ? (
        <Empty>No reflections written yet.</Empty>
      ) : null}
    </div>
  );
}

function Instruments({ record }: { record: LearnerRecord }) {
  if (!record.instruments.length) return <Empty>No instrument results shared with mentors. Results stay private unless the learner chooses to share them.</Empty>;
  return (
    <Rows>
      {record.instruments.map((result) => (
        <Row
          key={result.id}
          title={result.title}
          meta={
            <>
              {formatDate(result.createdAt, "short")}
              <span className="mt-1 line-clamp-3 block text-stone-700">{result.summary}</span>
            </>
          }
          aside={
            <>
              <span className="text-[15px] font-semibold tabular-nums text-navy">{result.score}</span>
              <Pill tone="info">{result.band}</Pill>
            </>
          }
        />
      ))}
    </Rows>
  );
}

function Achievements({ record }: { record: LearnerRecord }) {
  return (
    <div className="grid gap-7 md:grid-cols-2">
      <div>
        <SubHead>Certificates</SubHead>
        {record.certificates.length ? (
          <div className="mt-2">
            <Rows>
              {record.certificates.map((certificate) => (
                <Row
                  key={certificate.id}
                  title={certificate.title}
                  meta={`${certificate.kind === "level" ? "Level" : "Course"} certificate · ${formatDate(certificate.issuedAt, "short")}${certificate.score !== null ? ` · ${certificate.score}%` : ""}`}
                  aside={
                    <Link href={`/verify/${certificate.code}`} className="inline-flex min-h-11 items-center text-[13px] font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
                      Verify<span className="sr-only"> {certificate.title}</span>
                    </Link>
                  }
                />
              ))}
            </Rows>
          </div>
        ) : (
          <div className="mt-2">
            <Empty>No certificates yet.</Empty>
          </div>
        )}
      </div>
      <div>
        <SubHead>Achievements</SubHead>
        {record.achievements.length ? (
          <div className="mt-2">
            <Rows>
              {record.achievements.map((achievement) => (
                <Row key={achievement.id} title={achievement.name} meta={`${achievement.description} · ${formatDate(achievement.awardedAt, "short")}`} />
              ))}
            </Rows>
          </div>
        ) : (
          <div className="mt-2">
            <Empty>No achievements yet.</Empty>
          </div>
        )}
      </div>
    </div>
  );
}

const ENROLMENT: Record<string, PillTone> = { enrolled: "good", completed: "info", waitlist: "neutral", paused: "warning" };

function Enrolment({ record, cohortHref }: { record: LearnerRecord; cohortHref?: (id: number) => string }) {
  const { learner } = record;
  const facts: [string, ReactNode][] = [
    ...(learner.email ? ([["Email", learner.email]] as [string, ReactNode][]) : []),
    ...(learner.phone ? ([["Phone", learner.phone]] as [string, ReactNode][]) : []),
    ["Location", learner.location ?? "Not given"],
    ["Time zone", learner.timezone],
    ["Role", learner.roleName],
    ["Account", learner.isActive ? "Active" : "Deactivated"],
    ["Joined", formatDate(learner.joinedAt, "short")],
    ["Last signed in", learner.lastLoginAt ? formatDate(learner.lastLoginAt, "short") : "Never"],
  ];
  return (
    <div className="grid gap-7 lg:grid-cols-2">
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5 text-[14px]">
        {facts.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-stone-600">{label}</dt>
            <dd className="font-medium text-navy [overflow-wrap:anywhere]">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="space-y-6">
        <div>
          <SubHead>Enrolments</SubHead>
          {record.enrolments.length ? (
            <div className="mt-2">
              <Rows>
                {record.enrolments.map((enrolment) => (
                  <Row
                    key={enrolment.id}
                    title={enrolment.levelName ?? "Programme level not set"}
                    meta={`${enrolment.cohortName ? `${enrolment.cohortName} · ` : ""}since ${formatDate(enrolment.createdAt, "short")}`}
                    aside={<Pill tone={ENROLMENT[enrolment.status] ?? "neutral"}>{capitalise(enrolment.status)}</Pill>}
                  />
                ))}
              </Rows>
            </div>
          ) : (
            <div className="mt-2">
              <Empty>No enrolment records.</Empty>
            </div>
          )}
        </div>
        <div>
          <SubHead>Cohorts</SubHead>
          {record.cohorts.length ? (
            <div className="mt-2">
              <Rows>
                {record.cohorts.map((cohort) => (
                  <Row
                    key={cohort.id}
                    title={
                      cohortHref ? (
                        <Link href={cohortHref(cohort.id)} className="underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
                          {cohort.name}
                        </Link>
                      ) : (
                        cohort.name
                      )
                    }
                    meta={`${formatDate(cohort.startsAt, "short")} to ${formatDate(cohort.endsAt, "short")} · joined ${formatDate(cohort.joinedAt, "short")}`}
                    aside={<Pill tone={cohort.status === "active" ? "good" : "neutral"}>{capitalise(cohort.status)}</Pill>}
                  />
                ))}
              </Rows>
            </div>
          ) : (
            <div className="mt-2">
              <Empty>Not in a cohort.</Empty>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * The record
 * ------------------------------------------------------------------ */

export function RecordNav() {
  return (
    <nav aria-label="Sections of this record" className="flex flex-wrap gap-1.5">
      {RECORD_SECTIONS.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          className="inline-flex min-h-11 items-center rounded-full border border-navy/15 bg-white/60 px-3.5 text-[13px] font-medium text-navy transition-colors hover:border-navy/35 hover:bg-white"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

export function LearnerRecordView({
  record,
  Frame,
  Stat,
  ProfileCard,
  cohortHref,
}: {
  record: LearnerRecord;
  Frame: ComponentType<RecordFrameProps>;
  Stat: ComponentType<RecordStatProps>;
  ProfileCard: ComponentType<RecordCardProps>;
  cohortHref?: (id: number) => string;
}) {
  const { analysis } = record;
  const countable = analysis.attendance.marked - analysis.attendance.excused;
  const stats: Omit<RecordStatProps, "index">[] = [
    {
      label: "Lessons completed",
      value: analysis.lessons.total ? `${analysis.lessons.percent}%` : "—",
      hint: analysis.lessons.total ? `${analysis.lessons.completed} of ${analysis.lessons.total} lessons` : "No lessons in their levels yet",
      icon: BookOpen,
      tone: "navy",
    },
    {
      label: "Assessment average",
      value: analysis.assessments.averageLatest !== null ? `${analysis.assessments.averageLatest}%` : "—",
      hint: analysis.assessments.taken ? `${analysis.assessments.passed} of ${analysis.assessments.taken} passed, latest scores` : "None taken yet",
      icon: GraduationCap,
      tone: "teal",
    },
    {
      label: "Assignments submitted",
      value: analysis.assignments.total ? `${analysis.assignments.submitted}/${analysis.assignments.total}` : "—",
      hint: analysis.assignments.total ? (analysis.assignments.overdue ? `${analysis.assignments.overdue} overdue` : "None overdue") : "None set yet",
      icon: ClipboardList,
      tone: "gold",
    },
    {
      label: "Attendance",
      value: analysis.attendance.rate !== null ? `${analysis.attendance.rate}%` : "—",
      hint: analysis.attendance.rate !== null ? `${analysis.attendance.present + analysis.attendance.late} of ${countable} live sessions` : "No sessions marked yet",
      icon: CalendarCheck,
      tone: "green",
    },
    {
      label: "Last active",
      value: lastActiveLabel(analysis.activity.daysSinceActive),
      hint: analysis.activity.lastActiveAt ? formatDate(analysis.activity.lastActiveAt, "short") : "No activity recorded",
      icon: Sparkles,
      tone: "plum",
    },
  ];

  return (
    <div className="space-y-7">
      <RecordNav />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-5 [&>*:last-child:nth-child(odd)]:col-span-2 xl:[&>*:last-child:nth-child(odd)]:col-span-1">
        {stats.map((stat, index) => (
          <Stat key={stat.label} {...stat} index={index} />
        ))}
      </div>

      <Frame id="record-attention" title="Needs attention" eyebrow="Analysis" icon={AlertTriangle} tone="rose" count={analysis.signals.length}>
        <Attention record={record} />
      </Frame>
      <Frame id="record-activity" title="Activity" eyebrow="Engagement" icon={History} tone="plum">
        <Activity record={record} />
      </Frame>
      <Frame id="record-courses" title="Courses and lessons" eyebrow="Learning" icon={BookOpen} tone="navy" count={analysis.courses.length}>
        <Courses record={record} />
      </Frame>
      <div className="grid gap-7 xl:grid-cols-2">
        <Frame id="record-assessments" title="Assessments" eyebrow="Marks book" icon={GraduationCap} tone="teal" count={analysis.assessments.taken}>
          <Assessments record={record} />
        </Frame>
        <Frame id="record-assignments" title="Assignments" eyebrow="Work" icon={ClipboardList} tone="gold" count={analysis.assignments.total}>
          <Assignments record={record} />
        </Frame>
      </div>
      <Frame id="record-attendance" title="Attendance" eyebrow="Live sessions" icon={CalendarCheck} tone="green" count={analysis.attendance.marked}>
        <Attendance record={record} />
      </Frame>
      <Frame id="record-mentoring" title="Mentoring" eyebrow="Support" icon={HeartHandshake} tone="teal">
        <Mentoring record={record} />
      </Frame>
      <Frame id="record-journey" title="Purpose Journey and Profile" eyebrow="Five principles" icon={Compass} tone="gold">
        <Journey record={record} ProfileCard={ProfileCard} />
      </Frame>
      <div className="grid gap-7 xl:grid-cols-2">
        <Frame id="record-reflections" title="Reflections" eyebrow="Writing" icon={NotebookPen} tone="plum" count={record.reflections.total}>
          <Reflections record={record} />
        </Frame>
        <Frame id="record-instruments" title="Instrument results" eyebrow="Assessments of self" icon={Compass} tone="navy" count={record.instruments.length}>
          <Instruments record={record} />
        </Frame>
      </div>
      <Frame id="record-achievements" title="Certificates and achievements" eyebrow="Recognition" icon={Award} tone="gold" count={record.certificates.length + record.achievements.length}>
        <Achievements record={record} />
      </Frame>
      <Frame id="record-enrolment" title="Enrolment and account" eyebrow="Administration" icon={UserRound} tone="navy">
        <Enrolment record={record} cohortHref={cohortHref} />
      </Frame>
    </div>
  );
}
