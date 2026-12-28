"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { contactRateKey } from "@/lib/contact";
import { hashLoginEmail, loginBlocked, recordLoginAttempt } from "@/db/login-throttle";
import { authenticate, createSession, destroySession, getSessionUser } from "@/lib/auth";
import { workspaceHomeForUser } from "@/db/google-sign-in";
import { googleSignInAvailable, signInDestination } from "@/lib/google-auth";

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password || email.length > 255 || password.length > 128) {
    return { error: "Enter your email address and password." };
  }

  const emailHash = hashLoginEmail(email);
  let rateKey: string | null = null;
  try {
    rateKey = contactRateKey(await headers());
  } catch {
    rateKey = null; // no trusted client address: the per-account limit still applies
  }
  if (await loginBlocked({ emailHash, rateKey })) {
    return { error: "Too many unsuccessful sign-in attempts. Wait 15 minutes, then try again." };
  }

  const userId = await authenticate(email, password);
  await recordLoginAttempt({ emailHash, rateKey, succeeded: Boolean(userId) });
  if (!userId) {
    // Shown for every failure, so it does not reveal which accounts use Google.
    return { error: `Those credentials do not match an active account.${googleSignInAvailable() ? " If you applied with Google, choose Continue with Google." : ""}` };
  }

  await createSession(userId);
  redirect(signInDestination(await workspaceHomeForUser(userId), String(formData.get("next") ?? "")));
}

export async function logoutAction() {
  const user = await getSessionUser();
  await destroySession();
  redirect(user?.roleSlug === "student" ? "/login?bye=1" : "/login");
}
