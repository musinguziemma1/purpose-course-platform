import { and, asc, count, desc, eq, inArray, isNull, max, or, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  achievements,
  assignmentSubmissions,
  assignments,
  certificates,
  coachingSessions,
  cohortMembers,
  cohorts,
  courseLevels,
  enrollments,
  instrumentResults,
  instruments,
  learnerAchievements,
  learnerFlags,
  learnerGoals,
  liveSessions,
  mentorAssignments,
  mentoringNotes,
  profiles,
  reflections,
  roles,
  sessionAttendance,
  users,
} from "@/db/schema";
import { canOverseeLearners, canReadLearner, coachingReadable, instrumentReadable, learnerReadable } from "@/db/learner-access";
import { getLearnerMetrics } from "@/db/learning-metrics";
import { getPurposeJourney, getSharedPurposeProfile } from "@/db/purpose-journey";
import { photosFor } from "@/db/photos";
import { analyseLearner, type SubmissionStatus } from "@/lib/learner-analysis";
import type { SessionUser } from "@/lib/auth";

/**
 * Learning actions, one row each: lessons completed, assessments submitted,
 * certificates earned, reflections written and assignments submitted. The
 * activity chart, the recent-activity list and "last active" all read this.
 * Seeded sample events are left out, as in platform reporting.
 */
function learningActions(learnerId: string) {
  return sql`(
    select ev.event_type as kind, ev.occurred_at as at, coalesce(l.title, a.title, c.title) as title, ev.score as score
    from learning_events ev
    left join lessons l on l.id = ev.lesson_id
    left join assessments a on a.id = ev.assessment_id
    left join courses c on c.id = ev.course_id
    where ev.profile_id = ${learnerId}
      and ev.event_type in ('lesson_completed', 'assessment_submitted', 'certificate_earned')
      and ev.metadata->>'source' is distinct from 'seed' and ev.occurred_at <= now()
    union all
    select 'reflection_written', r.created_at, null, null from reflections r where r.author_profile_id = ${learnerId}
    union all
    select 'assignment_submitted', s.submitted_at, asg.title, null
    from assignment_submissions s join assignments asg on asg.id = s.assignment_id
    where s.profile_id = ${learnerId} and s.submitted_at is not null and s.submitted_at <= now()
  )`;
}

export type LearningActionKind = "lesson_completed" | "assessment_submitted" | "certificate_earned" | "reflection_written" | "assignment_submitted";

/**
 * Everything staff may see about one learner, with the analysis on top.
 * Returns null unless the viewer may read this learner: overseers read
 * everyone, mentors only the learners assigned to them. Within the record,
 * each part keeps its own rule: private reflections are counted, never read;
 * instrument results need the learner's consent and sharing; mentoring notes
 * are the shared ones plus the viewer's own; contact details are for overseers.
 */
