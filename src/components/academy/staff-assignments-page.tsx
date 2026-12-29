import { and, asc, desc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { db } from "@/db";
import {
  assignments,
  assignmentSubmissions,
  courseLevels,
  enrollments,
  mediaAssets,
  profiles,
  programmeLevels,
  programmes,
  users,
} from "@/db/schema";
import { canOverseeLearners, learnerReadable } from "@/db/learner-access";
import { assignmentVersion } from "@/db/assignment-workflow";
import { getSessionUser } from "@/lib/auth";
import { can } from "@/lib/rbac";
import { AssignmentAuthorForm } from "@/components/academy/assignment-author-form";
import { AssignmentEditor } from "@/components/academy/assignment-edit-form";
import { ReviewSubmissionForm } from "@/components/mentor/forms";

function sourceLabel(curriculumKey: string | null) {
  if (!curriculumKey) return "Set by staff";
  return curriculumKey.startsWith("capstone:")
    ? "Curriculum capstone"
    : "Curriculum";
}

export async function StaffAssignmentsPage({
  searchParams,
}: {
  searchParams?: Promise<{ level?: string | string[] }>;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const oversee = canOverseeLearners(user);
  if (!oversee && !can(user, "mentorship.coach")) notFound();
  const params = (await searchParams) ?? {};
  const requested = Number(
    Array.isArray(params.level) ? params.level[0] : params.level,
  );
  const levelFilter =
    Number.isSafeInteger(requested) && requested > 0 ? requested : null;
  const [levelRows, learners, authored, submitted] = await Promise.all([
    db
      .select({
        id: courseLevels.id,
        name: courseLevels.name,
        programme: programmes.name,
      })
      .from(courseLevels)
      .leftJoin(
        programmeLevels,
        eq(courseLevels.programmeLevelId, programmeLevels.id),
      )
      .leftJoin(programmes, eq(programmeLevels.programmeId, programmes.id))
      .orderBy(
        asc(programmes.sortOrder),
        asc(programmes.name),
        asc(courseLevels.levelNumber),
        asc(courseLevels.id),
      ),
    db
      .select({
        id: profiles.id,
        name: profiles.fullName,
        levelId: enrollments.levelId,
      })
      .from(enrollments)
      .innerJoin(profiles, eq(enrollments.profileId, profiles.id))
      .innerJoin(users, eq(profiles.userId, users.id))
      .where(
        and(
          eq(enrollments.status, "enrolled"),
          eq(users.isActive, true),
          learnerReadable(profiles.id, user),
        ),
      ),
    db
      .select({ assignment: assignments, attachmentName: mediaAssets.fileName })
      .from(assignments)
      .leftJoin(mediaAssets, eq(assignments.attachmentId, mediaAssets.id))
      .where(
        and(
          oversee ? undefined : eq(assignments.createdById, user.profileId),
          levelFilter ? eq(assignments.levelId, levelFilter) : undefined,
        ),
      )
      .orderBy(asc(assignments.sortOrder), desc(assignments.createdAt))
      .limit(300),
    oversee
      ? db
          .select({
            submission: assignmentSubmissions,
            title: assignments.title,
            studentName: profiles.fullName,
          })
          .from(assignmentSubmissions)
          .innerJoin(
            assignments,
            eq(assignmentSubmissions.assignmentId, assignments.id),
          )
          .innerJoin(profiles, eq(assignmentSubmissions.profileId, profiles.id))
          .where(eq(assignmentSubmissions.status, "submitted"))
          .orderBy(desc(assignmentSubmissions.submittedAt))
          .limit(40)
      : [],
  ]);
  // Several programmes share level names, so every level carries its programme.
  const levels = levelRows.map((level) => ({
    id: level.id,
    name: level.programme ? `${level.programme} · ${level.name}` : level.name,
  }));
  const groups = [
    ...levels.map((level) => ({
      key: String(level.id),
      name: level.name,
      rows: authored.filter((row) => row.assignment.levelId === level.id),
    })),
    {
      key: "none",
      name: "No level",
      rows: authored.filter(
        (row) =>
          row.assignment.levelId === null ||
          !levels.some((level) => level.id === row.assignment.levelId),
      ),
    },
  ].filter((group) => group.rows.length);
  const timeZone = user.timezone ?? "Africa/Kampala";
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-navy">Set assignments</h1>
        <p className="mt-2 text-sm text-stone-600">
          Give learners a clear brief, an optional resource and a due date, and
          edit any published assignment below. Students submit their own work
          for comments and a score out of 100.
        </p>
      </div>
      <section className="admin-card p-5">
        <h2 className="mb-5 font-serif text-xl text-navy">
          Create an assignment
        </h2>
        <AssignmentAuthorForm
          levels={levels}
          learners={learners.filter(
            (row): row is typeof row & { levelId: number } =>
              row.levelId !== null,
          )}
          allowLevelWide={oversee}
        />
      </section>
      <section className="admin-card p-5" aria-labelledby="published-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="published-heading" className="font-serif text-xl text-navy">
              Published assignments
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {authored.length === 1
                ? "1 assignment"
                : `${authored.length} assignments`}
              {levelFilter
                ? ` in ${levels.find((level) => level.id === levelFilter)?.name ?? "this level"}`
                : ""}
              {oversee
                ? ". Curriculum assignments keep the title and instructions from the programme content; their due date and material can be changed here."
                : "."}
            </p>
          </div>
          {oversee ? (
            <form method="get" className="flex flex-wrap items-end gap-2">
              <label className="min-w-0 text-sm text-stone-700">
                <span className="mb-1 block font-semibold text-navy">
                  Programme level
                </span>
                <select
                  name="level"
                  defaultValue={levelFilter ? String(levelFilter) : ""}
                  className="h-10 w-full max-w-[22rem] rounded-lg border border-navy/15 bg-paper px-3 text-sm"
                >
                  <option value="">All levels</option>
                  {levels.map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.name}
                    </option>
                  ))}
                </select>
              </label>
              <button className="h-10 rounded-full bg-navy px-4 text-sm font-semibold text-paper">
                Show
              </button>
            </form>
          ) : (
            <Link
              href="/mentor/submissions"
              className="text-sm font-semibold text-gold-dark"
            >
              Review submissions →
            </Link>
          )}
        </div>
        <div className="mt-4 space-y-6">
          {groups.map((group) => (
            <div key={group.key}>
              {levelFilter ? null : (
                <h3 className="border-b border-navy/10 pb-2 text-xs font-semibold uppercase tracking-[0.08em] text-stone-600">
                  {group.name}
                </h3>
              )}
              <ul className="divide-y divide-navy/10">
                {group.rows.map(({ assignment, attachmentName }) => (
                  <li key={assignment.id} className="py-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="min-w-0 font-semibold text-navy">
                        {assignment.title}
                      </h4>
                      <span className="shrink-0 rounded-full bg-navy/5 px-2.5 py-0.5 text-xs font-semibold text-stone-600">
                        {sourceLabel(assignment.curriculumKey)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-500">
                      {assignment.assigneeId
                        ? (learners.find(
                            (learner) => learner.id === assignment.assigneeId,
                          )?.name ?? "One learner")
                        : "Every enrolled learner in the level"}
                      {" · "}
                      {assignment.dueAt
                        ? `Due ${assignment.dueAt.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone })}`
                        : "No due date"}
                    </p>
                    {assignment.attachmentId ? (
                      <a
                        href={`/api/media/${assignment.attachmentId}?download=1`}
                        className="mt-1 inline-block break-all text-xs font-semibold text-gold-dark"
                      >
                        Material: {attachmentName ?? "download"}
                      </a>
                    ) : null}
                    <details className="mt-2">
                      <summary className="cursor-pointer text-sm font-semibold text-gold-dark">
                        Instructions
                      </summary>
                      <p className="mt-2 whitespace-pre-wrap text-sm text-stone-600">
                        {assignment.brief}
                      </p>
                    </details>
                    <AssignmentEditor
                      assignment={{
                        id: assignment.id,
                        version: assignmentVersion(assignment),
                        title: assignment.title,
                        brief: assignment.brief,
                        dueAt: assignment.dueAt?.toISOString() ?? null,
                        attachment: assignment.attachmentId
                          ? {
                              id: assignment.attachmentId,
                              name: attachmentName ?? "Current material",
                            }
                          : null,
                        curriculum: assignment.curriculumKey !== null,
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {!authored.length ? (
          <p className="mt-4 text-sm text-stone-500">
            {levelFilter
              ? "No assignments are published in this level yet."
              : "Your published assignments will appear here."}
          </p>
        ) : null}
      </section>
      {oversee ? (
        <section className="admin-card p-5">
          <h2 className="font-serif text-xl text-navy">
            Submissions awaiting review
          </h2>
          <div className="mt-4 space-y-5">
            {submitted.map((row) => (
              <article
                key={row.submission.id}
                className="rounded-xl border border-navy/10 p-4"
              >
                <h3 className="font-semibold text-navy">{row.title}</h3>
                <p className="text-xs text-stone-500">{row.studentName}</p>
                <p className="mt-3 whitespace-pre-wrap text-sm text-stone-700">
                  {row.submission.body}
                </p>
                {row.submission.attachmentId ? (
                  <a
                    href={`/api/media/${row.submission.attachmentId}?download=1`}
                    className="mt-3 inline-block text-sm font-semibold text-gold-dark"
                  >
                    Download submitted file
                  </a>
                ) : null}
                <ReviewSubmissionForm
                  submissionId={row.submission.id}
                  version={row.submission.updatedAt.toISOString()}
                />
              </article>
            ))}
            {!submitted.length ? (
              <p className="text-sm text-stone-500">
                No submitted work is waiting for review.
              </p>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
