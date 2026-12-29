import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/page-access";
import { canAccessAdminPath } from "@/lib/admin-access";
import { getLearnerRecord } from "@/db/learner-record";
import { INACTIVE_DAYS } from "@/lib/learner-analysis";
import { formatDate } from "@/lib/utils";
import { Led } from "@/components/admin/console/instruments";
import { ConsoleHeader, Dome, MetricTile, Panel, type DomeTone } from "@/components/admin/console/surfaces";
import { PersonPhoto } from "@/components/ui/person-photo";
import {
  LearnerRecordView,
  lastActiveLabel,
  type RecordCardProps,
  type RecordFrameProps,
  type RecordStatProps,
  type RecordTone,
} from "@/components/learner-record/record-view";

export const dynamic = "force-dynamic";
export const metadata = { title: "Learner record" };

type Params = { params: Promise<{ id: string }> };

const CONSOLE_TONE = { navy: "navy", teal: "destiny", gold: "gold", green: "source", plum: "potential", rose: "rose" } as const satisfies Record<RecordTone, DomeTone>;

function ConsoleFrame({ id, title, eyebrow, icon, count, children, className }: RecordFrameProps) {
  return (
    <Panel
      id={id}
      title={title}
      description={eyebrow}
      icon={icon}
      className={`scroll-mt-24 ${className ?? ""}`}
      bodyClassName="px-5 py-5 sm:px-6"
      action={count !== undefined ? <span className="text-[12.5px] tabular-nums text-stone-600">{count}</span> : undefined}
    >
      {children}
    </Panel>
  );
}

function ConsoleStat({ label, value, hint, icon, tone }: RecordStatProps) {
  // The odometer turns digits; words such as "Yesterday" are set as plain type.
  if (/^[\d%/.,—-]+$/.test(value)) return <MetricTile label={label} value={value} hint={hint} icon={icon} tone={CONSOLE_TONE[tone]} />;
  return (
    <div className="admin-card k-metric">
      <div className="flex items-start justify-between gap-3">
        <p className="k-metric-label">{label}</p>
        <Dome icon={icon} tone={CONSOLE_TONE[tone]} />
      </div>
      <p className="mt-2 font-serif text-[1.6rem] leading-tight text-navy">{value}</p>
      {hint ? <p className="k-metric-hint">{hint}</p> : null}
    </div>
  );
}

function ConsoleProfileCard({ color, children }: RecordCardProps) {
  return (
    <div className="rounded-xl border border-navy/10 border-l-4 bg-white/70 p-5" style={{ borderLeftColor: color }}>
      {children}
    </div>
  );
}

export default async function AdminLearnerRecordPage({ params }: Params) {
  const { id } = await params;
  const user = await requireAdminPage(`/admin/learners/${id}`);
  const record = await getLearnerRecord(id, user);
  if (!record) notFound();
  const { learner, analysis } = record;
  const cohort = record.cohorts.find((row) => row.status === "active");
  const back = canAccessAdminPath(user, "/admin/people")
    ? { href: "/admin/people", label: "People" }
    : canAccessAdminPath(user, "/admin/enrollments")
      ? { href: "/admin/enrollments", label: "Enrolments" }
      : { href: "/admin", label: "Console" };
  const cohortHref = canAccessAdminPath(user, "/admin/cohorts") ? (cohortId: number) => `/admin/cohorts/${cohortId}` : undefined;
  const recent = analysis.activity.daysSinceActive !== null && analysis.activity.daysSinceActive < INACTIVE_DAYS;

  return (
    <div className="space-y-6">
      <ConsoleHeader
        back={back}
        eyebrow="Learner record"
        title={
          <span className="flex items-center gap-4">
            <span aria-hidden className="k-coin relative shrink-0">
              <PersonPhoto name={learner.fullName} src={learner.photo} size={48} />
            </span>
            <span className="min-w-0">{learner.fullName}</span>
          </span>
        }
        description={[learner.title ?? learner.roleName, record.levelName, cohort?.name].filter(Boolean).join(" · ")}
        meta={
          <>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-stone-700">
              <Led tone={recent ? "green" : "amber"} /> Last active {lastActiveLabel(analysis.activity.daysSinceActive).toLowerCase()}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-stone-700">
              <Led tone={analysis.signals.length ? "red" : "green"} />
              {analysis.signals.length ? `${analysis.signals.length} ${analysis.signals.length === 1 ? "thing needs" : "things need"} attention` : "On track"}
            </span>
            {!learner.isActive ? (
              <span className="inline-flex items-center gap-1.5 text-[13px] text-stone-700">
                <Led tone="off" /> Account deactivated
              </span>
            ) : null}
            <span className="text-[13px] text-stone-600">Joined {formatDate(learner.joinedAt, "short")}</span>
          </>
        }
      />
      <LearnerRecordView record={record} Frame={ConsoleFrame} Stat={ConsoleStat} ProfileCard={ConsoleProfileCard} cohortHref={cohortHref} />
    </div>
  );
}
