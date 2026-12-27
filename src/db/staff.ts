import { and, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { profiles, roles, users } from "@/db/schema";
import { can, type Permission } from "@/lib/rbac";

type Executor = Pick<typeof db, "select">;

/**
 * Profile ids of the active, non-demo staff who hold a permission. Alerts use
 * this instead of role names, so renaming or adding a role cannot silence them.
 */
export async function staffWithPermission(permission: Permission, executor: Executor = db) {
  const staff = await executor
    .select({ id: profiles.id, roleSlug: roles.slug, permissions: roles.permissions })
    .from(profiles)
    .innerJoin(users, eq(profiles.userId, users.id))
    .innerJoin(roles, eq(profiles.roleId, roles.id))
    .where(and(eq(users.isActive, true), eq(users.isDemoAccount, false), ne(roles.slug, "student")));
  return staff.filter((member) => can(member, permission)).map((member) => member.id);
}
