import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { PASSWORD_MAX, PASSWORD_MIN } from "./password-policy.mjs";

/** Stored in place of a hash for people who only sign in with Google. No password ever verifies against it. */
export const GOOGLE_ONLY = "google-only";

export function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  return `scrypt:${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function verifyPassword(password, stored) {
  if (typeof password !== "string" || password.length > PASSWORD_MAX || typeof stored !== "string") return false;
  const match = /^scrypt:([a-f0-9]{32}):([a-f0-9]{128})$/.exec(stored);
  if (!match) return false;
  return timingSafeEqual(scryptSync(password, match[1], 64), Buffer.from(match[2], "hex"));
}

export function passwordError(password) {
  if (password.length < PASSWORD_MIN) return `Use at least ${PASSWORD_MIN} characters for your new password.`;
  if (password.length > PASSWORD_MAX) return `Use no more than ${PASSWORD_MAX} characters for your password.`;
  return null;
}

export function initialPassword() {
  return randomBytes(24).toString("base64url");
}
