import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { cohortMembers, cohorts, courseLevels } from "@/db/schema";
import type { SessionUser } from "@/lib/auth";
import { learnerReadable } from "@/db/learner-access";

/**
 * A learner's place in a cohort that is still a draft. Members cannot open a
 * draft cohort, so this returns only what a placement notice needs: the
 * cohort's name, level and dates.
 */
export async function getDraftCohortPlacement(profileId: string, viewer: SessionUser | null) {
  const [placement] = await db
    .select({ name: cohorts.name, startsAt: cohorts.startsAt, endsAt: cohorts.endsAt, levelName: courseLevels.name })
    .from(cohortMembers)
    .innerJoin(cohorts, eq(cohortMembers.cohortId, cohorts.id))
    .leftJoin(courseLevels, eq(cohorts.levelId, courseLevels.id))
    .where(
      and(
        eq(cohortMembers.profileId, profileId),
        eq(cohortMembers.status, "active"),
        eq(cohorts.status, "draft"),
        learnerReadable(cohortMembers.profileId, viewer),
      ),
    )
    .orderBy(asc(cohorts.startsAt))
    .limit(1);
  return placement ?? null;
}
