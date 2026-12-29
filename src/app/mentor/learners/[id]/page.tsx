import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { getSessionUser } from "@/lib/auth";
import { getLearnerRecord } from "@/db/learner-record";
import { INACTIVE_DAYS } from "@/lib/learner-analysis";
import { formatDate } from "@/lib/utils";
import { DeskHero, DeskSheet, DeskStat, LeatherChip, Seal, SheetHead, rise, tilt } from "@/components/mentor/desk";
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

const DESK_TONE = { navy: "navy", teal: "teal", gold: "gold", green: "green", plum: "plum", rose: "oxblood" } as const satisfies Record<RecordTone, string>;

function DeskFrame({ id, title, eyebrow, icon, tone = "teal", count, children, className }: RecordFrameProps) {
  return (
    <div id={id} className={`scroll-mt-24 ${className ?? ""}`}>
      <DeskSheet className="desk-rise h-full overflow-hidden" labelledBy={`${id}-title`}>
        <SheetHead id={`${id}-title`} eyebrow={eyebrow} title={title} icon={icon} tone={DESK_TONE[tone]} count={count} />
        <div className="px-5 pb-6 pt-4 sm:px-6">{children}</div>
      </DeskSheet>
    </div>
  );
}

function DeskRecordStat({ label, value, hint, icon, tone, index }: RecordStatProps) {
  return <DeskStat label={label} value={value} hint={hint} icon={icon} tone={DESK_TONE[tone]} style={rise(index + 1)} className="xl:flex-col xl:gap-3" />;
}

function DeskProfileCard({ color, index, children }: RecordCardProps) {
  return (
    <div className="desk-index p-5" data-band="" style={{ ...tilt(index, 0.5), "--band": color } as CSSProperties}>
      {children}
    </div>
  );
}

export default async function MentorLearnerRecordPage({ params }: Params) {
  const { id } = await params;
  const user = await getSessionUser();
  const record = await getLearnerRecord(id, user);
  if (!record) notFound();
  const { learner, analysis } = record;
  const cohort = record.cohorts.find((row) => row.status === "active");

  return (
    <div className="space-y-7">
      <DeskHero
        compact
        back={{ href: "/mentor/learners", label: "All learners" }}
        lead={<Seal name={learner.fullName} photo={learner.photo} size="xl" />}
        eyebrow="Learner record"
        title={learner.fullName}
        description={[learner.title ?? learner.roleName, record.levelName, cohort?.name].filter(Boolean).join(" · ")}
        meta={
          <>
            {record.journey ? <LeatherChip tone="teal">{record.journey.overall}% overall development</LeatherChip> : null}
            <LeatherChip tone={analysis.activity.daysSinceActive !== null && analysis.activity.daysSinceActive < INACTIVE_DAYS ? "green" : undefined}>
              Last active {lastActiveLabel(analysis.activity.daysSinceActive).toLowerCase()}
            </LeatherChip>
            {analysis.signals.length ? (
              <LeatherChip tone="rose">
                {analysis.signals.length} {analysis.signals.length === 1 ? "thing needs" : "things need"} attention
              </LeatherChip>
            ) : (
              <LeatherChip tone="green">On track</LeatherChip>
            )}
            {!learner.isActive ? <LeatherChip>Account deactivated</LeatherChip> : null}
            <LeatherChip>Joined {formatDate(learner.joinedAt, "short")}</LeatherChip>
          </>
        }
      />
      <LearnerRecordView record={record} Frame={DeskFrame} Stat={DeskRecordStat} ProfileCard={DeskProfileCard} />
    </div>
  );
}
