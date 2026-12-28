import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { GOOGLE_ONLY, verifyPassword } from "../../scripts/password-security.mjs";
export { hashPassword, verifyPassword } from "../../scripts/password-security.mjs";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { authSessions, profiles, roles, users } from "@/db/schema";
import { activeSession, deleteSession, insertSession } from "@/db/sessions";
import { ROLE_LEVEL, homePathForRole } from "@/lib/roles";
import { can } from "@/lib/rbac";

export const SESSION_COOKIE = "pc_session";
const SESSION_DAYS = 14;

export type SessionUser = {
  profileId: string;
  userId: string;
  email: string;
  fullName: string;
  slug: string;
  title: string | null;
  bio: string | null;
  avatarUrl: string | null;
  phone?: string | null;
  location?: string | null;
  timezone?: string;
  profileCompletedAt?: Date | null;
  roleSlug: string;
  roleName: string;
  roleLevel: number;
  permissions: string[];
};

export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const token = await insertSession(userId, expiresAt);
  await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, userId));
  const jar = await cookies();
  const isProduction = process.env.NODE_ENV === "production";
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction,
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await deleteSession(token);
  }
  jar.delete(SESSION_COOKIE);
}

const sessionSelection = {
  profileId: profiles.id,
  userId: users.id,
  email: users.email,
  fullName: profiles.fullName,
  slug: profiles.slug,
  title: profiles.title,
  bio: profiles.bio,
  avatarUrl: profiles.avatarUrl,
  phone: profiles.phone,
  location: profiles.location,
  timezone: profiles.timezone,
  profileCompletedAt: profiles.profileCompletedAt,
  roleSlug: roles.slug,
  roleName: roles.name,
  roleLevel: roles.level,
  permissions: roles.permissions,
};

/** Resolves the signed-in user from the session cookie, or null. */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  try {
    const rows = await db
      .select(sessionSelection)
      .from(authSessions)
      .innerJoin(users, eq(authSessions.userId, users.id))
      .innerJoin(profiles, eq(profiles.userId, users.id))
      .innerJoin(roles, eq(profiles.roleId, roles.id))
      .where(and(activeSession(token), eq(users.isActive, true)))
      .limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
});

/** Same scrypt cost for unknown and Google-only accounts, so response time reveals neither. */
const UNKNOWN_ACCOUNT_HASH = `scrypt:${"0".repeat(32)}:${"0".repeat(128)}`;

export async function authenticate(email: string, password: string) {
  const rows = await db
    .select({ id: users.id, passwordHash: users.passwordHash, isActive: users.isActive })
    .from(users)
    .where(eq(users.email, email.toLowerCase().trim()))
    .limit(1);
  const user = rows[0];
  if (!user || !user.isActive || user.passwordHash === GOOGLE_ONLY) {
    verifyPassword(password, UNKNOWN_ACCOUNT_HASH);
    return null;
  }
  if (!verifyPassword(password, user.passwordHash)) return null;
  return user.id;
}

/** False for people who applied with Google: they have no password to change. */
export async function accountHasPassword(userId: string) {
  const [row] = await db.select({ passwordHash: users.passwordHash }).from(users).where(eq(users.id, userId)).limit(1);
  return row?.passwordHash !== GOOGLE_ONLY;
}

const LEGACY_MINIMUM: Record<string, string> = { admin: "platform_admin" };

export function roleAtLeast(user: SessionUser | null, role: string) {
  if (!user) return false;
  const target = LEGACY_MINIMUM[role] ?? role;
  return (ROLE_LEVEL[user.roleSlug] ?? 0) >= (ROLE_LEVEL[target] ?? 0);
}

export function canReviewArticles(user: SessionUser | null) {
  return can(user, "content.review");
}

export function canPublishArticles(user: SessionUser | null) {
  return can(user, "content.publish");
}

export function canManageSettings(user: SessionUser | null) {
  return can(user, "org.manage");
}

export function canManagePeople(user: SessionUser | null) {
  return can(user, "people.manage");
}

export function canAuthorAcademy(user: SessionUser | null) {
  return can(user, "academy.author");
}

export function canManageAssessments(user: SessionUser | null) {
  return can(user, "academy.assess");
}

export function canModerateCommunity(user: SessionUser | null) {
  return can(user, "community.moderate");
}

export function isStaff(user: SessionUser | null) {
  return Boolean(
    user &&
      ["super_admin", "platform_admin", "program_manager", "editor", "author", "moderator"].includes(user.roleSlug),
  );
}

export function isMentor(user: SessionUser | null) {
  return Boolean(user && ["mentor", "instructor", "program_manager", "platform_admin", "super_admin"].includes(user.roleSlug));
}

export function isStudent(user: SessionUser | null) {
  return user?.roleSlug === "student";
}

export { homePathForRole };
