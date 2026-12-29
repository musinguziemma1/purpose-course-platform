import { and, eq, inArray, ne } from "drizzle-orm";
import { db } from "@/db";
import { profiles, roles, users } from "@/db/schema";
import type { SessionUser } from "@/lib/auth";
import { isServedHere } from "@/lib/photos";
import { isStaffRole } from "@/lib/rbac";

type Executor = Pick<typeof db, "select">;

/**
 * Photos of the active people named on a page, by profile id. Anyone missing
 * from the result is shown by their initials. Learners may be children, so
 * visitors who are not signed in only ever receive staff photos.
 */
export async function photosFor(profileIds: (string | null | undefined)[], viewer: Pick<SessionUser, "profileId"> | null, executor: Executor = db) {
  const ids = [...new Set(profileIds.filter((id): id is string => Boolean(id)))];
  const photos = new Map<string, string>();
  if (!ids.length) return photos;
  const rows = await executor
    .select({ id: profiles.id, url: profiles.avatarUrl, roleSlug: roles.slug })
    .from(profiles)
    .innerJoin(users, eq(profiles.userId, users.id))
    .innerJoin(roles, eq(profiles.roleId, roles.id))
    .where(and(inArray(profiles.id, ids), eq(users.isActive, true), ne(profiles.avatarUrl, "")));
  for (const { id, url, roleSlug } of rows) {
    const staff = isStaffRole(roleSlug);
    if (url && (staff || (viewer && isServedHere(url)))) photos.set(id, url);
  }
  return photos;
}
