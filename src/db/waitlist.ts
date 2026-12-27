import { and, eq, isNull, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { activityLogs, courseLevels, enrollments, notifications, profiles, roles, siteSettings, subscribers, users } from "@/db/schema";
import { validContactEmail } from "@/lib/contact";
import { nextCohortName } from "@/lib/cohort-name";
import { can } from "@/lib/rbac";

export type WaitlistState = { ok?: boolean; error?: string; message?: string };
export type WaitlistInput = { fullName: string; email: string; levelSlug: string; notes: string };

const ACTION = "enrollment.waitlist";
/** Higher than the contact form: a school or church group often signs up from one connection. */
export const MAX_WAITLIST_REQUESTS_PER_HOUR = 10;

/**
 * Adds a visitor to the interest list and tells the staff who can open it.
 * `rateKey` is the keyed hash from contactRateKey; the activity entry keeps it
 * so the hourly limit needs no table of its own.
 */
export async function joinWaitlist(input: WaitlistInput, rateKey: string): Promise<WaitlistState> {
  const fullName = input.fullName.trim(), email = input.email.trim().toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(rateKey)) return { error: "Refresh this page before joining the interest list." };
  if (!fullName) return { error: "Please share your name so we can prepare your place." };
  if (fullName.length > 160) return { error: "Use a name of up to 160 characters." };
  if (!validContactEmail(email)) return { error: "That email address does not look right." };

  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${rateKey}, 8521))`);
    const [recent] = await tx
      .select({ count: sql<number>`count(*)::int` })
      .from(activityLogs)
      .where(and(eq(activityLogs.action, ACTION), eq(activityLogs.entityId, rateKey), sql`${activityLogs.createdAt} >= clock_timestamp() - interval '1 hour'`));
    if (recent.count >= MAX_WAITLIST_REQUESTS_PER_HOUR) return { error: "Too many requests were sent recently. Please try again later." };

    const [setting] = await tx.select({ value: siteSettings.value }).from(siteSettings).where(eq(siteSettings.key, "cohort_name")).limit(1);
    const cohort = nextCohortName({ cohort_name: setting?.value });
    const joined: WaitlistState = {
      ok: true,
      message: `Thank you, ${fullName.split(/\s+/)[0]}. You are on the ${cohort ? `${cohort} ` : ""}interest list — we will write to ${email} with dates and next steps.`,
    };

    const [level] = input.levelSlug
      ? await tx.select({ id: courseLevels.id, name: courseLevels.name }).from(courseLevels).where(eq(courseLevels.slug, input.levelSlug)).limit(1)
      : [];

    // The unique index treats empty levels as distinct, so "not sure yet" needs its own check.
    if (!level) {
      const [existing] = await tx.select({ id: enrollments.id }).from(enrollments).where(and(eq(enrollments.email, email), isNull(enrollments.levelId))).limit(1);
      if (existing) return joined;
    }
    const inserted = await tx
      .insert(enrollments)
      .values({ email, fullName, levelId: level?.id ?? null, cohort: cohort?.slice(0, 80) ?? null, status: "waitlist", notes: input.notes.trim().slice(0, 400) || null })
      .onConflictDoNothing()
      .returning({ id: enrollments.id });
    // Same reply for a repeat request, without disclosing it or alerting staff again.
    if (!inserted.length) return joined;

    await tx.insert(subscribers).values({ email, fullName, source: "course-waitlist", principle: "Purpose" }).onConflictDoNothing();

    const interest = level?.name ?? "the next cohort";
    const staff = await tx
      .select({ id: profiles.id, roleSlug: roles.slug, permissions: roles.permissions })
      .from(profiles)
      .innerJoin(users, eq(profiles.userId, users.id))
      .innerJoin(roles, eq(profiles.roleId, roles.id))
      .where(and(eq(users.isActive, true), eq(users.isDemoAccount, false), ne(roles.slug, "student")));
    const recipients = staff.filter((member) => can(member, "audience.view"));
    if (recipients.length) {
      await tx.insert(notifications).values(
        recipients.map((member) => ({
          recipientId: member.id,
          type: "system" as const,
          title: "New Academy waitlist request",
          body: `${fullName} (${email}) asked to join ${interest}.`,
          href: "/admin/students",
        })),
      );
    }
    await tx.insert(activityLogs).values({
      action: ACTION,
      entityType: "waitlist_source",
      entityId: rateKey,
      description: `${fullName} joined the Academy waitlist for ${interest}.`,
    });
    return joined;
  });
}