export async function getLearnerRecord(learnerId: string, viewer: SessionUser | null, now = new Date()) {
  if (!viewer || !(await canReadLearner(learnerId, viewer))) return null;
  const readable = learnerReadable;
  const [person] = await db
    .select({
      fullName: profiles.fullName,
      title: profiles.title,
      phone: profiles.phone,
      location: profiles.location,
      timezone: profiles.timezone,
      joinedAt: profiles.createdAt,
      email: users.email,
      isActive: users.isActive,
      lastLoginAt: users.lastLoginAt,
      roleSlug: roles.slug,
      roleName: roles.name,
    })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId))
    .innerJoin(roles, eq(roles.id, profiles.roleId))
    .where(and(eq(profiles.id, learnerId), readable(profiles.id, viewer)))
    .limit(1);
  if (!person) return null;

  const actions = learningActions(learnerId);
  const [
    metricsRows,
    enrolmentRows,
    cohortRows,
    mentorRows,
    flagRows,
    goalRows,
    noteRows,
    coachingRows,
    assignmentRows,
    attendanceRows,
    reflectionTotals,
    sharedReflections,
    instrumentRows,
    certificateRows,
    achievementRows,
    recentActions,
    weeklyActions,
    lastSeen,
    journey,
    sharedProfile,
    photos,
  ] = await Promise.all([
    getLearnerMetrics(viewer, [learnerId]),
    db
      .select({
        id: enrollments.id,
        status: enrollments.status,
        levelName: courseLevels.name,
        cohortName: sql<string | null>`coalesce(${cohorts.name}, ${enrollments.cohort})`,
        createdAt: enrollments.createdAt,
      })
      .from(enrollments)
      .leftJoin(courseLevels, eq(courseLevels.id, enrollments.levelId))
      .leftJoin(cohorts, eq(cohorts.id, enrollments.cohortId))
      .where(and(eq(enrollments.profileId, learnerId), readable(enrollments.profileId, viewer)))
      .orderBy(desc(enrollments.createdAt)),
    db
      .select({ id: cohorts.id, name: cohorts.name, status: cohortMembers.status, cohortStatus: cohorts.status, joinedAt: cohortMembers.joinedAt, startsAt: cohorts.startsAt, endsAt: cohorts.endsAt })
      .from(cohortMembers)
      .innerJoin(cohorts, eq(cohorts.id, cohortMembers.cohortId))
      .where(and(eq(cohortMembers.profileId, learnerId), readable(cohortMembers.profileId, viewer)))
      .orderBy(desc(cohortMembers.joinedAt)),
    db
      .select({ id: profiles.id, name: profiles.fullName, focus: mentorAssignments.focus, since: mentorAssignments.createdAt })
      .from(mentorAssignments)
      .innerJoin(profiles, eq(profiles.id, mentorAssignments.mentorId))
      .where(and(eq(mentorAssignments.studentId, learnerId), eq(mentorAssignments.status, "active"), readable(mentorAssignments.studentId, viewer)))
      .orderBy(asc(profiles.fullName)),
    db
      .select({ id: learnerFlags.id, reason: learnerFlags.reason, severity: learnerFlags.severity, createdAt: learnerFlags.createdAt, raisedBy: profiles.fullName })
      .from(learnerFlags)
      .leftJoin(profiles, eq(profiles.id, learnerFlags.mentorId))
      .where(and(eq(learnerFlags.studentId, learnerId), eq(learnerFlags.status, "open"), readable(learnerFlags.studentId, viewer)))
      .orderBy(desc(learnerFlags.createdAt)),
    db
      .select({ id: learnerGoals.id, title: learnerGoals.title, status: learnerGoals.status, progress: learnerGoals.progress, dueAt: learnerGoals.dueAt, mentorName: profiles.fullName })
      .from(learnerGoals)
      .leftJoin(profiles, eq(profiles.id, learnerGoals.mentorId))
      .where(and(eq(learnerGoals.studentId, learnerId), readable(learnerGoals.studentId, viewer)))
      .orderBy(asc(learnerGoals.status), asc(learnerGoals.dueAt)),
    db
      .select({ id: mentoringNotes.id, body: mentoringNotes.body, visibility: mentoringNotes.visibility, createdAt: mentoringNotes.createdAt, author: profiles.fullName, mine: sql<boolean>`${mentoringNotes.mentorId} = ${viewer.profileId}` })
      .from(mentoringNotes)
      .innerJoin(profiles, eq(profiles.id, mentoringNotes.mentorId))
      .where(and(eq(mentoringNotes.studentId, learnerId), or(eq(mentoringNotes.visibility, "shared"), eq(mentoringNotes.mentorId, viewer.profileId)), readable(mentoringNotes.studentId, viewer)))
      .orderBy(desc(mentoringNotes.createdAt))
      .limit(8),
    db
      .select({ id: coachingSessions.id, title: coachingSessions.title, status: coachingSessions.status, scheduledAt: coachingSessions.scheduledAt, durationMinutes: coachingSessions.durationMinutes, mentorName: profiles.fullName })
      .from(coachingSessions)
      .leftJoin(profiles, eq(profiles.id, coachingSessions.mentorId))
      .where(and(eq(coachingSessions.studentId, learnerId), coachingReadable(viewer)))
      .orderBy(desc(coachingSessions.scheduledAt))
      .limit(8),
    // The same assignments the learner sees: their enrolled levels, set for everyone or for them.
    db
      .select({
        id: assignments.id,
        title: assignments.title,
        dueAt: assignments.dueAt,
        personal: sql<boolean>`${assignments.assigneeId} is not null`,
        status: assignmentSubmissions.status,
        score: assignmentSubmissions.score,
        submittedAt: assignmentSubmissions.submittedAt,
      })
      .from(assignments)
      .leftJoin(assignmentSubmissions, and(eq(assignmentSubmissions.assignmentId, assignments.id), eq(assignmentSubmissions.profileId, learnerId)))
      .where(
        and(
          sql`exists (select 1 from ${enrollments} as record_enrollment where record_enrollment.profile_id = ${learnerId}
            and record_enrollment.level_id = ${assignments.levelId} and record_enrollment.status in ('enrolled', 'completed'))`,
          or(isNull(assignments.assigneeId), eq(assignments.assigneeId, learnerId)),
        ),
      )
      .orderBy(sql`${assignments.dueAt} asc nulls last`, asc(assignments.sortOrder), asc(assignments.id))
      .limit(60),
    db
      .select({ id: sessionAttendance.id, status: sessionAttendance.status, minutesAttended: sessionAttendance.minutesAttended, title: liveSessions.title, startsAt: liveSessions.startsAt })
      .from(sessionAttendance)
      .innerJoin(liveSessions, eq(liveSessions.id, sessionAttendance.liveSessionId))
      .where(and(eq(sessionAttendance.profileId, learnerId), readable(sessionAttendance.profileId, viewer)))
      .orderBy(desc(liveSessions.startsAt))
      .limit(60),
    db
      .select({ visibility: reflections.visibility, total: count(), latest: max(reflections.createdAt) })
      .from(reflections)
      .where(and(eq(reflections.authorProfileId, learnerId), readable(reflections.authorProfileId, viewer)))
      .groupBy(reflections.visibility),
    db
      .select({ id: reflections.id, prompt: reflections.prompt, body: reflections.body, visibility: reflections.visibility, createdAt: reflections.createdAt })
      .from(reflections)
      .where(and(eq(reflections.authorProfileId, learnerId), inArray(reflections.visibility, ["mentor", "cohort"]), readable(reflections.authorProfileId, viewer)))
      .orderBy(desc(reflections.createdAt))
      .limit(5),
    db
      .select({ id: instrumentResults.id, title: instruments.title, score: instrumentResults.overallScore, band: instrumentResults.bandLabel, summary: instrumentResults.summary, createdAt: instrumentResults.createdAt })
      .from(instrumentResults)
      .innerJoin(instruments, eq(instruments.id, instrumentResults.instrumentId))
      .where(and(eq(instrumentResults.profileId, learnerId), instrumentReadable(viewer)))
      .orderBy(desc(instrumentResults.createdAt))
      .limit(8),
    db
      .select({ id: certificates.id, code: certificates.code, title: certificates.title, kind: certificates.kind, score: certificates.score, issuedAt: certificates.issuedAt })
      .from(certificates)
      .where(and(eq(certificates.profileId, learnerId), isNull(certificates.revokedAt), readable(certificates.profileId, viewer)))
      .orderBy(desc(certificates.issuedAt)),
    db
      .select({ id: learnerAchievements.id, name: achievements.name, description: achievements.description, awardedAt: learnerAchievements.awardedAt })
      .from(learnerAchievements)
      .innerJoin(achievements, eq(achievements.id, learnerAchievements.achievementId))
      .where(and(eq(learnerAchievements.profileId, learnerId), readable(learnerAchievements.profileId, viewer)))
      .orderBy(desc(learnerAchievements.awardedAt)),
    db.execute(sql`select kind, at, title, score from ${actions} as action order by at desc limit 12`),
    db.execute(sql`select to_char(date_trunc('week', at at time zone 'UTC'), 'YYYY-MM-DD') as week, count(*)::int as actions
      from ${actions} as action
      where (at at time zone 'UTC') >= date_trunc('week', now() at time zone 'UTC') - interval '7 weeks'
      group by 1`),
    db.execute(sql`select greatest(
        (select max(at) from ${actions} as action),
        (select max(updated_at) from lesson_progress where profile_id = ${learnerId})
      ) as at`),
    getPurposeJourney(learnerId, viewer),
    getSharedPurposeProfile(learnerId, viewer),
    photosFor([learnerId], viewer),
  ]);

  const metrics = metricsRows[0] ?? null;
  const lastAction = (lastSeen.rows[0] as { at: Date | string | null } | undefined)?.at ?? null;
  const candidates = [lastAction ? new Date(lastAction) : null, person.lastLoginAt].filter((value): value is Date => value instanceof Date);
  const lastActiveAt = candidates.length ? new Date(Math.max(...candidates.map((value) => value.getTime()))) : null;
  const privateTotals = reflectionTotals.find((row) => row.visibility === "private");
  const assignmentItems = assignmentRows.map((row) => ({ ...row, status: (row.status ?? null) as SubmissionStatus | null }));

  const analysis = analyseLearner({
    now,
    enrolled: enrolmentRows.some((row) => row.status === "enrolled" || row.status === "completed"),
    modules: metrics?.modules ?? [],
    attempts: metrics?.attempts ?? [],
    improvement: metrics?.improvement ?? null,
    assignments: assignmentItems,
    attendance: attendanceRows,
    goals: goalRows,
    openFlags: flagRows,
    lastActiveAt,
    weekly: weeklyActions.rows as { week: string; actions: number }[],
  });

  const oversee = canOverseeLearners(viewer);
  return {
    learner: {
      id: learnerId,
      fullName: person.fullName,
      title: person.title,
      roleSlug: person.roleSlug,
      roleName: person.roleName,
      isActive: person.isActive,
      location: person.location,
      timezone: person.timezone,
      joinedAt: person.joinedAt,
      lastLoginAt: person.lastLoginAt,
      photo: photos.get(learnerId),
      // Contact details support course administration, not coaching.
      email: oversee ? person.email : null,
      phone: oversee ? person.phone : null,
    },
    levelName: metrics?.levelName ?? null,
    enrolments: enrolmentRows,
    cohorts: cohortRows,
    mentors: mentorRows,
    flags: flagRows,
    goals: goalRows.map((goal) => ({
      ...goal,
      progress: Math.max(0, Math.min(100, Number(goal.progress))),
      pastDue: goal.status === "active" && Boolean(goal.dueAt) && goal.dueAt!.getTime() < now.getTime(),
    })),
    notes: noteRows,
    coaching: coachingRows,
    attendance: attendanceRows,
    reflections: {
      total: reflectionTotals.reduce((sum, row) => sum + Number(row.total), 0),
      privateCount: Number(privateTotals?.total ?? 0),
      privateLatest: privateTotals?.latest ?? null,
      shared: sharedReflections,
    },
    instruments: instrumentRows,
    certificates: certificateRows,
    achievements: achievementRows,
    recent: (recentActions.rows as { kind: LearningActionKind; at: Date | string; title: string | null; score: number | null }[]).map((row) => ({ ...row, at: new Date(row.at) })),
    journey,
    sharedProfile,
    analysis,
  };
}

export type LearnerRecord = NonNullable<Awaited<ReturnType<typeof getLearnerRecord>>>;
