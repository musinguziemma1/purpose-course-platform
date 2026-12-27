import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { authSessions } from "@/db/schema";

/**
 * Only this digest is stored, so a copy of the table cannot be replayed as a
 * cookie. Tokens are 256 random bits, so an unsalted SHA-256 is sufficient.
 */
export const hashSessionToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** Stores a new session and returns the raw token, which exists only in the visitor's cookie. */
export async function insertSession(userId: string, expiresAt: Date) {
  const token = randomBytes(32).toString("hex");
  await db.insert(authSessions).values({ token: hashSessionToken(token), userId, expiresAt });
  return token;
}

/** Matches the unexpired session belonging to a raw cookie token. */
export const activeSession = (token: string) =>
  and(eq(authSessions.token, hashSessionToken(token)), gt(authSessions.expiresAt, new Date()));

export async function deleteSession(token: string) {
  await db.delete(authSessions).where(eq(authSessions.token, hashSessionToken(token)));
}
